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

interface WheelAxlePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const VARIABLE_ROWS = [
  {
    change: 'Kuvvet kolu (R) artırılır',
    force: 'Azalır',
    gain: 'Artar',
    rise: 'Değişmez',
  },
  {
    change: 'Silindir yarıçapı (r) küçültülür',
    force: 'Azalır',
    gain: 'Artar',
    rise: 'Azalır (her turda)',
  },
  {
    change: 'Silindir boyu (L) artırılır',
    force: 'Değişmez',
    gain: 'Değişmez',
    rise: 'Değişmez',
  },
  {
    change: 'Tur sayısı (n) artırılır',
    force: 'Değişmez',
    gain: 'Değişmez',
    rise: 'Doğru orantılı artar',
  },
];

const EVERYDAY_EXAMPLES = [
  {
    title: 'Kuyu Çıkrığı',
    body: 'Kolu döndürerek su kovasını az kuvvetle yukarı çekmemizi sağlar; kol (R) silindirden (r) uzundur.',
  },
  {
    title: 'Kapı Kolu',
    body: 'Mil ekseni küçük yarıçaplı silindire, uzun tutma kolu büyük yarıçaplı kuvvet koluna karşılık gelir.',
  },
  {
    title: 'Tornavida',
    body: 'Kalın sap kısmı kuvvet kolunu (R), ince uç kısmı yük yarıçapını (r) temsil eder; vida kolayca çevrilir.',
  },
  {
    title: 'Otomobil Direksiyonu',
    body: 'Geniş simit yarıçapı sayesinde tekerlekleri küçük bir kuvvetle rahatça döndürmeye imkân tanır.',
  },
  {
    title: 'Kahve / Karabiber Değirmeni',
    body: 'Uzun çevirme kolu dönme ekseninden uzakta olduğu için kuvvet kazancı sağlar.',
  },
  {
    title: 'Olta Makarası & Bijon Anahtarı',
    body: 'Eş merkezli dönme hareketiyle hem ip sarmayı hem sıkı somunları gevşetmeyi kolaylaştırır.',
  },
];

interface WheelDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const WHEEL_DRILLS: WheelDrill[] = [
  {
    id: 'wd-1',
    prompt: 'Çıkrıkta kuvvet kolu (R) büyütülürse uygulanan kuvvet (F) nasıl değişir?',
    options: ['Azalır', 'Artar', 'Değişmez'],
    correctIndex: 0,
    explanation: 'F · R = P · r olduğundan R arttıkça kuvvet kazancı (R/r) büyür ve gereken kuvvet küçülür.',
  },
  {
    id: 'wd-2',
    prompt: 'Çıkrıkta yükün yükselme miktarı (h = n · 2πr) kuvvet kolunun uzunluğuna (R) bağlı mıdır?',
    options: ['Evet, R uzarsa artar', 'Hayır, bağlı değildir', 'Evet, R uzarsa azalır'],
    correctIndex: 1,
    explanation: 'Kovayı saran ip silindirin çevresine sarıldığı için h yalnızca tur sayısı (n) ve silindir yarıçapına (r) bağlıdır.',
  },
  {
    id: 'wd-3',
    prompt: 'Silindirin uzunluğu (L) iki katına çıkarılırsa kuvvet kazancı nasıl değişir?',
    options: ['2 katına çıkar', 'Yarıya iner', 'Değişmez'],
    correctIndex: 2,
    explanation: 'Silindir boyu denge bağıntısında (F · R = P · r) yer almaz; kuvvet kazancını etkilemez.',
  },
  {
    id: 'wd-4',
    prompt: 'R = 30 cm, r = 10 cm olan bir çıkrıkta kuvvet kazancı kaçtır?',
    options: ['3', '20', '300'],
    correctIndex: 0,
    explanation: 'Kuvvet kazancı KK = R / r = 30 / 10 = 3’tür.',
  },
  {
    id: 'wd-5',
    prompt: 'r = 5 cm olan çıkrık 2 tam tur döndürülürse yük kaç cm yükselir? (π = 3)',
    options: ['30 cm', '60 cm', '15 cm'],
    correctIndex: 1,
    explanation: '1 turda 2πr = 2 × 3 × 5 = 30 cm ⇒ 2 turda 60 cm yükselir.',
  },
  {
    id: 'wd-6',
    prompt: 'Aşağıdakilerden hangisi çıkrık ilkesiyle çalışan bir araç değildir?',
    options: ['Tornavida', 'Kapı kolu', 'Maşa'],
    correctIndex: 2,
    explanation: 'Maşa kuvvetin ortada olduğu bir kaldıraçtır; tornavida ve kapı kolu çıkrık örneğidir.',
  },
];

interface WheelQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const WHEEL_QUIZ: WheelQuizQ[] = [
  {
    id: 'wq-1',
    stem: 'Sürtünmesiz bir kuyu çıkrığında kuvvet kolu R = 40 cm, silindir yarıçapı r = 10 cm’dir. 160 N ağırlığındaki kovayı sabit hızla çekmek için gereken en az kuvvet (F) ve kuvvet kazancı (KK) kaçtır?',
    options: [
      'F = 80 N, KK = 2',
      'F = 40 N, KK = 4',
      'F = 160 N, KK = 1',
      'F = 20 N, KK = 8',
    ],
    correctIndex: 1,
    explanation:
      'F · R = P · r ⇒ F × 40 = 160 × 10 ⇒ F = 1600 / 40 = 40 N. Kuvvet kazancı KK = R / r = 40 / 10 = 4 olur.',
  },
  {
    id: 'wq-2',
    stem: 'Silindir yarıçapı r = 10 cm olan bir çıkrık kolu 5 tam tur döndürülüyor. Kovaya bağlı ip kaç metre sarılır? (π = 3 alınız.)',
    options: ['1,5 m', '3 m', '6 m', '15 m'],
    correctIndex: 1,
    explanation:
      '1 turdaki yükselme = 2 · π · r = 2 × 3 × 10 = 60 cm. 5 turda h = 5 × 60 = 300 cm = 3 m olur.',
  },
  {
    id: 'wq-3',
    stem: 'Bir öğrenci çıkrıktaki kovayı daha az kuvvet uygulayarak çekmek ve aynı tur sayısında daha fazla yükseltmek istiyor. Aşağıdakilerden hangisi bu amaca uygun bir çıkarımdır?',
    options: [
      'R büyütülmeli ve r küçültülmeli (ancak bu durumda yükselme azalır).',
      'Sadece silindir boyu (L) artırılmalıdır.',
      'R küçültülürse kuvvet azalır.',
      'İp kalınlığı artırılırsa işten kazanç sağlanır.',
    ],
    correctIndex: 0,
    explanation:
      'R artırıldığında kuvvet azalır ve yükselme değişmez. Ancak r küçültülürse kuvvet azalırken her turdaki yükselme (2πr) de azalır.',
  },
  {
    id: 'wq-4',
    stem: 'Aşağıdaki değişkenlerden hangisinin değiştirilmesi çıkrıkta kuvvet kazancını, uygulanan kuvveti ve yükün yükselme miktarını HİÇ etkilemez?',
    options: [
      'Kuvvet kolunun uzunluğu (R)',
      'Silindirin yarıçapı (r)',
      'Silindirin uzunluğu (L)',
      'Kuvvetin uygulanacağı tur sayısı (n)',
    ],
    correctIndex: 2,
    explanation:
      'Silindirin uzunluğu (L) yalnızca daha fazla ip sarmaya alan sağlar; kuvvet dengesi veya bir turdaki yükselme miktarı üzerinde etkisi yoktur.',
  },
  {
    id: 'wq-5',
    stem: 'Günlük yaşamda kullanılan aşağıdaki araçlardan hangisi çalışma ilkesi bakımından diğerlerinden farklıdır?',
    options: [
      'Otomobil direksiyonu',
      'El mikseri kolu',
      'Tornavida',
      'Ceviz kıracağı',
    ],
    correctIndex: 3,
    explanation:
      'Direksiyon, el mikseri kolu ve tornavida çıkrık ilkesiyle çalışır. Ceviz kıracağı ise yükün ortada olduğu bir kaldıraçtır.',
  },
  {
    id: 'wq-6',
    stem: 'Silindir yarıçapı r = 10 cm, kuvvet kolu R = 30 cm olan bir çıkrıkta kova 180 cm yukarı çıkarılmıştır. Çıkrık kolu kaç tam tur döndürülmüştür? (π = 3)',
    options: ['1 tur', '2 tur', '3 tur', '6 tur'],
    correctIndex: 2,
    explanation:
      '1 tam turda kova 2 · 3 · 10 = 60 cm yükselir. 180 cm yükselmesi için n = 180 / 60 = 3 tur döndürülmelidir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function WheelAxlePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: WheelAxlePageProps) {
  const [loadN, setLoadN] = useState(180);
  const [armR, setArmR] = useState(30); // cm
  const [drumR, setDrumR] = useState(10); // cm
  const [turns, setTurns] = useState(4);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-5');

  const forceN = (loadN * drumR) / armR;
  const gain = armR / drumR;
  const pi = 3;
  const oneTurnCm = 2 * pi * drumR;
  const riseCm = turns * oneTurnCm;
  const handlePathCm = turns * 2 * pi * armR;
  const workJ = (loadN * riseCm) / 100; // N * m = J

  // Visual radii in SVG
  const outerPx = 24 + (armR / 60) * 62;
  const innerPx = 14 + (drumR / 25) * 32;
  const cx = 195;
  const cy = 108;

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = WHEEL_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = WHEEL_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = WHEEL_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Çıkrık</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 5. Ünite: Basit Makineler · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Çıkrık
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Kuvvet kolu (R), silindir yarıçapı (r) ve tur sayısını (n) değiştirerek
            uygulanan kuvveti, kuvvet kazancını ve kovanın yükselme miktarını canlı
            kuyu çıkrığı şemasında incele (π = 3).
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

      <SimpleMachinesUnitNav active="wheel-axle" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Denge Bağıntısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            F · R = P · r
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Kuvvet Kazancı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            KK = R / r
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Yükün Yükselmesi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#0F2D59] dark:text-amber-400">
            h = n · 2πr
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Wheel & Axle Simulator */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Çıkrık Laboratuvarı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Eş merkezli iki silindirden oluşan çıkrıkta yarıçapları ve tur sayısını
            ayarlayarak kuvvet–yol dengesini gözlemle.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
          {/* SVG Diagram */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox="0 0 390 250"
              className="h-auto w-full max-w-[380px]"
              role="img"
              aria-label="Çıkrık kesit şeması"
            >
              {/* Outer orbit circle (crank path R) */}
              <circle
                cx={cx}
                cy={cy}
                r={outerPx}
                fill="none"
                stroke="#0F2D59"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              {/* Inner drum (radius r) */}
              <circle
                cx={cx}
                cy={cy}
                r={innerPx}
                fill="#ECFDF5"
                stroke="#047857"
                strokeWidth="3"
              />
              {/* Rope from drum left edge down to bucket */}
              <line
                x1={cx - innerPx}
                y1={cy}
                x2={cx - innerPx}
                y2={195}
                stroke="#047857"
                strokeWidth="3"
              />
              {/* Bucket (load P) */}
              <rect
                x={cx - innerPx - 24}
                y={195}
                width="48"
                height="38"
                rx="4"
                fill="#047857"
              />
              <text
                x={cx - innerPx}
                y={218}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#FFFFFF"
                fontFamily="monospace"
              >
                {loadN} N
              </text>

              {/* Radius r line (left) */}
              <line
                x1={cx}
                y1={cy}
                x2={cx - innerPx}
                y2={cy}
                stroke="#047857"
                strokeWidth="2"
              />
              <text
                x={cx - innerPx / 2}
                y={cy - 8}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#047857"
                fontFamily="monospace"
              >
                r={drumR}
              </text>

              {/* Radius R arm line (right) */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + outerPx}
                y2={cy}
                stroke="#0F2D59"
                strokeWidth="4"
              />
              <text
                x={cx + outerPx / 2 + 4}
                y={cy - 10}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0F2D59"
                fontFamily="monospace"
              >
                R = {armR} cm
              </text>

              {/* Force arrow F at handle tip */}
              <line
                x1={cx + outerPx}
                y1={cy}
                x2={cx + outerPx}
                y2={cy + 40}
                stroke="#0F2D59"
                strokeWidth="3"
              />
              <polygon
                points={`${cx + outerPx},${cy + 50} ${cx + outerPx - 6},${cy + 36} ${cx + outerPx + 6},${cy + 36}`}
                fill="#0F2D59"
              />
              <text
                x={cx + outerPx}
                y={cy + 66}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0F2D59"
                fontFamily="monospace"
              >
                F={forceN.toFixed(0)}N
              </text>

              {/* Center axle */}
              <circle cx={cx} cy={cy} r="5" fill="#334155" />
            </svg>
          </div>

          {/* Controls & Readouts */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="wa-load" className="font-semibold text-slate-800 dark:text-slate-200">
                    Yük Ağırlığı (P)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {loadN} N
                  </span>
                </div>
                <input
                  id="wa-load"
                  type="range"
                  min={60}
                  max={360}
                  step={30}
                  value={loadN}
                  onChange={(e) => setLoadN(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="wa-turns" className="font-semibold text-slate-800 dark:text-slate-200">
                    Tur Sayısı (n)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {turns} tur
                  </span>
                </div>
                <input
                  id="wa-turns"
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  value={turns}
                  onChange={(e) => setTurns(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="wa-arm" className="font-semibold text-slate-800 dark:text-slate-200">
                    Kuvvet Kolu (R)
                  </label>
                  <span className="font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    {armR} cm
                  </span>
                </div>
                <input
                  id="wa-arm"
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={armR}
                  onChange={(e) => setArmR(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#0F2D59]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="wa-drum" className="font-semibold text-slate-800 dark:text-slate-200">
                    Silindir Yarıçapı (r)
                  </label>
                  <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {drumR} cm
                  </span>
                </div>
                <input
                  id="wa-drum"
                  type="range"
                  min={5}
                  max={25}
                  step={5}
                  value={drumR}
                  onChange={(e) => setDrumR(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-800/70">
                <p className="text-[11px] font-medium text-emerald-900 dark:text-emerald-200">Kuvvet (F)</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                  {Number.isInteger(forceN) ? forceN : forceN.toFixed(1).replace('.', ',')} N
                </p>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 dark:border-blue-800/70">
                <p className="text-[11px] font-medium text-blue-900 dark:text-blue-200">Kuvvet Kazancı</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                  {Number.isInteger(gain) ? gain : gain.toFixed(2).replace('.', ',')}×
                </p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-800/70">
                <p className="text-[11px] font-medium text-amber-900 dark:text-amber-200">Yük Yükselmesi</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-amber-950 tabular-nums dark:text-amber-100">
                  {(riseCm / 100).toFixed(1).replace('.', ',')} m
                </p>
                <p className="font-mono text-[10px] text-amber-800 dark:text-amber-300">{riseCm} cm</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Yapılan İş</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-slate-900 tabular-nums dark:text-slate-100">
                  {workJ.toFixed(0)} J
                </p>
              </div>
            </div>

            <p className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <strong className="text-[#0F2D59] dark:text-amber-400">Yol ve İş Yorumu: </strong>
              Kuvvet kolu {turns} turda{' '}
              <strong className="font-mono">{(handlePathCm / 100).toFixed(1).replace('.', ',')} m</strong>{' '}
              yol alırken kova{' '}
              <strong className="font-mono">{(riseCm / 100).toFixed(1).replace('.', ',')} m</strong>{' '}
              yükseldi.{' '}
              {armR > drumR
                ? 'R > r olduğundan kuvvetten kazanç, yoldan kayıp vardır.'
                : armR === drumR
                  ? 'R = r olduğundan kuvvetten ve yoldan kazanç yoktur.'
                  : 'R < r olduğundan yoldan kazanç, kuvvetten kayıp vardır.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Variables Table & Everyday Examples */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[340px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Değişiklik</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Kuvvet (F)</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">KK</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Yükselme (h)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {VARIABLE_ROWS.map((row) => (
                <tr key={row.change}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">{row.change}</td>
                  <td className="px-3 py-3 text-slate-700 dark:text-slate-300">{row.force}</td>
                  <td className="px-3 py-3 font-semibold text-emerald-800 dark:text-emerald-300">{row.gain}</td>
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-400">{row.rise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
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

      {/* SECTION 3: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Çıkrık Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Kuvvet kolu, silindir yarıçapı ve boyunun etkilerini pekiştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{WHEEL_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {WHEEL_DRILLS.map((item) => {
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

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Çıkrık Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{WHEEL_QUIZ.length} yanıtlandı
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
          {WHEEL_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'gears-belts' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Dişliler ve Kasnaklar
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'compound-machines' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Bileşik Makineler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
