import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Grid3X3,
  HelpCircle,
  Lightbulb,
  Pencil,
  RefreshCw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface SquareAreaSideLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type ModeTab = 'explore' | 'radical-write' | 'game' | 'quiz';
type AreaMode = 'perfect' | 'any';
type GameType = 'exact' | 'between' | 'perimeter';
type RadicalStatus = 'idle' | 'correct' | 'unsimplified' | 'wrong';

const RADICAL_POOL = [
  8, 12, 18, 20, 24, 27, 28, 32, 40, 44, 45, 48, 50, 52, 54, 60, 63, 68, 72, 75,
  80, 90, 98, 108, 112, 125, 128, 147, 150, 162, 175, 180, 200,
];

interface GameQuestion {
  id: number;
  type: GameType;
  area: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizItem {
  id: string;
  question: string;
  diagramLabel?: string;
  sideA?: number;
  sideB?: number;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const PERFECT_SQUARES = Array.from({ length: 20 }, (_, i) => (i + 1) * (i + 1)); // 1..400

function simplifyRadical(n: number): { outside: number; inside: number; formatted: string } {
  let outside = 1;
  let inside = Math.max(1, Math.round(n));
  let d = 2;
  while (d * d <= inside) {
    while (inside % (d * d) === 0) {
      outside *= d;
      inside /= d * d;
    }
    d += 1;
  }
  const formatted =
    inside === 1 ? `${outside}` : outside === 1 ? `√${inside}` : `${outside}√${inside}`;
  return { outside, inside, formatted };
}

function primeFactorization(n: number): { prime: number; exp: number }[] {
  const factors: { prime: number; exp: number }[] = [];
  let rem = Math.max(1, Math.round(n));
  let p = 2;
  while (p * p <= rem) {
    let exp = 0;
    while (rem % p === 0) {
      rem /= p;
      exp += 1;
    }
    if (exp > 0) factors.push({ prime: p, exp });
    p += 1;
  }
  if (rem > 1) factors.push({ prime: rem, exp: 1 });
  return factors;
}

function formatTr(n: number, digits = 2): string {
  return n.toLocaleString('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  });
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateGameQuestion(type: GameType, seedId: number): GameQuestion {
  if (type === 'exact') {
    const side = 4 + Math.floor(Math.random() * 17); // 4..20
    const area = side * side;
    const rawOptions = new Set<number>([side]);
    const offsets = [-3, -2, -1, 1, 2, 3, 4];
    for (const off of shuffle(offsets)) {
      if (rawOptions.size >= 4) break;
      const cand = side + off;
      if (cand >= 2 && cand <= 25) rawOptions.add(cand);
    }
    const opts = shuffle(Array.from(rawOptions)).map((v) => `${v} cm`);
    return {
      id: seedId,
      type,
      area,
      prompt: `Alanı ${area} cm² olan bir karenin bir kenar uzunluğu kaç cm’dir?`,
      options: opts,
      correctIndex: opts.indexOf(`${side} cm`),
      explanation: `${side} × ${side} = ${area} olduğundan kenar uzunluğu √${area} = ${side} cm’dir.`,
    };
  }

  if (type === 'between') {
    const lower = 3 + Math.floor(Math.random() * 11); // 3..13
    const lowSq = lower * lower;
    const highSq = (lower + 1) * (lower + 1);
    const area = lowSq + 1 + Math.floor(Math.random() * (highSq - lowSq - 1));
    const correct = `${lower} ile ${lower + 1}`;
    const rawOptions = new Set<string>([correct]);
    for (const off of shuffle([-2, -1, 1, 2])) {
      if (rawOptions.size >= 4) break;
      const c = lower + off;
      if (c >= 1) rawOptions.add(`${c} ile ${c + 1}`);
    }
    const opts = shuffle(Array.from(rawOptions));
    return {
      id: seedId,
      type,
      area,
      prompt: `Alanı ${area} cm² olan bir karenin bir kenar uzunluğu hangi iki ardışık doğal sayı arasındadır?`,
      options: opts,
      correctIndex: opts.indexOf(correct),
      explanation: `${lowSq} < ${area} < ${highSq} olduğu için √${lowSq} < √${area} < √${highSq} ⇒ ${lower} < √${area} < ${lower + 1} olur.`,
    };
  }

  // perimeter
  const side = 4 + Math.floor(Math.random() * 12); // 4..15
  const area = side * side;
  const perimeter = side * 4;
  const rawOptions = new Set<number>([perimeter]);
  for (const off of shuffle([-8, -4, 4, 8, 12])) {
    if (rawOptions.size >= 4) break;
    const cand = perimeter + off;
    if (cand > 4) rawOptions.add(cand);
  }
  const opts = shuffle(Array.from(rawOptions)).map((v) => `${v} cm`);
  return {
    id: seedId,
    type,
    area,
    prompt: `Alanı ${area} cm² olan kare şeklindeki bir bahçenin çevresi kaç cm’dir?`,
    options: opts,
    correctIndex: opts.indexOf(`${perimeter} cm`),
    explanation: `Önce kenar uzunluğunu buluruz: √${area} = ${side} cm. Çevre = 4 × ${side} = ${perimeter} cm olur.`,
  };
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'sq1',
    question: 'Alanı 196 cm² olan karenin bir kenar uzunluğu kaç cm’dir?',
    diagramLabel: '196 cm²',
    options: ['12 cm', '13 cm', '14 cm', '16 cm'],
    correctIndex: 2,
    explanation: '14² = 196 olduğu için √196 = 14 cm bulunur.',
  },
  {
    id: 'sq2',
    question:
      'Alanı 289 m² olan kare şeklindeki bir arsanın etrafına 2 sıra tel çekilecektir. Kaç metre tel gerekir?',
    diagramLabel: '289 m²',
    options: ['68 m', '112 m', '136 m', '144 m'],
    correctIndex: 2,
    explanation: 'Bir kenar = √289 = 17 m. Çevre = 4 × 17 = 68 m. 2 sıra tel = 2 × 68 = 136 m gerekir.',
  },
  {
    id: 'sq3',
    question:
      'Yan yana bitişik iki karenin alanları 64 cm² ve 36 cm²’dir. Bu şeklin alt taban uzunluğu toplam kaç cm’dir?',
    sideA: 8,
    sideB: 6,
    options: ['12 cm', '14 cm', '16 cm', '25 cm'],
    correctIndex: 1,
    explanation: 'Büyük karenin kenarı √64 = 8 cm, küçük karenin kenarı √36 = 6 cm. Toplam alt uzunluk = 8 + 6 = 14 cm.',
  },
  {
    id: 'sq4',
    question:
      'Alanı 72 cm² olan bir karenin bir kenar uzunluğunun en sade köklü gösterimi hangisidir?',
    diagramLabel: '72 cm²',
    options: ['4√3 cm', '6√2 cm', '8√2 cm', '9√2 cm'],
    correctIndex: 1,
    explanation: '72 = 36 × 2 olduğundan √72 = √36 · √2 = 6√2 cm olur.',
  },
  {
    id: 'sq5',
    question:
      'Alanı 85 cm² olan bir karenin bir kenar uzunluğu hangi doğal sayıya daha yakındır?',
    diagramLabel: '85 cm²',
    options: ['8', '9', '10', '11'],
    correctIndex: 1,
    explanation: '81 < 85 < 100 olduğundan √85 değeri 9 ile 10 arasındadır. 85 − 81 = 4, 100 − 85 = 15 olduğu için 9’a daha yakındır.',
  },
  {
    id: 'sq6',
    question:
      'Büyük bir kareden alanı 16 cm² olan köşe parçası kesiliyor. Büyük karenin alanı 100 cm² olduğuna göre kesilen kenar, büyük kenarın kaçta kaçıdır?',
    diagramLabel: '100 cm²',
    options: ['1/5', '2/5', '1/2', '3/5'],
    correctIndex: 1,
    explanation: 'Büyük kenar √100 = 10 cm, küçük kenar √16 = 4 cm. Oran = 4 / 10 = 2/5 bulunur.',
  },
];

export default function SquareAreaSideLabPage({ onNavigate }: SquareAreaSideLabPageProps) {
  const [activeTab, setActiveTab] = useState<ModeTab>('explore');
  const [areaMode, setAreaMode] = useState<AreaMode>('perfect');
  const [area, setArea] = useState(64);
  const [showGrid, setShowGrid] = useState(true);

  // Oyun modu state
  const [gameType, setGameType] = useState<GameType>('exact');
  const [question, setQuestion] = useState<GameQuestion>(() => generateGameQuestion('exact', 1));
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answeredTotal, setAnsweredTotal] = useState(0);

  // Test modu state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // a√b Yazma Atölyesi state
  const [rwArea, setRwArea] = useState(72);
  const [rwInputA, setRwInputA] = useState('');
  const [rwInputB, setRwInputB] = useState('');
  const [rwStatus, setRwStatus] = useState<RadicalStatus>('idle');
  const [rwShowHint, setRwShowHint] = useState(false);
  const [rwScore, setRwScore] = useState(0);
  const [rwStreak, setRwStreak] = useState(0);
  const [rwProofStep, setRwProofStep] = useState(0);
  const [rwCustomArea, setRwCustomArea] = useState('');

  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingRef = useRef(false);

  const sideExact = Math.sqrt(area);
  const isPerfect = Number.isInteger(sideExact);
  const lowerInt = Math.floor(sideExact);
  const upperInt = isPerfect ? lowerInt : lowerInt + 1;
  const lowSq = lowerInt * lowerInt;
  const highSq = upperInt * upperInt;
  const radical = useMemo(() => simplifyRadical(area), [area]);
  const factors = useMemo(() => primeFactorization(area), [area]);
  const perimeter = sideExact * 4;

  // Görsel kare boyutu (viewBox 0 0 420 340, kare sol üst 60,36)
  const MAX_SQ_PX = 236;
  const MIN_SQ_PX = 56;
  const sqRatio = (sideExact - 1) / 19; // side 1..20
  const sqSizePx = MIN_SQ_PX + Math.max(0, Math.min(1, sqRatio)) * (MAX_SQ_PX - MIN_SQ_PX);
  const sqX = 68;
  const sqY = 44;

  const gridCount = isPerfect && sideExact <= 14 ? sideExact : null;

  const handleModeSwitch = (nextMode: AreaMode) => {
    setAreaMode(nextMode);
    if (nextMode === 'perfect' && !Number.isInteger(Math.sqrt(area))) {
      const closest = PERFECT_SQUARES.reduce((best, curr) =>
        Math.abs(curr - area) < Math.abs(best - area) ? curr : best
      );
      setArea(closest);
    }
  };

  // Köşeden sürükleyerek kareyi büyütüp küçültme
  const handleCornerPointerDown = (e: React.PointerEvent<SVGCircleElement>) => {
    e.preventDefault();
    draggingRef.current = true;
    (e.currentTarget as SVGCircleElement).setPointerCapture(e.pointerId);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 420;
    const y = ((e.clientY - rect.top) / rect.height) * 340;
    const size = Math.max(x - sqX, y - sqY);
    const ratio = Math.max(0, Math.min(1, (size - MIN_SQ_PX) / (MAX_SQ_PX - MIN_SQ_PX)));
    const nextSide = 1 + ratio * 19;
    if (areaMode === 'perfect') {
      const rounded = Math.max(1, Math.min(20, Math.round(nextSide)));
      setArea(rounded * rounded);
    } else {
      const nextArea = Math.max(1, Math.min(400, Math.round(nextSide * nextSide)));
      setArea(nextArea);
    }
  };

  const handleSvgPointerUp = () => {
    draggingRef.current = false;
  };

  const handleAreaSlider = (val: number) => {
    if (areaMode === 'perfect') {
      const s = Math.max(1, Math.min(20, val));
      setArea(s * s);
    } else {
      setArea(val);
    }
  };

  // Sayı doğrusunda yakınlık konumu (0..100%)
  const numberLinePct =
    isPerfect || highSq === lowSq ? 0 : ((sideExact - lowerInt) / (upperInt - lowerInt)) * 100;
  const closerTo =
    area - lowSq <= highSq - area ? lowerInt : upperInt;

  // Oyun handlers
  const handleGameTypeChange = (nextType: GameType) => {
    setGameType(nextType);
    setSelectedOpt(null);
    setQuestion((prev) => generateGameQuestion(nextType, prev.id + 1));
  };

  const handleGameAnswer = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    setAnsweredTotal((t) => t + 1);
    if (idx === question.correctIndex) {
      setScore((s) => s + 10);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setQuestion((prev) => generateGameQuestion(gameType, prev.id + 1));
  };

  const quizCorrect = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const quizAnswered = Object.keys(quizAnswers).length;

  // a√b Yazma Atölyesi hesapları
  const rwExpected = useMemo(() => simplifyRadical(rwArea), [rwArea]);
  const rwParsedA = parseInt(rwInputA, 10);
  const rwParsedB = parseInt(rwInputB, 10);
  const rwHasValidNums =
    Number.isFinite(rwParsedA) &&
    Number.isFinite(rwParsedB) &&
    rwParsedA >= 1 &&
    rwParsedB >= 1;
  const rwStudentArea = rwHasValidNums ? rwParsedA * rwParsedA * rwParsedB : null;
  const rwExpectedBInside = rwExpected.inside;
  const rwSquareScale =
    rwStudentArea !== null && rwArea > 0
      ? Math.max(0.55, Math.min(1.35, Math.sqrt(rwStudentArea / rwArea)))
      : 1;

  const rwPickArea = (nextArea: number) => {
    setRwArea(nextArea);
    setRwInputA('');
    setRwInputB('');
    setRwStatus('idle');
    setRwShowHint(false);
    setRwProofStep(0);
  };

  const rwNextRandom = () => {
    const candidates = RADICAL_POOL.filter((v) => v !== rwArea);
    const next = candidates[Math.floor(Math.random() * candidates.length)] ?? 50;
    rwPickArea(next);
  };

  const rwApplyCustom = () => {
    const parsed = parseInt(rwCustomArea, 10);
    if (!Number.isFinite(parsed) || parsed < 2 || parsed > 900) return;
    rwPickArea(parsed);
    setRwCustomArea('');
  };

  const rwCheck = () => {
    if (!rwHasValidNums) return;
    if (rwParsedA === rwExpected.outside && rwParsedB === rwExpected.inside) {
      setRwStatus('correct');
      setRwScore((s) => s + 10);
      setRwStreak((st) => st + 1);
      setRwProofStep(1);
      window.setTimeout(() => setRwProofStep(2), 350);
      window.setTimeout(() => setRwProofStep(3), 750);
    } else if (rwStudentArea === rwArea) {
      setRwStatus('unsimplified');
      setRwProofStep(0);
    } else {
      setRwStatus('wrong');
      setRwStreak(0);
      setRwProofStep(0);
    }
  };

  const rwRevealAnswer = () => {
    setRwInputA(String(rwExpected.outside));
    setRwInputB(String(rwExpected.inside));
    setRwStatus('correct');
    setRwShowHint(true);
    setRwProofStep(3);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-8">
      {/* Üst gezinme */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'experiments' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Deneyler & Etkinliklere Dön
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'square-roots' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Kareköklü İfadeler Laboratuvarı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Başlık */}
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
          8. Sınıf Matematik · 3. Ünite · Kareköklü İfadeler
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          Karenin Alanından Kenar Uzunluğu Bulma
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Bir karenin alanından kenar uzunluğuna geçmek karekök alma işlemidir (a = √Alan). Kareyi
          köşesinden sürükle, tam kare ve tam kare olmayan alanları karşılaştır, ardından oyun
          modunda hızını dene.
        </p>
      </header>

      {/* Mod Sekmeleri */}
      <div
        role="tablist"
        aria-label="Etkinlik modları"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {[
          { key: 'explore' as const, label: 'Keşfet (Birim Kareler)', icon: Grid3X3 },
          { key: 'radical-write' as const, label: 'a√b Yazma Atölyesi', icon: Pencil },
          { key: 'game' as const, label: 'Bulma Oyunu', icon: Trophy },
          { key: 'quiz' as const, label: 'Hızlı Test (6 Soru)', icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#0F2D59] text-white dark:bg-emerald-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SEKME 1: KEŞFET */}
      {activeTab === 'explore' && (
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Sol: Etkileşimli Kare Çizimi */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">
                    {isPerfect ? 'Tam Kare Alan' : 'Tam Kare Olmayan Alan'}
                  </strong>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>Sağ alt köşeyi sürükleyip boyutlandır</span>
                </span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                    className="accent-emerald-600"
                  />
                  Birim kareleri göster
                </label>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
                <svg
                  ref={svgRef}
                  viewBox="0 0 420 340"
                  className="block h-auto w-full select-none touch-none"
                  onPointerMove={handleSvgPointerMove}
                  onPointerUp={handleSvgPointerUp}
                  onPointerLeave={handleSvgPointerUp}
                  role="img"
                  aria-label="Karenin alanı ve kenar uzunluğu etkileşimli modeli"
                >
                  {/* Ana Kare */}
                  <rect
                    x={sqX}
                    y={sqY}
                    width={sqSizePx}
                    height={sqSizePx}
                    rx="4"
                    className={
                      isPerfect
                        ? 'fill-emerald-100 stroke-emerald-700 dark:fill-emerald-950/70 dark:stroke-emerald-400'
                        : 'fill-amber-100 stroke-amber-700 dark:fill-amber-950/60 dark:stroke-amber-400'
                    }
                    strokeWidth="2.5"
                  />

                  {/* Birim kare çizgileri */}
                  {showGrid && gridCount && gridCount > 1 && (
                    <g
                      className={
                        isPerfect
                          ? 'stroke-emerald-500/45 dark:stroke-emerald-400/35'
                          : 'stroke-amber-500/40'
                      }
                      strokeWidth="1"
                    >
                      {Array.from({ length: gridCount - 1 }, (_, idx) => {
                        const offset = ((idx + 1) / gridCount) * sqSizePx;
                        return (
                          <React.Fragment key={idx}>
                            <line x1={sqX + offset} y1={sqY} x2={sqX + offset} y2={sqY + sqSizePx} />
                            <line x1={sqX} y1={sqY + offset} x2={sqX + sqSizePx} y2={sqY + offset} />
                          </React.Fragment>
                        );
                      })}
                    </g>
                  )}

                  {/* Alan etiketi (kare ortası) */}
                  <text
                    x={sqX + sqSizePx / 2}
                    y={sqY + sqSizePx / 2 - 4}
                    textAnchor="middle"
                    className="fill-slate-900 dark:fill-white"
                    fontSize={sqSizePx < 90 ? 12 : 16}
                    fontWeight="800"
                  >
                    {area} cm²
                  </text>
                  {sqSizePx >= 95 && (
                    <text
                      x={sqX + sqSizePx / 2}
                      y={sqY + sqSizePx / 2 + 16}
                      textAnchor="middle"
                      className="fill-slate-600 dark:fill-slate-300"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {isPerfect ? `${sideExact} × ${sideExact}` : `≈ ${formatTr(sideExact, 2)}²`}
                    </text>
                  )}

                  {/* Üst kenar etiketi */}
                  <text
                    x={sqX + sqSizePx / 2}
                    y={sqY - 12}
                    textAnchor="middle"
                    className={
                      isPerfect
                        ? 'fill-emerald-800 dark:fill-emerald-300'
                        : 'fill-amber-800 dark:fill-amber-300'
                    }
                    fontSize="13"
                    fontWeight="800"
                  >
                    a = √{area} = {radical.formatted} cm
                  </text>

                  {/* Sol kenar etiketi */}
                  <text
                    x={sqX - 14}
                    y={sqY + sqSizePx / 2}
                    textAnchor="end"
                    className={
                      isPerfect
                        ? 'fill-emerald-800 dark:fill-emerald-300'
                        : 'fill-amber-800 dark:fill-amber-300'
                    }
                    fontSize="12"
                    fontWeight="700"
                  >
                    {isPerfect ? `${sideExact} cm` : `≈${formatTr(sideExact, 1)}`}
                  </text>

                  {/* Sağ alt sürükleme tutamacı */}
                  <circle
                    cx={sqX + sqSizePx}
                    cy={sqY + sqSizePx}
                    r="11"
                    onPointerDown={handleCornerPointerDown}
                    className="fill-[#0F2D59] stroke-white cursor-nwse-resize dark:fill-emerald-500"
                    strokeWidth="2.5"
                  />
                  <text
                    x={sqX + sqSizePx + 16}
                    y={sqY + sqSizePx + 4}
                    className="fill-slate-500 dark:fill-slate-400"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Sürükle
                  </text>
                </svg>
              </div>
            </div>

            {/* Anlık Ölçüm Şeridi */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Alan (A)', value: `${area} cm²` },
                {
                  label: 'Kenar (√A)',
                  value: isPerfect ? `${sideExact} cm` : `≈ ${formatTr(sideExact, 2)} cm`,
                },
                { label: 'Sade Kök', value: `${radical.formatted} cm` },
                { label: 'Çevre (4a)', value: isPerfect ? `${perimeter} cm` : `≈ ${formatTr(perimeter, 1)} cm` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                  <p className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sağ: Kontrol & Kökten Çıkarma Açıklaması */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Alan Ayarları
                </h2>
                <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('perfect')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      areaMode === 'perfect'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Tam Kare
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('any')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      areaMode === 'any'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Serbest
                  </button>
                </div>
              </div>

              {/* Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="sq-slider" className="font-semibold text-slate-800 dark:text-slate-200">
                    {areaMode === 'perfect' ? 'Kenar Uzunluğu (Tam Sayı)' : 'Karenin Alanı'}
                  </label>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                    {areaMode === 'perfect' ? `${Math.round(sideExact)} cm → ${area} cm²` : `${area} cm²`}
                  </span>
                </div>
                <input
                  id="sq-slider"
                  type="range"
                  min={areaMode === 'perfect' ? 1 : 1}
                  max={areaMode === 'perfect' ? 20 : 400}
                  step={1}
                  value={areaMode === 'perfect' ? Math.round(sideExact) : area}
                  onChange={(e) => handleAreaSlider(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                  <span>{areaMode === 'perfect' ? '1 cm' : '1 cm²'}</span>
                  <span>{areaMode === 'perfect' ? '10 cm' : '200 cm²'}</span>
                  <span>{areaMode === 'perfect' ? '20 cm' : '400 cm²'}</span>
                </div>
              </div>

              {/* Hızlı Örnekler */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Hızlı Örnekler
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: 16, mode: 'perfect' as const },
                    { val: 49, mode: 'perfect' as const },
                    { val: 144, mode: 'perfect' as const },
                    { val: 225, mode: 'perfect' as const },
                    { val: 50, mode: 'any' as const },
                    { val: 72, mode: 'any' as const },
                  ].map((ex) => (
                    <button
                      key={ex.val}
                      type="button"
                      onClick={() => {
                        setAreaMode(ex.mode);
                        setArea(ex.val);
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                    >
                      {ex.val} cm²
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Asal Çarpanlarla Çözüm Kartı */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Adım Adım Kökten Çıkarma
              </h3>
              <div className="font-mono text-xs sm:text-sm space-y-1.5 text-slate-700 tabular-nums dark:text-slate-300">
                <p>
                  {area} ={' '}
                  {area === 1
                    ? '1'
                    : factors
                        .map((f) => (f.exp === 1 ? `${f.prime}` : `${f.prime}^${f.exp}`))
                        .join(' × ')}
                </p>
                <p>
                  Kenar = √{area} ={' '}
                  <strong className="text-emerald-700 dark:text-emerald-400">
                    {radical.formatted} cm
                  </strong>
                </p>
                {!isPerfect && (
                  <p className="text-xs text-amber-700 dark:text-amber-400">
                    ≈ {formatTr(sideExact, 3)} cm (İrrasyonel uzunluk)
                  </p>
                )}
              </div>

              {/* Sayı doğrusu yakınlık */}
              {!isPerfect && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>{lowerInt} (√{lowSq})</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {closerTo}’ye daha yakın
                    </span>
                    <span>{upperInt} (√{highSq})</span>
                  </div>
                  <div className="relative h-2.5 rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-600 border-2 border-white dark:border-slate-900"
                      style={{ left: `${numberLinePct}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lowSq} &lt; {area} &lt; {highSq} olduğu için {lowerInt} ile {upperInt}{' '}
                    arasındadır.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </section>
      )}

      {/* SEKME 2: a√b YAZMA ATÖLYESİ */}
      {activeTab === 'radical-write' && (
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Sol: Kenarlarına a√b yazılan animasyonlu kare */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  Verilen alanı <strong className="text-slate-900 dark:text-slate-100">en sade a√b</strong> biçiminde kenarlara yaz
                </span>
                <div className="flex items-center gap-3 font-mono tabular-nums">
                  <span>
                    Puan: <strong className="text-emerald-700 dark:text-emerald-400">{rwScore}</strong>
                  </span>
                  <span>
                    Seri: <strong className="text-amber-700 dark:text-amber-400">{rwStreak}</strong>
                  </span>
                </div>
              </div>

              {/* Üst kenar giriş alanı: [ a ] √ [ b ] cm */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  rwCheck();
                }}
                className="flex flex-col items-center gap-4"
              >
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Kenar =
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    inputMode="numeric"
                    value={rwInputA}
                    onChange={(e) => {
                      setRwInputA(e.target.value);
                      if (rwStatus !== 'idle') setRwStatus('idle');
                    }}
                    placeholder="a"
                    aria-label="Kök dışındaki katsayı a"
                    className="h-11 w-16 rounded-lg border-2 border-emerald-500 bg-emerald-50/50 text-center font-mono text-lg font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:border-emerald-400 dark:bg-emerald-950/40 dark:text-white"
                  />
                  <span className="font-mono text-2xl font-extrabold text-slate-800 dark:text-slate-200 select-none">
                    √
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={900}
                    inputMode="numeric"
                    value={rwInputB}
                    onChange={(e) => {
                      setRwInputB(e.target.value);
                      if (rwStatus !== 'idle') setRwStatus('idle');
                    }}
                    placeholder="b"
                    aria-label="Kök içindeki sayı b"
                    className="h-11 w-20 rounded-lg border-2 border-sky-500 bg-sky-50/50 text-center font-mono text-lg font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 dark:border-sky-400 dark:bg-sky-950/40 dark:text-white"
                  />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">cm</span>
                </div>

                {/* Animasyonlu SVG Kare */}
                <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                  <svg
                    viewBox="0 0 420 290"
                    className="mx-auto block h-auto w-full max-w-[440px]"
                    role="img"
                    aria-label={`Alanı ${rwArea} cm² olan karenin kenarlarını a kök b olarak yazma animasyonu`}
                  >
                    {/* Hedef alan (kesikli referans kare) */}
                    <rect
                      x="118"
                      y="54"
                      width="184"
                      height="184"
                      rx="6"
                      className={
                        rwStatus === 'correct'
                          ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70 dark:stroke-emerald-400'
                          : rwStatus === 'unsimplified'
                          ? 'fill-amber-100 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400'
                          : rwStatus === 'wrong'
                          ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40 dark:stroke-rose-400'
                          : 'fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600'
                      }
                      strokeWidth={rwStatus === 'correct' ? 3.5 : 2.5}
                      strokeDasharray={rwStatus === 'idle' ? '6 5' : undefined}
                      style={{ transition: 'all 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />

                    {/* Öğrencinin yazdığı değerin oluşturduğu hayalet kare (yanlışsa ölçek farkını animasyonla gösterir) */}
                    {rwStudentArea !== null && rwStatus !== 'correct' && (
                      <g
                        style={{
                          transformBox: 'view-box',
                          transformOrigin: '210px 146px',
                          transform: `scale(${rwSquareScale})`,
                          transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        <rect
                          x="118"
                          y="54"
                          width="184"
                          height="184"
                          rx="6"
                          fill="none"
                          stroke={rwStudentArea === rwArea ? '#D97706' : '#0284C7'}
                          strokeWidth="2.5"
                          strokeDasharray="4 4"
                          opacity="0.85"
                        />
                      </g>
                    )}

                    {/* Doğruysa iç parıltı karesi */}
                    {rwStatus === 'correct' && (
                      <rect
                        x="130"
                        y="66"
                        width="160"
                        height="160"
                        rx="4"
                        fill="none"
                        className="stroke-emerald-500/60"
                        strokeWidth="2"
                        style={{ transition: 'opacity 400ms ease' }}
                      />
                    )}

                    {/* Orta Alan Yazısı */}
                    <text
                      x="210"
                      y="138"
                      textAnchor="middle"
                      className="fill-slate-900 dark:fill-white"
                      fontSize="26"
                      fontWeight="800"
                    >
                      {rwArea} cm²
                    </text>
                    <text
                      x="210"
                      y="164"
                      textAnchor="middle"
                      className={
                        rwStatus === 'correct'
                          ? 'fill-emerald-700 dark:fill-emerald-300'
                          : rwStatus === 'wrong'
                          ? 'fill-rose-700 dark:fill-rose-300'
                          : 'fill-slate-500 dark:fill-slate-400'
                      }
                      fontSize="12"
                      fontWeight="700"
                    >
                      {rwStatus === 'correct'
                        ? `(${rwExpected.formatted})² = ${rwArea} cm² ✓`
                        : rwStudentArea !== null
                        ? `Yazdığın alan: ${rwParsedA}² × ${rwParsedB} = ${rwStudentArea} cm²`
                        : 'Kenar = √' + rwArea + ' cm'}
                    </text>

                    {/* Üst kenar etiketi */}
                    <text
                      x="210"
                      y="38"
                      textAnchor="middle"
                      className={
                        rwStatus === 'correct'
                          ? 'fill-emerald-700 dark:fill-emerald-400'
                          : 'fill-slate-800 dark:fill-slate-200'
                      }
                      fontSize="15"
                      fontWeight="800"
                    >
                      {rwHasValidNums
                        ? `${rwParsedA}√${rwParsedB} cm`
                        : `${rwInputA || 'a'}√${rwInputB || 'b'} cm`}
                    </text>

                    {/* Sol kenar etiketi */}
                    <text
                      x="104"
                      y="150"
                      textAnchor="end"
                      className={
                        rwStatus === 'correct'
                          ? 'fill-emerald-700 dark:fill-emerald-400'
                          : 'fill-slate-800 dark:fill-slate-200'
                      }
                      fontSize="14"
                      fontWeight="800"
                    >
                      {rwHasValidNums
                        ? `${rwParsedA}√${rwParsedB}`
                        : `${rwInputA || 'a'}√${rwInputB || 'b'}`}
                    </text>

                    {/* Sağ kenar etiketi */}
                    <text
                      x="316"
                      y="150"
                      textAnchor="start"
                      className={
                        rwStatus === 'correct'
                          ? 'fill-emerald-700 dark:fill-emerald-400'
                          : 'fill-slate-800 dark:fill-slate-200'
                      }
                      fontSize="14"
                      fontWeight="800"
                    >
                      {rwHasValidNums
                        ? `${rwParsedA}√${rwParsedB}`
                        : `${rwInputA || 'a'}√${rwInputB || 'b'}`}
                    </text>

                    {/* Alt kenar etiketi */}
                    <text
                      x="210"
                      y="262"
                      textAnchor="middle"
                      className="fill-slate-600 dark:fill-slate-400"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {rwHasValidNums
                        ? `Çevre = 4 × (${rwParsedA}√${rwParsedB}) = ${rwParsedA * 4}√${rwParsedB} cm`
                        : 'Çevre = 4 × (a√b) cm'}
                    </text>
                  </svg>
                </div>

                {/* Butonlar */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="submit"
                    disabled={!rwHasValidNums}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] disabled:opacity-50 cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Kontrol Et
                  </button>
                  <button
                    type="button"
                    onClick={() => setRwShowHint((h) => !h)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 text-sm font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    {rwShowHint ? 'İpucunu Gizle' : 'İpucu'}
                  </button>
                  <button
                    type="button"
                    onClick={rwRevealAnswer}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Çözümü Göster
                  </button>
                  <button
                    type="button"
                    onClick={rwNextRandom}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Yeni Alan
                  </button>
                </div>
              </form>

              {/* Canlı doğrulama ve animasyonlu çarpım kanıtı */}
              {rwStatus === 'correct' && (
                <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 space-y-2 dark:border-emerald-800 dark:bg-emerald-950/25">
                  <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    Harika! En sade a√b gösterimini doğru yazdın.
                  </p>
                  <div className="font-mono text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 space-y-1 tabular-nums">
                    <p
                      className="transition-all duration-300"
                      style={{ opacity: rwProofStep >= 1 ? 1 : 0, transform: rwProofStep >= 1 ? 'translateY(0)' : 'translateY(6px)' }}
                    >
                      1. Adım: Alan = Kenar × Kenar = ({rwExpected.formatted}) × ({rwExpected.formatted})
                    </p>
                    <p
                      className="transition-all duration-300"
                      style={{ opacity: rwProofStep >= 2 ? 1 : 0, transform: rwProofStep >= 2 ? 'translateY(0)' : 'translateY(6px)' }}
                    >
                      2. Adım: {rwExpected.outside}² × (√{rwExpectedBInside})² = {rwExpected.outside * rwExpected.outside} × {rwExpectedBInside}
                    </p>
                    <p
                      className="font-bold transition-all duration-300"
                      style={{ opacity: rwProofStep >= 3 ? 1 : 0, transform: rwProofStep >= 3 ? 'translateY(0)' : 'translateY(6px)' }}
                    >
                      3. Adım: Sonuç = {rwArea} cm² (Doğrulandı)
                    </p>
                  </div>
                </div>
              )}

              {rwStatus === 'unsimplified' && (
                <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                  <strong>Çok yaklaştın!</strong> Yazdığın değerin alanı doğru ({rwParsedA}² ×{' '}
                  {rwParsedB} = {rwArea} cm²), ancak <strong>√{rwParsedB}</strong> hâlâ dışarı tam
                  kare çarpan çıkarabiliyor. Daha büyük bir <strong>a</strong> sayısı dene!
                </div>
              )}

              {rwStatus === 'wrong' && rwStudentArea !== null && (
                <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-4 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
                  <strong className="inline-flex items-center gap-1.5">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    Henüz eşit değil:
                  </strong>{' '}
                  ({rwParsedA}√{rwParsedB})² = {rwParsedA * rwParsedA} × {rwParsedB} ={' '}
                  <strong>{rwStudentArea} cm²</strong>. Hedef alan <strong>{rwArea} cm²</strong>{' '}
                  olduğu için karenin{' '}
                  {rwStudentArea > rwArea ? 'küçülmesi' : 'büyümesi'} gerekiyor.
                </div>
              )}
            </div>
          </div>

          {/* Sağ: Hızlı alanlar, özel alan girişi ve ipucu */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Alan Seç veya Kendin Gir
              </h2>

              <div className="grid grid-cols-4 gap-2">
                {[18, 32, 50, 72, 108, 125, 180, 200].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => rwPickArea(val)}
                    className={`rounded-lg border px-2 py-2 font-mono text-xs font-bold cursor-pointer transition-colors ${
                      rwArea === val
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <input
                  type="number"
                  min={2}
                  max={900}
                  inputMode="numeric"
                  value={rwCustomArea}
                  onChange={(e) => setRwCustomArea(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      rwApplyCustom();
                    }
                  }}
                  placeholder="Örn: 147"
                  aria-label="Kendi alan değerini gir"
                  className="h-10 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={rwApplyCustom}
                  className="h-10 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600"
                >
                  Uygula
                </button>
              </div>
            </div>

            {rwShowHint && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-2.5 dark:border-amber-900/70 dark:bg-amber-950/20">
                <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Adım Adım İpucu ({rwArea} cm²)
                </h3>
                <div className="font-mono text-xs sm:text-sm text-amber-950 dark:text-amber-100 space-y-1.5">
                  <p>
                    1. {rwArea} sayısını en büyük tam kare çarpanla yaz:
                  </p>
                  <p className="font-bold">
                    {rwArea} = {rwExpected.outside * rwExpected.outside} × {rwExpectedBInside}
                  </p>
                  <p>
                    2. √{rwExpected.outside * rwExpected.outside} değerini kök dışına çıkar:
                  </p>
                  <p className="font-bold">
                    a = {rwExpected.outside}, kök içinde kalan b = {rwExpectedBInside}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Hatırlatma: a√b Kuralı
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Kök dışındaki <strong>a</strong> sayısı içeriye karesi (<strong>a²</strong>) olarak
                girer. Bu yüzden kenarı <strong>a√b</strong> olan karenin alanı her zaman{' '}
                <strong>a² × b</strong> değerine eşittir. En sade hâlde <strong>b</strong> içinde
                tam kare çarpan kalmaz.
              </p>
            </div>
          </aside>
        </section>
      )}

      {/* SEKME 3: BULMA OYUNU */}
      {activeTab === 'game' && (
        <section className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(
                [
                  { key: 'exact', label: 'Tam Kare Bul' },
                  { key: 'between', label: 'Hangi İki Sayı?' },
                  { key: 'perimeter', label: 'Çevre Bul' },
                ] as const
              ).map((g) => (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => handleGameTypeChange(g.key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    gameType === g.key
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 text-sm font-mono tabular-nums text-slate-700 dark:text-slate-300">
              <span>Puan: <strong className="text-emerald-700 dark:text-emerald-400">{score}</strong></span>
              <span>Seri: <strong className="text-amber-700 dark:text-amber-400">{streak}</strong></span>
              <span>Çözülen: <strong>{answeredTotal}</strong></span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-xl border-2 border-emerald-600 bg-emerald-50 font-mono text-lg font-extrabold text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-200">
                {question.area} cm²
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Soru #{question.id}
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                  {question.prompt}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {question.options.map((opt, idx) => {
                const answered = selectedOpt !== null;
                let cls =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200';
                if (answered) {
                  if (idx === question.correctIndex) {
                    cls =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300';
                  } else if (idx === selectedOpt) {
                    cls =
                      'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-300';
                  } else {
                    cls =
                      'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => handleGameAnswer(idx)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm sm:text-base transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {String.fromCharCode(65 + idx)}) {opt}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <p
                  className={`flex items-start gap-2 text-sm leading-relaxed ${
                    selectedOpt === question.correctIndex
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {selectedOpt === question.correctIndex ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  )}
                  <span>
                    <strong>
                      {selectedOpt === question.correctIndex ? 'Tebrikler! ' : 'Yanlış. '}
                    </strong>
                    {question.explanation}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Yeni Soru
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SEKME 3: HIZLI TEST */}
      {activeTab === 'quiz' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="text-slate-600 dark:text-slate-400">
              Cevaplanan: <strong className="tabular-nums">{quizAnswered} / {QUIZ_ITEMS.length}</strong>
              <span className="mx-2" aria-hidden="true">·</span>
              Doğru: <strong className="tabular-nums text-emerald-700 dark:text-emerald-400">{quizCorrect}</strong>
            </p>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer dark:text-emerald-400"
              >
                Testi Sıfırla
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {QUIZ_ITEMS.map((item, qIdx) => {
              const chosen = quizAnswers[item.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === item.correctIndex;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {qIdx + 1}. {item.question}
                    </h3>
                  </div>

                  {item.sideA && item.sideB ? (
                    <svg viewBox="0 0 220 96" className="h-24 w-auto rounded-lg bg-slate-50 p-1 dark:bg-slate-800/60">
                      <rect x="24" y="16" width="68" height="68" className="fill-emerald-100 stroke-emerald-700 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="2" />
                      <text x="58" y="54" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="11" fontWeight="700">64 cm²</text>
                      <rect x="92" y="34" width="50" height="50" className="fill-amber-100 stroke-amber-700 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="2" />
                      <text x="117" y="63" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="10" fontWeight="700">36 cm²</text>
                      <line x1="24" y1="90" x2="142" y2="90" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.8" />
                      <text x="172" y="62" className="fill-slate-600 dark:fill-slate-300" fontSize="12" fontWeight="700">? cm</text>
                    </svg>
                  ) : item.diagramLabel ? (
                    <div className="inline-flex h-16 w-20 items-center justify-center rounded-lg border-2 border-emerald-600 bg-emerald-50 font-mono text-xs font-bold text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/40 dark:text-emerald-200">
                      {item.diagramLabel}
                    </div>
                  ) : null}

                  <div className="grid grid-cols-2 gap-2">
                    {item.options.map((opt, idx) => {
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200';
                      if (isAnswered) {
                        if (idx === item.correctIndex) {
                          cls =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-300';
                        } else if (idx === chosen) {
                          cls =
                            'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-300';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [item.id]: idx }))
                          }
                          className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}) {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p
                      className={`text-xs leading-relaxed ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      <strong>{isCorrect ? 'Doğru! ' : 'Yanlış. '}</strong>
                      {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
