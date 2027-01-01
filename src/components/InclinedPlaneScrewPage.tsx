import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import SimpleMachinesUnitNav from './SimpleMachinesUnitNav';

interface InclinedPlaneScrewPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const EVERYDAY_EXAMPLES = [
  {
    title: 'Engelli ve Yükleme Rampaları',
    body: 'Basamakla dik çıkmak yerine eğik düzlem kullanılarak yoldan kayıp verilir, kuvvetten kazanç sağlanır ve tekerlekli araçlar kolayca taşınır.',
  },
  {
    title: 'Virajlı Dağ Yolları',
    body: 'Yollar dağın çevresinden uzun ve az eğimli dolanarak bir eğik düzlem oluşturur; araç motorları tepeye daha küçük kuvvetle tırmanır.',
  },
  {
    title: 'Vidalar ve Cıvatalar',
    body: 'Bir silindir çevresine sarılmış eğik düzlemdir. Vida adımı küçüldükçe (dişler sıklaştıkça) kuvvet kazancı artar.',
  },
  {
    title: 'Vida Kriko & Kavanoz Kapağı',
    body: 'Kavanoz kapağı, ampul duyu ve araç krikosu vida ilkesiyle çalışır; dönme hareketini güçlü bir doğrusal ilerlemeye dönüştürür.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Temel Şekil',
    inclined: 'Eğimli düz yüzey (rampa)',
    screw: 'Silindire sarılmış eğik düzlem',
  },
  {
    feature: 'Denge Bağıntısı',
    inclined: 'F · L = P · h',
    screw: 'F · (2πb) = R · a',
  },
  {
    feature: 'Kuvvet Kazancı',
    inclined: 'L / h (her zaman > 1)',
    screw: '2πb / a (çok yüksek olabilir)',
  },
  {
    feature: 'Yol / İlerleme',
    inclined: 'Kuvvet L yolu alır, yük h yükselir',
    screw: '1 tam turda a (vida adımı) ilerler',
  },
  {
    feature: 'İlerlemeyi Belirleyenler',
    inclined: 'Rampa eğimi ve yüksekliği',
    screw: 'Yalnızca tur sayısı (N) ve vida adımı (a)',
  },
];

interface PlaneDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const PLANE_DRILLS: PlaneDrill[] = [
  {
    id: 'ipd-1',
    prompt: 'Eğik düzlemde yükseklik sabit tutulup rampa boyu (L) artırılırsa kuvvet kazancı nasıl değişir?',
    options: ['Artar', 'Azalır', 'Değişmez'],
    correctIndex: 0,
    explanation: 'KK = L / h olduğundan yükseklik sabitken L büyüdükçe kuvvet kazancı artar, gereken kuvvet azalır.',
  },
  {
    id: 'ipd-2',
    prompt: 'Sürtünmesiz bir eğik düzlemde işten kazanç sağlanır mı?',
    options: ['Evet, L > h ise', 'Hayır, asla sağlanmaz', 'Yalnızca ağır yüklerde'],
    correctIndex: 1,
    explanation: 'Tüm basit makineler gibi eğik düzlem de işten kazanç sağlamaz; F · L = P · h eşittir.',
  },
  {
    id: 'ipd-3',
    prompt: 'Vida adımı 3 mm olan bir vida tahtaya 4 tam tur döndürülürse kaç mm ilerler?',
    options: ['7 mm', '12 mm', '24 mm'],
    correctIndex: 1,
    explanation: 'İlerleme miktarı h = N · a = 4 × 3 = 12 mm olur.',
  },
  {
    id: 'ipd-4',
    prompt: 'Bir vidanın kuvvet kazancını artırmak için vida adımı (a) nasıl değiştirilmelidir?',
    options: ['Küçültülmelidir', 'Büyütülmelidir', 'Etkilemez'],
    correctIndex: 0,
    explanation: 'KK = 2πb / a olduğundan vida adımı küçüldükçe (dişler sıklaştıkça) kuvvet kazancı artar.',
  },
  {
    id: 'ipd-5',
    prompt: 'Eğik düzlemde kuvvetin her zaman yükten küçük (F < P) olmasının nedeni nedir?',
    options: ['Sürtünmenin sıfır olması', 'Rampa boyunun yükseklikten büyük olması (L > h)', 'Yükün ağırlığının azalması'],
    correctIndex: 1,
    explanation: 'Bir dik üçgende hipotenüs (L) her zaman dik kenardan (h) uzundur; bu nedenle eğik düzlemde her zaman kuvvetten kazanç vardır.',
  },
  {
    id: 'ipd-6',
    prompt: 'Vidanın tahtada ilerleme miktarı kuvvet kolunun (tornavida sapı) uzunluğuna bağlı mıdır?',
    options: ['Evet, kol uzarsa çok ilerler', 'Hayır, bağlı değildir', 'Yalnızca metalde bağlıdır'],
    correctIndex: 1,
    explanation: 'Vidanın 1 turdaki ilerlemesi yalnızca vida adımına (a) eşittir; kuvvet kolu sadece çevirmeyi kolaylaştırır.',
  },
];

interface PlaneQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const PLANE_QUIZ: PlaneQuizQ[] = [
  {
    id: 'ipq-1',
    stem: 'Sürtünmesiz bir eğik düzlemde yüksekliği 2 m, boyu 8 m olan bir rampa kullanılarak 200 N ağırlığındaki yük yukarı çıkarılıyor. Gereken kuvvet (F) ve kuvvet kazancı (KK) kaçtır?',
    options: [
      'F = 100 N, KK = 2',
      'F = 50 N, KK = 4',
      'F = 40 N, KK = 5',
      'F = 200 N, KK = 1',
    ],
    correctIndex: 1,
    explanation:
      'F · L = P · h ⇒ F × 8 = 200 × 2 ⇒ F = 400 / 8 = 50 N. Kuvvet kazancı KK = L / h = 8 / 2 = 4 olur.',
  },
  {
    id: 'ipq-2',
    stem: 'Aynı yükü aynı yüksekliğe çıkarmak için boyu 4 m olan rampa yerine boyu 6 m olan rampa kullanılırsa (sürtünme önemsiz) aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Yapılan iş artar, uygulanan kuvvet değişmez.',
      'Yapılan iş azalır, kuvvet kazancı azalır.',
      'Yapılan iş değişmez, uygulanan kuvvet azalır.',
      'Hem işten hem yoldan kazanç sağlanır.',
    ],
    correctIndex: 2,
    explanation:
      'Sürtünmesiz sistemde yapılan iş P · h değişmez. Rampa boyu uzadıkça eğim azalır; kuvvet kazancı artar ve uygulanan kuvvet düşer.',
  },
  {
    id: 'ipq-3',
    stem: 'Vida adımı 2 mm olan bir vida bir tahta blokta 5 tam tur döndürülerek ilerletiliyor. Vida tahtada kaç cm ilerlemiştir?',
    options: ['0,5 cm', '1 cm', '2,5 cm', '10 cm'],
    correctIndex: 1,
    explanation:
      'h = N · a = 5 × 2 mm = 10 mm. 10 mm = 1 cm olduğundan vida 1 cm ilerler.',
  },
  {
    id: 'ipq-4',
    stem: 'İki farklı sürtünmesiz eğik düzlemden birincisinin yüksekliği 1 m, boyu 4 m; ikincisinin yüksekliği 2 m, boyu 4 m’dir. Özdeş yükleri çıkarmak için gereken kuvvetler (F₁ ve F₂) arasındaki ilişki nedir?',
    options: [
      'F₂ = 2 · F₁',
      'F₁ = 2 · F₂',
      'F₁ = F₂',
      'F₂ = 4 · F₁',
    ],
    correctIndex: 0,
    explanation:
      'Birinci rampada KK₁ = 4 / 1 = 4 (F₁ = P/4). İkinci rampada KK₂ = 4 / 2 = 2 (F₂ = P/2). Dolayısıyla F₂ = 2 · F₁ olur.',
  },
  {
    id: 'ipq-5',
    stem: 'Bir marangoz aynı kuvveti uygulayarak bir vidayı tahtaya daha kolay vidalamak istiyor. Aşağıdakilerden hangisi kuvvet kazancını artırır?',
    options: [
      'Vida adımını büyütmek',
      'Kuvvet kolu daha kısa bir tornavida kullanmak',
      'Vida adımı daha küçük bir vida ve daha kalın saplı tornavida seçmek',
      'Vidayı daha hızlı çevirmek',
    ],
    correctIndex: 2,
    explanation:
      'KK = 2πb / a bağıntısına göre vida adımını (a) küçültmek ve kuvvet kolunu (b) büyütmek kuvvet kazancını artırır.',
  },
  {
    id: 'ipq-6',
    stem: 'Bir vidanın 6 tam tur sonunda tahtada kaç mm ilerleyeceğini belirlemek için aşağıdaki bilgilerden hangilerinin bilinmesi yeterlidir?',
    options: [
      'Uygulanan kuvvet ve tornavida boyu',
      'Yalnızca vida adımı ve tur sayısı',
      'Vidanın ağırlığı ve yüzey direnci',
      'Tahtanın cinsi ve kuvvet kolu',
    ],
    correctIndex: 1,
    explanation:
      'Vidanın ilerleme miktarı h = N · a formülüyle bulunur; yalnızca tur sayısı (N) ve vida adımına (a) bağlıdır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function InclinedPlaneScrewPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: InclinedPlaneScrewPageProps) {
  // Inclined plane state
  const [loadN, setLoadN] = useState(240);
  const [heightM, setHeightM] = useState(2);
  const [lengthM, setLengthM] = useState(6);

  // Screw state
  const [pitchMm, setPitchMm] = useState(2);
  const [armCm, setArmCm] = useState(2);
  const [resistanceN, setResistanceN] = useState(1200);
  const [turns, setTurns] = useState(5);

  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-5');

  // Ensure ramp length L is always strictly greater than height h
  const effectiveLength = Math.max(lengthM, heightM + 0.5);
  const rampForceN = (loadN * heightM) / effectiveLength;
  const rampGain = effectiveLength / heightM;
  const rampWorkJ = loadN * heightM;

  // SVG ramp geometry
  const baseX0 = 60;
  const baseY = 185;
  const maxDrawW = 340;
  const maxDrawH = 135;
  const drawH = Math.max(40, (heightM / 4) * maxDrawH);
  const horizMeters = Math.sqrt(Math.max(0.25, effectiveLength * effectiveLength - heightM * heightM));
  const drawW = Math.min(maxDrawW, Math.max(90, (horizMeters / 11.5) * maxDrawW));
  const topX = baseX0 + drawW;
  const topY = baseY - drawH;
  const angleRad = Math.atan2(drawH, drawW);
  const angleDeg = (angleRad * 180) / Math.PI;
  const midX = (baseX0 + topX) / 2;
  const midY = (baseY + topY) / 2;

  // Screw calculations (pi = 3 as in LGS curriculum)
  const armMm = armCm * 10;
  const circumMm = 2 * 3 * armMm;
  const screwGain = circumMm / pitchMm;
  const screwForceN = resistanceN / screwGain;
  const advanceMm = turns * pitchMm;

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = PLANE_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = PLANE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = PLANE_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Eğik Düzlem ve Vida</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 5. Ünite: Basit Makineler · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Eğik Düzlem ve Vida
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Rampa boyu ve yüksekliğinin kuvvet kazancına etkisini canlı eğik düzlem
            şemasında dene; vidanın silindire sarılmış bir eğik düzlem olarak nasıl
            yüksek kuvvet kazancı sağladığını keşfet.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-5')}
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

      <SimpleMachinesUnitNav active="inclined-plane-screw" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Eğik Düzlem</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            F · L = P · h
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Kuvvet Kazancı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            KK = L / h (&gt; 1)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Vida Bağıntısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#0F2D59] dark:text-amber-400">
            F · 2πb = R · a
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Inclined Plane Simulator */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Eğik Düzlem Laboratuvarı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Yükseklik sabitken rampa boyunu uzatarak eğimin, uygulanan kuvvetin ve
            kuvvet kazancının değişimini gözlemle (sürtünmesiz ortam).
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
          {/* SVG Ramp */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox="0 0 460 220"
              className="h-auto w-full min-w-[300px]"
              role="img"
              aria-label="Etkileşimli eğik düzlem diyagramı"
            >
              {/* Ramp triangle */}
              <polygon
                points={`${baseX0},${baseY} ${topX},${baseY} ${topX},${topY}`}
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="2.5"
              />
              {/* Ground baseline */}
              <line x1="25" y1={baseY} x2="435" y2={baseY} stroke="#64748B" strokeWidth="1.5" />

              {/* Right angle symbol */}
              <polyline
                points={`${topX - 12},${baseY} ${topX - 12},${baseY - 12} ${topX},${baseY - 12}`}
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
              />

              {/* Load block & F arrow rotated along slope */}
              <g transform={`translate(${midX}, ${midY}) rotate(${-angleDeg})`}>
                <rect x="-24" y="-34" width="48" height="34" rx="4" fill="#047857" />
                <text
                  x="0"
                  y="-13"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#FFFFFF"
                  fontFamily="monospace"
                >
                  {loadN} N
                </text>
                {/* Force arrow F along ramp */}
                <line x1="24" y1="-17" x2="66" y2="-17" stroke="#0F2D59" strokeWidth="3" />
                <polygon points="74,-17 62,-23 62,-11" fill="#0F2D59" />
                <text
                  x="48"
                  y="-28"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F2D59"
                  fontFamily="monospace"
                >
                  F={rampForceN.toFixed(0)}N
                </text>
              </g>

              {/* Height label h */}
              <text
                x={topX + 10}
                y={(baseY + topY) / 2 + 4}
                fontSize="12"
                fontWeight="700"
                fill="#0F172A"
                fontFamily="monospace"
              >
                h = {heightM.toString().replace('.', ',')} m
              </text>

              {/* Ramp length label L */}
              <text
                x={midX - 6}
                y={midY + 26}
                fontSize="12"
                fontWeight="700"
                fill="#047857"
                fontFamily="monospace"
              >
                L = {effectiveLength.toString().replace('.', ',')} m
              </text>
            </svg>
          </div>

          {/* Controls & Metrics */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="ip-load" className="font-semibold text-slate-800 dark:text-slate-200">
                    Yük Ağırlığı (P)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {loadN} N
                  </span>
                </div>
                <input
                  id="ip-load"
                  type="range"
                  min={100}
                  max={600}
                  step={20}
                  value={loadN}
                  onChange={(e) => setLoadN(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="ip-height" className="font-semibold text-slate-800 dark:text-slate-200">
                    Rampa Yüksekliği (h)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {heightM.toString().replace('.', ',')} m
                  </span>
                </div>
                <input
                  id="ip-height"
                  type="range"
                  min={1}
                  max={4}
                  step={0.5}
                  value={heightM}
                  onChange={(e) => {
                    const nextH = Number(e.target.value);
                    setHeightM(nextH);
                    if (lengthM < nextH + 0.5) setLengthM(nextH + 0.5);
                  }}
                  className="mt-1.5 w-full accent-slate-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="ip-length" className="font-semibold text-slate-800 dark:text-slate-200">
                    Rampa Boyu (L)
                  </label>
                  <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {effectiveLength.toString().replace('.', ',')} m
                  </span>
                </div>
                <input
                  id="ip-length"
                  type="range"
                  min={2}
                  max={12}
                  step={0.5}
                  value={effectiveLength}
                  onChange={(e) =>
                    setLengthM(Math.max(heightM + 0.5, Number(e.target.value)))
                  }
                  className="mt-1.5 w-full accent-[#0F2D59]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-800/70">
                <p className="text-[11px] font-medium text-emerald-900 dark:text-emerald-200">
                  Uygulanan Kuvvet (F)
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                  {rampForceN.toFixed(1).replace('.', ',')} N
                </p>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 dark:border-blue-800/70">
                <p className="text-[11px] font-medium text-blue-900 dark:text-blue-200">
                  Kuvvet Kazancı (L / h)
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                  {rampGain.toFixed(2).replace('.', ',')}×
                </p>
              </div>
              <div className="col-span-2 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                Yapılan İş: <strong className="font-mono text-slate-900 tabular-nums dark:text-slate-100">P · h = F · L = {rampWorkJ} J</strong>{' '}
                (Rampa uzasa da iş değişmez.)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Screw Lab */}
      <section className="mt-12">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            2. Etkileşimli Vida Laboratuvarı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Vida, bir silindir etrafına sarılmış eğik düzlemdir. Vida adımı (a), kuvvet
            kolu (b) ve tur sayısını (N) değiştirerek ilerlemeyi ve kuvvet kazancını
            hesapla (π = 3).
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
          {/* SVG Screw Illustration */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox="0 0 220 220"
              className="h-auto w-full max-w-[200px]"
              role="img"
              aria-label="Vida adımı ve ilerleme diyagramı"
            >
              {/* Wood block */}
              <rect x="40" y="118" width="140" height="82" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              {/* Force arm bar at top */}
              <rect x="64" y="28" width="92" height="14" rx="3" fill="#0F2D59" />
              {/* Screw shaft */}
              <rect x="94" y="42" width="32" height="128" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
              {/* Tip */}
              <polygon points="94,170 126,170 110,192" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
              {/* Threads spaced visually by pitch */}
              {Array.from({ length: Math.max(4, Math.round(120 / (8 + pitchMm * 3))) }).map(
                (_, i) => {
                  const y = 58 + i * (8 + pitchMm * 3);
                  if (y > 162) return null;
                  return (
                    <line
                      key={i}
                      x1="90"
                      y1={y}
                      x2="130"
                      y2={y + 6}
                      stroke="#334155"
                      strokeWidth="2.5"
                    />
                  );
                }
              )}
              {/* Pitch bracket label */}
              <line x1="142" y1="74" x2="142" y2={74 + 8 + pitchMm * 3} stroke="#047857" strokeWidth="2" />
              <text x="148" y={84 + pitchMm * 1.5} fontSize="11" fontWeight="700" fill="#047857" fontFamily="monospace">
                a={pitchMm}mm
              </text>
              {/* Arm label */}
              <text x="110" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
                b = {armCm} cm
              </text>
            </svg>
            <p className="mt-2 text-center text-[11px] font-medium text-slate-600 dark:text-slate-400">
              İlerleme: <strong className="font-mono text-slate-900 dark:text-slate-100">{advanceMm} mm</strong> ({(advanceMm / 10).toFixed(1).replace('.', ',')} cm)
            </p>
          </div>

          {/* Sliders & Outputs */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="sc-pitch" className="font-semibold text-slate-800 dark:text-slate-200">
                    Vida Adımı (a)
                  </label>
                  <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {pitchMm} mm
                  </span>
                </div>
                <input
                  id="sc-pitch"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={pitchMm}
                  onChange={(e) => setPitchMm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="sc-arm" className="font-semibold text-slate-800 dark:text-slate-200">
                    Kuvvet Kolu (b)
                  </label>
                  <span className="font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    {armCm} cm ({armMm} mm)
                  </span>
                </div>
                <input
                  id="sc-arm"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={armCm}
                  onChange={(e) => setArmCm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#0F2D59]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="sc-res" className="font-semibold text-slate-800 dark:text-slate-200">
                    Yüzey Direnci (R)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {resistanceN} N
                  </span>
                </div>
                <input
                  id="sc-res"
                  type="range"
                  min={600}
                  max={3000}
                  step={200}
                  value={resistanceN}
                  onChange={(e) => setResistanceN(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="sc-turns" className="font-semibold text-slate-800 dark:text-slate-200">
                    Tur Sayısı (N)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {turns} tur
                  </span>
                </div>
                <input
                  id="sc-turns"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={turns}
                  onChange={(e) => setTurns(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-800/70">
                <p className="text-[11px] font-medium text-emerald-900 dark:text-emerald-200">
                  Uygulanan Kuvvet (F)
                </p>
                <p className="mt-1 font-mono text-xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                  {screwForceN.toFixed(1).replace('.', ',')} N
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-emerald-800 dark:text-emerald-300">
                  F = R·a / (2·3·b)
                </p>
              </div>

              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-800/70">
                <p className="text-[11px] font-medium text-blue-900 dark:text-blue-200">
                  Kuvvet Kazancı (KK)
                </p>
                <p className="mt-1 font-mono text-xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                  {screwGain.toFixed(0)} kat
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-blue-800 dark:text-blue-300">
                  2πb / a = {circumMm} / {pitchMm}
                </p>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-800/70">
                <p className="text-[11px] font-medium text-amber-900 dark:text-amber-200">
                  İlerleme Miktarı (h)
                </p>
                <p className="mt-1 font-mono text-xl font-extrabold text-amber-950 tabular-nums dark:text-amber-100">
                  {advanceMm} mm
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-amber-800 dark:text-amber-300">
                  h = {turns} × {pitchMm} mm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Comparison Table & Everyday Life */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[380px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Özellik</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Eğik Düzlem</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Vida</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{row.feature}</td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{row.inclined}</td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{row.screw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
          {EVERYDAY_EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">{ex.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{ex.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Eğik Düzlem ve Vida Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Rampa boyu, vida adımı ve kuvvet kazancı ilişkilerini pekiştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{PLANE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PLANE_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {item.prompt}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {item.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (correctOpt) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: optIdx,
                          }))
                        }
                        className={`min-h-[36px] rounded-md border px-1.5 py-1 text-[11px] font-semibold leading-tight transition-colors disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-[11px] leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : 'Açıklama: '}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Eğik Düzlem ve Vida Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{PLANE_QUIZ.length} yanıtlandı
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
          {PLANE_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'pulleys' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Makaralar ve Palangalar
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'gears-belts' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Dişliler ve Kasnaklar
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
