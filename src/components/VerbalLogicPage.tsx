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

interface VerbalLogicPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface LogicPuzzle {
  id: string;
  title: string;
  category: string;
  prompt: string;
  slots: { id: string; label: string }[];
  items: string[];
  clues: string[];
  solution: Record<string, string>;
  explanation: string;
}

const PUZZLES: LogicPuzzle[] = [
  {
    id: 'p-race',
    title: 'Koşu Yarışı Sıralaması',
    category: 'Sıralama',
    prompt:
      'Ayşe, Berk, Can, Deniz ve Ece katıldıkları koşu yarışını farklı sıralarda tamamlamıştır. İpuçlarını okuyarak her sıraya doğru kişiyi yerleştir.',
    slots: [
      { id: '1', label: '1. Sıra' },
      { id: '2', label: '2. Sıra' },
      { id: '3', label: '3. Sıra' },
      { id: '4', label: '4. Sıra' },
      { id: '5', label: '5. Sıra' },
    ],
    items: ['Ayşe', 'Berk', 'Can', 'Deniz', 'Ece'],
    clues: [
      'Berk, yarışmayı 1. sırada tamamlamıştır.',
      'Can, Ece’den hemen sonra bitirmiştir (Ece → Can bloğu).',
      'Ayşe, sonuncu değildir ve Deniz’in hemen önündedir (Ayşe → Deniz bloğu).',
      'Deniz, 3. sırada değildir.',
    ],
    solution: {
      '1': 'Berk',
      '2': 'Ece',
      '3': 'Can',
      '4': 'Ayşe',
      '5': 'Deniz',
    },
    explanation:
      '1. sıra Berk’tir. Kalan 2–3–4–5 sıralarına iki ikili blok (Ece-Can ve Ayşe-Deniz) yerleşir. Deniz 3. olamayacağı için Ayşe-Deniz bloğu 4–5’e, Ece-Can bloğu ise 2–3’e yerleşir.',
  },
  {
    id: 'p-schedule',
    title: 'Haftalık Kurs Programı',
    category: 'Eşleştirme',
    prompt:
      'Bir okulda Pazartesi, Salı, Çarşamba ve Perşembe günleri her gün tek bir etkinlik olmak üzere Satranç, Resim, Gitar ve Tiyatro kursları verilmektedir.',
    slots: [
      { id: 'pzt', label: 'Pazartesi' },
      { id: 'sal', label: 'Salı' },
      { id: 'car', label: 'Çarşamba' },
      { id: 'per', label: 'Perşembe' },
    ],
    items: ['Satranç', 'Resim', 'Gitar', 'Tiyatro'],
    clues: [
      'Tiyatro dersi Perşembe günü yapılmaktadır.',
      'Gitar dersi Pazartesi ve Perşembe günleri yapılmaz.',
      'Gitar dersi Salı günü değildir.',
      'Resim dersi, Satranç dersinden hemen sonraki gündedir.',
    ],
    solution: {
      pzt: 'Satranç',
      sal: 'Resim',
      car: 'Gitar',
      per: 'Tiyatro',
    },
    explanation:
      'Perşembe Tiyatro’dur. Gitar Pazartesi, Salı ve Perşembe olamadığından Çarşamba’ya yerleşir. Kalan Pazartesi ve Salı günlerine sırasıyla Satranç ve Resim gelir.',
  },
  {
    id: 'p-shelf',
    title: 'Kitaplık Rafları Yerleşimi',
    category: 'Konum / Kat',
    prompt:
      'Dört raflı bir kitaplığın her rafında tek bir tür kitap (Roman, Şiir, Tarih, Bilim) bulunmaktadır. Rafları yukarıdan aşağıya doğru yerleştir.',
    slots: [
      { id: 'r4', label: '4. Raf (En üst)' },
      { id: 'r3', label: '3. Raf' },
      { id: 'r2', label: '2. Raf' },
      { id: 'r1', label: '1. Raf (En alt)' },
    ],
    items: ['Roman', 'Şiir', 'Tarih', 'Bilim'],
    clues: [
      'Roman kitapları en üst (4.) raftadır.',
      'Bilim kitapları, Şiir kitaplarının hemen üstündeki raftadır.',
      'Tarih kitapları en alt (1.) rafta değildir.',
    ],
    solution: {
      r4: 'Roman',
      r3: 'Tarih',
      r2: 'Bilim',
      r1: 'Şiir',
    },
    explanation:
      '4. raf Roman’dır. Tarih 1. rafta olamayacağı için Şiir-Bilim ikilisi 1–2. raflara yerleşmelidir (1: Şiir, 2: Bilim). Böylece 3. rafa Tarih kalır.',
  },
];

type CertaintyChoice = 'definitely-true' | 'possible' | 'definitely-false';

const CERTAINTY_LABELS: Record<CertaintyChoice, string> = {
  'definitely-true': 'Kesin Doğru',
  possible: 'Olabilir',
  'definitely-false': 'Kesin Yanlış',
};

interface CertaintyItem {
  id: string;
  statement: string;
  answer: CertaintyChoice;
  explanation: string;
}

const CERTAINTY_ITEMS: CertaintyItem[] = [
  {
    id: 'ci-1',
    statement: 'Derya 4. kattadır.',
    answer: 'definitely-true',
    explanation: 'Verilen öncülde doğrudan belirtildiği için her iki olasılıkta da doğrudur.',
  },
  {
    id: 'ci-2',
    statement: 'Berna 3. kattadır.',
    answer: 'possible',
    explanation:
      '1. olasılıkta (Cem:1, Ali:2, Berna:3) doğrudur; 2. olasılıkta (Berna:1, Cem:2, Ali:3) yanlıştır.',
  },
  {
    id: 'ci-3',
    statement: 'Ali 1. kattadır.',
    answer: 'definitely-false',
    explanation:
      'Ali, Cem’in bir üst katında oturduğu için en alt kat olan 1. katta oturması imkânsızdır.',
  },
  {
    id: 'ci-4',
    statement: 'Cem, Berna’dan daha alt kattadır.',
    answer: 'possible',
    explanation:
      '1. olasılıkta Cem (1) < Berna (3) iken 2. olasılıkta Cem (2) > Berna (1) durumundadır.',
  },
];

interface LogicQuizQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const LOGIC_QUIZ: LogicQuizQuestion[] = [
  {
    id: 'vl-1',
    stem: 'K, L, M ve N kitapları soldan sağa doğru yan yana dizilmiştir. M en soldadır (1.). N, K’nin hemen sağındadır. L, K’nin solunda değildir. Buna göre soldan 3. sırada hangi kitap vardır?',
    options: ['K', 'L', 'M', 'N'],
    correctIndex: 3,
    explanation:
      'M = 1. L, K’nin solunda olmadığı için K–N ikilisi 2 ve 3. sıraya, L ise 4. sıraya yerleşir: M, K, N, L. Soldan 3. sırada N vardır.',
  },
  {
    id: 'vl-2',
    stem: 'Ahmet, Burcu ve Ceyda Pazartesi, Salı ve Çarşamba günleri birer gün nöbet tutacaktır. Burcu Çarşamba günü nöbetçi değildir. Ahmet’in nöbeti Ceyda’dan bir gün öncedir. Buna göre Salı günü kim nöbetçidir?',
    options: ['Ahmet', 'Burcu', 'Ceyda', 'Kesin bilinemez'],
    correctIndex: 0,
    explanation:
      'Ahmet-Ceyda ikilisi Pazartesi-Salı olursa Çarşamba’ya Burcu kalır (öncüle aykırı). Bu nedenle sıra Pazartesi: Burcu, Salı: Ahmet, Çarşamba: Ceyda şeklindedir.',
  },
  {
    id: 'vl-3',
    stem: 'Bir rafta mavi, kırmızı, sarı ve yeşil renkli dört kutu yan yanadır. Sarı kutu en soldadır (1.). Mavi ve yeşil kutular yan yanadır. Buna göre aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Kırmızı kutu 2. veya 4. sıradadır.',
      'Mavi kutu 2. sıradadır.',
      'Kırmızı kutu en sağdadır.',
      'Yeşil kutu kırmızı kutunun hemen solundadır.',
    ],
    correctIndex: 0,
    explanation:
      'Sarı 1. sıradayken Mavi-Yeşil ikilisi ya (2–3) ya da (3–4) konumlarına yerleşir. Dolayısıyla Kırmızı kutu kesinlikle 2. veya 4. sıradadır.',
  },
  {
    id: 'vl-4',
    stem: 'Efe, Gizem, Hakan ve İrem farklı boylardadır. Hakan en uzun değildir. İrem, Gizem’den uzundur. Efe tüm arkadaşlarından kısadır. Buna göre gruptaki en uzun kişi kimdir?',
    options: ['Efe', 'Gizem', 'Hakan', 'İrem'],
    correctIndex: 3,
    explanation:
      'Efe en kısadır, Hakan en uzun değildir, Gizem de İrem’den kısadır. Geriye en uzun olabilecek tek kişi İrem kalır.',
  },
  {
    id: 'vl-5',
    stem: 'Selin, Tarık, Umut ve Yağmur Müzik veya Spor kulübünden birine katılacaktır. Her kulüpte 2 öğrenci vardır. Selin ve Yağmur aynı kulüptedir. Tarık Spor kulübündedir. Buna göre Umut hangi kulüptedir ve kiminle aynı kulüptedir?',
    options: [
      'Müzik kulübünde, Selin ile',
      'Müzik kulübünde, Tarık ile',
      'Spor kulübünde, Tarık ile',
      'Spor kulübünde, Yağmur ile',
    ],
    correctIndex: 2,
    explanation:
      'Spor kulübünde Tarık olduğu için yalnızca 1 kişilik yer kalmıştır. Aynı kulüpteki Selin ve Yağmur bu yüzden Müzik kulübüne gider. Geriye kalan Umut, Tarık ile Spor kulübündedir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function VerbalLogicPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: VerbalLogicPageProps) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [placements, setPlacements] = useState<Record<string, Record<string, string>>>({});
  const [checkedClues, setCheckedClues] = useState<Record<string, number[]>>({});
  const [showCheckFeedback, setShowCheckFeedback] = useState<Record<string, boolean>>({});
  const [revealedSolution, setRevealedSolution] = useState<Record<string, boolean>>({});

  // Certainty drill state
  const [certAnswers, setCertAnswers] = useState<Record<string, CertaintyChoice>>({});
  const [showPossibilities, setShowPossibilities] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('tr-6');
  const activePuzzle = PUZZLES[puzzleIdx];
  const currentPlacement = placements[activePuzzle.id] ?? {};
  const currentChecked = checkedClues[activePuzzle.id] ?? [];
  const isChecking = Boolean(showCheckFeedback[activePuzzle.id]);
  const isRevealed = Boolean(revealedSolution[activePuzzle.id]);

  const placementStats = useMemo(() => {
    const filled = activePuzzle.slots.filter((s) => Boolean(currentPlacement[s.id])).length;
    const correct = activePuzzle.slots.filter(
      (s) => currentPlacement[s.id] === activePuzzle.solution[s.id]
    ).length;
    const usedItems = Object.values(currentPlacement).filter(Boolean);
    const hasDuplicates = new Set(usedItems).size !== usedItems.length;
    const allCorrect = filled === activePuzzle.slots.length && correct === activePuzzle.slots.length;
    return { filled, correct, hasDuplicates, allCorrect };
  }, [activePuzzle, currentPlacement]);

  const handleAssignSlot = (slotId: string, value: string) => {
    setPlacements((prev) => ({
      ...prev,
      [activePuzzle.id]: {
        ...(prev[activePuzzle.id] ?? {}),
        [slotId]: value,
      },
    }));
    setShowCheckFeedback((prev) => ({ ...prev, [activePuzzle.id]: false }));
  };

  const handleToggleClue = (index: number) => {
    setCheckedClues((prev) => {
      const existing = prev[activePuzzle.id] ?? [];
      const next = existing.includes(index)
        ? existing.filter((i) => i !== index)
        : [...existing, index];
      return { ...prev, [activePuzzle.id]: next };
    });
  };

  const handleResetPuzzle = () => {
    setPlacements((prev) => ({ ...prev, [activePuzzle.id]: {} }));
    setCheckedClues((prev) => ({ ...prev, [activePuzzle.id]: [] }));
    setShowCheckFeedback((prev) => ({ ...prev, [activePuzzle.id]: false }));
    setRevealedSolution((prev) => ({ ...prev, [activePuzzle.id]: false }));
  };

  const handleRevealSolution = () => {
    setPlacements((prev) => ({
      ...prev,
      [activePuzzle.id]: { ...activePuzzle.solution },
    }));
    setShowCheckFeedback((prev) => ({ ...prev, [activePuzzle.id]: true }));
    setRevealedSolution((prev) => ({ ...prev, [activePuzzle.id]: true }));
  };

  const certAnsweredCount = CERTAINTY_ITEMS.filter(
    (item) => certAnswers[item.id] !== undefined
  ).length;
  const certCorrectCount = CERTAINTY_ITEMS.filter(
    (item) => certAnswers[item.id] === item.answer
  ).length;

  const quizAnsweredCount = LOGIC_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrectCount = LOGIC_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Sözel Mantık</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#BE123C] dark:text-rose-400">
            Türkçe · 3. ve 6. Ünite · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Sözel Mantık ve Muhakeme
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Verilen öncüllerden tablo kurmayı, kesin bilgileri ilk sıraya yerleştirmeyi,
            olasılıkları karşılaştırmayı ve tuzak seçenekleri elemeyi uygulamalı
            senaryolarla öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-6')}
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

      {/* Compact Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sözel · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Yöntem</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Tablo ve Eleme
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            50 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Uygulama İçeriği</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            3 tablo · 5 soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Logic Table Builder */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Etkileşimli Tablo Kurma Laboratuvarı
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Öncülleri kullandıkça üzerine tıklayarak işaretle, her bölmeye uygun seçeneği
              ata ve ardından tabloyu kontrol et.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mantık senaryosu seçimi"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {PUZZLES.map((p, idx) => {
              const active = idx === puzzleIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPuzzleIdx(idx)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {p.category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Prompt & Interactive Clues */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                Senaryo {puzzleIdx + 1} · {activePuzzle.category}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {activePuzzle.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {activePuzzle.prompt}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Öncüller (kullandıklarını işaretlemek için tıkla)
                </p>
                <ul className="mt-3 space-y-2">
                  {activePuzzle.clues.map((clue, cIdx) => {
                    const checked = currentChecked.includes(cIdx);
                    return (
                      <li key={cIdx}>
                        <button
                          type="button"
                          onClick={() => handleToggleClue(cIdx)}
                          className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                            checked
                              ? 'border-slate-200 bg-slate-50 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-800/70'
                              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                            }`}
                          >
                            {checked && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <span>{clue}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right: Interactive Placement Table */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Yerleştirme Tablosu
                  </span>
                  <span className="font-mono tabular-nums">
                    {placementStats.filled}/{activePuzzle.slots.length} dolu
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {activePuzzle.slots.map((slot) => {
                    const selectedVal = currentPlacement[slot.id] ?? '';
                    const isSlotCorrect =
                      isChecking && selectedVal === activePuzzle.solution[slot.id];
                    const isSlotWrong =
                      isChecking &&
                      selectedVal !== '' &&
                      selectedVal !== activePuzzle.solution[slot.id];

                    return (
                      <div
                        key={slot.id}
                        className={`flex flex-col gap-2.5 rounded-lg border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                          isSlotCorrect
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/70'
                            : isSlotWrong
                              ? 'border-red-300 bg-red-50/70 dark:border-red-700/70'
                              : 'border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                            {slot.label}
                          </span>
                          {isSlotCorrect && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Doğru
                            </span>
                          )}
                          {isSlotWrong && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400">
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              Hatalı
                            </span>
                          )}
                        </div>

                        <select
                          aria-label={`${slot.label} için seçim`}
                          value={selectedVal}
                          onChange={(e) => handleAssignSlot(slot.id, e.target.value)}
                          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#0F2D59] focus:outline-none sm:w-48 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        >
                          <option value="">Seçim yap...</option>
                          {activePuzzle.items.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>

                {placementStats.hasDuplicates && (
                  <p className="mt-3 text-xs font-medium text-amber-800 dark:text-amber-300">
                    Uyarı: Aynı seçeneği birden fazla bölmeye yerleştirdin. Her seçenek
                    yalnızca bir kez kullanılmalıdır.
                  </p>
                )}

                {isChecking && (
                  <div
                    className={`mt-4 rounded-lg border p-4 text-sm leading-relaxed ${
                      placementStats.allCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                        : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200'
                    }`}
                  >
                    <p className="font-semibold">
                      {isRevealed
                        ? 'Doğru çözüm gösteriliyor:'
                        : placementStats.allCorrect
                          ? 'Tebrikler! Tüm yerleşimler doğru.'
                          : `${placementStats.correct}/${activePuzzle.slots.length} bölme doğru. Öncülleri yeniden kontrol et.`}
                    </p>
                    {(placementStats.allCorrect || isRevealed) && (
                      <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                        {activePuzzle.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() =>
                    setShowCheckFeedback((prev) => ({
                      ...prev,
                      [activePuzzle.id]: true,
                    }))
                  }
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
                >
                  Tabloyu Kontrol Et
                </button>
                <button
                  type="button"
                  onClick={handleRevealSolution}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Çözümü Göster
                </button>
                <button
                  type="button"
                  onClick={handleResetPuzzle}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Temizle
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Strategy Guide */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. LGS Sözel Mantık Çözüm Stratejileri
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Adım 01 · Kesin Bilgiler
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Önce Sabit Veriyi Yaz
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “En üsttedir”, “1. sıradadır”, “Pazartesi günüdür” gibi kesin öncülleri
              tabloya ilk olarak yerleştir; olasılık sayısı hızla azalır.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
              Adım 02 · Blok Yöntemi
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Ardışıkları Birlikte Taşı
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “Hemen önce”, “hemen sonra” veya “yan yana” ifadelerini tek bir blok hâlinde
              çerçeveleyip kalan boşluklarda kaydırarak dene.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Adım 03 · Olumsuz Öncül
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              İki Tabloyu Karşılaştır
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Birden fazla geçerli dizilim çıkıyorsa “kesinlikle doğrudur” sorularında her
              iki tabloda da değişmeyen bilgiyi seç.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Certainty Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Kesin Doğru · Olabilir · Kesin Yanlış Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Aşağıdaki koşullara göre her yargının kesinlik durumunu belirle.
            </p>
          </div>
          {certAnsweredCount > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {certCorrectCount}/{CERTAINTY_ITEMS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4 text-sm leading-relaxed text-blue-950 dark:border-blue-800/70 dark:bg-blue-950/30 dark:text-blue-100">
            <span className="font-semibold">Koşullar: </span>
            Ali, Berna, Cem ve Derya 4 katlı bir binanın farklı katlarında oturmaktadır.{' '}
            <strong>Derya 4. kattadır.</strong> <strong>Ali, Cem’in bir üst katındadır.</strong>
          </div>

          <div className="mt-4 space-y-3">
            {CERTAINTY_ITEMS.map((item) => {
              const chosen = certAnswers[item.id];
              const answered = chosen !== undefined;
              const isCorrect = answered && chosen === item.answer;

              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.statement}
                    </p>
                    <div className="flex flex-wrap gap-1.5 shrink-0">
                      {(
                        ['definitely-true', 'possible', 'definitely-false'] as const
                      ).map((opt) => {
                        const selected = chosen === opt;
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-700';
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
                              setCertAnswers((prev) => ({
                                ...prev,
                                [item.id]: opt,
                              }))
                            }
                            className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                          >
                            {CERTAINTY_LABELS[opt]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {answered && (
                    <p
                      className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-200/80 pt-2 text-xs leading-relaxed dark:border-slate-700/80 ${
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
                            : `Yanlış (Doğru: ${CERTAINTY_LABELS[item.answer]}): `}
                        </strong>
                        {item.explanation}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowPossibilities((prev) => !prev)}
              className="text-xs font-semibold text-[#0F2D59] hover:text-[#193d73] dark:text-amber-400"
            >
              {showPossibilities
                ? 'Olasılık tablosunu gizle'
                : 'İki geçerli olasılık tablosunu göster'}
            </button>

            {showPossibilities && (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[320px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-2 pr-4 font-semibold">Kat</th>
                      <th className="py-2 pr-4 font-semibold">1. Olasılık</th>
                      <th className="py-2 font-semibold">2. Olasılık</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-800 dark:divide-slate-800 dark:text-slate-200">
                    <tr>
                      <td className="py-2 pr-4">4. Kat</td>
                      <td className="py-2 pr-4 font-semibold text-emerald-800 dark:text-emerald-300">Derya</td>
                      <td className="py-2 font-semibold text-emerald-800 dark:text-emerald-300">Derya</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">3. Kat</td>
                      <td className="py-2 pr-4">Berna</td>
                      <td className="py-2">Ali</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">2. Kat</td>
                      <td className="py-2 pr-4">Ali</td>
                      <td className="py-2">Cem</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">1. Kat</td>
                      <td className="py-2 pr-4">Cem</td>
                      <td className="py-2">Berna</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Sözel Mantık Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her soruda kısa bir taslak tablo çizip seçeneğe tıkla; çözümü anında incele.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnsweredCount}/{LOGIC_QUIZ.length} yanıtlandı
              {quizAnsweredCount > 0 ? ` · ${quizCorrectCount} doğru` : ''}
            </span>
            {quizAnsweredCount > 0 && (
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
          {LOGIC_QUIZ.map((question, qIdx) => {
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

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'sentence-elements' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Cümlenin Ögeleri
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams', mode: 'turkce' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Türkçe Branş Denemesine Geç
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
