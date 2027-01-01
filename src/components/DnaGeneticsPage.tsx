import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DnaGeneticsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type Base = 'A' | 'T' | 'G' | 'C';
type Genotype = 'AA' | 'Aa' | 'aa';

const BASE_ORDER: Base[] = ['A', 'T', 'G', 'C'];

const COMPLEMENT: Record<Base, Base> = {
  A: 'T',
  T: 'A',
  G: 'C',
  C: 'G',
};

const BASE_META: Record<
  Base,
  { name: string; color: string; bg: string; border: string; bonds: number }
> = {
  A: {
    name: 'Adenin',
    color: '#1D4ED8',
    bg: '#DBEAFE',
    border: '#60A5FA',
    bonds: 2,
  },
  T: {
    name: 'Timin',
    color: '#B45309',
    bg: '#FEF3C7',
    border: '#FBBF24',
    bonds: 2,
  },
  G: {
    name: 'Guanin',
    color: '#047857',
    bg: '#D1FAE5',
    border: '#34D399',
    bonds: 3,
  },
  C: {
    name: 'Sitozin',
    color: '#6D28D9',
    bg: '#EDE9FE',
    border: '#A78BFA',
    bonds: 3,
  },
};

const INITIAL_STRAND: Base[] = ['A', 'G', 'T', 'C', 'A', 'A', 'G', 'T'];

const HIERARCHY_STEPS = [
  {
    code: 'K',
    label: 'Kromozom',
    detail: 'DNA’nın özel protein kılıfla sarılarak oluşturduğu en büyük yapı. Sağlıklı insanda 46 adettir.',
  },
  {
    code: 'D',
    label: 'DNA',
    detail: 'Hücrenin yönetici molekülü. Çift zincirli sarmal yapıdadır ve kalıtsal bilgiyi taşır.',
  },
  {
    code: 'G',
    label: 'Gen',
    detail: 'DNA üzerinde belirli bir karakterden (göz rengi, kan grubu vb.) sorumlu görev birimi.',
  },
  {
    code: 'N',
    label: 'Nükleotid',
    detail: 'DNA’nın en küçük yapı birimi: Fosfat + Deoksiriboz şekeri + Organik baz.',
  },
];

interface DnaQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const DNA_QUIZ: DnaQuestion[] = [
  {
    id: 'dq-1',
    stem: 'Aşağıdaki kalıtsal yapılardan hangisi büyükten küçüğe doğru sıralanmıştır?',
    options: [
      'Gen > DNA > Kromozom > Nükleotid',
      'Kromozom > DNA > Gen > Nükleotid',
      'Nükleotid > Gen > DNA > Kromozom',
      'Kromozom > Gen > Nükleotid > DNA',
    ],
    correctIndex: 1,
    explanation:
      'Büyükten küçüğe doğru sıralama “KeDiGeNi” şifresiyle hatırlanır: Kromozom > DNA > Gen > Nükleotid.',
  },
  {
    id: 'dq-2',
    stem: 'Bir DNA molekülünde 1800 adet şeker molekülü ve 400 adet Guanin (G) nükleotidi bulunmaktadır. Buna göre bu DNA’da kaç adet Adenin (A) nükleotidi vardır?',
    options: ['400', '500', '600', '1000'],
    correctIndex: 1,
    explanation:
      'Toplam şeker = Toplam nükleotid = 1800. G = C = 400 olduğundan G + C = 800. Kalan A + T = 1000. A = T olduğundan Adenin = 1000 ÷ 2 = 500.',
  },
  {
    id: 'dq-3',
    stem: 'DNA’nın kendini eşlemesi sonucunda oluşan iki yeni DNA molekülü için aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Her iki DNA’nın da iki zinciri tamamen yenidir.',
      'Oluşan DNA moleküllerinin nükleotid dizilimi birbirinden farklıdır.',
      'Her yeni DNA molekülü bir eski ve bir yeni zincirden oluşur.',
      'Eşlenme sırasında sitoplazmadaki serbest nükleotid sayısı artar.',
    ],
    correctIndex: 2,
    explanation:
      'DNA yarı korunumlu eşlenir; yeni oluşan her iki DNA’da bir eski (kalıp) zincir ve bir yeni sentezlenen zincir bulunur. Dizilimleri birbiriyle tamamen aynıdır.',
  },
  {
    id: 'dq-4',
    stem: 'Bezelyelerde mor çiçek (A) beyaz çiçeğe (a) baskındır. Melez mor (Aa) ile beyaz çiçekli (aa) bezelyelerin çaprazlanması sonucu beyaz çiçekli birey oluşma olasılığı nedir?',
    options: ['%0', '%25', '%50', '%75'],
    correctIndex: 2,
    explanation:
      'Aa × aa çaprazlamasından Aa, Aa, aa, aa genotipleri oluşur. 4 ihtimalden 2’si aa (beyaz) olduğu için olasılık 2/4 = %50’dir.',
  },
  {
    id: 'dq-5',
    stem: 'Çuha çiçeğinin 15–25°C sıcaklıkta kırmızı, 30–35°C sıcaklıkta beyaz çiçek açması aşağıdakilerden hangisine örnektir?',
    options: ['Mutasyon', 'Modifikasyon', 'Adaptasyon', 'Doğal seçilim'],
    correctIndex: 1,
    explanation:
      'Sıcaklık etkisiyle genin yapısı değil yalnızca işleyişi değişmiştir ve bu durum kalıtsal değildir. Dolayısıyla modifikasyondur.',
  },
  {
    id: 'dq-6',
    stem: 'Kutup ayılarının beyaz kürklü, kalın yağ tabakalı ve geniş tabanlı olması hangi kavramla açıklanır?',
    options: ['Adaptasyon', 'Modifikasyon', 'Mutasyon', 'Klonlama'],
    correctIndex: 0,
    explanation:
      'Canlıların yaşadığı ortama uyum sağlayarak yaşama ve üreme şansını artıran kalıtsal özelliklerin bütünü adaptasyondur.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function DnaGeneticsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DnaGeneticsPageProps) {
  const [strand, setStrand] = useState<Base[]>(INITIAL_STRAND);
  const [isUnzipped, setIsUnzipped] = useState(false);
  const [selectedHierarchy, setSelectedHierarchy] = useState(0);
  const [parent1, setParent1] = useState<Genotype>('Aa');
  const [parent2, setParent2] = useState<Genotype>('Aa');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const cycleBase = (index: number) => {
    setStrand((prev) => {
      const next = [...prev];
      const currentIdx = BASE_ORDER.indexOf(next[index]);
      next[index] = BASE_ORDER[(currentIdx + 1) % BASE_ORDER.length];
      return next;
    });
  };

  const dnaStats = useMemo(() => {
    const counts: Record<Base, number> = { A: 0, T: 0, G: 0, C: 0 };
    let hydrogenBonds = 0;
    strand.forEach((base) => {
      const pair = COMPLEMENT[base];
      counts[base] += 1;
      counts[pair] += 1;
      hydrogenBonds += BASE_META[base].bonds;
    });
    const total = strand.length * 2;
    return { counts, total, sugar: total, phosphate: total, hydrogenBonds };
  }, [strand]);

  const punnett = useMemo(() => {
    const alleles1 = [parent1[0], parent1[1]];
    const alleles2 = [parent2[0], parent2[1]];
    const cells: string[] = [];
    alleles1.forEach((a1) => {
      alleles2.forEach((a2) => {
        const sorted = [a1, a2].sort((x, y) => (x < y ? -1 : 1)).join('');
        cells.push(sorted);
      });
    });

    const countAA = cells.filter((c) => c === 'AA').length;
    const countAa = cells.filter((c) => c === 'Aa').length;
    const countaa = cells.filter((c) => c === 'aa').length;
    const dominantPct = (countAA + countAa) * 25;
    const recessivePct = countaa * 25;

    return {
      alleles1,
      alleles2,
      cells,
      pctAA: countAA * 25,
      pctAa: countAa * 25,
      pctaa: countaa * 25,
      dominantPct,
      recessivePct,
    };
  }, [parent1, parent2]);

  const isUnitDone = progress.completedUnitIds.includes('fen-2');
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = DNA_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
        <span className="text-slate-900 dark:text-slate-100">DNA ve Genetik Kod</span>
      </div>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            8. Sınıf Fen Bilimleri · 2. Ünite Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            DNA ve Genetik Kod
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Nükleotid eşleşmelerini ve DNA’nın yarı korunumlu eşlenmesini etkileşimli
            modelde dene; Mendel çaprazlama tablosuyla kalıtım olasılıklarını canlı
            hesapla.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-2')}
          className={`inline-flex h-10 items-center gap-2 self-start rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 md:self-auto ${
            isUnitDone
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isUnitDone ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </div>

      {/* KeDiGeNi Interactive Hierarchy Strip */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Büyükten Küçüğe Kalıtsal Yapılar (KeDiGeNi)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Açıklamasını görmek için yapıya tıkla
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HIERARCHY_STEPS.map((step, idx) => {
            const active = selectedHierarchy === idx;
            return (
              <button
                key={step.code}
                type="button"
                onClick={() => setSelectedHierarchy(idx)}
                className={`flex items-center justify-between rounded-lg border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#0F2D59] bg-blue-50/50 text-slate-950'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    0{idx + 1}
                  </span>
                  <span className="block font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {step.label}
                  </span>
                </div>
                {idx < HIERARCHY_STEPS.length - 1 && (
                  <span className="font-mono text-xs text-slate-400" aria-hidden="true">
                    &gt;
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">
            {HIERARCHY_STEPS[selectedHierarchy].label}:{' '}
          </strong>
          {HIERARCHY_STEPS[selectedHierarchy].detail}
        </p>
      </section>

      {/* TWO-ZONE INTERACTIVE DNA MODEL */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
            <div>
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Etkileşimli DNA Modeli
              </span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Bazı değiştirmek için 1. zincirdeki harfe tıkla
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsUnzipped((prev) => !prev)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#0F2D59] px-3 text-xs font-semibold text-white hover:bg-[#193d73]"
              >
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                {isUnzipped ? 'Zincirleri Birleştir' : 'DNA Eşlenmesini Göster'}
              </button>
              <button
                type="button"
                aria-label="DNA dizilimini sıfırla"
                onClick={() => {
                  setStrand(INITIAL_STRAND);
                  setIsUnzipped(false);
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-x-auto bg-[#F8FAFC] p-5 sm:p-6 dark:bg-slate-950">
            <div className="mx-auto min-w-[440px] max-w-xl">
              <div className="mb-3 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>1. Zincir (Değiştirilebilir)</span>
                <span>
                  {isUnzipped
                    ? 'Eşlenme: Yeni Zincirler Sentezleniyor'
                    : 'Hidrojen Bağları (A=T · G≡C)'}
                </span>
                <span>2. Zincir (Tamamlayıcı)</span>
              </div>

              <div className="space-y-2.5">
                {strand.map((leftBase, idx) => {
                  const rightBase = COMPLEMENT[leftBase];
                  const leftMeta = BASE_META[leftBase];
                  const rightMeta = BASE_META[rightBase];
                  const bondCount = leftMeta.bonds;

                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2"
                    >
                      {/* Left Backbone: Phosphate + Sugar + Clickable Base */}
                      <div className="flex items-center gap-1.5">
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-400 bg-slate-200 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                          title="Fosfat (P)"
                        >
                          P
                        </span>
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-400 bg-white font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          title="Deoksiriboz Şekeri (D)"
                        >
                          D
                        </span>
                        <button
                          type="button"
                          onClick={() => cycleBase(idx)}
                          title={`${leftMeta.name} — değiştirmek için tıkla`}
                          style={{
                            backgroundColor: leftMeta.bg,
                            borderColor: leftMeta.border,
                            color: leftMeta.color,
                          }}
                          className="inline-flex h-9 w-16 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-transform hover:scale-[1.03] active:scale-95"
                        >
                          {leftBase}
                        </button>
                      </div>

                      {/* Middle Connector: Hydrogen Bonds OR Semi-conservative replication preview */}
                      {isUnzipped ? (
                        <div className="flex flex-1 items-center justify-center gap-2 px-2">
                          <span className="rounded border border-dashed border-slate-400 bg-white px-2 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                            +{rightBase}
                          </span>
                          <span className="text-[10px] text-slate-400" aria-hidden="true">
                            |
                          </span>
                          <span className="rounded border border-dashed border-slate-400 bg-white px-2 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                            +{leftBase}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-1 flex-col items-center justify-center gap-1 px-2">
                          {Array.from({ length: bondCount }).map((_, bIdx) => (
                            <span
                              key={bIdx}
                              className="h-0.5 w-full max-w-[96px] rounded bg-slate-400"
                            />
                          ))}
                        </div>
                      )}

                      {/* Right Backbone: Complementary Base + Sugar + Phosphate */}
                      <div className="flex items-center gap-1.5">
                        <span
                          style={{
                            backgroundColor: rightMeta.bg,
                            borderColor: rightMeta.border,
                            color: rightMeta.color,
                          }}
                          title={rightMeta.name}
                          className="inline-flex h-9 w-16 items-center justify-center rounded-lg border font-mono text-sm font-bold"
                        >
                          {rightBase}
                        </span>
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-400 bg-white font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          title="Deoksiriboz Şekeri (D)"
                        >
                          D
                        </span>
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-400 bg-slate-200 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                          title="Fosfat (P)"
                        >
                          P
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 bg-white px-5 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            {isUnzipped ? (
              <span>
                <strong>Yarı korunumlu eşlenme:</strong> Fermuar gibi açılan her iki eski
                zincirin karşısına sitoplazmadan serbest nükleotidler gelir ve birbiriyle
                aynı <strong>2 adet DNA molekülü</strong> oluşur.
              </span>
            ) : (
              <span>
                <strong>P:</strong> Fosfat · <strong>D:</strong> Deoksiriboz şekeri ·{' '}
                <strong>A = T</strong> (2 zayıf hidrojen bağı) ·{' '}
                <strong>G ≡ C</strong> (3 zayıf hidrojen bağı)
              </span>
            )}
          </div>
        </div>

        {/* Right Live Nucleotide Counts Deck */}
        <aside className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Canlı Molekül Analizi</p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Nükleotid Eşitlikleri
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {BASE_ORDER.map((base) => {
                const meta = BASE_META[base];
                return (
                  <div
                    key={base}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold" style={{ color: meta.color }}>
                        {meta.name} ({base})
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {dnaStats.counts[base]}
                    </p>
                  </div>
                );
              })}
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">Toplam Nükleotid</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {dnaStats.total}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">Toplam Şeker (D)</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {dnaStats.sugar}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">Toplam Fosfat (P)</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {dnaStats.phosphate}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <dt className="text-slate-600 dark:text-slate-400">Hidrojen Bağı Sayısı</dt>
                <dd className="font-mono font-semibold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {dnaStats.hydrogenBonds}
                </dd>
              </div>
            </dl>
          </div>

          <p className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <strong>LGS Formülü:</strong> Bir DNA molekülünde{' '}
            <span className="font-mono">A = T</span>,{' '}
            <span className="font-mono">G = C</span> ve{' '}
            <span className="font-mono">Nükleotid = Fosfat = Şeker</span> eşitliği daima
            geçerlidir.
          </p>
        </aside>
      </section>

      {/* INTERACTIVE MENDEL CROSSING (PUNNETT SQUARE) LAB */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Kalıtım Laboratuvarı</p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Etkileşimli Bezelye Çaprazlama (Punnett Karesi)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            <strong>A:</strong> Mor çiçek (baskın gen) · <strong>a:</strong> Beyaz çiçek
            (çekinik gen). Ata bireylerin genotiplerini seçerek oluşacak yavruların genotip
            ve fenotip oranlarını incele.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Controls & Punnett Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">1. Ata Genotipi</p>
                <div className="mt-2 flex gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  {(['AA', 'Aa', 'aa'] as Genotype[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setParent1(g)}
                      className={`h-9 flex-1 rounded-md font-mono text-sm font-bold transition-colors ${
                        parent1 === g
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">2. Ata Genotipi</p>
                <div className="mt-2 flex gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  {(['AA', 'Aa', 'aa'] as Genotype[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setParent2(g)}
                      className={`h-9 flex-1 rounded-md font-mono text-sm font-bold transition-colors ${
                        parent2 === g
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2x2 Punnett Square */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-center">
                <thead className="bg-slate-50 dark:bg-slate-800/70">
                  <tr>
                    <th className="w-16 border-b border-r border-slate-200 py-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      ×
                    </th>
                    <th className="border-b border-r border-slate-200 py-3 font-mono text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                      {punnett.alleles2[0]}
                    </th>
                    <th className="border-b border-slate-200 py-3 font-mono text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                      {punnett.alleles2[1]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[0, 1].map((row) => (
                    <tr key={row}>
                      <th className="border-r border-t border-slate-200 bg-slate-50 py-5 font-mono text-sm font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100">
                        {punnett.alleles1[row]}
                      </th>
                      {[0, 1].map((col) => {
                        const geno = punnett.cells[row * 2 + col];
                        const isDominant = geno.includes('A');
                        return (
                          <td
                            key={col}
                            className={`border-t border-slate-200 py-5 dark:border-slate-800 ${
                              col === 0 ? 'border-r' : ''
                            } ${isDominant ? 'bg-violet-50/70' : 'bg-white dark:bg-slate-900'}`}
                          >
                            <span className="block font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
                              {geno}
                            </span>
                            <span
                              className={`mt-1 block text-xs font-medium ${
                                isDominant ? 'text-violet-800' : 'text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {isDominant ? 'Mor çiçek' : 'Beyaz çiçek'}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Live Ratios */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Fenotip (Dış Görünüş) Oranları
              </h3>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span>Mor Çiçekli (Baskın)</span>
                    <span className="font-mono font-semibold tabular-nums">
                      %{punnett.dominantPct}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-violet-700 transition-all duration-200"
                      style={{ width: `${punnett.dominantPct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span>Beyaz Çiçekli (Çekinik)</span>
                    <span className="font-mono font-semibold tabular-nums">
                      %{punnett.recessivePct}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-slate-400 transition-all duration-200"
                      style={{ width: `${punnett.recessivePct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Genotip (Gen Yapısı) Oranları
              </h3>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">AA (Saf Baskın)</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    %{punnett.pctAA}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Aa (Melez)</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    %{punnett.pctAa}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">aa (Saf Çekinik)</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    %{punnett.pctaa}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MUTATION VS MODIFICATION TABLE */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Mutasyon ve Modifikasyon Karşılaştırması
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Özellik</th>
                <th className="px-5 py-3.5">Mutasyon</th>
                <th className="px-5 py-3.5">Modifikasyon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Etkilediği Yer</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Genin yapısı ve DNA dizilimi değişir</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Sadece genin işleyişi değişir</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Kalıtsallık</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Üreme hücrelerindeyse kalıtsaldır</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Kesinlikle kalıtsal değildir</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Geri Dönüş</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Çoğunlukla kalıcıdır</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Etken kalkınca eski hâline dönebilir</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Örnekler</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                  Van kedisinin gözleri, altı parmaklılık, albinoluk, Down sendromu
                </td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                  Spor yapanın kaslanması, bronzlaşma, çuha çiçeği rengi, Himalaya tavşanı
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Adaptation, Natural Selection & Biotechnology */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            01. Adaptasyon
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Canlının ortamda yaşama ve üreme şansını artıran kalıtsal özelliklerdir.
            Kaktüsün diken yaprakları ve deve tabanının geniş olması buna örnektir.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            02. Doğal Seçilim ve Varyasyon
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Ortama iyi uyum sağlayan bireyler yaşar, sağlayamayanlar elenir. Tür içi
            çeşitliliğe ise varyasyon denir ve doğal seçilime zemin hazırlar.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            03. Biyoteknoloji
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            İnsülin hormonu üretimi, aşı ve dayanıklı tohum geliştirme gibi yararları
            yanında alerji riski ve ekolojik denge kaygıları gibi riskleri de tartışılır.
          </p>
        </div>
      </section>

      {/* MINI LGS QUIZ */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              DNA ve Genetik Kod Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {answeredCount} / {DNA_QUIZ.length} yanıtlandı
              {answeredCount > 0 ? ` · ${correctCount} doğru` : ''}
            </p>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Testi Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {DNA_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Fen Bilimleri (DNA ve Genetik Kod)
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isCorrect
                        ? 'Doğru. '
                        : `Yanlış (Doğru: ${OPTION_LETTERS[q.correctIndex]}). `}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'climate' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          İklim ve Hava Olayları
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'dna-structure-replication' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: DNA’nın Yapısı ve Eşlenmesi
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
