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

interface SimpleMachinesOverviewPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface MachinePreset {
  id: string;
  name: string;
  gain: number; // KK = P / F
  directionChange: string;
  tradeoffNote: string;
  example: string;
}

const MACHINE_PRESETS: MachinePreset[] = [
  {
    id: 'fixed-pulley',
    name: 'Sabit Makara',
    gain: 1,
    directionChange: 'Evet (yön değiştirir)',
    tradeoffNote: 'Kuvvetten ve yoldan kazanç yoktur; sadece kuvvetin yönü değişerek iş kolaylaşır.',
    example: 'Bayrak direği, kuyu makarası',
  },
  {
    id: 'movable-pulley',
    name: 'Hareketli Makara',
    gain: 2,
    directionChange: 'Hayır',
    tradeoffNote: 'Kuvvetten 2 kat kazanç sağlanır; ip yükün yükselme miktarının 2 katı kadar çekilir.',
    example: 'İnşaat vinç kancası',
  },
  {
    id: 'lever-3x',
    name: 'Kuvvet Kazançlı Kaldıraç',
    gain: 3,
    directionChange: 'Tipine göre değişir',
    tradeoffNote: 'Kuvvet kolu yük kolunun 3 katıdır; 3 kat küçük kuvvetle ama 3 kat uzun yolda iş yapılır.',
    example: 'El arabası, levye, ceviz kıracağı',
  },
  {
    id: 'inclined-4x',
    name: 'Eğik Düzlem (4× rampa)',
    gain: 4,
    directionChange: 'Evet (eğim boyunca)',
    tradeoffNote: 'Rampa boyu yüksekliğin 4 katı olduğu için kuvvet 4 kat azalır, yol 4 kat uzar.',
    example: 'Engelli rampası, yükleme rampası',
  },
  {
    id: 'tongs-half',
    name: 'Yoldan Kazançlı Kaldıraç',
    gain: 0.5,
    directionChange: 'Hayır',
    tradeoffNote: 'Kuvvetten 2 kat kayıp vardır (2 kat büyük kuvvet gerekir) fakat yoldan ve hızdan 2 kat kazanç sağlanır.',
    example: 'Maşa, cımbız, tenis raketi',
  },
];

const SUMMARY_TABLE = [
  {
    name: 'Sabit Makara',
    gainText: 'Yok (KK = 1)',
    direction: 'Değiştirir',
    advantage: 'Yön değiştirerek iş kolaylığı',
  },
  {
    name: 'Hareketli Makara',
    gainText: 'Var (KK = 2)',
    direction: 'Değiştirmez',
    advantage: 'Kuvvetten kazanç, yoldan kayıp',
  },
  {
    name: 'Palanga',
    gainText: 'Var (KK ≥ 2)',
    direction: 'Düzeneğe göre değişir',
    advantage: 'Yüksek kuvvet kazancı',
  },
  {
    name: 'Eğik Düzlem',
    gainText: 'Her zaman var (KK > 1)',
    direction: 'Değiştirir',
    advantage: 'Ağır yükü daha az kuvvetle çıkarma',
  },
  {
    name: 'Çıkrık',
    gainText: 'Genelde var (R > r)',
    direction: 'Dönme hareketi',
    advantage: 'Kuvvetten kazanç (R / r)',
  },
  {
    name: 'Kaldıraç',
    gainText: 'Türüne bağlı (<1, =1, >1)',
    direction: 'Tipine göre değişir',
    advantage: 'Kuvvetten veya yoldan kazanç',
  },
];

const EVERYDAY_CARDS = [
  {
    title: 'El Arabası & Ceviz Kıracağı',
    tag: 'Kuvvetten Kazanç',
    body: 'Yük ortada olduğu için kuvvet kolu her zaman yük kolundan uzundur; daha az kuvvetle ağır iş yapılır.',
  },
  {
    title: 'Maşa & Cımbız',
    tag: 'Yoldan / Hızdan Kazanç',
    body: 'Kuvvet ortada olduğundan daha fazla kuvvet uygulanır ancak uç kısım daha hızlı ve hassas hareket eder.',
  },
  {
    title: 'Bayrak Direği Makarası',
    tag: 'Yön Değiştirme',
    body: 'Kuvvetten kazanç sağlamaz; aşağı doğru çekerek bayrağı yukarı kaldırmayı mümkün kılar.',
  },
  {
    title: 'Engelli Rampası & Dağ Yolları',
    tag: 'Kuvvetten Kazanç',
    body: 'Yol uzatılır (yoldan kayıp), ancak eğim azaldığı için yükseğe çıkmak için gereken kuvvet düşer.',
  },
  {
    title: 'Kapı Kolu & Tornavida',
    tag: 'Kuvvetten Kazanç',
    body: 'Çıkrık mantığıyla kuvvet kolu (dış yarıçap) büyütüldüğünden az kuvvetle kolayca döndürme sağlanır.',
  },
  {
    title: 'Dişli Çarklar & Bisiklet',
    tag: 'Hız ve Yön Aktarımı',
    body: 'Bir eksendeki dönme hareketini ve yönünü başka bir eksene aktarır; vitesle kuvvet veya hız tercih edilir.',
  },
];

interface MachineDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MACHINE_DRILLS: MachineDrill[] = [
  {
    id: 'md-1',
    prompt: 'Sürtünmesiz bir basit makine işten kazanç sağlar mı?',
    options: ['Evet, her zaman', 'Hayır, asla sağlamaz', 'Yalnızca kaldıraçta'],
    correctIndex: 1,
    explanation: 'Basit makineler yalnızca iş yapma kolaylığı sağlar; yapılan iş (W = F · s) hiçbir zaman azalmaz.',
  },
  {
    id: 'md-2',
    prompt: 'Bir basit makinede kuvvetten 3 kat kazanç varsa yoldan ne olur?',
    options: ['3 kat kayıp olur', '3 kat kazanç olur', 'Yol değişmez'],
    correctIndex: 0,
    explanation: 'Kuvvet kazancı oranıyla yol kaybı oranı aynıdır: kuvvet 3 kat azalırsa yol 3 kat uzar.',
  },
  {
    id: 'md-3',
    prompt: 'Bir makinenin aynı anda hem kuvvetten hem yoldan kazanç sağlaması mümkün müdür?',
    options: ['Evet, palangada', 'Evet, eğik düzlemde', 'Hayır, imkânsızdır'],
    correctIndex: 2,
    explanation: 'Aynı anda ikisinden de kazanç olsaydı işten kazanç sağlanmış olurdu; bu enerjinin korunumuna aykırıdır.',
  },
  {
    id: 'md-4',
    prompt: 'Sabit makaranın temel avantajı aşağıdakilerden hangisidir?',
    options: ['Kuvvetten 2 kat kazanç', 'Kuvvetin yönünü değiştirme', 'Enerjiden tasarruf'],
    correctIndex: 1,
    explanation: 'Sabit makarada F = P olduğundan kuvvet kazancı yoktur; sadece aşağı çekerek yukarı kaldırma kolaylığı verir.',
  },
  {
    id: 'md-5',
    prompt: 'Kuvvet kazancı KK = 0,5 olan bir basit makine için hangisi doğrudur?',
    options: ['Kuvvetten kazanç vardır', 'Yoldan kazanç vardır', 'Yük ve kuvvet eşittir'],
    correctIndex: 1,
    explanation: 'KK < 1 ise F > P demektir; kuvvetten kayıp vardır ama yoldan ve hızdan kazanç sağlanır (ör. maşa).',
  },
  {
    id: 'md-6',
    prompt: 'Aynı yükü eğik düzlemle daha uzun bir rampa kullanarak 2 m yukarı çıkarırsak yapılan iş nasıl değişir?',
    options: ['Değişmez (sürtünmesiz)', 'Artar', 'Azalır'],
    correctIndex: 0,
    explanation: 'Sürtünme yoksa yapılan iş yalnızca P × h’ye bağlıdır; rampa uzadıkça kuvvet azalır ama çarpım sabit kalır.',
  },
];

interface MachineQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const MACHINE_QUIZ: MachineQuizQ[] = [
  {
    id: 'mq-1',
    stem: 'Sürtünmesiz bir basit makinede 240 N ağırlığındaki bir yük 60 N’luk kuvvetle 2 metre yukarı çıkarılıyor. Bu olayla ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Kuvvet kazancı 4’tür ve kuvvet 8 metre yol almıştır.',
      'Kuvvet kazancı 2’dir ve yapılan iş 240 J’dür.',
      'Yoldan 4 kat kazanç sağlanmıştır.',
      'İşten 4 kat tasarruf edilmiştir.',
    ],
    correctIndex: 0,
    explanation:
      'KK = P / F = 240 / 60 = 4. Kuvvetten 4 kat kazanç olduğu için yoldan 4 kat kayıp olur: s = 2 × 4 = 8 m. Yapılan iş 60 × 8 = 240 × 2 = 480 J’dür.',
  },
  {
    id: 'mq-2',
    stem: 'Basit makinelerle ilgili aşağıdaki ifadelerden hangisi her zaman doğrudur?',
    options: [
      'Kuvvetten kazanç sağlarlar.',
      'Kuvvetin yönünü değiştirirler.',
      'İşten ve enerjiden kazanç sağlamazlar.',
      'Yükün ağırlığını azaltırlar.',
    ],
    correctIndex: 2,
    explanation:
      'Bazı basit makineler kuvvetten, bazıları yoldan kazanç sağlar; bazıları yön değiştirir. Ancak hiçbir basit makine işten ve enerjiden kazanç sağlamaz.',
  },
  {
    id: 'mq-3',
    stem: 'Bir öğrenci 100 N’luk kutuyu sürtünmesiz ortamda ayrı ayrı sabit makara, hareketli makara ve eğik düzlem kullanarak 3 m yukarı çıkarıyor. Yapılan işler (W₁, W₂, W₃) arasındaki ilişki nedir?',
    options: [
      'W₁ > W₂ > W₃',
      'W₃ > W₂ > W₁',
      'W₁ = W₂ = W₃ = 300 J',
      'W₂ > W₁ > W₃',
    ],
    correctIndex: 2,
    explanation:
      'Sürtünmesiz sistemlerde basit makine türü değişse de aynı yük aynı yüksekliğe çıkarıldığında yapılan iş aynıdır: W = 100 N × 3 m = 300 J.',
  },
  {
    id: 'mq-4',
    stem: 'Günlük yaşamda kullanılan maşa, cımbız ve süpürge gibi araçlarda kuvvet kazancı 1’den küçüktür. Bu araçların tercih edilme nedeni aşağıdakilerden hangisidir?',
    options: [
      'Enerjiden kazanç sağlamaları',
      'Yoldan ve hızdan kazanç sağlayarak hassas iş kolaylığı vermeleri',
      'Yükün kütlesini sıfırlamaları',
      'Sürtünmeyi tamamen yok etmeleri',
    ],
    correctIndex: 1,
    explanation:
      'KK < 1 olan kaldıraçlarda daha fazla kuvvet uygulanır ancak yoldan ve hızdan kazanç elde edilir; bu da hızlı veya hassas kavrama sağlar.',
  },
  {
    id: 'mq-5',
    stem: 'Dağlara çıkarken yolların dik değil de virajlı ve uzun yapılmasının temel bilimsel nedeni nedir?',
    options: [
      'Yoldan kazanç sağlamak',
      'Yapılan işi azaltmak',
      'Yoldan kayıp vererek kuvvetten kazanç sağlamak',
      'Otomobilin kütlesini azaltmak',
    ],
    correctIndex: 2,
    explanation:
      'Virajlı yollar birer eğik düzlemdir. Yol uzatılarak (yoldan kayıp) eğim azaltılır; böylece araçların tepeye çıkmak için uygulaması gereken kuvvet küçülür.',
  },
  {
    id: 'mq-6',
    stem: 'Bir basit makineyle ilgili “Kuvvetin yalnızca yönünü değiştirerek iş yapma kolaylığı sağlar.” bilgisi veriliyor. Bu makine aşağıdakilerden hangisi olabilir?',
    options: [
      'Sabit makara',
      'Hareketli makara',
      'Eğik düzlem',
      'El arabası',
    ],
    correctIndex: 0,
    explanation:
      'Hareketli makara, eğik düzlem ve el arabası kuvvet kazancı sağlar. Sabit makara ise kuvvetin büyüklüğünü değiştirmez; yalnızca yönünü değiştirir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SimpleMachinesOverviewPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SimpleMachinesOverviewPageProps) {
  const [selectedId, setSelectedId] = useState('inclined-4x');
  const [loadN, setLoadN] = useState(240);
  const [heightM, setHeightM] = useState(2);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-5');
  const preset =
    MACHINE_PRESETS.find((m) => m.id === selectedId) ?? MACHINE_PRESETS[3];

  const forceN = loadN / preset.gain;
  const pullDistM = heightM * preset.gain;
  const workJ = loadN * heightM;

  const maxForce = Math.max(loadN, forceN, 1);
  const maxDist = Math.max(heightM, pullDistM, 1);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MACHINE_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = MACHINE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = MACHINE_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Basit Makinelerin Genel Avantajları</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 5. Ünite: Basit Makineler · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Basit Makinelerin Genel Avantajları
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Kuvvetten kazanç sağlandığında yoldan neden aynı oranda kayıp verildiğini,
            yapılan işin neden hiç değişmediğini etkileşimli simülatörde test ederek
            öğren.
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

      <SimpleMachinesUnitNav active="simple-machines-overview" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Kuvvet Kazancı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            KK = P / F
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel İlke</p>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            İşten Kazanç Yoktur
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Force Gain & Work Conservation Simulator */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Kuvvet–Yol ve İş Dengesi Simülatörü
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Sürtünmesiz ortamda bir basit makine seç; yükü ve yüksekliği değiştirerek
            kuvvet kazancı ile yol kaybının aynı anda nasıl değiştiğini gözlemle.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {MACHINE_PRESETS.map((m) => {
            const active = m.id === selectedId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {m.name} (KK = {m.gain.toString().replace('.', ',')})
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sm-load" className="font-semibold text-slate-800 dark:text-slate-200">
                  Yük Ağırlığı (P)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {loadN} N
                </span>
              </div>
              <input
                id="sm-load"
                type="range"
                min={100}
                max={600}
                step={20}
                value={loadN}
                onChange={(e) => setLoadN(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sm-height" className="font-semibold text-slate-800 dark:text-slate-200">
                  Çıkarılacak Yükseklik (h)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {heightM.toString().replace('.', ',')} m
                </span>
              </div>
              <input
                id="sm-height"
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={heightM}
                onChange={(e) => setHeightM(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F2D59]"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Force comparison */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Kuvvet Karşılaştırması</p>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 dark:text-slate-400">Yük Ağırlığı (P)</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {loadN} N
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-slate-500 transition-all duration-300"
                      style={{ width: `${(loadN / maxForce) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-emerald-900 dark:text-emerald-200">
                      Uygulanan Kuvvet (F)
                    </span>
                    <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                      {forceN.toFixed(0)} N
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900/40">
                    <div
                      className="h-full rounded-full bg-emerald-700 transition-all duration-300"
                      style={{ width: `${(forceN / maxForce) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                {preset.gain > 1
                  ? `Kuvvetten ${preset.gain} kat kazanç var (F < P).`
                  : preset.gain === 1
                    ? 'Kuvvetten kazanç yoktur (F = P).'
                    : `Kuvvetten ${Math.round(1 / preset.gain)} kat kayıp var (F > P).`}
              </p>
            </div>

            {/* Distance comparison */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Yol Karşılaştırması</p>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600 dark:text-slate-400">Yükün Aldığı Yol (h)</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {heightM.toString().replace('.', ',')} m
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-slate-500 transition-all duration-300"
                      style={{ width: `${(heightM / maxDist) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#0F2D59] dark:text-amber-400">
                      Kuvvetin Aldığı Yol (s)
                    </span>
                    <span className="font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {pullDistM.toString().replace('.', ',')} m
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-blue-100">
                    <div
                      className="h-full rounded-full bg-[#0F2D59] transition-all duration-300"
                      style={{ width: `${(pullDistM / maxDist) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                {preset.gain > 1
                  ? `Yoldan ${preset.gain} kat kayıp var (s > h).`
                  : preset.gain === 1
                    ? 'Yoldan kazanç veya kayıp yoktur (s = h).'
                    : `Yoldan ${Math.round(1 / preset.gain)} kat kazanç var (s < h).`}
              </p>
            </div>
          </div>

          {/* Work conservation proof */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 sm:grid-cols-3 sm:items-center dark:border-emerald-800/70">
            <div className="sm:col-span-2">
              <p className="text-xs font-bold text-emerald-950 dark:text-emerald-100">
                İşin Korunumu: Makine Değişse de Yapılan İş Sabittir!
              </p>
              <p className="mt-1 font-mono text-xs text-emerald-900 tabular-nums dark:text-emerald-200">
                Doğrudan kaldırma: P × h = {loadN} N × {heightM.toString().replace('.', ',')} m ={' '}
                <strong>{workJ} J</strong>
                <br />
                {preset.name} ile: F × s = {forceN.toFixed(0)} N ×{' '}
                {pullDistM.toString().replace('.', ',')} m = <strong>{workJ} J</strong>
              </p>
            </div>
            <div className="rounded-lg bg-white p-3 text-center border border-emerald-200 dark:bg-slate-900 dark:border-emerald-800/70">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Toplam Yapılan İş</p>
              <p className="font-mono text-xl font-extrabold text-emerald-800 tabular-nums dark:text-emerald-300">
                {workJ} J
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <strong className="text-[#0F2D59] dark:text-amber-400">{preset.name}: </strong>
            {preset.tradeoffNote} <em>Kuvvetin yönü:</em> {preset.directionChange}.{' '}
            <em>Örnek:</em> {preset.example}.
          </p>
        </div>
      </section>

      {/* SECTION 2: What Simple Machines DO and DO NOT provide + Table */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Basit Makineler Ne Sağlar, Ne Sağlamaz?
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          LGS sorularında en çok karşılaşılan doğru ve yanlış genellemeleri bir arada gör.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-800/70">
            <p className="font-display text-base font-bold text-emerald-950 dark:text-emerald-100">
              Sağlayabildiği Avantajlar
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-emerald-950 dark:text-emerald-100">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0 dark:text-emerald-400" />
                <span>
                  <strong>Kuvvetten kazanç:</strong> Ağır yükleri daha küçük kuvvetle kaldırma (yoldan kayıp).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0 dark:text-emerald-400" />
                <span>
                  <strong>Yoldan ve hızdan kazanç:</strong> Daha büyük kuvvetle hızlı/hassas hareket (ör. maşa).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0 dark:text-emerald-400" />
                <span>
                  <strong>Kuvvetin yönünü değiştirme:</strong> Yukarı kaldırılacak yükü aşağı çekerek taşıma.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0 dark:text-emerald-400" />
                <span>
                  <strong>İş yapma kolaylığı:</strong> Aynı işi daha rahat ve güvenli biçimde gerçekleştirme.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50/50 p-5 dark:border-red-800/70">
            <p className="font-display text-base font-bold text-red-950 dark:text-red-100">
              Asla Sağlayamadıkları (Sınav Tuzağı)
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-red-950 dark:text-red-100">
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-4 w-4 text-red-700 shrink-0 dark:text-red-400" />
                <span>
                  <strong>İşten kazanç sağlamaz:</strong> Sürtünmesiz ortamda yapılan iş her zaman sabittir.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-4 w-4 text-red-700 shrink-0 dark:text-red-400" />
                <span>
                  <strong>Enerjiden kazanç sağlamaz:</strong> Harcanan enerji sürtünme nedeniyle gerçek hayatta biraz daha fazla bile olabilir.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-4 w-4 text-red-700 shrink-0 dark:text-red-400" />
                <span>
                  <strong>Aynı anda hem kuvvetten hem yoldan kazanç vermez:</strong> Birinden kazanç varsa diğerinden aynı oranda kayıp olur.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-4 w-4 text-red-700 shrink-0 dark:text-red-400" />
                <span>
                  <strong>Yükün ağırlığını değiştirmez:</strong> Uygulanan kuvveti değiştirir, cismin kütlesini/ağırlığını değil.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[400px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Basit Makine</th>
                  <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Kuvvet Kazancı</th>
                  <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Yön</th>
                  <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Öne Çıkan Avantaj</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {SUMMARY_TABLE.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{row.name}</td>
                    <td className="px-3 py-2.5 font-mono text-emerald-800 dark:text-emerald-300">{row.gainText}</td>
                    <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">{row.direction}</td>
                    <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">{row.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
            {EVERYDAY_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">{card.tag}</p>
                <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Avantaj ve Tuzak Avı Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Kuvvet kazancı, yol kaybı ve işin korunumu kurallarını hızlıca kontrol et.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{MACHINE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {MACHINE_DRILLS.map((item) => {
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
              4. Basit Makinelerin Genel Avantajları Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{MACHINE_QUIZ.length} yanıtlandı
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
          {MACHINE_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'phase-changes' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Hal Değişimleri
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'pulleys' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Makaralar ve Palangalar
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
