import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ClosedGasPressurePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function formatTr(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

const PARTICLE_SEEDS = [
  { rx: 0.14, ry: 0.2 },
  { rx: 0.32, ry: 0.16 },
  { rx: 0.52, ry: 0.24 },
  { rx: 0.72, ry: 0.18 },
  { rx: 0.86, ry: 0.28 },
  { rx: 0.22, ry: 0.44 },
  { rx: 0.42, ry: 0.5 },
  { rx: 0.64, ry: 0.42 },
  { rx: 0.8, ry: 0.56 },
  { rx: 0.16, ry: 0.72 },
  { rx: 0.36, ry: 0.78 },
  { rx: 0.56, ry: 0.7 },
  { rx: 0.74, ry: 0.82 },
  { rx: 0.88, ry: 0.76 },
  { rx: 0.28, ry: 0.62 },
  { rx: 0.48, ry: 0.34 },
  { rx: 0.66, ry: 0.64 },
  { rx: 0.2, ry: 0.86 },
  { rx: 0.6, ry: 0.88 },
  { rx: 0.4, ry: 0.12 },
  { rx: 0.82, ry: 0.14 },
  { rx: 0.12, ry: 0.52 },
  { rx: 0.5, ry: 0.56 },
  { rx: 0.78, ry: 0.4 },
];

interface GasDrill {
  id: string;
  scenario: string;
  answer: 'Artar' | 'Azalır' | 'Değişmez';
  explanation: string;
}

const GAS_DRILLS: GasDrill[] = [
  {
    id: 'gd-1',
    scenario: 'Ucu kapalı bir şırınganın pistonu itilerek içindeki havanın sıkıştırılması',
    answer: 'Artar',
    explanation: 'Hacim küçüldüğü için taneciklerin duvara çarpma sıklığı ve basınç artar.',
  },
  {
    id: 'gd-2',
    scenario: 'Soğuk bir kış gecesinde araç lastiğinin içindeki havanın soğuması',
    answer: 'Azalır',
    explanation: 'Sıcaklık düştüğünde gaz tanecikleri yavaşlar ve basınç azalır.',
  },
  {
    id: 'gd-3',
    scenario: 'Sabit hacimli deodorant kutusunun sıcağa maruz bırakılması',
    answer: 'Artar',
    explanation: 'Hacim sabitken sıcaklık artarsa iç basınç büyür ve patlama riski oluşur.',
  },
  {
    id: 'gd-4',
    scenario: 'Çelik oksijen tüpündeki gazın bir kısmının kullanılması',
    answer: 'Azalır',
    explanation: 'Sabit hacimli kapta gaz miktarı (tanecik sayısı) azalınca basınç düşer.',
  },
  {
    id: 'gd-5',
    scenario: 'Kapalı kaptaki aynı gazın üst yüzeyden alt yüzeye doğru basınç karşılaştırması',
    answer: 'Değişmez',
    explanation: 'Kapalı kaplardaki gazlar tüm iç yüzeylere eşit basınç uygular.',
  },
  {
    id: 'gd-6',
    scenario: 'Oda sıcaklığındaki bisiklet lastiğine pompa ile hava basılması',
    answer: 'Artar',
    explanation: 'Aynı hacme daha fazla gaz taneciği girdiğinden basınç yükselir.',
  },
];

interface GasQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const GAS_QUIZ: GasQuizQ[] = [
  {
    id: 'kk-1',
    stem: 'Kapalı kaplardaki gaz basıncını ölçmek için kullanılan araç aşağıdakilerden hangisidir?',
    options: ['Barometre', 'Manometre', 'Termometre', 'Altimetre'],
    correctIndex: 1,
    explanation:
      'Açık hava basıncı barometre ile, kapalı kaplardaki gaz basıncı ise manometre ile ölçülür.',
  },
  {
    id: 'kk-2',
    stem: 'Sıcaklık ve gaz miktarı sabit tutularak pistonlu bir kaptaki gazın hacmi yarıya indirilirse gaz basıncı nasıl değişir?',
    options: ['Değişmez', 'Yarıya iner', '2 katına çıkar', '4 katına çıkar'],
    correctIndex: 2,
    explanation:
      'Boyle–Mariotte yasasına göre sabit sıcaklık ve miktarda hacim ile basınç ters orantılıdır: hacim yarıya inerse basınç 2 katına çıkar.',
  },
  {
    id: 'kk-3',
    stem: 'Sabit hacimli kapalı bir çelik tüp ısıtıldığında tüp içindeki gazın basıncı ve taneciklerin hızı nasıl değişir?',
    options: [
      'Basınç artar, hız azalır.',
      'İkisi de artar.',
      'Basınç azalır, hız artar.',
      'İkisi de değişmez.',
    ],
    correctIndex: 1,
    explanation:
      'Sıcaklık arttıkça gaz tanecikleri hızlanır ve kabın iç yüzeylerine daha sık ve sert çarparak basıncı artırır.',
  },
  {
    id: 'kk-4',
    stem: 'Şekli düzensiz kapalı bir kaptaki K (üst), L (orta) ve M (alt) noktalarındaki gaz basınçları nasıl sıralanır?',
    options: ['P_M > P_L > P_K', 'P_K > P_L > P_M', 'P_K = P_L = P_M', 'P_L > P_K = P_M'],
    correctIndex: 2,
    explanation:
      'Kapalı kaplardaki gaz tanecikleri her yöne serbestçe hareket ettiğinden kabın tüm iç noktalarındaki basınç eşittir.',
  },
  {
    id: 'kk-5',
    stem: 'İçi hava dolu esnek bir çocuk balonu sıcak odadan soğuk bir odaya bırakılırsa balonun hacmi nasıl değişir?',
    options: ['Artar', 'Azalır', 'Değişmez', 'Önce artar sonra patlar'],
    correctIndex: 1,
    explanation:
      'Soğuyan balonun içindeki gaz yavaşlar; iç basınç dış açık hava basıncına eşitleninceye kadar balon küçülür (hacmi azalır).',
  },
  {
    id: 'kk-6',
    stem: 'Sabit sıcaklıkta 4 L hacmindeki bir kapta 2 atm basınç yapan gaz, piston itilerek 2 L hacme sıkıştırılırsa son basınç kaç atm olur?',
    options: ['1 atm', '2 atm', '4 atm', '8 atm'],
    correctIndex: 2,
    explanation: 'P₁ · V₁ = P₂ · V₂ ⇒ 2 × 4 = P₂ × 2 ⇒ 8 = 2P₂ ⇒ P₂ = 4 atm.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ClosedGasPressurePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ClosedGasPressurePageProps) {
  const [volumeL, setVolumeL] = useState(2);
  const [gasLevel, setGasLevel] = useState<1 | 2 | 3>(2);
  const [tempKey, setTempKey] = useState<'cold' | 'warm' | 'hot'>('warm');

  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-3');

  const tempInfo =
    tempKey === 'cold'
      ? { label: 'Soğuk (−73 °C)', kelvin: 200, color: '#0284C7', bg: '#E0F2FE' }
      : tempKey === 'warm'
        ? { label: 'Ilık (27 °C)', kelvin: 300, color: '#047857', bg: '#D1FAE5' }
        : { label: 'Sıcak (177 °C)', kelvin: 450, color: '#B45309', bg: '#FEF3C7' };

  const sim = useMemo(() => {
    // Base: gasLevel=2, T=300K, V=2L -> P = 1.00 atm
    const pressureAtm = (gasLevel * (tempInfo.kelvin / 300)) / volumeL;
    const pressureKpa = pressureAtm * 100;
    const particleCount = gasLevel * 8;
    // Cylinder bottom y = 196; inner chamber max height = 148 (for 4L)
    const chamberH = Math.round((volumeL / 4) * 140);
    const pistonTopY = 196 - chamberH;
    // Gauge needle angle from -120° (0 atm) to +120° (4 atm)
    const clampedP = Math.min(4.5, pressureAtm);
    const needleDeg = -110 + (clampedP / 4.5) * 220;
    const pvProduct = pressureAtm * volumeL;
    return { pressureAtm, pressureKpa, particleCount, chamberH, pistonTopY, needleDeg, pvProduct };
  }, [volumeL, gasLevel, tempInfo.kelvin]);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = GAS_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = GAS_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = GAS_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Kapalı Kap Gaz Basıncı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 3. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Kapalı Kap Gaz Basıncı
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Pistonlu kapta hacim, gaz miktarı ve sıcaklığı değiştirerek gaz taneciklerinin
            sıkışmasını ve manometre basıncını canlı gözlemle, günlük yaşam senaryolarını
            ve çözümlü test sorularını tamamla.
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Yasa (Sabit T)</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            P · V = sabit
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Ölçüm Aracı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Manometre
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Piston Cylinder & Manometer Simulator */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Canlı Pistonlu Kap ve Manometre Simülatörü
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Hacmi küçülterek, gaz ekleyerek veya sıcaklığı artırarak manometre ibresinin
            nasıl yükseldiğini izle.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* SVG Piston + Particles + Gauge */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 380 228"
                className="h-56 w-full max-w-[380px]"
                role="img"
                aria-label="Pistonlu kapalı kap gaz basıncı simülasyonu"
              >
                {/* Chamber background */}
                <rect
                  x="48"
                  y={sim.pistonTopY}
                  width="148"
                  height={sim.chamberH}
                  fill={tempInfo.bg}
                />

                {/* Gas particles inside active chamber */}
                {PARTICLE_SEEDS.slice(0, sim.particleCount).map((p, idx) => {
                  const cx = 56 + p.rx * 132;
                  const cy = sim.pistonTopY + 8 + p.ry * Math.max(12, sim.chamberH - 16);
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="4.5"
                      fill={tempInfo.color}
                      opacity="0.88"
                    />
                  );
                })}

                {/* Movable piston rod & head */}
                <rect
                  x="114"
                  y={Math.max(8, sim.pistonTopY - 38)}
                  width="16"
                  height={sim.pistonTopY - Math.max(8, sim.pistonTopY - 38)}
                  fill="#64748B"
                />
                <rect
                  x="48"
                  y={sim.pistonTopY - 12}
                  width="148"
                  height="12"
                  rx="2"
                  fill="#334155"
                />

                {/* Cylinder walls */}
                <path
                  d="M 48,40 L 48,196 L 196,196 L 196,40"
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Tube connecting cylinder to manometer */}
                <path
                  d="M 196,174 L 244,174 L 244,132 L 266,132"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />

                {/* Manometer dial */}
                <circle
                  cx="306"
                  cy="132"
                  r="42"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="3"
                />
                <circle cx="306" cy="132" r="34" fill="none" stroke="#E2E8F0" strokeWidth="6" />
                {/* Needle */}
                <g transform={`translate(306, 132) rotate(${sim.needleDeg})`}>
                  <line
                    x1="0"
                    y1="6"
                    x2="0"
                    y2="-30"
                    stroke="#DC2626"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>
                <circle cx="306" cy="132" r="5" fill="#0F172A" />

                <text
                  x="306"
                  y="156"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {formatTr(sim.pressureAtm, 2)} atm
                </text>
                <text
                  x="306"
                  y="190"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#475569"
                  fontFamily="DM Sans, sans-serif"
                >
                  Manometre
                </text>

                <text
                  x="122"
                  y="216"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Hacim V = {formatTr(volumeL, 1)} L · {sim.particleCount} tanecik
                </text>
              </svg>
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-6">
              <div className="space-y-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                {/* Volume slider */}
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="gp-vol">Kap Hacmi (V)</label>
                    <span className="font-mono text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {formatTr(volumeL, 1)} L
                    </span>
                  </div>
                  <input
                    id="gp-vol"
                    type="range"
                    min={1}
                    max={4}
                    step={0.5}
                    value={volumeL}
                    onChange={(e) => setVolumeL(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59]"
                  />
                </div>

                {/* Gas amount */}
                <div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Gaz Miktarı (Tanecik Sayısı)</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {([1, 2, 3] as const).map((lvl) => {
                      const active = gasLevel === lvl;
                      const label = lvl === 1 ? 'Az (8)' : lvl === 2 ? 'Orta (16)' : 'Çok (24)';
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setGasLevel(lvl)}
                          className={`h-9 rounded-md border text-xs font-semibold transition-colors ${
                            active
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Temperature */}
                <div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Sıcaklık</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'cold', label: 'Soğuk' },
                        { id: 'warm', label: 'Ilık' },
                        { id: 'hot', label: 'Sıcak' },
                      ] as const
                    ).map((t) => {
                      const active = tempKey === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTempKey(t.id)}
                          className={`h-9 rounded-md border text-xs font-semibold transition-colors ${
                            active
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Ölçülen Kapalı Kap Gaz Basıncı
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {formatTr(sim.pressureAtm, 2)} atm
                  <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-400">
                    ({Math.round(sim.pressureKpa)} kPa)
                  </span>
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-700 tabular-nums dark:text-slate-300">
                  P · V = {formatTr(sim.pvProduct, 2)} atm·L (Sıcaklık ve gaz miktarı sabitken bu değer değişmez)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 3 Factor Cards */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Kapalı Kap Gaz Basıncını Etkileyen 3 Temel Faktör
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Ters Orantı
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Kap Hacmi (V)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Sıcaklık ve madde miktarı sabitken hacim yarıya inerse gaz tanecikleri iki
              kat sıkışır ve basınç <strong>2 katına çıkar</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Doğru Orantı
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Gaz Miktarı (n)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Sabit hacimli kaba aynı sıcaklıkta gaz pompalandıkça yüzeye çarpan tanecik
              sayısı artar ve basınç <strong>doğrudan yükselir</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
              Doğru Orantı
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Sıcaklık (T)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Isıtılan gaz taneciklerinin ortalama hızı arttığından kabın çeperine daha
              kuvvetli çarparlar ve basınç <strong>artar</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Pressure Change Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Tahmin: Basınç Nasıl Değişir?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen durumda kapalı kaptaki gaz basıncının artıp artmayacağını seç.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{GAS_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {GAS_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.scenario}</p>

                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {(['Artar', 'Azalır', 'Değişmez'] as const).map((choice) => {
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
                        className={`h-8 rounded-md border px-2 text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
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

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Kapalı Kap Gaz Basıncı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{GAS_QUIZ.length} yanıtlandı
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
          {GAS_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'atmospheric-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Açık Hava Basıncı
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'periodic-history' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Periyodik Sistemin Tarihçesi
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
