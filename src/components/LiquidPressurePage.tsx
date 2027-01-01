import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface LiquidPressurePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface LiquidOption {
  id: string;
  name: string;
  densityGcm3: number;
  fillHex: string;
  strokeHex: string;
}

const LIQUIDS: LiquidOption[] = [
  {
    id: 'alcohol',
    name: 'Alkol',
    densityGcm3: 0.8,
    fillHex: '#DBEAFE',
    strokeHex: '#3B82F6',
  },
  {
    id: 'oil',
    name: 'Zeytinyağı',
    densityGcm3: 0.9,
    fillHex: '#FEF08A',
    strokeHex: '#CA8A04',
  },
  {
    id: 'water',
    name: 'Saf Su',
    densityGcm3: 1.0,
    fillHex: '#BAE6FD',
    strokeHex: '#0284C7',
  },
  {
    id: 'saltwater',
    name: 'Tuzlu Su',
    densityGcm3: 1.2,
    fillHex: '#A7F3D0',
    strokeHex: '#059669',
  },
  {
    id: 'glycerin',
    name: 'Gliserin',
    densityGcm3: 1.3,
    fillHex: '#DDD6FE',
    strokeHex: '#7C3AED',
  },
];

function formatTr(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

function formatIntTr(n: number): string {
  return Math.round(n).toLocaleString('tr-TR');
}

interface PrincipleDrill {
  id: string;
  example: string;
  answer: 'Pascal Prensibi' | 'Katı Basıncı' | 'Açık Hava Basıncı' | 'Sıvı Derinliği';
  explanation: string;
}

const PRINCIPLE_DRILLS: PrincipleDrill[] = [
  {
    id: 'pd-1',
    example: 'Hidrolik araç fren sistemiyle ağır bir otomobilin durdurulması',
    answer: 'Pascal Prensibi',
    explanation: 'Pedala uygulanan kuvvet fren hidroliği aracılığıyla tüm tekerleklere aynen iletilir.',
  },
  {
    id: 'pd-2',
    example: 'Berber ve dişçi koltuklarının pedal yardımıyla kolayca yükselmesi',
    answer: 'Pascal Prensibi',
    explanation: 'Küçük pistondaki basınç sıvı yoluyla büyük pistona iletilerek büyük kaldırma kuvveti oluşturur.',
  },
  {
    id: 'pd-3',
    example: 'Dalgıcın denizin derinliklerine indikçe kulaklarında baskı hissetmesi',
    answer: 'Sıvı Derinliği',
    explanation: 'Derinlik (h) arttıkça üzerine etki eden sıvı basıncı doğru orantılı olarak büyür.',
  },
  {
    id: 'pd-4',
    example: 'Su cenderesiyle küçük kuvvet uygulayarak tonlarca yükün kaldırılması',
    answer: 'Pascal Prensibi',
    explanation: 'Kapalı kaplardaki sıvıların basıncı her yöne aynen iletmesi esasına dayanır.',
  },
  {
    id: 'pd-5',
    example: 'Vantuzun havası boşaltıldığında düz cama sıkıca tutunması',
    answer: 'Açık Hava Basıncı',
    explanation: 'İç basınç düştüğünde dışarıdaki açık hava basıncı vantuzu cama bastırır.',
  },
  {
    id: 'pd-6',
    example: 'Kar ayakkabısının tabanının geniş yapılarak batmanın önlenmesi',
    answer: 'Katı Basıncı',
    explanation: 'Temas yüzey alanı (S) artırılarak katı basıncı azaltılır.',
  },
];

interface LiquidQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const LIQUID_QUIZ: LiquidQuizQ[] = [
  {
    id: 'sb-1',
    stem: 'Durgun bir sıvının kabın tabanına uyguladığı basınç aşağıdakilerden hangisine bağlı değildir?',
    options: [
      'Sıvının derinliğine',
      'Sıvının yoğunluğuna',
      'Kabın şekli ve sıvının toplam miktarına',
      'Yer çekimi ivmesine',
    ],
    correctIndex: 2,
    explanation:
      'Sıvı basıncı P = h · d · g formülüne göre yalnızca derinliğe, yoğunluğa ve yer çekimine bağlıdır; kabın şekline bağlı değildir.',
  },
  {
    id: 'sb-2',
    stem: 'Derinliği 2 m olan bir havuzun tabanındaki su basıncı kaç Pascal’dır? (d_su = 1000 kg/m³, g = 10 N/kg)',
    options: ['2 000 Pa', '10 000 Pa', '20 000 Pa', '40 000 Pa'],
    correctIndex: 2,
    explanation: 'P = h · d · g = 2 × 1000 × 10 = 20 000 Pa.',
  },
  {
    id: 'sb-3',
    stem: 'Aynı yükseklikte (h) K kabında saf su (1 g/cm³), L kabında alkol (0,8 g/cm³), M kabında tuzlu su (1,2 g/cm³) bulunuyor. Taban basınçlarının sıralaması nasıldır?',
    options: ['K > L > M', 'L > K > M', 'M > K > L', 'M = K = L'],
    correctIndex: 2,
    explanation:
      'Derinlikler eşit olduğundan yoğunluğu en büyük sıvının taban basıncı en fazladır: M > K > L.',
  },
  {
    id: 'sb-4',
    stem: 'Dikey olarak duran dolu bir su şişesinin üst, orta ve alt kısmından özdeş üç delik açılıyor. Su hangi delikten en uzağa fışkırır?',
    options: [
      'En üstteki delikten',
      'Ortadaki delikten',
      'En alttaki delikten',
      'Üç delikten de eşit uzağa',
    ],
    correctIndex: 2,
    explanation:
      'Derinlik arttıkça sıvı basıncı artar. Bu yüzden en alttaki delikten su en hızlı ve en uzağa fışkırır.',
  },
  {
    id: 'sb-5',
    stem: 'Kapalı bir kaptaki sıvının bir noktasına uygulanan basıncın, sıvının temas ettiği tüm yüzeylere aynen iletilmesi hangi ilkeyle açıklanır?',
    options: [
      'Arşimet İlkesi',
      'Pascal Prensibi',
      'Newton Kanunu',
      'Bernoulli İlkesi',
    ],
    correctIndex: 1,
    explanation:
      'Blaise Pascal tarafından ortaya konulan bu ilkeye Pascal Prensibi denir; hidrolik fren ve kriko sistemlerinin temelidir.',
  },
  {
    id: 'sb-6',
    stem: 'Tabanından yukarısına doğru daralan boş bir kaba sabit debili muslukla su akıtılıyor. Tabandaki sıvı basıncının zamana göre değişimi nasıl olur?',
    options: [
      'Sabit kalır',
      'Düzgün doğrusal artar',
      'Azalan eğimle artar',
      'Artan eğimle (yukarı kıvrılarak) artar',
    ],
    correctIndex: 3,
    explanation:
      'Kap yukarı doğru daraldıkça aynı sürede su seviyesi daha hızlı yükselir; dolayısıyla basınç artış eğimi giderek büyür.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function LiquidPressurePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: LiquidPressurePageProps) {
  const [liquidId, setLiquidId] = useState('water');
  const [depthCm, setDepthCm] = useState(60);
  const [visualTab, setVisualTab] = useState<'vessels' | 'jets'>('vessels');

  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-3');
  const activeLiquid = LIQUIDS.find((l) => l.id === liquidId) ?? LIQUIDS[2];

  const sim = useMemo(() => {
    const hMeters = depthCm / 100;
    const dKgM3 = activeLiquid.densityGcm3 * 1000;
    const pressurePa = hMeters * dKgM3 * 10; // g = 10 N/kg
    const probeY = 42 + (depthCm / 100) * 142; // SVG tank liquid top 42, bottom 184
    // Max possible P = 1.0 * 1300 * 10 = 13000 Pa
    const manoDiffPx = Math.min(48, (pressurePa / 13000) * 48);
    return { hMeters, dKgM3, pressurePa, probeY, manoDiffPx };
  }, [activeLiquid, depthCm]);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = PRINCIPLE_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = LIQUID_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = LIQUID_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Konu yolu"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Sıvı Basıncı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 3. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Sıvı Basıncı
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Derinlik (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">h</span>) ve
            sıvı yoğunluğunu (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">d</span>)
            değiştirerek U-borusundaki basınç farkını canlı gözlemle, kap şekillerini ve
            fışkırma mesafelerini karşılaştır, Pascal Prensibi’ni örneklerle pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 lg:self-auto ${
            isCompleted
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isCompleted ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </header>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Formül</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            P = h · d · g
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel İlke</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Pascal Prensibi
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Live Tank & U-Tube Manometer Simulator */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Canlı Sıvı Basıncı ve U-Borusu Simülatörü
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Sıvı cinsini seçip sensörü daha derine indirdikçe U-borusundaki seviye farkının
            (sıvı basıncının) nasıl büyüdüğünü incele.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* SVG Tank + U-Tube */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 380 220"
                className="h-56 w-full max-w-[380px]"
                role="img"
                aria-label="Sıvı basıncı tankı ve U-borusu manometresi"
              >
                {/* Tank liquid fill */}
                <rect
                  x="36"
                  y="42"
                  width="152"
                  height="148"
                  fill={activeLiquid.fillHex}
                />
                {/* Tank glass walls */}
                <path
                  d="M 36,28 L 36,190 L 188,190 L 188,28"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Liquid surface line */}
                <line
                  x1="36"
                  y1="42"
                  x2="188"
                  y2="42"
                  stroke={activeLiquid.strokeHex}
                  strokeWidth="2.5"
                />

                {/* Depth ruler marks */}
                {[0, 25, 50, 75, 100].map((cm) => {
                  const y = 42 + (cm / 100) * 142;
                  return (
                    <g key={cm}>
                      <line x1="28" y1={y} x2="36" y2={y} stroke="#64748B" strokeWidth="1.2" />
                      <text
                        x="24"
                        y={y + 3}
                        textAnchor="end"
                        fontSize="9"
                        fill="#64748B"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {cm}
                      </text>
                    </g>
                  );
                })}
                <text
                  x="16"
                  y="24"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#475569"
                  fontFamily="DM Sans, sans-serif"
                >
                  cm
                </text>

                {/* Depth dimension arrow */}
                <line
                  x1="78"
                  y1="42"
                  x2="78"
                  y2={sim.probeY}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
                <text
                  x="70"
                  y={(42 + sim.probeY) / 2 + 4}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  h={depthCm}
                </text>

                {/* Hose from probe to U-tube */}
                <path
                  d={`M 118,${sim.probeY} C 165,${sim.probeY} 225,22 256,52`}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="3"
                />
                {/* Movable probe head */}
                <circle
                  cx="110"
                  cy={sim.probeY}
                  r="11"
                  fill="#047857"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />

                {/* U-tube liquid columns */}
                <path
                  d={`M 256,${114 + sim.manoDiffPx} L 256,178 A 26 26 0 0 0 308,178 L 308,${114 - sim.manoDiffPx}`}
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="14"
                  strokeLinecap="butt"
                />
                {/* U-tube glass outline */}
                <path
                  d="M 248,52 L 248,178 A 34 34 0 0 0 316,178 L 316,52"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.5"
                />
                <path
                  d="M 264,52 L 264,178 A 18 18 0 0 0 300,178 L 300,52"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.5"
                />

                {/* Difference bracket on U-tube */}
                <line
                  x1="326"
                  y1={114 - sim.manoDiffPx}
                  x2="326"
                  y2={114 + sim.manoDiffPx}
                  stroke="#047857"
                  strokeWidth="2"
                />
                <line
                  x1="321"
                  y1={114 - sim.manoDiffPx}
                  x2="331"
                  y2={114 - sim.manoDiffPx}
                  stroke="#047857"
                  strokeWidth="2"
                />
                <line
                  x1="321"
                  y1={114 + sim.manoDiffPx}
                  x2="331"
                  y2={114 + sim.manoDiffPx}
                  stroke="#047857"
                  strokeWidth="2"
                />
                <text
                  x="336"
                  y="118"
                  fontSize="10"
                  fontWeight="700"
                  fill="#047857"
                  fontFamily="DM Sans, sans-serif"
                >
                  Δh
                </text>

                <text
                  x="112"
                  y="208"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="DM Sans, sans-serif"
                >
                  {activeLiquid.name} ({formatTr(activeLiquid.densityGcm3, 1)} g/cm³)
                </text>
                <text
                  x="282"
                  y="208"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#475569"
                  fontFamily="DM Sans, sans-serif"
                >
                  U-Borusu (Manometre)
                </text>
              </svg>
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Sıvı Türü (Yoğunluk d)</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {LIQUIDS.map((liq) => {
                    const active = liq.id === liquidId;
                    return (
                      <button
                        key={liq.id}
                        type="button"
                        onClick={() => setLiquidId(liq.id)}
                        className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-emerald-700 bg-emerald-700 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {liq.name} ({formatTr(liq.densityGcm3, 1)})
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="lp-depth">Derinlik (h)</label>
                    <span className="font-mono text-base font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                      {depthCm} cm ({formatTr(sim.hMeters, 2)} m)
                    </span>
                  </div>
                  <input
                    id="lp-depth"
                    type="range"
                    min={10}
                    max={100}
                    step={10}
                    value={depthCm}
                    onChange={(e) => setDepthCm(Number(e.target.value))}
                    className="mt-2.5 w-full accent-emerald-700"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Hesaplanan Sıvı Basıncı (g = 10 N/kg)
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {formatIntTr(sim.pressurePa)} Pa
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-700 tabular-nums dark:text-slate-300">
                  P = h · d · g = {formatTr(sim.hMeters, 2)} m × {formatIntTr(sim.dKgM3)} kg/m³ × 10 N/kg
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Vessel Shapes & Water Jets */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Kap Şekli ve Fışkırma Mesafesi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Sıvı basıncının kap şeklinden bağımsız olduğunu ve derinlikle nasıl arttığını
              görsel olarak karşılaştır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Görsel karşılaştırma"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={visualTab === 'vessels'}
              onClick={() => setVisualTab('vessels')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                visualTab === 'vessels'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Kap Şekli Karşılaştırması
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualTab === 'jets'}
              onClick={() => setVisualTab('jets')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                visualTab === 'jets'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Deliklerden Fışkırma
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          {visualTab === 'vessels' ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="grid grid-cols-3 gap-4 lg:col-span-7">
                {[
                  { id: 'v1', name: 'Silindir', path: 'M 22,20 L 22,110 L 88,110 L 88,20', fill: 'M 22,40 L 22,110 L 88,110 L 88,40 Z' },
                  { id: 'v2', name: 'Genişleyen', path: 'M 10,20 L 32,110 L 78,110 L 100,20', fill: 'M 15,40 L 32,110 L 78,110 L 95,40 Z' },
                  { id: 'v3', name: 'Daralan', path: 'M 36,20 L 16,110 L 94,110 L 74,20', fill: 'M 32,40 L 16,110 L 94,110 L 78,40 Z' },
                ].map((v) => (
                  <div
                    key={v.id}
                    className="flex flex-col items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <svg viewBox="0 0 110 120" className="h-28 w-28" aria-label={v.name}>
                      <path d={v.fill} fill="#BAE6FD" />
                      <line
                        x1="8"
                        y1="40"
                        x2="102"
                        y2="40"
                        stroke="#0284C7"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                      <path
                        d={v.path}
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.8"
                        strokeLinejoin="round"
                      />
                      <text
                        x="55"
                        y="82"
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="700"
                        fill="#0369A1"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        h
                      </text>
                    </svg>
                    <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">{v.name}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 lg:col-span-5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="font-mono text-lg font-bold text-emerald-800 dark:text-emerald-300">
                  P₁ = P₂ = P₃
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Üç kapta da aynı cins sıvı ve aynı yükseklik (<span className="font-mono">h</span>)
                  bulunduğu sürece kabın şekli ya da içindeki sıvı miktarı ne olursa olsun
                  <strong> taban basınçları birbirine eşittir</strong>.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="flex justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
                <svg
                  viewBox="0 0 380 190"
                  className="h-44 w-full max-w-[380px]"
                  role="img"
                  aria-label="Farklı derinlikteki deliklerden su fışkırma mesafeleri"
                >
                  <rect x="44" y="26" width="84" height="134" fill="#BAE6FD" />
                  <path
                    d="M 44,18 L 44,160 L 128,160 L 128,18"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="3"
                  />
                  {/* Ground */}
                  <line x1="20" y1="160" x2="360" y2="160" stroke="#475569" strokeWidth="3" />

                  {/* Parabolic water jets */}
                  <path
                    d="M 128,58 Q 168,58 190,160"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 128,96 Q 214,96 258,160"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 128,134 Q 268,134 334,160"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Labels */}
                  <circle cx="128" cy="58" r="3.5" fill="#0F172A" />
                  <circle cx="128" cy="96" r="3.5" fill="#0F172A" />
                  <circle cx="128" cy="134" r="3.5" fill="#0F172A" />

                  <text x="118" y="61" textAnchor="end" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">K</text>
                  <text x="118" y="99" textAnchor="end" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">L</text>
                  <text x="118" y="137" textAnchor="end" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">M</text>

                  <text x="190" y="177" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="IBM Plex Mono, monospace">x₁</text>
                  <text x="258" y="177" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569" fontFamily="IBM Plex Mono, monospace">x₂</text>
                  <text x="334" y="177" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1" fontFamily="IBM Plex Mono, monospace">x₃</text>
                </svg>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 lg:col-span-5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="font-mono text-lg font-bold text-emerald-800 dark:text-emerald-300">
                  x₃ &gt; x₂ &gt; x₁
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Sıvı yüzeyinden aşağı inildikçe derinlik (<span className="font-mono">h</span>)
                  artar. En derin nokta olan <strong>M</strong>’deki basınç en büyük olduğu
                  için su en uzağa fışkırır.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: Pascal Principle Classification Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hangi Basınç İlkesi? Sınıflandırma Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Günlük yaşam olayının hangi basınç özelliğiyle açıklandığını seç.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{PRINCIPLE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {PRINCIPLE_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.example}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(
                    [
                      'Pascal Prensibi',
                      'Sıvı Derinliği',
                      'Katı Basıncı',
                      'Açık Hava Basıncı',
                    ] as const
                  ).map((choice) => {
                    const selected = chosen === choice;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (choice === item.answer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: choice,
                          }))
                        }
                        className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : `Yanlış (${item.answer}): `}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 3 Critical LGS Rules */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. LGS’de Sık Sorulan 3 Sıvı Basıncı Kuralı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Grafik Okuma
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Sabit Debili Musluk
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Düzgün kapta basınç doğrusal artar. Yukarı doğru <strong>daralan</strong>{' '}
              kapta artan eğimle, <strong>genişleyen</strong> kapta azalan eğimle yükselir.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Kuvvet Değil Basınç
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Pascal Prensibi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Katılar kuvveti aynen iletir; <strong>sıvılar ise basıncı her yöne aynen</strong>{' '}
              iletir. Su cenderelerinde küçük pistonla büyük ağırlıklar kaldırılır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
              Derinlik Tanımı
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Yüzeyden Aşağı Ölçülür
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Formüldeki <span className="font-mono">h</span> her zaman en üstteki serbest
              sıvı yüzeyinden söz konusu noktaya olan dik mesafedir; tabandan yükseklik
              değildir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Sıvı Basıncı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{LIQUID_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 dark:text-emerald-300"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {LIQUID_QUIZ.map((question, qIdx) => {
            const chosen = quizAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === question.correctIndex;

            return (
              <article
                key={question.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {qIdx + 1}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {question.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {question.options.map((option, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === question.correctIndex;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass =
                          'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass =
                          'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [question.id]: optIdx,
                          }))
                        }
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{option}</span>
                        </span>

                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <span
                      className={`font-semibold ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {isCorrect
                        ? 'Doğru yanıt. '
                        : `Yanlış yanıt (Doğru: ${OPTION_LETTERS[question.correctIndex]}). `}
                    </span>
                    {question.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'solid-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Katı Basıncı
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'atmospheric-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Açık Hava Basıncı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
