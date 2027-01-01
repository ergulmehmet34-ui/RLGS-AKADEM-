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

interface CompoundMachinesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface StageOption {
  id: string;
  label: string;
  gain: number;
  note: string;
}

const STAGE_1_OPTIONS: StageOption[] = [
  { id: 'mov-pulley', label: 'Hareketli Makara', gain: 2, note: '2 taşıyıcı ip (KK = 2)' },
  { id: 'inclined-3', label: 'Eğik Düzlem', gain: 3, note: 'L / h = 3 (KK = 3)' },
  { id: 'lever-4', label: 'Kaldıraç', gain: 4, note: 'Kuvvet kolu = 4 × Yük kolu' },
  { id: 'fix-pulley', label: 'Sabit Makara', gain: 1, note: 'Yön değiştirir (KK = 1)' },
];

const STAGE_2_OPTIONS: StageOption[] = [
  { id: 'wheel-3', label: 'Çıkrık', gain: 3, note: 'R / r = 3 (KK = 3)' },
  { id: 'palanga-2', label: 'Palanga', gain: 2, note: '2 taşıyıcı ip (KK = 2)' },
  { id: 'lever-2', label: 'Kaldıraç', gain: 2, note: 'Kuvvet kolu = 2 × Yük kolu' },
  { id: 'inclined-4', label: 'Eğik Düzlem', gain: 4, note: 'L / h = 4 (KK = 4)' },
];

interface RealMachine {
  id: string;
  name: string;
  summary: string;
  parts: { machine: string; role: string }[];
}

const REAL_MACHINES: RealMachine[] = [
  {
    id: 'bike',
    name: 'Bisiklet',
    summary: 'Birden fazla basit makinenin uyum içinde çalıştığı en klasik günlük örnektir.',
    parts: [
      { machine: 'Kaldıraç', role: 'Fren kolları ve pedal ayakları' },
      { machine: 'Dişli ve Zincir (Kasnak)', role: 'Ön ve arka vites aktarımı' },
      { machine: 'Çıkrık', role: 'Pedal kolu ve direksiyon (gidon)' },
      { machine: 'Vida', role: 'Gövde ve sele sabitleme cıvataları' },
    ],
  },
  {
    id: 'wheelbarrow',
    name: 'El Arabası',
    summary: 'Taşıma yükünü küçültürken tekerlek sayesinde sürtünmeyi ve yönlendirmeyi kolaylaştırır.',
    parts: [
      { machine: 'Kaldıraç', role: 'Yükün ortada olduğu tutma kolları' },
      { machine: 'Çıkrık / Tekerlek', role: 'Ön tekerlek ve eksen mili' },
      { machine: 'Vida', role: 'Kasa ve çerçeve bağlantı cıvataları' },
    ],
  },
  {
    id: 'hand-drill',
    name: 'El Matkabı',
    summary: 'Kol kuvvetini dişli çarklarla hızlandırarak vida ucuna aktarır.',
    parts: [
      { machine: 'Çıkrık', role: 'Yan çevirme kolu' },
      { machine: 'Dişli Çarklar', role: 'Dönme yönü ve hız aktarımı' },
      { machine: 'Vida', role: 'Delik açan helezon matkap ucu' },
    ],
  },
  {
    id: 'crane',
    name: 'İnşaat Vinci',
    summary: 'Çok ağır yapı bloklarını büyük bir kuvvet kazancıyla yüksek katlara taşır.',
    parts: [
      { machine: 'Palanga (Makaralar)', role: 'Kancadaki çelik halat düzeneği' },
      { machine: 'Çıkrık', role: 'Halatın sarıldığı motorlu tambur' },
      { machine: 'Kaldıraç', role: 'Yükü ve denge ağırlığını tutan vinç kolu' },
    ],
  },
  {
    id: 'scissors',
    name: 'Makas / Bahçe Makası',
    summary: 'Kuvvet aktarımıyla keskin yüzeyleri birbirine bastırarak kesme işlemini kolaylaştırır.',
    parts: [
      { machine: 'Kaldıraç', role: 'Desteğin ortada olduğu iki kol' },
      { machine: 'Eğik Düzlem (Kama)', role: 'Keskinleştirilmiş bıçak ağızları' },
      { machine: 'Vida', role: 'İki kolu birleştiren merkez pim' },
    ],
  },
  {
    id: 'fishing-rod',
    name: 'Olta Takımı',
    summary: 'Misina sarmayı ve büyük kuvvetleri kontrollü yönetmeyi birleştirir.',
    parts: [
      { machine: 'Kaldıraç', role: 'Balığı çekerken esneyen olta kamışı' },
      { machine: 'Çıkrık', role: 'Misinayı saran çevirme kolu' },
      { machine: 'Dişli Çark', role: 'Makara gövdesindeki iç dişliler' },
      { machine: 'Sabit Makara', role: 'Kamış ucundaki misina kılavuzları' },
    ],
  },
];

interface CompoundDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const COMPOUND_DRILLS: CompoundDrill[] = [
  {
    id: 'cd-1',
    prompt: 'KK₁ = 2 ve KK₂ = 3 olan iki basit makine birbirine bağlanırsa toplam kuvvet kazancı kaç olur?',
    options: ['5', '6', '1,5'],
    correctIndex: 1,
    explanation: 'Bileşik makinelerde toplam kuvvet kazancı çarpılarak bulunur: KK = KK₁ × KK₂ = 2 × 3 = 6.',
  },
  {
    id: 'cd-2',
    prompt: 'Birden fazla basit makinenin birleşmesiyle oluşan bileşik makine işten kazanç sağlar mı?',
    options: ['Evet, her zaman', 'Hayır, sağlamaz', 'Sadece 3+ makinede'],
    correctIndex: 1,
    explanation: 'Hiçbir basit veya bileşik makine işten ya da enerjiden kazanç sağlamaz.',
  },
  {
    id: 'cd-3',
    prompt: 'Makasın keskin bıçak ağızları hangi basit makine ilkesine örnektir?',
    options: ['Sabit makara', 'Eğik düzlem', 'Çıkrık'],
    correctIndex: 1,
    explanation: 'Bıçak ve makas ağızları iki eğik düzlemin birleşiminden (kama) oluşur.',
  },
  {
    id: 'cd-4',
    prompt: 'Toplam kuvvet kazancı 8 olan sürtünmesiz bileşik makinede 1 m yük yükselirse kuvvetin aldığı yol kaç m olur?',
    options: ['8 m', '4 m', '1 m'],
    correctIndex: 0,
    explanation: 'Kuvvetten 8 kat kazanç varsa yoldan da 8 kat kayıp olur: s = 1 × 8 = 8 m.',
  },
  {
    id: 'cd-5',
    prompt: 'Bisiklette ön ve arka dişlileri birbirine bağlayan zincir hangi düzeneğe benzer?',
    options: ['Çapraz bağlı kasnak', 'Düz bağlı kasnak', 'Hareketli makara'],
    correctIndex: 1,
    explanation: 'Zincir iki dişliyi aynı yönde döndürdüğü için düz bağlı kasnak mantığıyla çalışır.',
  },
  {
    id: 'cd-6',
    prompt: 'Birleşik sistemde kuvvet kazancı 1 olan bir sabit makara eklenirse toplam kuvvet kazancı nasıl değişir?',
    options: ['1 artar', 'Değişmez', 'Yarıya iner'],
    correctIndex: 1,
    explanation: 'Çarpma işleminin etkisiz elemanı 1’dir (KK × 1 = KK); sadece kuvvetin yönü değişir.',
  },
];

interface CompoundQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const COMPOUND_QUIZ: CompoundQuizQ[] = [
  {
    id: 'cq-1',
    stem: 'Kuvvet kazancı 2 olan bir hareketli makara ile kuvvet kazancı 3 olan bir çıkrık birbirine bağlanarak bileşik makine oluşturuluyor. Sürtünmesiz bu sistemle 360 N ağırlığındaki yükü kaldırmak için en az kaç N kuvvet gerekir?',
    options: ['60 N', '72 N', '120 N', '180 N'],
    correctIndex: 0,
    explanation:
      'KK_toplam = KK₁ × KK₂ = 2 × 3 = 6. Uygulanan kuvvet F = P / KK = 360 / 6 = 60 N olur.',
  },
  {
    id: 'cq-2',
    stem: 'Boyu 6 m, yüksekliği 2 m olan eğik düzlem ile kuvvet kolu 4 br, yük kolu 2 br olan kaldıraç birlikte kullanılıyor. 180 N yükü dengelemek için gereken kuvvet kaç N’dur? (Sürtünme önemsizdir.)',
    options: ['30 N', '36 N', '45 N', '90 N'],
    correctIndex: 0,
    explanation:
      'Eğik düzlem KK₁ = 6 / 2 = 3. Kaldıraç KK₂ = 4 / 2 = 2. Toplam KK = 3 × 2 = 6 ⇒ F = 180 / 6 = 30 N.',
  },
  {
    id: 'cq-3',
    stem: 'Bileşik makinelerle ilgili aşağıdaki yargılardan hangisi kesinlikle doğrudur?',
    options: [
      'İki basit makine birleştiğinde yapılan iş yarıya iner.',
      'Kuvvetten kazanç arttıkça aynı oranda yoldan kayıp artar.',
      'Sürtünmesiz bileşik makineler enerjiden tasarruf sağlar.',
      'İçindeki her basit makine mutlaka kuvvetten kazanç sağlamalıdır.',
    ],
    correctIndex: 1,
    explanation:
      'Kuvvet kazancı çarpılsa da işten ve enerjiden kazanç yoktur; toplam kuvvet kazancı kadar yoldan kayıp vardır.',
  },
  {
    id: 'cq-4',
    stem: 'Bir öğrencinin incelediği makasta kollar, ortadaki bağlantı pimi ve keskin bıçak ağızları yer alıyor. Bu üç bölüm sırasıyla hangi basit makineleri temsil eder?',
    options: [
      'Kaldıraç – Vida – Eğik düzlem',
      'Çıkrık – Sabit makara – Kaldıraç',
      'Dişli çark – Eğik düzlem – Palanga',
      'Hareketli makara – Vida – Çıkrık',
    ],
    correctIndex: 0,
    explanation:
      'Makas kolları kaldıraç, iki kolu bağlayan merkez pim vida, keskin bıçak kenarları ise eğik düzlem (kama) ilkesiyle çalışır.',
  },
  {
    id: 'cq-5',
    stem: 'İki basit makineden oluşan sürtünmesiz bir bileşik sistemde 320 N ağırlığındaki yük 40 N kuvvetle dengelenmektedir. Birinci makinenin kuvvet kazancı 4 olduğuna göre ikinci makinenin kuvvet kazancı kaçtır?',
    options: ['2', '4', '8', '12'],
    correctIndex: 0,
    explanation:
      'Toplam KK = 320 / 40 = 8. KK₁ × KK₂ = 8 ⇒ 4 × KK₂ = 8 ⇒ KK₂ = 2 olur.',
  },
  {
    id: 'cq-6',
    stem: 'Günlük yaşamda kullanılan bisiklette aşağıdaki basit makine düzeneklerinden hangisi doğrudan yer alır?',
    options: [
      'Palanga sistemi',
      'Dişli çark ve zincir aktarımı',
      'Hareketli makara bloğu',
      'Kuyu çıkrığı kovası',
    ],
    correctIndex: 1,
    explanation:
      'Bisiklet pedalları, frenleri (kaldıraç), gidonu (çıkrık) ve ön–arka dişli çark ile zincir aktarımından oluşan bir bileşik makinedir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function CompoundMachinesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: CompoundMachinesPageProps) {
  const [stage1Id, setStage1Id] = useState('mov-pulley');
  const [stage2Id, setStage2Id] = useState('wheel-3');
  const [loadN, setLoadN] = useState(360);
  const [selectedRealId, setSelectedRealId] = useState('bike');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-5');
  const stage1 =
    STAGE_1_OPTIONS.find((o) => o.id === stage1Id) ?? STAGE_1_OPTIONS[0];
  const stage2 =
    STAGE_2_OPTIONS.find((o) => o.id === stage2Id) ?? STAGE_2_OPTIONS[0];

  const afterStage1N = loadN / stage1.gain;
  const totalGain = stage1.gain * stage2.gain;
  const finalForceN = loadN / totalGain;

  const selectedReal =
    REAL_MACHINES.find((m) => m.id === selectedRealId) ?? REAL_MACHINES[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = COMPOUND_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = COMPOUND_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = COMPOUND_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Bileşik Makineler</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 5. Ünite: Basit Makineler · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Bileşik Makineler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            İki basit makineyi birleştirerek toplam kuvvet kazancının neden çarpıldığını
            hesapla; bisiklet, makas, vinç ve el arabası gibi günlük araçların içindeki
            basit makineleri keşfet.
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

      <SimpleMachinesUnitNav active="compound-machines" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Toplam Kuvvet Kazancı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            KK = KK₁ × KK₂
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Altın Kural</p>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            İşten Kazanç Yoktur
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Yol Kaybı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#0F2D59] dark:text-amber-400">
            s = h × KK_toplam
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Compound Machine Builder */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Bileşik Makine Tasarlayıcı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            İki farklı basit makineyi arka arkaya bağlayarak toplam kuvvet kazancını ve
            gereken son kuvveti (F) canlı hesapla.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setStage1Id('mov-pulley');
              setStage2Id('wheel-3');
              setLoadN(360);
            }}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Hareketli Makara + Çıkrık (KK = 6)
          </button>
          <button
            type="button"
            onClick={() => {
              setStage1Id('inclined-3');
              setStage2Id('lever-2');
              setLoadN(180);
            }}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Eğik Düzlem + Kaldıraç (KK = 6)
          </button>
          <button
            type="button"
            onClick={() => {
              setStage1Id('lever-4');
              setStage2Id('inclined-4');
              setLoadN(480);
            }}
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Kaldıraç + Eğik Düzlem (KK = 16)
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 md:grid-cols-3 dark:border-slate-800 dark:bg-slate-950">
            <div>
              <label htmlFor="cm-s1" className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                1. Basit Makine
              </label>
              <select
                id="cm-s1"
                value={stage1Id}
                onChange={(e) => setStage1Id(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {STAGE_1_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label} (KK₁ = {o.gain})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cm-s2" className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                2. Basit Makine
              </label>
              <select
                id="cm-s2"
                value={stage2Id}
                onChange={(e) => setStage2Id(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {STAGE_2_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label} (KK₂ = {o.gain})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="cm-load" className="font-semibold text-slate-800 dark:text-slate-200">
                  Yük Ağırlığı (P)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {loadN} N
                </span>
              </div>
              <input
                id="cm-load"
                type="range"
                min={120}
                max={720}
                step={60}
                value={loadN}
                onChange={(e) => setLoadN(Number(e.target.value))}
                className="mt-2.5 w-full accent-emerald-700"
              />
            </div>
          </div>

          {/* Stage Flow Chain */}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4 md:items-stretch">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/70">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Başlangıç Yükü</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900 tabular-nums dark:text-slate-100">
                {loadN} N
              </p>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">Yükselme: 1 m</p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-center dark:border-emerald-800/70">
              <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                1. {stage1.label} (÷ {stage1.gain})
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                {Number.isInteger(afterStage1N)
                  ? afterStage1N
                  : afterStage1N.toFixed(1).replace('.', ',')}{' '}
                N
              </p>
              <p className="mt-1 text-[11px] text-emerald-900 dark:text-emerald-200">{stage1.note}</p>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-center dark:border-blue-800/70">
              <p className="text-[11px] font-semibold text-blue-800 dark:text-blue-300">
                2. {stage2.label} (÷ {stage2.gain})
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                {Number.isInteger(finalForceN)
                  ? finalForceN
                  : finalForceN.toFixed(1).replace('.', ',')}{' '}
                N
              </p>
              <p className="mt-1 text-[11px] text-blue-900 dark:text-blue-200">{stage2.note}</p>
            </div>

            <div className="rounded-xl border border-[#0F2D59] bg-[#0F2D59] p-4 text-center text-white">
              <p className="text-[11px] font-semibold text-blue-100">
                Toplam Kuvvet Kazancı
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                {totalGain}×
              </p>
              <p className="mt-1 font-mono text-[11px] text-blue-100">
                {stage1.gain} × {stage2.gain} = {totalGain}
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            <strong className="text-[#0F2D59] dark:text-amber-400">Yol ve İş Özeti: </strong>
            Yükü 1 m yukarı çıkarmak için kuvvetin aldığı yol{' '}
            <strong className="font-mono">{totalGain} m</strong> olur. Sürtünmesiz
            ortamda yapılan iş değişmez:{' '}
            <strong className="font-mono">
              {loadN} N × 1 m = {loadN} J
            </strong>
            .
          </p>
        </div>
      </section>

      {/* SECTION 2: Real-world Compound Machine Analyzer */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Günlük Yaşamdan Bileşik Makine Çözümleyici
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Bir aracı seçerek içinde bir arada çalışan basit makineleri incele.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {REAL_MACHINES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedRealId(m.id)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                selectedRealId === m.id
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {selectedReal.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{selectedReal.summary}</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {selectedReal.parts.map((part) => (
              <div
                key={part.machine}
                className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/30"
              >
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200">{part.machine}</p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {part.role}
                </p>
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
              3. Hızlı Bileşik Makine Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Kuvvet kazançlarının çarpımı ve araçlardaki basit makineleri pekiştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{COMPOUND_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {COMPOUND_DRILLS.map((item) => {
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
              4. Bileşik Makineler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{COMPOUND_QUIZ.length} yanıtlandı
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
          {COMPOUND_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'wheel-axle' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Çıkrık
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams', mode: 'fen-bilimleri' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Fen Bilimleri Branş Denemesine Geç
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
