import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import BookletTopicTestsSection from './BookletTopicTestsSection';
import { TR1_FIILIMSI_TESTS } from '../data/bookletTr1Tests';

interface VerbalsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type VerbalTab = 'isim' | 'sifat' | 'zarf';

const VERBAL_GUIDES: Record<
  VerbalTab,
  {
    title: string;
    altName: string;
    formula: string;
    suffixes: string;
    role: string;
    examples: { sentence: string; highlight: string; note: string }[];
    warning: string;
  }
> = {
  isim: {
    title: 'İsim-Fiil',
    altName: 'Ad-Eylem',
    formula: 'Kodlama: ma – ış – mak',
    suffixes: '-ma / -me,  -ış / -iş / -uş / -üş,  -mak / -mek',
    role: 'Fiil kök veya gövdelerine gelerek onları cümlede isim görevinde kullanır; olumsuzluk eki (-ma/-me) alabilir.',
    examples: [
      {
        sentence: 'Kitap okuma alışkanlığı kelime hazinesini geliştirir.',
        highlight: 'oku-ma',
        note: 'Eylem anlamını koruduğu için isim-fiildir.',
      },
      {
        sentence: 'Çocuğun neşeyle gülüşü hepimizi mutlu etti.',
        highlight: 'gül-üş',
        note: '“Gülme eylemi” anlamıyla isim-fiildir.',
      },
      {
        sentence: 'Yeni bir dil öğrenmek sabır ve düzen ister.',
        highlight: 'öğren-mek',
        note: '“-mek” ekiyle cümlenin öznesi olmuştur.',
      },
    ],
    warning:
      'Dikkat: Olumsuzluk eki (-ma/-me) alan sözcük ile isim-fiil, ve “dondurma, dolma, ekmek, çakmak, giriş” gibi kalıcı isim olmuş sözcükler birbirine karıştırılmamalıdır.',
  },
  sifat: {
    title: 'Sıfat-Fiil',
    altName: 'Ortaç',
    formula: 'Kodlama: an – ası – mez – ar – dik – ecek – miş',
    suffixes: '-an / -en,  -ası / -esi,  -maz / -mez,  -ar / -er,  -dık / -dik,  -acak / -ecek,  -mış / -miş',
    role: 'Fiilleri cümlede sıfat görevinde kullanır; önündeki ismi niteler. İsim düşerse “adlaşmış sıfat-fiil” olur.',
    examples: [
      {
        sentence: 'Kırılan vazonun parçalarını dikkatle topladık.',
        highlight: 'kırıl-an',
        note: '“Vazo” ismini niteleyen sıfat-fiildir.',
      },
      {
        sentence: 'Gelecek hafta okulda bilim şenliği başlayacak.',
        highlight: 'gel-ecek',
        note: '“Hafta” isminin önünde olduğu için sıfat-fiildir.',
      },
      {
        sentence: 'Çalışanlar sınavın sonunda emeğinin karşılığını aldı.',
        highlight: 'çalış-an-lar',
        note: '“Çalışan kişiler” anlamında adlaşmış sıfat-fiildir.',
      },
    ],
    warning:
      'Dikkat: “-mez, -ar, -ecek, -miş” ekleri yüklemde zaman (kip) eki olarak kullanıldığında fiilimsi değil çekimli fiil olur (“Yarın gelecek.” → çekimli fiil).',
  },
  zarf: {
    title: 'Zarf-Fiil',
    altName: 'Bağ-Fiil / Ulaç',
    formula: 'Cümleye durum (“nasıl?”) veya zaman (“ne zaman?”) anlamı katar',
    suffixes: '-ken,  -alı,  -asiye,  -ip,  -arak,  -dıkça,  -madan,  -ince,  -maksızın,  -r…-maz,  -a…-a',
    role: 'Fiilleri ve fiilimsileri durum veya zaman yönünden niteler; kendisinden sonra virgül kullanılmaz (art arda gelenler hariç).',
    examples: [
      {
        sentence: 'Öğrenciler konuyu dikkatle dinleyip not aldı.',
        highlight: 'dinley-ip',
        note: '“Nasıl?” sorusuna yanıt verir (Durum).',
      },
      {
        sentence: 'Yağmur başlayınca herkes kapalı alana geçti.',
        highlight: 'başlay-ınca',
        note: '“Ne zaman?” sorusuna yanıt verir (Zaman).',
      },
      {
        sentence: 'Eve gelir gelmez ellerini yıkadı.',
        highlight: 'gel-ir gel-mez',
        note: 'İkileme biçiminde zaman zarf-fiilidir.',
      },
    ],
    warning:
      'Dikkat: “-ken” eki isimlere geldiğinde zarf-fiil sayılmaz (“Çocukken çok oynardık.” → fiilimsi değildir, çünkü kökü isimdir).',
  },
};

type TokenKind = 'isim' | 'sifat' | 'zarf' | 'kalici' | 'fiil' | 'plain';

interface WordToken {
  text: string;
  kind: TokenKind;
  suffix?: string;
  detail?: string;
}

const TOKEN_STYLES: Record<Exclude<TokenKind, 'plain'>, { bg: string; label: string }> = {
  isim: { bg: 'bg-blue-50 border-blue-300 text-blue-900', label: 'İsim-Fiil' },
  sifat: { bg: 'bg-emerald-50 border-emerald-300 text-emerald-900', label: 'Sıfat-Fiil' },
  zarf: { bg: 'bg-amber-50 border-amber-300 text-amber-900', label: 'Zarf-Fiil' },
  kalici: { bg: 'bg-slate-100 border-slate-400 text-slate-900', label: 'Kalıcı İsim' },
  fiil: { bg: 'bg-red-50 border-red-200 text-red-900', label: 'Çekimli Fiil' },
};

const ANALYZER_SAMPLES: { id: string; tokens: WordToken[] }[] = [
  {
    id: 'vs-1',
    tokens: [
      {
        text: 'Koşarak',
        kind: 'zarf',
        suffix: '-arak',
        detail: '“Nasıl geldi?” sorusuna yanıt verir; durum bildiren zarf-fiildir.',
      },
      {
        text: 'gelen',
        kind: 'sifat',
        suffix: '-en',
        detail: '“Çocuk” ismini nitelediği için sıfat-fiildir (ortaç).',
      },
      { text: 'çocuk,', kind: 'plain' },
      { text: 'parktaki', kind: 'plain' },
      {
        text: 'dondurmayı',
        kind: 'kalici',
        suffix: '-ma (kalıcı)',
        detail: 'Olumsuzu (“dondurmama”) yapılamaz; bir yiyecek adı olduğu için kalıcı isimdir.',
      },
      {
        text: 'görünce',
        kind: 'zarf',
        suffix: '-ünce',
        detail: '“Ne zaman gülümsedi?” sorusuna yanıt verir; zaman bildiren zarf-fiildir.',
      },
      {
        text: 'gülümsedi.',
        kind: 'fiil',
        suffix: '-di (kip eki)',
        detail: 'Görülen geçmiş zaman kipiyle çekimlenmiş yüklem fiilidir, fiilimsi değildir.',
      },
    ],
  },
  {
    id: 'vs-2',
    tokens: [
      {
        text: 'Okumayı',
        kind: 'isim',
        suffix: '-ma',
        detail: 'Eylem anlamını koruduğu için isim-fiildir (ad-eylem).',
      },
      {
        text: 'seven',
        kind: 'sifat',
        suffix: '-en',
        detail: '“Öğrenci” ismini niteleyen sıfat-fiildir.',
      },
      { text: 'öğrenci,', kind: 'plain' },
      { text: 'planlı', kind: 'plain' },
      {
        text: 'çalışıp',
        kind: 'zarf',
        suffix: '-ıp',
        detail: 'Cümleye durum anlamı katan zarf-fiildir.',
      },
      { text: 'sınavda', kind: 'plain' },
      {
        text: 'başardı.',
        kind: 'fiil',
        suffix: '-dı (kip eki)',
        detail: 'Çekimli fiil ve cümlenin yüklemidir.',
      },
    ],
  },
  {
    id: 'vs-3',
    tokens: [
      { text: 'Güneş', kind: 'plain' },
      {
        text: 'batmadan',
        kind: 'zarf',
        suffix: '-madan',
        detail: '“Ne zaman dönmek isteyen?” sorusuna yanıt veren zaman zarf-fiilidir.',
      },
      { text: 'eve', kind: 'plain' },
      {
        text: 'dönmek',
        kind: 'isim',
        suffix: '-mek',
        detail: '“-mek” eki almış isim-fiildir.',
      },
      {
        text: 'isteyen',
        kind: 'sifat',
        suffix: '-en',
        detail: '“Grup” ismini niteleyen sıfat-fiildir.',
      },
      { text: 'grup', kind: 'plain' },
      { text: 'yola', kind: 'plain' },
      {
        text: 'çıktı.',
        kind: 'fiil',
        suffix: '-tı (kip eki)',
        detail: 'Görülen geçmiş zamanla çekimlenmiş yüklemdir.',
      },
    ],
  },
];

type TrapChoice = 'fiilimsi' | 'kalici' | 'fiil';

const TRAP_LABELS: Record<TrapChoice, string> = {
  fiilimsi: 'Fiilimsi',
  kalici: 'Kalıcı İsim',
  fiil: 'Çekimli Fiil',
};

const TRAP_ITEMS: {
  id: string;
  sentence: string;
  word: string;
  answer: TrapChoice;
  explanation: string;
}[] = [
  {
    id: 'trp-1',
    sentence: 'Annemin yaptığı dolma çok lezzetli olmuş.',
    word: 'dolma',
    answer: 'kalici',
    explanation: 'Bir yemeğin adı olduğu ve eylem anlamını yitirdiği için kalıcı isimdir.',
  },
  {
    id: 'trp-2',
    sentence: 'Yarınki toplantıya sakın geç kalma.',
    word: 'kalma',
    answer: 'fiil',
    explanation: '“-ma” burada isim-fiil eki değil, emir kipinin olumsuzluk ekidir.',
  },
  {
    id: 'trp-3',
    sentence: 'Sergideki tabloları incelemek bana iyi geldi.',
    word: 'incelemek',
    answer: 'fiilimsi',
    explanation: '“-mek” eki alarak eylem anlamını koruduğu için isim-fiildir.',
  },
  {
    id: 'trp-4',
    sentence: 'Giriş kapısının önünde uzun bir sıra vardı.',
    word: 'Giriş',
    answer: 'kalici',
    explanation: 'Bir yerin/bölümün adı olarak kalıplaştığı için kalıcı isimdir.',
  },
  {
    id: 'trp-5',
    sentence: 'Kışın soğuk günleri yavaş yavaş gelecek.',
    word: 'gelecek',
    answer: 'fiil',
    explanation: 'Yüklem görevinde gelecek zaman kipiyle çekimlenmiş fiildir.',
  },
  {
    id: 'trp-6',
    sentence: 'Gelecek hafta okulda bilim şenliği düzenlenecek.',
    word: 'Gelecek',
    answer: 'fiilimsi',
    explanation: '“Hafta” isminin önüne gelip onu nitelediği için sıfat-fiildir.',
  },
];

interface VerbalQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const VERBAL_QUIZ: VerbalQuizQ[] = [
  {
    id: 'fq-1',
    stem: '“Gülümseyerek sınıfa giren öğretmen, öğrencilere okuma listesini dağıttı.” cümlesindeki fiilimsi türleri aşağıdakilerden hangisidir?',
    options: [
      '2 sıfat-fiil, 1 zarf-fiil',
      '1 isim-fiil, 1 sıfat-fiil, 1 zarf-fiil',
      '2 isim-fiil, 1 sıfat-fiil',
      '1 sıfat-fiil, 2 zarf-fiil',
    ],
    correctIndex: 1,
    explanation:
      '“Gülümseyerek” (zarf-fiil, -erek), “giren” (sıfat-fiil, -en) ve “okuma” (isim-fiil, -ma). Üç türden birer tane vardır.',
  },
  {
    id: 'fq-2',
    stem: 'Aşağıdaki cümlelerin hangisinde isim-fiil eki aldığı hâlde kalıcı isim olmuş bir sözcük kullanılmıştır?',
    options: [
      'Yüzmek sağlığımız için çok faydalıdır.',
      'Bu akşam masaya taze ekmek koyduk.',
      'Soruları dikkatli çözmeye çalışıyor.',
      'Bahçedeki çiçeklerin açışını izledik.',
    ],
    correctIndex: 1,
    explanation:
      '“Ekmek” sözcüğü “-mek” ekini almış ancak bir yiyeceğin adı olarak kalıcı isim hâline gelmiştir.',
  },
  {
    id: 'fq-3',
    stem: 'Aşağıdaki cümlelerin hangisinde sıfat-fiil (ortaç) vardır?',
    options: [
      'Kırılan vazonun parçalarını özenle topladık.',
      'Kardeşim her akşam erken uyur.',
      'Ödevlerini bitirip oyun oynadı.',
      'Şiir okumayı çok seviyor.',
    ],
    correctIndex: 0,
    explanation:
      '“Kırılan” sözcüğü “-an” ekini alarak “vazo” ismini nitelediği için sıfat-fiildir.',
  },
  {
    id: 'fq-4',
    stem: '“Yağmur başlayınca herkes kapalı alana koştu.” cümlesindeki zarf-fiil cümleye hangi anlamı katmıştır?',
    options: ['Durum', 'Zaman', 'Koşul', 'Amaç'],
    correctIndex: 1,
    explanation:
      '“Ne zaman koştu?” sorusuna “yağmur başlayınca” yanıtı verildiğinden zaman anlamı katar.',
  },
  {
    id: 'fq-5',
    stem: 'Aşağıdaki cümlelerin hangisinde “-ecek/-acak” eki sıfat-fiil görevinde kullanılmıştır?',
    options: [
      'Bu kitap yakında raflarda olacak.',
      'Yarın sabah erken yola çıkacağız.',
      'Çözülecek soruları masanın üzerine bıraktım.',
      'Öğretmen yeni konuyu bugün anlatacak.',
    ],
    correctIndex: 2,
    explanation:
      '“Çözülecek soruları” tamlamasında “-ecek” eki ismi nitelediği için sıfat-fiildir; diğerlerinde gelecek zaman kipidir.',
  },
  {
    id: 'fq-6',
    stem: '“Konuşanları dinlemeden karar vermek doğru değildir.” cümlesinde aşağıdaki fiilimsi türlerinden hangileri vardır?',
    options: [
      'Yalnızca isim-fiil ve zarf-fiil',
      'Yalnızca sıfat-fiil ve isim-fiil',
      'İsim-fiil, sıfat-fiil ve zarf-fiil',
      'Yalnızca zarf-fiil',
    ],
    correctIndex: 2,
    explanation:
      '“Konuşanları” (adlaşmış sıfat-fiil, -an), “dinlemeden” (zarf-fiil, -meden) ve “vermek” (isim-fiil, -mek).',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function VerbalsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: VerbalsPageProps) {
  const [guideTab, setGuideTab] = useState<VerbalTab>('isim');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [selectedTokenIdx, setSelectedTokenIdx] = useState<number>(0);
  const [revealAll, setRevealAll] = useState(false);

  const [trapAnswers, setTrapAnswers] = useState<Record<string, TrapChoice>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('tr-4');
  const activeGuide = VERBAL_GUIDES[guideTab];
  const activeSample = ANALYZER_SAMPLES[sampleIdx];
  const activeToken =
    activeSample.tokens[selectedTokenIdx] ?? activeSample.tokens[0];

  const trapAnswered = Object.keys(trapAnswers).length;
  const trapCorrect = TRAP_ITEMS.filter(
    (item) => trapAnswers[item.id] === item.answer
  ).length;

  const quizAnswered = VERBAL_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = VERBAL_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Fiilimsiler (Eylemsiler)</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
            Türkçe · 4. Ünite · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Fiilimsiler (Eylemsiler)
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            İsim-fiil, sıfat-fiil ve zarf-fiil eklerini örnekleriyle karşılaştır; cümle
            içindeki sözcüklere tıklayarak fiilimsi, kalıcı isim ve çekimli fiil farkını
            pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-4')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Gruplar</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            İsim · Sıfat · Zarf
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            55 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Tabbed Suffix Guide */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Fiilimsi Türleri ve Ek Rehberi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her türün kodlamasını, eklerini, görevini ve sınavdaki kritik uyarısını
              incele.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Fiilimsi türleri"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'isim', label: 'İsim-Fiil' },
                { id: 'sifat', label: 'Sıfat-Fiil' },
                { id: 'zarf', label: 'Zarf-Fiil' },
              ] as const
            ).map((tab) => {
              const active = guideTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGuideTab(tab.id)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {activeGuide.title}{' '}
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  ({activeGuide.altName})
                </span>
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{activeGuide.role}</p>
            </div>
            <p className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
              {activeGuide.formula}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Başlıca Ekler</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {activeGuide.suffixes}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {activeGuide.examples.map((ex, i) => (
              <div
                key={i}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  “{ex.sentence}”
                </p>
                <div className="mt-3 border-t border-slate-100 pt-2 dark:border-slate-800">
                  <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                    {ex.highlight}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{ex.note}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:text-amber-100">
            {activeGuide.warning}
          </p>
        </div>
      </section>

      {/* SECTION 2: Interactive Sentence Analyzer */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Cümle İçi Fiilimsi Çözümleyici
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Vurgulu sözcüklere tıklayarak aldıkları ekleri ve görevlerini incele.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ANALYZER_SAMPLES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSampleIdx(idx);
                  setSelectedTokenIdx(0);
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
              onClick={() => setRevealAll((prev) => !prev)}
              className="h-8 rounded-md border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {revealAll ? 'Renkleri Gizle' : 'Tüm Türleri Göster'}
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-2">
            {activeSample.tokens.map((tok, idx) => {
              if (tok.kind === 'plain') {
                return (
                  <span
                    key={idx}
                    className="inline-flex h-10 items-center px-1 text-base font-medium text-slate-700 sm:text-lg dark:text-slate-300"
                  >
                    {tok.text}
                  </span>
                );
              }

              const isSelected = idx === selectedTokenIdx;
              const style = TOKEN_STYLES[tok.kind];

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedTokenIdx(idx)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-base font-semibold transition-colors sm:text-lg ${
                    revealAll || isSelected
                      ? style.bg
                      : 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-700'
                  } ${isSelected ? 'ring-2 ring-[#0F2D59]/30' : ''}`}
                >
                  <span>{tok.text}</span>
                </button>
              );
            })}
          </div>

          {activeToken && activeToken.kind !== 'plain' && (
            <div className="mt-6 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="font-mono text-sm text-slate-900 dark:text-slate-100">
                  “{activeToken.text.replace(/[.,]/g, '')}”
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-[#0F2D59] dark:text-amber-400">
                  {TOKEN_STYLES[activeToken.kind].label}
                </span>
                {activeToken.suffix && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-400">
                      Ek: {activeToken.suffix}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeToken.detail}
              </p>
            </div>
          )}

          {/* Legend */}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <span>Mavi: İsim-Fiil</span>
            <span>Yeşil: Sıfat-Fiil</span>
            <span>Sarı: Zarf-Fiil</span>
            <span>Gri: Kalıcı İsim</span>
            <span>Kırmızı: Çekimli Fiil</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: Trap Classifier */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Fiilimsi mi, Kalıcı İsim mi, Çekimli Fiil mi?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Altı cümlede öne çıkan sözcüğün doğru görevini seç.
            </p>
          </div>
          {trapAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {trapCorrect}/{TRAP_ITEMS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {TRAP_ITEMS.map((item) => {
            const chosen = trapAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    “{item.sentence}”
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    İncelenen sözcük:{' '}
                    <span className="font-mono font-semibold text-[#0F2D59] dark:text-amber-400">
                      {item.word}
                    </span>
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(['fiilimsi', 'kalici', 'fiil'] as const).map((opt) => {
                    const selected = chosen === opt;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (selected) {
                      cls =
                        opt === item.answer
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-red-300 bg-red-50 text-red-800';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setTrapAnswers((prev) => ({ ...prev, [item.id]: opt }))
                        }
                        className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                      >
                        {TRAP_LABELS[opt]}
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
                          : `Yanlış (Doğru: ${TRAP_LABELS[item.answer]}): `}
                      </strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 3 Golden Tips */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. LGS’de Fiilimsi Bulmanın 3 Altın Kuralı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Kural 01</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Önce Yüklemi Ele
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Cümlede kip ve kişi eki almış çekimli fiiller fiilimsi olmaz; önce yüklemi
              belirleyip diğer fiil köklü sözcüklere bak.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">Kural 02</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Olumsuzluk Testi Yap
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Şüphelendiğin sözcüğe “-ma/-me” getirebiliyorsan fiilimsidir (“giriş” →
              “girmeyiş” anlam bozuluyorsa kalıcı isimdir).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">Kural 03</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Kökü Fiil mi Kontrol Et
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “Evdeken”, “çocukken” gibi isim soylu sözcüklere gelen “-ken” eki zarf-fiil
              oluşturmaz; fiilimsi ekleri yalnızca fiile gelir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Fiilimsiler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{VERBAL_QUIZ.length} yanıtlandı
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
          {VERBAL_QUIZ.map((question, qIdx) => {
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

      <BookletTopicTestsSection
        storageKey="rlgs-booklet-tr1-fiilimsi"
        sectionTitle="Kitapçık Konu Testleri · Fiilimsiler"
        sectionSubtitle="Türkçe 1. Ünite kitapçığındaki 3 konu testi (24 soru · tablo ve karma analizlerle)"
        tests={TR1_FIILIMSI_TESTS}
        accentHex="#B45309"
      />

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'paragraph' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Paragraf Yorumlama
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'sentence-elements' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Cümlenin Ögeleri
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
