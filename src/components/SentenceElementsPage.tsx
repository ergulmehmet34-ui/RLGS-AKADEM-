import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SentenceElementsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type ElementKind =
  | 'yuklem'
  | 'ozne'
  | 'belirtili-nesne'
  | 'belirtisiz-nesne'
  | 'yer-tamlayici'
  | 'zarf-tamlayici';

const ELEMENT_META: Record<
  ElementKind,
  { label: string; short: string; badge: string }
> = {
  yuklem: {
    label: 'Yüklem',
    short: 'Y',
    badge: 'border-red-300 bg-red-50 text-red-900',
  },
  ozne: {
    label: 'Özne',
    short: 'Ö',
    badge: 'border-blue-300 bg-blue-50 text-blue-900',
  },
  'belirtili-nesne': {
    label: 'Belirtili Nesne',
    short: 'B.li N',
    badge: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  },
  'belirtisiz-nesne': {
    label: 'Belirtisiz Nesne',
    short: 'B.siz N',
    badge: 'border-teal-300 bg-teal-50 text-teal-900',
  },
  'yer-tamlayici': {
    label: 'Yer Tamlayıcısı',
    short: 'YT',
    badge: 'border-indigo-300 bg-indigo-50 text-indigo-900',
  },
  'zarf-tamlayici': {
    label: 'Zarf Tamlayıcısı',
    short: 'ZT',
    badge: 'border-amber-300 bg-amber-50 text-amber-900',
  },
};

const CORE_GUIDE = [
  {
    name: '1. Yüklem (İlk Bulunur)',
    questions: 'Soru sorulmaz; yargıyı taşır',
    rule: 'Cümlede iş, oluş, durum veya yargı bildiren çekimli fiil ya da ek fiil almış isimdir. Deyimler ve birleşik fiiller bölünmeden alınır.',
    example: '“Bu habere hepimiz çok **sevindik**.” / “Eser çok **güzeldi**.”',
  },
  {
    name: '2. Özne (Yüklemden Sonra)',
    questions: 'Yükleme “Kim?” veya “Ne?”',
    rule: 'İşi yapan ya da belirtilen durumu karşılayan ögedir. Cümlede açıkça yazmıyorsa (gizli özne) kişi ekinden anlaşılır.',
    example: '“**Öğrenciler** bahçede toplandı.” / “(Biz) Yarın **geleceğiz**.”',
  },
];

const HELPER_GUIDE = [
  {
    name: 'Belirtili Nesne',
    questions: '“Neyi?”, “Kimi?”',
    rule: '“-i / -ı / -u / -ü” belirtme hâl ekini alır; yüklemden doğrudan etkilenen varlığı gösterir.',
    example: '“Masadaki **kitabı** bitirdi.”',
  },
  {
    name: 'Belirtisiz Nesne',
    questions: 'Özneden sonra “Ne?”',
    rule: 'Yalın hâldedir; özne bulunduktan sonra sorulan “ne?” sorusuna yanıt verir.',
    example: '“Babam pazardan **elma** aldı.”',
  },
  {
    name: 'Yer Tamlayıcısı (DT)',
    questions: 'Kime/de/den? Neye/de/den? Nereye/de/den?',
    rule: 'Hem sorusunda hem yanıtında “-e, -de, -den” hâl eklerinden biri bulunur.',
    example: '“Çantasını **sınıfa** bıraktı.”',
  },
  {
    name: 'Zarf Tamlayıcısı',
    questions: 'Nasıl? Ne zaman? Ne kadar? Niçin? Nere (eksiz)?',
    rule: 'Yüklemi durum, zaman, miktar, sebep veya eksiz yön bakımından tamamlar.',
    example: '“**Sabah erkenden** yola çıktık.”',
  },
];

interface SentenceChunk {
  text: string;
  kind: ElementKind;
  question: string;
  note: string;
}

const SENTENCE_SAMPLES: { id: string; chunks: SentenceChunk[] }[] = [
  {
    id: 'se-1',
    chunks: [
      {
        text: 'Öğrenciler',
        kind: 'ozne',
        question: 'Düzenleyen kim?',
        note: 'İşi yapan varlıktır; yüklemden sonra ilk bulunan temel ögedir.',
      },
      {
        text: 'kütüphanedeki kitapları',
        kind: 'belirtili-nesne',
        question: 'Neyi düzenledi?',
        note: 'Sıfat tamlaması olduğu için bölünmez; “-ı” belirtme eki almıştır.',
      },
      {
        text: 'özenle',
        kind: 'zarf-tamlayici',
        question: 'Nasıl düzenledi?',
        note: 'İşin yapılış biçimini bildiren durum zarfı tamlayıcısıdır.',
      },
      {
        text: 'düzenledi.',
        kind: 'yuklem',
        question: '—',
        note: 'Yargıyı bildiren çekimli fiildir; tüm sorular yükleme sorulur.',
      },
    ],
  },
  {
    id: 'se-2',
    chunks: [
      {
        text: 'Babam',
        kind: 'ozne',
        question: 'Alan kim?',
        note: 'Cümledeki işi gerçekleştiren gerçek öznedir.',
      },
      {
        text: 'sabah erkenden',
        kind: 'zarf-tamlayici',
        question: 'Ne zaman aldı?',
        note: 'Eylemin zamanını bildirdiği için zarf tamlayıcısıdır.',
      },
      {
        text: 'pazardan',
        kind: 'yer-tamlayici',
        question: 'Nereden aldı?',
        note: '“-den” ayrılma hâl eki almış yer tamlayıcısıdır (dolaylı tümleç).',
      },
      {
        text: 'taze elma',
        kind: 'belirtisiz-nesne',
        question: 'Ne aldı? (özneden sonra)',
        note: 'Özne bulunduktan sonra sorulan “ne?” sorusuna yanıt verir; tamlama bölünmez.',
      },
      {
        text: 'aldı.',
        kind: 'yuklem',
        question: '—',
        note: 'Cümlenin temel yargısını taşıyan yüklemdir.',
      },
    ],
  },
  {
    id: 'se-3',
    chunks: [
      {
        text: 'Türkçe öğretmeni',
        kind: 'ozne',
        question: 'Anlatan kim?',
        note: 'Belirtisiz isim tamlaması olduğu için tek parça özne olarak alınır.',
      },
      {
        text: 'yeni ödevi',
        kind: 'belirtili-nesne',
        question: 'Neyi anlattı?',
        note: 'Belirtme hâl eki (-i) almış sıfat tamlamasıdır.',
      },
      {
        text: 'sınıfa',
        kind: 'yer-tamlayici',
        question: 'Nereye / kime anlattı?',
        note: '“-a” yönelme hâl eki almış yer tamlayıcısıdır.',
      },
      {
        text: 'açıkça',
        kind: 'zarf-tamlayici',
        question: 'Nasıl anlattı?',
        note: 'Anlatma biçimini gösteren durum zarfıdır.',
      },
      {
        text: 'anlattı.',
        kind: 'yuklem',
        question: '—',
        note: 'Cümlede işi bildiren yüklemdir.',
      },
    ],
  },
  {
    id: 'se-4',
    chunks: [
      {
        text: 'İzmir’in serin rüzgârı',
        kind: 'ozne',
        question: 'Hissedilen ne?',
        note: 'Belirtili isim tamlaması bölünmez. Edilgen fiilde sözde özne görevindedir.',
      },
      {
        text: 'akşamüstü',
        kind: 'zarf-tamlayici',
        question: 'Ne zaman hissediliyordu?',
        note: 'Zaman anlamı taşır; zarf tamlayıcısıdır.',
      },
      {
        text: 'sahilde',
        kind: 'yer-tamlayici',
        question: 'Nerede hissediliyordu?',
        note: '“-de” bulunma hâl eki almış yer tamlayıcısıdır.',
      },
      {
        text: 'hissediliyordu.',
        kind: 'yuklem',
        question: '—',
        note: 'Cümlenin temel yargısını oluşturan çekimli fiildir.',
      },
    ],
  },
];

type TrapElem = 'ozne' | 'belirtisiz-nesne' | 'yer-tamlayici' | 'zarf-tamlayici';

const TRAP_DRILLS: {
  id: string;
  sentence: string;
  target: string;
  options: [TrapElem, TrapElem];
  answer: TrapElem;
  explanation: string;
}[] = [
  {
    id: 'td-1',
    sentence: 'Kışın dallardaki kar güneş açınca eridi.',
    target: 'dallardaki kar',
    options: ['ozne', 'belirtisiz-nesne'],
    answer: 'ozne',
    explanation: 'İlk sorulan “Eriyen ne?” sorusunun yanıtı olduğu için öznedir.',
  },
  {
    id: 'td-2',
    sentence: 'Dedesi ona doğum gününde güzel bir saat aldı.',
    target: 'güzel bir saat',
    options: ['ozne', 'belirtisiz-nesne'],
    answer: 'belirtisiz-nesne',
    explanation: 'Özne (“dedesi”) bulunduktan sonra “Ne aldı?” sorusuna yanıt verir; belirtisiz nesnedir.',
  },
  {
    id: 'td-3',
    sentence: 'Çocuk soğukta hızla içeri koştu.',
    target: 'içeri',
    options: ['yer-tamlayici', 'zarf-tamlayici'],
    answer: 'zarf-tamlayici',
    explanation: 'Yer-yön zarfı hâl eki almadığı için (“içeri”) zarf tamlayıcısıdır.',
  },
  {
    id: 'td-4',
    sentence: 'Çocuk soğukta hızla içeriye koştu.',
    target: 'içeriye',
    options: ['yer-tamlayici', 'zarf-tamlayici'],
    answer: 'yer-tamlayici',
    explanation: '“-e” yönelme hâl ekini aldığı anda (“içeriye”) yer tamlayıcısı olur.',
  },
  {
    id: 'td-5',
    sentence: 'Pencereden odaya ince bir ışık sızıyordu.',
    target: 'ince bir ışık',
    options: ['ozne', 'belirtisiz-nesne'],
    answer: 'ozne',
    explanation: '“Sızan ne?” sorusunun ilk yanıtıdır; bu nedenle öznedir.',
  },
  {
    id: 'td-6',
    sentence: 'Şiddetli yağmur dün gece başladı.',
    target: 'dün gece',
    options: ['yer-tamlayici', 'zarf-tamlayici'],
    answer: 'zarf-tamlayici',
    explanation: '“Ne zaman başladı?” sorusuna yanıt verdiği için zarf tamlayıcısıdır.',
  },
];

interface ElementQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const ELEMENT_QUIZ: ElementQuizQ[] = [
  {
    id: 'eq-1',
    stem: '“Okulumuzun tiyatro kulübü dün akşam muhteşem bir oyun sergiledi.” cümlesinin öge dizilişi aşağıdakilerden hangisidir?',
    options: [
      'Özne / Zarf Tamlayıcısı / Belirtisiz Nesne / Yüklem',
      'Özne / Yer Tamlayıcısı / Belirtili Nesne / Yüklem',
      'Belirtisiz Nesne / Zarf Tamlayıcısı / Özne / Yüklem',
      'Özne / Zarf Tamlayıcısı / Belirtili Nesne / Yüklem',
    ],
    correctIndex: 0,
    explanation:
      'Özne: Okulumuzun tiyatro kulübü · Zarf T.: dün akşam · Belirtisiz Nesne: muhteşem bir oyun · Yüklem: sergiledi.',
  },
  {
    id: 'eq-2',
    stem: '“Çocuklar bahçedeki kırmızı topu heyecanla arıyordu.” cümlesinde vurgulanan öge hangisidir?',
    options: ['Özne', 'Belirtili nesne', 'Zarf tamlayıcısı', 'Yer tamlayıcısı'],
    correctIndex: 2,
    explanation:
      'Fiil cümlelerinde vurgu yüklemin hemen önündeki ögededir. “Arıyordu” yükleminden önce gelen “heyecanla” zarf tamlayıcısıdır.',
  },
  {
    id: 'eq-3',
    stem: 'Aşağıdaki cümlelerin hangisinde yüklem birleşik fiil olduğu için iki sözcükten oluşmuştur?',
    options: [
      'Yazar bu şehre dün geldi.',
      'Küçük çocuk annesine yardım etti.',
      'Öğrenci kalemini sınıfta unuttu.',
      'Kuşlar gökyüzünde süzülüyor.',
    ],
    correctIndex: 1,
    explanation:
      '“Yardım etmek” yardımcı eylemle kurulmuş birleşik fiildir; ögeler bulunurken bölünmeden tek yüklem olarak alınır.',
  },
  {
    id: 'eq-4',
    stem: 'Aşağıdaki cümlelerin hangisinde yön bildiren sözcük zarf tamlayıcısı görevindedir?',
    options: [
      'Kardeşim hızla aşağıya indi.',
      'Kapıyı açıp dışarı çıktı.',
      'Topu bahçeye attılar.',
      'Çantasını masaya bıraktı.',
    ],
    correctIndex: 1,
    explanation:
      '“Dışarı” sözcüğü hâl eki almadığı için yer-yön zarfı tamlayıcısıdır; diğerlerinde “-e” eki olduğundan yer tamlayıcısıdır.',
  },
  {
    id: 'eq-5',
    stem: '“Baharın gelişi herkese umut verdi.” cümlesi kaç ögeden oluşmuştur ve öznesi nedir?',
    options: [
      '3 öge — Özne: “Baharın”',
      '4 öge — Özne: “Baharın gelişi”',
      '4 öge — Özne: “umut”',
      '3 öge — Özne: “herkese”',
    ],
    correctIndex: 1,
    explanation:
      'Özne: Baharın gelişi (tamlama bölünmez) · Yer T.: herkese · Belirtisiz Nesne: umut · Yüklem: verdi (Toplam 4 öge).',
  },
  {
    id: 'eq-6',
    stem: 'Aşağıdaki cümlelerin hangisinde gizli özne kullanılmıştır?',
    options: [
      'Öğrenciler erken uyandı.',
      'Rüzgâr yaprakları savurdu.',
      'Hafta sonu müzeyi gezdik.',
      'Öğretmen tahtaya yazı yazdı.',
    ],
    correctIndex: 2,
    explanation:
      '“Gezdik” yükleminin öznesi (“biz”) cümlede açıkça yazılmamış, kişi ekinden anlaşılmıştır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SentenceElementsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SentenceElementsPageProps) {
  const [guideTab, setGuideTab] = useState<'core' | 'helper'>('core');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [selectedChunkIdx, setSelectedChunkIdx] = useState(0);
  const [showAllRoles, setShowAllRoles] = useState(false);

  const [trapAnswers, setTrapAnswers] = useState<Record<string, TrapElem>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('tr-5');
  const activeSample = SENTENCE_SAMPLES[sampleIdx];
  const activeChunk =
    activeSample.chunks[selectedChunkIdx] ?? activeSample.chunks[0];

  const trapAnswered = Object.keys(trapAnswers).length;
  const trapCorrect = TRAP_DRILLS.filter(
    (d) => trapAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = ELEMENT_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = ELEMENT_QUIZ.filter(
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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'turkce' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Türkçe
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Cümlenin Ögeleri</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
            Türkçe · 5. Ünite · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Cümlenin Ögeleri
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Temel ögeler (yüklem, özne), yardımcı ögeler (nesne, yer tamlayıcısı, zarf
            tamlayıcısı), söz öbeği bütünlüğü ve cümlede vurgu kurallarını etkileşimli
            çözümleyicilerle kavra.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-5')}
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
            Sözel · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Öge Bulma Sırası</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Yüklem → Özne → Diğer
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            60 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Tabbed Elements Guide */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Öge Türleri ve Sorular Rehberi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Ögeleri bulurken her zaman önce yüklemi, ardından özneyi, en son yardımcı
              ögeleri sor.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Öge grupları"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={guideTab === 'core'}
              onClick={() => setGuideTab('core')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                guideTab === 'core'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Temel Ögeler (2)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={guideTab === 'helper'}
              onClick={() => setGuideTab('helper')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                guideTab === 'helper'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Yardımcı Ögeler (4)
            </button>
          </div>
        </div>

        <div
          className={`mt-5 grid grid-cols-1 gap-4 ${
            guideTab === 'core' ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {(guideTab === 'core' ? CORE_GUIDE : HELPER_GUIDE).map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.name}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
                  {item.questions}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.rule}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-2.5 text-xs italic text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {item.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Interactive Sentence Element Analyzer */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Etkileşimli Cümle Ögelerine Ayırıcı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her söz öbeğine tıklayarak yükleme sorulan soruyu ve öge görevini incele.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SENTENCE_SAMPLES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSampleIdx(idx);
                  setSelectedChunkIdx(0);
                }}
                className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                  idx === sampleIdx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Cümle {idx + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowAllRoles((prev) => !prev)}
              className="h-8 rounded-md border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {showAllRoles ? 'Etiketleri Gizle' : 'Tüm Ögeleri Göster'}
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-3">
            {activeSample.chunks.map((chunk, idx) => {
              const isSelected = idx === selectedChunkIdx;
              const meta = ELEMENT_META[chunk.kind];
              const colored = showAllRoles || isSelected;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedChunkIdx(idx)}
                  className={`flex flex-col items-start rounded-lg border px-4 py-2.5 text-left transition-colors ${
                    colored
                      ? meta.badge
                      : 'border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-700'
                  } ${isSelected ? 'ring-2 ring-[#0F2D59]/30' : ''}`}
                >
                  <span className="text-base font-semibold sm:text-lg">
                    {chunk.text}
                  </span>
                  {colored && (
                    <span className="mt-0.5 font-mono text-[11px] font-semibold opacity-90">
                      {meta.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="font-mono text-sm text-slate-900 dark:text-slate-100">
                “{activeChunk.text}”
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#0F2D59] dark:text-amber-400">
                {ELEMENT_META[activeChunk.kind].label}
              </span>
              {activeChunk.question !== '—' && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Soru: {activeChunk.question}
                  </span>
                </>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeChunk.note}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Trap Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Karıştırılan İkililer Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Özne–belirtisiz nesne ve yer tamlayıcısı–zarf tamlayıcısı farkını altı
              örnekte test et.
            </p>
          </div>
          {trapAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {trapCorrect}/{TRAP_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {TRAP_DRILLS.map((drill) => {
            const chosen = trapAnswers[drill.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === drill.answer;

            return (
              <div
                key={drill.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    “{drill.sentence}”
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Söz öbeği:{' '}
                    <span className="font-mono font-semibold text-[#0F2D59] dark:text-amber-400">
                      {drill.target}
                    </span>
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {drill.options.map((opt) => {
                    const selected = chosen === opt;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (selected) {
                      cls =
                        opt === drill.answer
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-red-300 bg-red-50 text-red-800';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setTrapAnswers((prev) => ({ ...prev, [drill.id]: opt }))
                        }
                        className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                      >
                        {ELEMENT_META[opt].label}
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
                      <strong>
                        {isCorrect
                          ? 'Doğru: '
                          : `Yanlış (Doğru: ${ELEMENT_META[drill.answer].label}): `}
                      </strong>
                      {drill.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Critical Rules */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. Cümlede Vurgu, Söz Öbekleri ve Ara Söz
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Kural 01 · Vurgu
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Yüklemden Önceki Öge
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Fiil cümlelerinde vurgu yüklemin hemen solundaki ögededir. İsim
              cümlelerinde ise vurgu doğrudan yüklemin kendisindedir.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
              Kural 02 · Bütünlük
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Söz Öbekleri Bölünmez
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              İsim ve sıfat tamlamaları, deyimler, birleşik fiiller ve fiilimsi grupları
              öge ayrımında tek parça olarak değerlendirilir.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Kural 03 · Ara Söz
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              İki Virgül Arası Açıklama
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “İzmir’e, doğduğum şehre, döndüm.” örneğinde ara söz kendisinden önceki
              ögenin (yer tamlayıcısı) açıklayıcısıdır.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Cümlenin Ögeleri Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{ELEMENT_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-[#0F2D59] hover:text-[#193d73] dark:text-amber-400"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {ELEMENT_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'verbals' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Fiilimsiler
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'verb-voice' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Konu: Fiilde Çatı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
