import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DnaStructureReplicationPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type Base = 'A' | 'T' | 'G' | 'C';

const BASE_ORDER: Base[] = ['A', 'T', 'G', 'C'];

const COMPLEMENT: Record<Base, Base> = {
  A: 'T',
  T: 'A',
  G: 'C',
  C: 'G',
};

const BASE_META: Record<
  Base,
  { name: string; color: string; bg: string; border: string; bonds: 2 | 3 }
> = {
  A: {
    name: 'Adenin',
    color: '#1D4ED8',
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    bonds: 2,
  },
  T: {
    name: 'Timin',
    color: '#B45309',
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    bonds: 2,
  },
  G: {
    name: 'Guanin',
    color: '#047857',
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    bonds: 3,
  },
  C: {
    name: 'Sitozin',
    color: '#6D28D9',
    bg: 'bg-violet-50',
    border: 'border-violet-300',
    bonds: 3,
  },
};

const HIERARCHY = [
  {
    code: 'K',
    name: 'Kromozom',
    size: 'En Büyük',
    desc: 'DNA’nın özel protein kılıfla sarılarak yoğunlaşmış hâlidir. Sağlıklı bir insanın vücut hücresinde 46 kromozom bulunur.',
    note: 'Kromozom sayısı canlının gelişmişliğini belirlemez (Moli balığı 46, eğrelti otu 500).',
  },
  {
    code: 'D',
    name: 'DNA',
    size: '2. Sıra',
    desc: 'Hücrenin yönetici molekülüdür; çift zincirli sarmal yapıdadır ve tüm kalıtsal bilgileri taşır.',
    note: 'Gelişmiş hücrelerde çekirdekte, bakterilerde sitoplazmada bulunur.',
  },
  {
    code: 'G',
    name: 'Gen',
    size: 'Görev Birimi',
    desc: 'DNA üzerinde belirli bir karakteri (göz rengi, kan grubu, saç şekli) kontrol eden bölümdür.',
    note: 'Bir DNA üzerinde binlerce gen bulunur.',
  },
  {
    code: 'N',
    name: 'Nükleotid',
    size: 'Yapı Birimi',
    desc: 'Fosfat + Deoksiriboz Şekeri + Organik Baz’dan oluşan en küçük yapı birimidir.',
    note: 'Nükleotidler yapısındaki organik baza göre adlandırılır (Adenin nükleotidi vb.).',
  },
];

const REPLICATION_STEPS = [
  {
    step: 1,
    title: 'Bütün Çift Sarmal DNA',
    summary:
      'Hücre bölünmesi öncesinde çekirdekte bulunan çift zincirli DNA molekülü eşlenmeye hazırlanır.',
    cytoplasm: 'Yüksek (serbest nükleotid bol)',
    nucleus: 'Sabit (1 DNA)',
  },
  {
    step: 2,
    title: 'Fermuar Açılır (Hidrojen Bağları Kopar)',
    summary:
      'Özel enzimler yardımıyla iki zincir arasındaki zayıf hidrojen bağları kopar ve DNA bir fermuar gibi açılır.',
    cytoplasm: 'Yüksek',
    nucleus: 'İki zincir birbirinden ayrıldı',
  },
  {
    step: 3,
    title: 'Serbest Nükleotidler Çekirdeğe Girer',
    summary:
      'Sitoplazmada serbest hâlde bulunan nükleotidler çekirdeğin içine girerek açıkta kalan bazlara yönelir.',
    cytoplasm: 'Azalıyor ↓',
    nucleus: 'Artıyor ↑',
  },
  {
    step: 4,
    title: 'Tamamlayıcı Zincirler Oluşur',
    summary:
      'Adenin karşısına Timin, Guanin karşısına Sitozin yerleşir; her iki eski zincirin karşısına yeni birer zincir sentezlenir.',
    cytoplasm: 'Düşük',
    nucleus: 'Yeni bağlar kuruluyor',
  },
  {
    step: 5,
    title: 'İki Özdeş DNA (Yarı Korunumlu)',
    summary:
      'Başlangıçtaki DNA ile nükleotid dizilimi tamamen aynı olan iki yeni DNA oluşur. Her yeni DNA’da 1 eski + 1 yeni zincir vardır.',
    cytoplasm: 'Minimum',
    nucleus: '2 özdeş DNA',
  },
];

const ERROR_CASES = [
  {
    id: 'err-1',
    title: 'Tek Zincirde Boşluk',
    left: ['A', 'G', 'C', 'T'],
    right: ['T', '—', 'G', 'A'],
    repairable: true,
    reason: 'Karşı zincirde Guanin (G) bulunduğundan boşluğa Sitozin (C) getirilebilir; onarılabilir.',
  },
  {
    id: 'err-2',
    title: 'Yanlış Baz Eşleşmesi',
    left: ['A', 'G', 'C', 'T'],
    right: ['T', 'C', 'A', 'A'],
    repairable: true,
    reason: '3. basamakta C karşısına A yanlış yerleşmiştir; şablon belli olduğu için T/G olarak düzeltilebilir.',
  },
  {
    id: 'err-3',
    title: 'Karşılıklı Boşluk',
    left: ['A', '—', 'C', 'T'],
    right: ['T', '—', 'G', 'A'],
    repairable: false,
    reason: 'İki zincirde aynı hizadaki nükleotidler birlikte eksiktir; kalıp bilgi olmadığı için onarılamaz.',
  },
];

interface DnaQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const DNA_REPLICATION_QUIZ: DnaQuizQ[] = [
  {
    id: 'dsr-1',
    stem: 'Bir nükleotidin adlandırılması aşağıdakilerden hangisine göre yapılır?',
    options: [
      'İçerdiği fosfat grubunun sayısına göre',
      'İçerdiği deoksiriboz şekerinin büyüklüğüne göre',
      'Yapısında bulunan organik bazın çeşidine göre',
      'DNA zincirindeki sırasına göre',
    ],
    correctIndex: 2,
    explanation:
      'Tüm nükleotidlerde fosfat ve deoksiriboz şekeri ortaktır; nükleotide adını içindeki organik baz (A, T, G, C) verir.',
  },
  {
    id: 'dsr-2',
    stem: 'Toplam 2400 nükleotid içeren bir DNA molekülünde 500 adet Adenin (A) bulunduğuna göre kaç adet Guanin (G) vardır?',
    options: ['500', '700', '1000', '1400'],
    correctIndex: 1,
    explanation:
      'A = T = 500 olduğundan A + T = 1000. Geriye kalan G + C = 2400 − 1000 = 1400. G = C olduğundan Guanin = 700’dür.',
  },
  {
    id: 'dsr-3',
    stem: 'DNA’nın kendini eşlemesi sırasında sitoplazma ve çekirdekteki serbest nükleotid sayıları nasıl değişir?',
    options: [
      'Sitoplazmada artar, çekirdekte azalır.',
      'Her ikisinde de sabit kalır.',
      'Sitoplazmada azalır, çekirdekte artar.',
      'Her ikisinde de azalır.',
    ],
    correctIndex: 2,
    explanation:
      'Eşlenme sırasında sitoplazmadaki serbest nükleotidler çekirdeğe geçip yeni zincirlere eklendiği için sitoplazmada azalır, çekirdekte artar.',
  },
  {
    id: 'dsr-4',
    stem: 'Bir DNA molekülünün eşlenmesi sonucunda oluşan iki yeni DNA için aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Her iki yeni DNA da tamamen yeni zincirlerden oluşur.',
      'Oluşan iki DNA’nın nükleotid dizilimi birbirinin aynısıdır ve her birinde bir eski bir yeni zincir bulunur.',
      'Eşlenme sonrası kromozom sayısı yarıya iner.',
      'Adenin sayısı Timin sayısının iki katı olur.',
    ],
    correctIndex: 1,
    explanation:
      'DNA eşlenmesi yarı korunumludur; her yeni DNA’da 1 eski (kalıp) ve 1 yeni zincir bulunur ve dizilimler özdeştir.',
  },
  {
    id: 'dsr-5',
    stem: 'Aşağıdaki DNA bölümlerinden hangisinde meydana gelen hata hücre tarafından onarılamaz?',
    options: [
      'A karşısının boş kalması',
      'G karşısına T gelmesi',
      'Aynı hizada her iki zincirin de boş kalması',
      'C karşısının boş kalması',
    ],
    correctIndex: 2,
    explanation:
      'Karşılıklı iki nükleotidin de eksik olması durumunda doğru eşleşmeyi gösterecek bir şablon kalmadığından hata onarılamaz.',
  },
  {
    id: 'dsr-6',
    stem: 'Kalıtsal yapıları karmaşıktan basite (büyükten küçüğe) sıralamak isteyen bir öğrenci hangi dizilimi seçmelidir?',
    options: [
      'Kromozom > DNA > Gen > Nükleotid',
      'DNA > Kromozom > Nükleotid > Gen',
      'Gen > DNA > Kromozom > Nükleotid',
      'Nükleotid > Gen > DNA > Kromozom',
    ],
    correctIndex: 0,
    explanation:
      'Büyükten küçüğe sıralama “KeDiGeNi” şifresiyle hatırlanır: Kromozom > DNA > Gen > Nükleotid.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const INITIAL_STRAND: Base[] = ['A', 'G', 'T', 'C', 'A', 'G', 'G', 'T'];

export default function DnaStructureReplicationPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DnaStructureReplicationPageProps) {
  const [hierarchyIdx, setHierarchyIdx] = useState(0);
  const [selectedBase, setSelectedBase] = useState<Base>('A');
  const [strand, setStrand] = useState<Base[]>(INITIAL_STRAND);
  const [repStep, setRepStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-2');

  const counts = useMemo(() => {
    const comp = strand.map((b) => COMPLEMENT[b]);
    const all = [...strand, ...comp];
    const A = all.filter((b) => b === 'A').length;
    const T = all.filter((b) => b === 'T').length;
    const G = all.filter((b) => b === 'G').length;
    const C = all.filter((b) => b === 'C').length;
    const hBonds = strand.reduce((sum, b) => sum + BASE_META[b].bonds, 0);
    return { total: all.length, A, T, G, C, hBonds, comp };
  }, [strand]);

  const cycleBase = (index: number) => {
    setStrand((prev) => {
      const next = [...prev];
      const nextIdx = (BASE_ORDER.indexOf(next[index]) + 1) % BASE_ORDER.length;
      next[index] = BASE_ORDER[nextIdx];
      return next;
    });
  };

  const quizAnswered = DNA_REPLICATION_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = DNA_REPLICATION_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const activeHierarchy = HIERARCHY[hierarchyIdx];
  const activeRep = REPLICATION_STEPS[repStep];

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
        <span className="text-slate-900 dark:text-slate-100">DNA’nın Yapısı ve Eşlenmesi</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 2. Ünite: DNA ve Genetik Kod · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            DNA’nın Yapısı ve DNA’nın Eşlenmesi
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            KeDiGeNi hiyerarşisini ve nükleotid yapısını incele; kendi çift zincirli
            DNA modelini kur, adım adım yarı korunumlu eşlenmeyi takip et ve onarılabilir
            ile onarılamaz DNA hatalarını karşılaştır.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-2')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Sıralama Şifresi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            KeDiGeNi
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Eşleşme Kuralı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            A = T (2) · G ≡ C (3)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Eşlenme Türü</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Yarı Korunumlu
          </p>
        </div>
      </div>

      {/* SECTION 1: KeDiGeNi + Nucleotide Builder */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* KeDiGeNi */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Kalıtsal Yapı Sıralaması (KeDiGeNi)
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Büyükten küçüğe bir yapı seçerek görevini ve LGS notunu gör.
          </p>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {HIERARCHY.map((item, idx) => {
              const active = idx === hierarchyIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setHierarchyIdx(idx)}
                  className={`flex flex-col items-center rounded-lg border p-3 transition-colors ${
                    active
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="font-display text-lg font-extrabold">{item.code}</span>
                  <span className="mt-0.5 text-[11px] font-semibold">{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {activeHierarchy.name}
              </p>
              <span className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                {activeHierarchy.size}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeHierarchy.desc}
            </p>
            <p className="mt-2 border-t border-slate-200/80 pt-2 text-xs text-slate-600 dark:border-slate-700/80 dark:text-slate-400">
              <strong className="text-[#0F2D59] dark:text-amber-400">LGS İpucu: </strong>
              {activeHierarchy.note}
            </p>
          </div>
        </div>

        {/* Nucleotide Diagram */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Nükleotid Yapısı
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Organik baz seç; nükleotidin adının nasıl değiştiğini incele.
              </p>
            </div>
            <div className="flex gap-1">
              {BASE_ORDER.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedBase(b)}
                  className={`h-8 w-8 rounded-md border font-mono text-xs font-bold transition-colors ${
                    selectedBase === b
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox="0 0 340 100"
              className="h-24 w-full max-w-sm"
              role="img"
              aria-label={`Fosfat, deoksiriboz şekeri ve ${BASE_META[selectedBase].name} organik bazından oluşan nükleotid`}
            >
              {/* Connectors */}
              <line x1="88" y1="50" x2="128" y2="50" stroke="#475569" strokeWidth="3" />
              <line x1="184" y1="50" x2="220" y2="50" stroke="#475569" strokeWidth="3" />

              {/* Phosphate */}
              <circle cx="64" cy="50" r="24" fill="#0F2D59" />
              <text x="64" y="54" textAnchor="middle" className="fill-white text-sm font-bold">
                P
              </text>
              <text x="64" y="90" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
                Fosfat
              </text>

              {/* Sugar (Pentagon) */}
              <polygon
                points="156,22 186,42 175,76 137,76 126,42"
                fill="#047857"
              />
              <text x="156" y="56" textAnchor="middle" className="fill-white text-sm font-bold">
                D
              </text>
              <text x="156" y="90" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
                Deoksiriboz
              </text>

              {/* Base */}
              <rect
                x="220"
                y="26"
                width="86"
                height="48"
                rx="8"
                fill={BASE_META[selectedBase].color}
              />
              <text
                x="263"
                y="55"
                textAnchor="middle"
                className="fill-white text-sm font-bold"
              >
                {selectedBase} ({BASE_META[selectedBase].name})
              </text>
              <text x="263" y="90" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
                Organik Baz
              </text>
            </svg>

            <p className="mt-2 text-center text-xs font-semibold text-slate-900 dark:text-slate-100">
              Oluşan Yapı: <span className="text-emerald-800 dark:text-emerald-300">{BASE_META[selectedBase].name} Nükleotidi</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Double Strand */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Etkileşimli Çift Zincir & Eşitlik Hesaplayıcı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Üst zincirdeki herhangi bir baza tıklayarak değiştir; karşı zincir, hidrojen
              bağları ve toplam sayılar anında güncellensin.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setStrand(INITIAL_STRAND)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Sıfırla
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto pb-2">
            <div className="grid min-w-[540px] grid-cols-8 gap-2.5">
              {strand.map((b, idx) => {
                const c = counts.comp[idx];
                const meta = BASE_META[b];
                const cMeta = BASE_META[c];
                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => cycleBase(idx)}
                      className={`flex h-12 w-full flex-col items-center justify-center rounded-lg border font-mono text-sm font-bold transition-transform hover:scale-[1.03] ${meta.bg} ${meta.border}`}
                      style={{ color: meta.color }}
                      title="Bazı değiştirmek için tıkla"
                    >
                      {b}
                      <span className="font-sans text-[10px] font-medium opacity-80">
                        {meta.name}
                      </span>
                    </button>

                    <div className="flex flex-col items-center gap-0.5 py-0.5">
                      {Array.from({ length: meta.bonds }).map((_, k) => (
                        <span
                          key={k}
                          className="h-0.5 w-5 rounded-full bg-slate-400"
                          aria-hidden="true"
                        />
                      ))}
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {meta.bonds} H
                      </span>
                    </div>

                    <div
                      className={`flex h-12 w-full flex-col items-center justify-center rounded-lg border font-mono text-sm font-bold ${cMeta.bg} ${cMeta.border}`}
                      style={{ color: cMeta.color }}
                    >
                      {c}
                      <span className="font-sans text-[10px] font-medium opacity-80">
                        {cMeta.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Equality Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 lg:grid-cols-6 dark:border-slate-800">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-center dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Toplam Nükleotid</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {counts.total}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-center dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Fosfat = Şeker</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                {counts.total}
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3 text-center dark:border-blue-800/70">
              <p className="text-[11px] text-blue-800 dark:text-blue-300">Adenin (A)</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-blue-900 tabular-nums dark:text-blue-200">
                {counts.A}
              </p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 text-center dark:border-amber-800/70 dark:bg-amber-950/30">
              <p className="text-[11px] text-amber-800 dark:text-amber-300">Timin (T)</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-amber-900 tabular-nums dark:text-amber-200">
                {counts.T}
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-center dark:border-emerald-800/70">
              <p className="text-[11px] text-emerald-800 dark:text-emerald-300">Guanin (G) / C</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-emerald-900 tabular-nums dark:text-emerald-200">
                {counts.G} / {counts.C}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-center dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Hidrojen Bağı</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                {counts.hBonds}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Step-by-step Semi-Conservative Replication */}
      <section className="mt-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            3. Adım Adım DNA Eşlenmesi (Yarı Korunumlu)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Aşamalar arasında ilerleyerek eski (kalıp) zincirler ile yeni sentezlenen
            zincirlerin nasıl iki özdeş DNA oluşturduğunu izle.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Step Tabs */}
          <div className="grid grid-cols-5 gap-2">
            {REPLICATION_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setRepStep(idx)}
                className={`h-10 rounded-lg border font-mono text-xs font-semibold transition-colors ${
                  idx === repStep
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : idx < repStep
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400 dark:hover:bg-slate-700'
                }`}
              >
                {s.step}. Adım
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            {/* Visual Replication SVG */}
            <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 420 150"
                className="h-36 w-full max-w-lg"
                role="img"
                aria-label={`DNA eşlenmesi ${activeRep.step}. adım görseli`}
              >
                {/* Step 1: Intact */}
                {repStep === 0 && (
                  <g>
                    <line x1="60" y1="54" x2="360" y2="54" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    <line x1="60" y1="96" x2="360" y2="96" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    {[90, 140, 190, 240, 290, 330].map((x) => (
                      <line key={x} x1={x} y1="58" x2={x} y2="92" stroke="#94A3B8" strokeWidth="3" strokeDasharray="3 3" />
                    ))}
                  </g>
                )}

                {/* Step 2: Unzipping */}
                {repStep === 1 && (
                  <g>
                    <path d="M60 32 L210 32 L270 54 L360 54" fill="none" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    <path d="M60 118 L210 118 L270 96 L360 96" fill="none" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    {[285, 315, 345].map((x) => (
                      <line key={x} x1={x} y1="58" x2={x} y2="92" stroke="#94A3B8" strokeWidth="3" strokeDasharray="3 3" />
                    ))}
                    <text x="140" y="79" textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
                      Hidrojen bağları koptu →
                    </text>
                  </g>
                )}

                {/* Step 3: Free nucleotides entering */}
                {repStep === 2 && (
                  <g>
                    <line x1="60" y1="30" x2="360" y2="30" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    <line x1="60" y1="120" x2="360" y2="120" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    {[100, 150, 200, 260, 310].map((x, i) => (
                      <g key={x}>
                        <rect x={x - 10} y={48 + (i % 2) * 4} width="20" height="10" rx="3" fill="#047857" opacity="0.85" />
                        <rect x={x - 10} y={90 - (i % 2) * 4} width="20" height="10" rx="3" fill="#047857" opacity="0.85" />
                      </g>
                    ))}
                    <text x="210" y="79" textAnchor="middle" className="fill-emerald-800 text-[10px] font-semibold">
                      Sitoplazmadan serbest nükleotidler geliyor
                    </text>
                  </g>
                )}

                {/* Step 4: Complementary building */}
                {repStep === 3 && (
                  <g>
                    {/* Top pair building */}
                    <line x1="60" y1="28" x2="360" y2="28" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    <line x1="60" y1="54" x2="275" y2="54" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                    <line x1="285" y1="54" x2="360" y2="54" stroke="#047857" strokeWidth="7" strokeDasharray="8 6" strokeLinecap="round" />
                    {/* Bottom pair building */}
                    <line x1="60" y1="96" x2="275" y2="96" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                    <line x1="285" y1="96" x2="360" y2="96" stroke="#047857" strokeWidth="7" strokeDasharray="8 6" strokeLinecap="round" />
                    <line x1="60" y1="122" x2="360" y2="122" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                  </g>
                )}

                {/* Step 5: Two identical DNAs */}
                {repStep === 4 && (
                  <g>
                    {/* DNA 1 */}
                    <line x1="60" y1="26" x2="360" y2="26" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    <line x1="60" y1="52" x2="360" y2="52" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                    {[90, 140, 190, 240, 290, 330].map((x) => (
                      <line key={`t-${x}`} x1={x} y1="30" x2={x} y2="48" stroke="#94A3B8" strokeWidth="2.5" />
                    ))}
                    <text x="210" y="70" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
                      1. Yeni DNA (1 Eski + 1 Yeni)
                    </text>

                    {/* DNA 2 */}
                    <line x1="60" y1="98" x2="360" y2="98" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
                    <line x1="60" y1="124" x2="360" y2="124" stroke="#0F2D59" strokeWidth="7" strokeLinecap="round" />
                    {[90, 140, 190, 240, 290, 330].map((x) => (
                      <line key={`b-${x}`} x1={x} y1="102" x2={x} y2="120" stroke="#94A3B8" strokeWidth="2.5" />
                    ))}
                    <text x="210" y="142" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
                      2. Yeni DNA (1 Eski + 1 Yeni)
                    </text>
                  </g>
                )}
              </svg>

              <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-5 rounded-full bg-[#0F2D59]" />
                  Eski (Kalıp) Zincir
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-5 rounded-full bg-[#047857]" />
                  Yeni Sentezlenen Zincir
                </span>
              </div>
            </div>

            {/* Step Description */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Aşama {activeRep.step} / {REPLICATION_STEPS.length}
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {activeRep.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeRep.summary}
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Sitoplazma Nükleotidi</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                    {activeRep.cytoplasm}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Çekirdek İçi Durum</p>
                  <p className="mt-0.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    {activeRep.nucleus}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={repStep === 0}
                  onClick={() => setRepStep((s) => Math.max(0, s - 1))}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Önceki
                </button>
                <button
                  type="button"
                  disabled={repStep === REPLICATION_STEPS.length - 1}
                  onClick={() =>
                    setRepStep((s) => Math.min(REPLICATION_STEPS.length - 1, s + 1))
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-40"
                >
                  Sonraki
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Repairable vs Unrepairable Errors */}
      <section className="mt-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            4. DNA Eşlenme Hataları: Onarılabilir mi?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Tek zincirdeki hatalar şablon sayesinde düzeltilir; karşılıklı iki zincir de
            boşsa hata onarılamaz.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ERROR_CASES.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-5 ${
                item.repairable
                  ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-800/70'
                  : 'border-red-200 bg-red-50/40 dark:border-red-800/70'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    item.repairable ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                  }`}
                >
                  {item.repairable ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                  )}
                  {item.repairable ? 'Onarılabilir' : 'Onarılamaz'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-lg border border-slate-200 bg-white p-3 text-center font-mono text-xs font-bold dark:border-slate-800 dark:bg-slate-900">
                {item.left.map((b, i) => {
                  const r = item.right[i];
                  const bad = b === '—' || r === '—' || COMPLEMENT[b as Base] !== r;
                  return (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span
                        className={`flex h-7 w-full items-center justify-center rounded ${
                          b === '—'
                            ? 'bg-red-100 text-red-700 dark:text-red-400'
                            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {b}
                      </span>
                      <span
                        className={`text-[10px] ${
                          bad ? 'text-red-600' : 'text-slate-400'
                        }`}
                      >
                        {bad ? '!' : '|'}
                      </span>
                      <span
                        className={`flex h-7 w-full items-center justify-center rounded ${
                          r === '—' || bad
                            ? 'bg-red-100 text-red-700 dark:text-red-400'
                            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {r}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {item.reason}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. DNA’nın Yapısı ve Eşlenmesi Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{DNA_REPLICATION_QUIZ.length} yanıtlandı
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
          {DNA_REPLICATION_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'dna' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: DNA ve Genetik Kod (Genel)
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'solid-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Katı Basıncı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
