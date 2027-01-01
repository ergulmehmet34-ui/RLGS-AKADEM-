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

interface PeriodicHistoryPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface TimelineScientist {
  id: string;
  year: string;
  name: string;
  shortName: string;
  model: string;
  criterion: 'Atom Kütlesi' | 'Atom Numarası (Proton)' | 'Benzer Özellik' | 'Tablo Düzeni';
  contribution: string;
  limitation: string;
  example: string;
}

const TIMELINE: TimelineScientist[] = [
  {
    id: 'dobereiner',
    year: '1829',
    name: 'Johann Döbereiner',
    shortName: 'Döbereiner',
    model: 'Üçlü Gruplar (Triadlar)',
    criterion: 'Benzer Özellik',
    contribution:
      'Benzer kimyasal özellik gösteren elementleri üçerli gruplara ayırarak ilk bilimsel sınıflandırma çalışmasını yaptı.',
    limitation:
      'O dönemde bilinen tüm elementler üçlü gruplara sığdırılamadı.',
    example: 'Örnek üçlü: Lityum (Li) – Sodyum (Na) – Potasyum (K)',
  },
  {
    id: 'chancourtois',
    year: '1862',
    name: 'Alexandre Béguyer de Chancourtois',
    shortName: 'Chancourtois',
    model: 'Silindirik Sarmal Model',
    criterion: 'Atom Kütlesi',
    contribution:
      'Elementleri bir silindirin etrafında dikey sarmal olarak dizdi ve alt alta gelen elementlerin benzer özellik gösterdiğini fark etti.',
    limitation:
      'Sınıflandırmada elementlerle birlikte bazı bileşiklere ve iyonlara da yer vermesi karmaşaya yol açtı.',
    example: 'Alt alta dizilen benzer elementlerin ilk görsel gösterimi.',
  },
  {
    id: 'newlands',
    year: '1864',
    name: 'John Newlands',
    shortName: 'Newlands',
    model: 'Oktavlar Yasası (Sekizli Gruplar)',
    criterion: 'Atom Kütlesi',
    contribution:
      'Bilinen 62 elementi artan atom kütlesine göre sıraladı; her sekiz elementte bir özelliklerin tekrarlandığını müzik notalarına benzetti.',
    limitation:
      'Kalsiyumdan (Ca) sonraki ağır elementlerde bu düzenli tekrar bozuldu.',
    example: '1. element ile 8. elementin benzer özellik taşıması (Do → Do).',
  },
  {
    id: 'mendeleyev',
    year: '1869',
    name: 'Dmitri Mendeleyev',
    shortName: 'Mendeleyev',
    model: 'İlk Kapsamlı Periyodik Tablo',
    criterion: 'Atom Kütlesi',
    contribution:
      'Elementleri artan atom kütlelerine göre sıraladı; henüz keşfedilmemiş elementler için boşluklar bırakarak özelliklerini önceden doğru tahmin etti.',
    limitation:
      'Atom kütlesine dayalı sıralama Argon–Potasyum gibi bazı çiftlerde kimyasal özellik uyumsuzluğu oluşturdu.',
    example: 'Boş bıraktığı yerlere sonradan Galyum (Ga) ve Germanyum (Ge) yerleşti.',
  },
  {
    id: 'meyer',
    year: '1869',
    name: 'Lothar Meyer',
    shortName: 'Meyer',
    model: 'Atom Hacmi ve Fiziksel Özellik Tablosu',
    criterion: 'Atom Kütlesi',
    contribution:
      'Mendeleyev ile aynı dönemde birbirinden habersiz olarak elementlerin benzer fiziksel özelliklerine dayanan bir sıralama yayımladı.',
    limitation:
      'Mendeleyev kadar ayrıntılı tahminler ve boşluklar içermediği için daha az öne çıktı.',
    example: 'Atom hacminin atom kütlesiyle periyodik değişimini grafikte gösterdi.',
  },
  {
    id: 'moseley',
    year: '1913',
    name: 'Henry Moseley',
    shortName: 'Moseley',
    model: 'Modern Periyodik Yasa',
    criterion: 'Atom Numarası (Proton)',
    contribution:
      'X-ışınları deneyleriyle elementlerin özelliklerinin atom kütlesine değil proton sayısına (atom numarasına) bağlı olduğunu kanıtladı.',
    limitation:
      'Mendeleyev’in tablosundaki tüm sıralama çelişkilerini ortadan kaldırarak modern tablonun temelini attı.',
    example: 'Argon (Z=18) Potasyum’dan (Z=19) önce gelir.',
  },
  {
    id: 'seaborg',
    year: '1940’lar',
    name: 'Glenn Seaborg',
    shortName: 'Seaborg',
    model: 'Günümüz Periyodik Sistemi',
    criterion: 'Tablo Düzeni',
    contribution:
      'Periyodik tablonun altına lantanitler ve aktinitler adı verilen iki satır ekleyerek tabloya bugünkü son şeklini verdi.',
    limitation:
      'Yeni yapay ve ağır elementlerin yerleşebilmesi için tablo düzenini genişletti.',
    example: 'Alt bölümdeki 2 ayrı satır: Lantanitler ve Aktinitler.',
  },
];

const ANOMALY_PAIRS = [
  {
    pair: 'Argon (Ar) & Potasyum (K)',
    massOrder: 'K (39,1) → Ar (39,9)',
    protonOrder: 'Ar (Z=18) → K (Z=19)',
    reason: 'Argon bir soygazdır (8A), Potasyum ise bir alkali metaldir (1A). Proton sırası doğru grubu verir.',
  },
  {
    pair: 'Kobalt (Co) & Nikel (Ni)',
    massOrder: 'Ni (58,7) → Co (58,9)',
    protonOrder: 'Co (Z=27) → Ni (Z=28)',
    reason: 'Atom kütlesinde ters düşseler de artan proton sayısı doğru kimyasal sırayı sağlar.',
  },
];

interface MatchDrill {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MATCH_DRILLS: MatchDrill[] = [
  {
    id: 'md-1',
    clue: 'Elementleri üçerli gruplara (triadlara) ayıran bilim insanı',
    options: ['Döbereiner', 'Moseley', 'Seaborg'],
    correctIndex: 0,
    explanation: '1829’da benzer özellikli elementleri üçlü gruplarda toplayan Döbereiner’dir.',
  },
  {
    id: 'md-2',
    clue: 'Element sıralamasını müzik notalarına benzeterek Oktavlar Yasası’nı öne süren',
    options: ['Mendeleyev', 'Newlands', 'Meyer'],
    correctIndex: 1,
    explanation: 'John Newlands her 8 elementte bir özelliklerin tekrarlandığını savundu.',
  },
  {
    id: 'md-3',
    clue: 'Keşfedilmemiş elementler için tablosunda boşluklar bırakan',
    options: ['Chancourtois', 'Mendeleyev', 'Moseley'],
    correctIndex: 1,
    explanation: 'Dmitri Mendeleyev keşfedilmemiş elementlerin yerini boş bırakıp özelliklerini tahmin etti.',
  },
  {
    id: 'md-4',
    clue: 'X-ışınları ile elementlerin proton sayısına göre sıralanması gerektiğini kanıtlayan',
    options: ['Moseley', 'Newlands', 'Döbereiner'],
    correctIndex: 0,
    explanation: 'Henry Moseley 1913’te modern periyodik sistemin temelini attı.',
  },
  {
    id: 'md-5',
    clue: 'Tablonun altına lantanitler ve aktinitler satırlarını ekleyen',
    options: ['Meyer', 'Seaborg', 'Newlands'],
    correctIndex: 1,
    explanation: 'Glenn Seaborg günümüz periyodik tablosuna son halini verdi.',
  },
  {
    id: 'md-6',
    clue: 'Elementleri dikey bir silindir etrafında sarmal biçimde sıralayan',
    options: ['Chancourtois', 'Seaborg', 'Döbereiner'],
    correctIndex: 0,
    explanation: 'Alexandre de Chancourtois ilk silindirik sarmal modeli geliştirdi.',
  },
];

interface HistoryQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const HISTORY_QUIZ: HistoryQuizQ[] = [
  {
    id: 'pt-1',
    stem: 'Günümüz modern periyodik sisteminde elementler aşağıdakilerden hangisine göre sıralanmıştır?',
    options: [
      'Artan atom kütlesine göre',
      'Artan nötron sayısına göre',
      'Artan atom numarasına (proton sayısına) göre',
      'Alfabetik sıraya göre',
    ],
    correctIndex: 2,
    explanation:
      'Henry Moseley’in çalışmaları sonucunda elementler artan proton (atom) numarasına göre sıralanmaktadır.',
  },
  {
    id: 'pt-2',
    stem: 'Benzer kimyasal özellik gösteren elementleri üçlü gruplara (triadlara) ayıran ilk bilim insanı kimdir?',
    options: [
      'John Newlands',
      'Johann Döbereiner',
      'Henry Moseley',
      'Glenn Seaborg',
    ],
    correctIndex: 1,
    explanation: 'Johann Döbereiner (1829) ilk bilimsel gruplandırma olan triadları oluşturmuştur.',
  },
  {
    id: 'pt-3',
    stem: 'Henüz keşfedilmemiş elementlerin varlığını öngörerek tablosunda boşluklar bırakan ve “Periyodik Tablonun Babası” olarak anılan bilim insanı kimdir?',
    options: [
      'Dmitri Mendeleyev',
      'Alexandre de Chancourtois',
      'Lothar Meyer',
      'John Newlands',
    ],
    correctIndex: 0,
    explanation:
      'Dmitri Mendeleyev keşfedilmemiş elementlerin yerini boş bırakmış ve sonradan bulunan elementler bu yerlere uymuştur.',
  },
  {
    id: 'pt-4',
    stem: 'Periyodik tablonun altına lantanitler ve aktinitler olarak adlandırılan iki satırı ekleyerek tabloya bugünkü son halini veren bilim insanı kimdir?',
    options: [
      'Henry Moseley',
      'Dmitri Mendeleyev',
      'Johann Döbereiner',
      'Glenn Seaborg',
    ],
    correctIndex: 3,
    explanation:
      'Glenn Seaborg, tablonun alt kısmına lantanit ve aktinit serilerini yerleştirerek modern düzeni tamamlamıştır.',
  },
  {
    id: 'pt-5',
    stem: 'John Newlands’in elementlerin her sekizde bir benzer özellik gösterdiğini müzik notalarına benzeterek açıkladığı kuralın adı nedir?',
    options: [
      'Triadlar Kuralı',
      'Oktavlar Yasası',
      'Pascal Prensibi',
      'Modern Periyodik Yasa',
    ],
    correctIndex: 1,
    explanation:
      '8 notalık müzik dizisine benzetildiği için Newlands’in kuralına Oktavlar Yasası adı verilir.',
  },
  {
    id: 'pt-6',
    stem: 'Dmitri Mendeleyev ile Henry Moseley’in çalışmalarını karşılaştıran bir öğrenci aşağıdaki yargılardan hangisine ulaşır?',
    options: [
      'Mendeleyev proton sayısını, Moseley atom kütlesini esas almıştır.',
      'İkisi de yalnızca metalleri sıralamıştır.',
      'Mendeleyev atom kütlesine, Moseley ise X-ışınlarıyla belirlediği proton sayısına göre sıralama yapmıştır.',
      'Moseley tablonun altına lantanit ve aktinit satırlarını eklemiştir.',
    ],
    correctIndex: 2,
    explanation:
      'Mendeleyev atom kütlelerine göre sıralamış; Moseley ise doğru sıralama ölçütünün proton sayısı olduğunu kanıtlamıştır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function PeriodicHistoryPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PeriodicHistoryPageProps) {
  const [activeIdx, setActiveIdx] = useState(3); // Start on Mendeleyev
  const [compareMode, setCompareMode] = useState<'proton' | 'mass'>('proton');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');
  const activeScientist = TIMELINE[activeIdx];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MATCH_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = HISTORY_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = HISTORY_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Periyodik Sistemin Tarihçesi</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Periyodik Sistemin Tarihçesi
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Döbereiner’in üçlü gruplarından Mendeleyev’in boşluklu tablosuna, Moseley’in
            atom numarası keşfinden Seaborg’un modern düzenine kadar element
            sınıflandırmasının tarihsel yolculuğunu incele.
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

      <MatterUnitNav active="periodic-history" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Modern Sıralama</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            Artan Proton Sayısı
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tarih Şeridi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            7 bilim insanı
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Timeline */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Tarih Şeridi (1829 → 1940’lar)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Bir bilim insanını seçerek sıralama ölçütünü, katkısını ve modelinin
            özelliklerini karşılaştır.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Selectable Horizontal Timeline Strip */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {TIMELINE.map((sci, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={sci.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex flex-col items-start rounded-lg border p-3 text-left transition-colors ${
                    active
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      active ? 'text-emerald-100' : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {sci.year}
                  </span>
                  <span className="mt-1 text-xs font-bold leading-snug">
                    {sci.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {activeScientist.year} · {activeScientist.model}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {activeScientist.name}
                </h3>
              </div>
              <span className="self-start text-xs font-semibold text-slate-600 sm:text-right dark:text-slate-400">
                Esas aldığı ölçüt:
                <br />
                <span className="text-slate-900 dark:text-slate-100">{activeScientist.criterion}</span>
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Temel Katkısı</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeScientist.contribution}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">Sınırlılık / Etki</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeScientist.limitation}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Akılda Kalıcı Örnek</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeScientist.example}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Önceki
              </button>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {activeIdx + 1} / {TIMELINE.length}
              </span>
              <button
                type="button"
                disabled={activeIdx === TIMELINE.length - 1}
                onClick={() =>
                  setActiveIdx((i) => Math.min(TIMELINE.length - 1, i + 1))
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Sonraki
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Mass vs Proton Comparison */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Neden Atom Kütlesi Değil, Proton Sayısı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Mendeleyev’in sıralamasında ortaya çıkan çelişkiyi Moseley’in modern
              sıralamasıyla karşılaştır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Sıralama ölçütü"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={compareMode === 'mass'}
              onClick={() => setCompareMode('mass')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                compareMode === 'mass'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Mendeleyev (Atom Kütlesi)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={compareMode === 'proton'}
              onClick={() => setCompareMode('proton')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                compareMode === 'proton'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Moseley (Proton Sayısı)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ANOMALY_PAIRS.map((item) => (
            <div
              key={item.pair}
              className={`rounded-xl border p-5 ${
                compareMode === 'proton'
                  ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800/70'
                  : 'border-amber-200 bg-amber-50/50 dark:border-amber-800/70 dark:bg-amber-950/30'
              }`}
            >
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{item.pair}</p>
              <p
                className={`mt-1.5 font-mono text-xl font-bold ${
                  compareMode === 'proton' ? 'text-emerald-800 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {compareMode === 'proton' ? item.protonOrder : item.massOrder}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {compareMode === 'proton'
                  ? `Doğru sıralama: ${item.reason}`
                  : 'Atom kütlesine göre sıralandığında iki elementin yeri ters döner ve grup özellikleri bozulur.'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Matching Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Eşleştirme: Hangi Bilim İnsanı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen katkıyı doğru bilim insanıyla eşleştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{MATCH_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {MATCH_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.clue}</p>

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
                        className={`h-9 rounded-md border px-1.5 text-[11px] font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {opt}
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
                      <strong>{isCorrect ? 'Doğru: ' : 'Çözüm: '}</strong>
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
              4. Periyodik Sistemin Tarihçesi Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{HISTORY_QUIZ.length} yanıtlandı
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
          {HISTORY_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'gas-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Kapalı Kap Gaz Basıncı
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'periodic-properties' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Periyodik Sistemin Özellikleri
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
