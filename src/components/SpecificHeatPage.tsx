import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import MatterUnitNav from './MatterUnitNav';

interface SpecificHeatPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface Substance {
  id: string;
  name: string;
  c: number; // J / (g · °C)
  barColor: string;
  comment: string;
}

const SUBSTANCES: Substance[] = [
  { id: 'water', name: 'Su', c: 4.18, barColor: '#1D4ED8', comment: 'Çok geç ısınır, geç soğur' },
  { id: 'alcohol', name: 'Alkol', c: 2.46, barColor: '#0EA5E9', comment: 'Suya göre hızlı ısınır' },
  { id: 'oil', name: 'Zeytinyağı', c: 1.97, barColor: '#D97706', comment: 'Suyun yaklaşık iki katı hızla ısınır' },
  { id: 'aluminum', name: 'Alüminyum', c: 0.90, barColor: '#64748B', comment: 'Hızlı ısınır' },
  { id: 'iron', name: 'Demir', c: 0.45, barColor: '#475569', comment: 'Çok hızlı ısınır' },
  { id: 'copper', name: 'Bakır', c: 0.39, barColor: '#B45309', comment: 'Suya göre ~10 kat hızlı ısınır' },
  { id: 'lead', name: 'Kurşun', c: 0.13, barColor: '#334155', comment: 'En çabuk ısınıp soğuyan metal' },
];

const EVERYDAY_EXAMPLES = [
  {
    title: 'Denizlerin ve Karaların Isınması',
    body: 'Suyun öz ısısı kumdan büyüktür. Gündüz kum çabuk ısınır, deniz serin kalır; gece ise kum çabuk soğurken deniz daha sıcak kalır.',
  },
  {
    title: 'Araç Radyatörü & Termofor',
    body: 'Öz ısısı çok yüksek olan su birim kütlede fazla ısı depolar ve geç soğur. Bu nedenle soğutma ve ısıtma sistemlerinde tercih edilir.',
  },
  {
    title: 'Metal Tencere ve Tavalar',
    body: 'Bakır ve alüminyum gibi metallerin öz ısısı düşüktür; ocaktan aldığı ısıyı hızla yemeğe aktarır, çabuk ısınır.',
  },
  {
    title: 'Kıyı Kentlerinde Ilıman İklim',
    body: 'Denizler gün ve yıl içindeki sıcaklık farkını dengeler; karasal kentlere göre gece–gündüz sıcaklık değişimi daha az olur.',
  },
];

interface HeatDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const HEAT_DRILLS: HeatDrill[] = [
  {
    id: 'hd-1',
    prompt: 'Öz ısısı büyük olan bir madde için aşağıdakilerden hangisi doğrudur?',
    options: ['Çabuk ısınır, çabuk soğur', 'Geç ısınır, geç soğur', 'Hiç ısınmaz'],
    correctIndex: 1,
    explanation: 'Öz ısı arttıkça 1 °C sıcaklık değişimi için gereken ısı artar; madde geç ısınıp geç soğur.',
  },
  {
    id: 'hd-2',
    prompt: 'Özdeş ısıtıcılarla eşit kütleli su ve zeytinyağı aynı süre ısıtıldığında hangisinin sıcaklığı daha çok artar?',
    options: ['Zeytinyağı', 'Su', 'İkisi de eşit artar'],
    correctIndex: 0,
    explanation: 'Zeytinyağının öz ısısı (1,97) sudan (4,18) küçük olduğu için sıcaklığı daha fazla artar.',
  },
  {
    id: 'hd-3',
    prompt: '100 g su ve 200 g suya eşit miktarda ısı verildiğinde hangi kabın sıcaklık artışı daha fazladır?',
    options: ['200 g su', 'İkisi eşit', '100 g su'],
    correctIndex: 2,
    explanation: 'Aynı madde ve eşit ısıda kütlesi küçük olan (100 g) 2 kat fazla sıcaklık artışı gösterir.',
  },
  {
    id: 'hd-4',
    prompt: 'Eşit kütleli su ve zeytinyağını özdeş ısıtıcılarla ısıttığımız deneyde bağımsız değişken nedir?',
    options: ['Maddenin kütlesi', 'Maddenin cinsi (öz ısı)', 'Verilen ısı miktarı'],
    correctIndex: 1,
    explanation: 'Deneyde araştırmacının bilerek farklı tuttuğu değişken (maddenin cinsi / öz ısı) bağımsız değişkendir.',
  },
  {
    id: 'hd-5',
    prompt: 'Öz ısı bir maddenin ayırt edici özelliği midir?',
    options: ['Evet, madde miktarına bağlı değildir', 'Hayır, kütleye göre değişir', 'Yalnızca gazlarda geçerlidir'],
    correctIndex: 0,
    explanation: 'Öz ısı saf maddeler için ayırt edici bir özelliktir; 1 g suyun da 1000 g suyun da öz ısısı aynıdır.',
  },
  {
    id: 'hd-6',
    prompt: 'Eşit kütleli demir (0,45) ve bakır (0,39) aynı ilk sıcaklıktan 80 °C’ye ısıtılıyor. Hangisi daha fazla ısı almıştır?',
    options: ['Bakır', 'İkisi eşit', 'Demir'],
    correctIndex: 2,
    explanation: 'Eşit kütle ve aynı sıcaklık artışında öz ısısı büyük olan (demir) daha fazla ısı alır.',
  },
];

interface SpecificHeatQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const SPECIFIC_HEAT_QUIZ: SpecificHeatQuizQ[] = [
  {
    id: 'shq-1',
    stem: 'Özdeş ısıtıcılarla aynı süre ısıtılan eşit kütleli K (c = 0,45), L (c = 1,97) ve M (c = 4,18) maddelerinin son sıcaklıkları arasındaki ilişki hangisidir? (İlk sıcaklıkları eşittir.)',
    options: [
      'M > L > K',
      'K > L > M',
      'K = L = M',
      'L > K > M',
    ],
    correctIndex: 1,
    explanation:
      'Eşit kütle ve eşit ısıda öz ısısı en küçük olan madde (K) en fazla sıcaklık artışını gösterir: K > L > M.',
  },
  {
    id: 'shq-2',
    stem: 'İlk sıcaklıkları 20 °C olan eşit kütleli su (c = 4,18) ve alkol (c = 2,46) özdeş ısıtıcılarla 60 °C’ye kadar ısıtılıyor. Bu olayla ilgili hangisi doğrudur?',
    options: [
      'Alkol daha fazla ısı almıştır.',
      'Su daha fazla ısı almıştır.',
      'İkisi de eşit miktarda ısı almıştır.',
      'İkisinin de öz ısısı artmıştır.',
    ],
    correctIndex: 1,
    explanation:
      'Q = m · c · ΔT bağıntısına göre m ve ΔT eşitken öz ısısı büyük olan su daha fazla ısı enerjisi gerektirir.',
  },
  {
    id: 'shq-3',
    stem: 'Aynı ilk sıcaklıktaki 100 g su ve 300 g suya eşit miktarda ısı veriliyor. 100 g suyun sıcaklık artışı 12 °C olduğuna göre 300 g suyun sıcaklık artışı kaç °C olur?',
    options: ['4 °C', '12 °C', '24 °C', '36 °C'],
    correctIndex: 0,
    explanation:
      'Aynı madde ve eşit ısıda kütle ile sıcaklık artışı ters orantılıdır. Kütle 3 katına çıktığından ΔT = 12 ÷ 3 = 4 °C olur.',
  },
  {
    id: 'shq-4',
    stem: '“Sıcak su torbalarında ve otomobil radyatörlerinde neden su tercih edilir?” sorusunun en doğru bilimsel yanıtı hangisidir?',
    options: [
      'Suyun öz ısısı düşük olduğu için çabuk soğur.',
      'Suyun öz ısısı yüksek olduğu için birim kütlede çok ısı depolar ve geç soğur.',
      'Su yalnızca 100 °C’de ısındığı için.',
      'Su kütlesi değişmeyen tek madde olduğu için.',
    ],
    correctIndex: 1,
    explanation:
      'Yüksek öz ısı sayesinde su büyük miktarda ısı alıp verebilir ve sıcaklığı yavaş değişir.',
  },
  {
    id: 'shq-5',
    stem: 'Bir öğrenci eşit kütleli zeytinyağı ve suyu özdeş beherlere koyup özdeş ısıtıcılarla 5 dakika ısıtıyor ve sıcaklık artışlarını ölçüyor. Bu deneyin bağımlı değişkeni nedir?',
    options: [
      'Sıvıların cinsi (öz ısı)',
      'Sıvıların kütlesi',
      'Isıtma süresi',
      'Sıcaklık artışı (ΔT)',
    ],
    correctIndex: 3,
    explanation:
      'Deneyde değiştirilen (bağımsız) değişken sıvının cinsidir; bunun sonucunda gözlenen/ölçülen (bağımlı) değişken sıcaklık artışıdır.',
  },
  {
    id: 'shq-6',
    stem: 'Güneşli bir yaz günü sahildeki kumun ayağımızı yakarken deniz suyunun daha serin olmasının temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Kumun öz ısısının sudan küçük olması nedeniyle daha hızlı ısınması',
      'Deniz suyuna güneş ışığının hiç ulaşmaması',
      'Kumun kütlesinin denizden fazla olması',
      'Deniz suyunun öz ısısının sıfır olması',
    ],
    correctIndex: 0,
    explanation:
      'Kumun öz ısısı sudan çok daha küçük olduğu için aynı güneş enerjisiyle kum suya göre çok daha fazla ısınır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SpecificHeatPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SpecificHeatPageProps) {
  const [subAId, setSubAId] = useState('water');
  const [subBId, setSubBId] = useState('oil');
  const [massA, setMassA] = useState(200);
  const [massB, setMassB] = useState(200);
  const [heatJ, setHeatJ] = useState(8000);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');
  const subA = SUBSTANCES.find((s) => s.id === subAId) ?? SUBSTANCES[0];
  const subB = SUBSTANCES.find((s) => s.id === subBId) ?? SUBSTANCES[2];

  const dtA = heatJ / (massA * subA.c);
  const dtB = heatJ / (massB * subB.c);
  const maxDt = Math.max(dtA, dtB, 10);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = HEAT_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = SPECIFIC_HEAT_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = SPECIFIC_HEAT_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const applyPreset = (a: string, b: string, mA: number, mB: number, q: number) => {
    setSubAId(a);
    setSubBId(b);
    setMassA(mA);
    setMassB(mB);
    setHeatJ(q);
  };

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
        <span className="text-slate-900 dark:text-slate-100">Öz Isı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Öz Isı ve Sıcaklık Değişimi
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Farklı maddelere eşit ısı verdiğinde hangisinin daha çabuk ısındığını
            etkileşimli laboratuvarda dene; kütle, öz ısı ve sıcaklık artışı ilişkisini
            günlük hayat örnekleriyle kavra.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-4')}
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

      <MatterUnitNav active="specific-heat" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Bağıntı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            Q = m · c · ΔT
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Suyun Öz Isısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            4,18 J / (g · °C)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Comparison Lab */}
      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Etkileşimli Isıtma Karşılaştırma Laboratuvarı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              İki kabın maddesini, kütlesini ve verilen ısıyı seçerek sıcaklık artışlarını
              (ΔT) canlı karşılaştır.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('water', 'oil', 200, 200, 8000)}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Eşit Kütle: Su vs Zeytinyağı
          </button>
          <button
            type="button"
            onClick={() => applyPreset('water', 'copper', 200, 200, 8000)}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Eşit Kütle: Su vs Bakır
          </button>
          <button
            type="button"
            onClick={() => applyPreset('water', 'water', 100, 300, 8000)}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Farklı Kütle: 100 g vs 300 g Su
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Heat Slider */}
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="heat-slider" className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Her İki Kaba Verilen Isı Enerjisi (Q)
              </label>
              <span className="font-mono text-sm font-bold text-amber-800 tabular-nums dark:text-amber-300">
                {heatJ.toLocaleString('tr-TR')} J
              </span>
            </div>
            <input
              id="heat-slider"
              type="range"
              min={1000}
              max={20000}
              step={500}
              value={heatJ}
              onChange={(e) => setHeatJ(Number(e.target.value))}
              className="mt-2 w-full accent-amber-600"
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Substance A */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="sub-a" className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  1. Kap Maddesi
                </label>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  c = {subA.c.toFixed(2).replace('.', ',')} J/g°C
                </span>
              </div>
              <select
                id="sub-a"
                value={subAId}
                onChange={(e) => setSubAId(e.target.value)}
                className="mt-2 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {SUBSTANCES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.c.toFixed(2).replace('.', ',')} J/g°C)
                  </option>
                ))}
              </select>

              <div className="mt-3 flex items-center justify-between text-xs">
                <label htmlFor="mass-a" className="text-slate-600 dark:text-slate-400">
                  Kütle (m₁)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {massA} g
                </span>
              </div>
              <input
                id="mass-a"
                type="range"
                min={50}
                max={500}
                step={50}
                value={massA}
                onChange={(e) => setMassA(Number(e.target.value))}
                className="mt-1.5 w-full accent-blue-700"
              />

              <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50/60 p-3 dark:bg-blue-950/30">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-blue-900 dark:text-blue-200">
                    Sıcaklık Artışı (ΔT₁)
                  </span>
                  <span className="font-mono text-xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                    +{dtA.toFixed(1).replace('.', ',')} °C
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-blue-100">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (dtA / maxDt) * 100)}%`,
                      backgroundColor: '#1D4ED8',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Substance B */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="sub-b" className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  2. Kap Maddesi
                </label>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  c = {subB.c.toFixed(2).replace('.', ',')} J/g°C
                </span>
              </div>
              <select
                id="sub-b"
                value={subBId}
                onChange={(e) => setSubBId(e.target.value)}
                className="mt-2 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {SUBSTANCES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.c.toFixed(2).replace('.', ',')} J/g°C)
                  </option>
                ))}
              </select>

              <div className="mt-3 flex items-center justify-between text-xs">
                <label htmlFor="mass-b" className="text-slate-600 dark:text-slate-400">
                  Kütle (m₂)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {massB} g
                </span>
              </div>
              <input
                id="mass-b"
                type="range"
                min={50}
                max={500}
                step={50}
                value={massB}
                onChange={(e) => setMassB(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700"
              />

              <div className="mt-4 rounded-lg border border-emerald-100 bg-emerald-50/60 p-3 dark:bg-emerald-950/30">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-emerald-900 dark:text-emerald-200">
                    Sıcaklık Artışı (ΔT₂)
                  </span>
                  <span className="font-mono text-xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                    +{dtB.toFixed(1).replace('.', ',')} °C
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900/40">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (dtB / maxDt) * 100)}%`,
                      backgroundColor: '#047857',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            <strong className="text-[#0F2D59] dark:text-amber-400">Sonuç Yorumu: </strong>
            {Math.abs(dtA - dtB) < 0.05
              ? 'İki kapta sıcaklık artışı eşit gerçekleşti.'
              : dtA > dtB
                ? `1. kaptaki ${subA.name} daha fazla ısındı (ΔT oranı: ${(dtA / dtB).toFixed(1).replace('.', ',')} kat).`
                : `2. kaptaki ${subB.name} daha fazla ısındı (ΔT oranı: ${(dtB / dtA).toFixed(1).replace('.', ',')} kat).`}
          </p>
        </div>
      </section>

      {/* SECTION 2: Specific Heat Table & Everyday Life */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[360px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Madde</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">
                  Öz Isı (J / g·°C)
                </th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Özellik</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SUBSTANCES.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{s.name}</td>
                  <td className="px-4 py-2.5 font-mono font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {s.c.toFixed(2).replace('.', ',')}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">{s.comment}</td>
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
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {ex.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {ex.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Öz Isı ve Değişken Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Isınma hızı, kütle etkisi ve deney değişkenlerini pekiştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{HEAT_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {HEAT_DRILLS.map((item) => {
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
              4. Öz Isı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{SPECIFIC_HEAT_QUIZ.length} yanıtlandı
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
          {SPECIFIC_HEAT_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'acids-bases' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Asitler ve Bazlar
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'phase-changes' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Hal Değişimleri
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
