import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  HelpCircle,
  Pause,
  Play,
  RefreshCw,
  SkipForward,
  Trophy,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface PrimeFactorAnimationLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type ModeTab = 'animate' | 'practice' | 'quiz';
type ViewMode = 'both' | 'tree' | 'ladder';

interface TreeNode {
  id: string;
  value: number;
  isPrime: boolean;
  children?: [TreeNode, TreeNode];
  stepIndex: number; // görünme adımı (0 = kök)
}

interface PositionedNode {
  id: string;
  value: number;
  isPrime: boolean;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
  stepIndex: number;
}

interface LadderRow {
  quotient: number;
  divisor: number | null;
}

interface QuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUICK_NUMBERS = [24, 36, 48, 60, 72, 90, 120, 180, 210, 360];
const PRACTICE_POOL = [18, 24, 28, 30, 36, 42, 45, 48, 50, 54, 60, 63, 72, 75, 84, 90, 96, 108, 120, 140];
const PRIME_BUTTONS = [2, 3, 5, 7, 11, 13, 17, 19];

function isPrimeNumber(n: number): boolean {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function smallestPrimeDivisor(n: number): number {
  if (n % 2 === 0) return 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return i;
  }
  return n;
}

function primeFactorization(n: number): { prime: number; exp: number }[] {
  const map = new Map<number, number>();
  let rem = Math.max(2, Math.round(n));
  while (rem > 1) {
    const d = smallestPrimeDivisor(rem);
    map.set(d, (map.get(d) ?? 0) + 1);
    rem /= d;
  }
  return Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([prime, exp]) => ({ prime, exp }));
}

function formatExponential(factors: { prime: number; exp: number }[]): string {
  const sup: Record<string, string> = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
  };
  const toSup = (num: number) =>
    String(num)
      .split('')
      .map((ch) => sup[ch] ?? ch)
      .join('');
  return factors
    .map((f) => (f.exp === 1 ? `${f.prime}` : `${f.prime}${toSup(f.exp)}`))
    .join(' × ');
}

function buildFactorTree(rootValue: number): { root: TreeNode; maxStep: number } {
  let stepCounter = 0;
  let idCounter = 0;

  function build(val: number, step: number): TreeNode {
    const id = `n-${idCounter++}`;
    if (isPrimeNumber(val) || val < 2) {
      return { id, value: val, isPrime: isPrimeNumber(val), stepIndex: step };
    }
    const d = smallestPrimeDivisor(val);
    const other = val / d;
    const childStep = ++stepCounter;
    const leftChild = build(d, childStep);
    const rightChild = build(other, childStep);
    return {
      id,
      value: val,
      isPrime: false,
      children: [leftChild, rightChild],
      stepIndex: step,
    };
  }

  const root = build(rootValue, 0);
  return { root, maxStep: stepCounter };
}

function buildLadder(n: number): LadderRow[] {
  const rows: LadderRow[] = [];
  let rem = n;
  while (rem > 1) {
    const d = smallestPrimeDivisor(rem);
    rows.push({ quotient: rem, divisor: d });
    rem = rem / d;
  }
  rows.push({ quotient: 1, divisor: null });
  return rows;
}

function layoutTree(root: TreeNode): PositionedNode[] {
  // Yaprak sayısına göre x yerleşimi (dengeli, asla çakışmaz)
  let nextLeafIndex = 0;
  const nodes: PositionedNode[] = [];
  let maxDepth = 0;

  function measure(node: TreeNode, depth: number): number {
    if (depth > maxDepth) maxDepth = depth;
    if (!node.children) {
      return nextLeafIndex++;
    }
    const lx = measure(node.children[0], depth + 1);
    const rx = measure(node.children[1], depth + 1);
    return (lx + rx) / 2;
  }

  // Geçiş 1: derinlik ve yaprak sayısı
  const leafCount = Math.max(1, (function countLeaves(n: TreeNode): number {
    if (!n.children) return 1;
    return countLeaves(n.children[0]) + countLeaves(n.children[1]);
  })(root));

  function depthOf(n: TreeNode): number {
    if (!n.children) return 0;
    return 1 + Math.max(depthOf(n.children[0]), depthOf(n.children[1]));
  }
  const treeHeight = Math.max(1, depthOf(root));

  const W = 520;
  const H = 320;
  const padX = 48;
  const padTop = 38;
  const padBottom = 38;
  const spanX = W - padX * 2;
  const spanY = H - padTop - padBottom;

  nextLeafIndex = 0;
  function place(node: TreeNode, depth: number, parentX?: number, parentY?: number): number {
    let rawX: number;
    const y = padTop + (depth / treeHeight) * spanY;
    if (!node.children) {
      const idx = nextLeafIndex++;
      rawX = leafCount === 1 ? W / 2 : padX + (idx / (leafCount - 1)) * spanX;
    } else {
      const lx = place(node.children[0], depth + 1, undefined, undefined);
      const rx = place(node.children[1], depth + 1, undefined, undefined);
      rawX = (lx + rx) / 2;
      // çocukların parent koordinatını güncelle
      const leftId = node.children[0].id;
      const rightId = node.children[1].id;
      for (const p of nodes) {
        if (p.id === leftId || p.id === rightId) {
          p.parentX = rawX;
          p.parentY = y;
        }
      }
    }
    nodes.push({
      id: node.id,
      value: node.value,
      isPrime: node.isPrime,
      x: rawX,
      y,
      parentX,
      parentY,
      stepIndex: node.stepIndex,
    });
    return rawX;
  }

  // unused helper check
  void measure;
  place(root, 0);
  return nodes;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'pf1',
    question: '72 sayısının asal çarpanlarına ayrılmış üslü gösterimi aşağıdakilerden hangisidir?',
    options: ['2² × 3³', '2³ × 3²', '2⁴ × 3', '2 × 3² × 5'],
    correctIndex: 1,
    explanation: '72 = 8 × 9 = 2³ × 3² olarak ayrılır.',
  },
  {
    id: 'pf2',
    question: 'Aşağıdaki sayılardan hangisinin yalnızca 2 ve 5 asal çarpanları vardır?',
    options: ['30', '40', '45', '60'],
    correctIndex: 1,
    explanation: '40 = 2³ × 5 olduğundan yalnızca 2 ve 5 asal çarpanlarını içerir. Diğerlerinde 3 de vardır.',
  },
  {
    id: 'pf3',
    question: '180 sayısının kaç farklı asal çarpanı vardır?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation: '180 = 2² × 3² × 5¹ olduğu için farklı asal çarpanları {2, 3, 5} olmak üzere 3 tanedir.',
  },
  {
    id: 'pf4',
    question: 'Asal çarpanlarına ayrılmış hâli 2² × 3¹ × 5¹ olan sayı kaçtır?',
    options: ['30', '45', '60', '75'],
    correctIndex: 2,
    explanation: '2² × 3 × 5 = 4 × 3 × 5 = 60 bulunur.',
  },
  {
    id: 'pf5',
    question: '2³ × 3² sayısının pozitif tam sayı çarpanlarının toplam sayısı kaçtır?',
    options: ['6', '9', '12', '18'],
    correctIndex: 2,
    explanation: 'Pozitif çarpan sayısı için asal kuvvetlerin üsleri 1 artırılıp çarpılır: (3 + 1) × (2 + 1) = 4 × 3 = 12.',
  },
];

export default function PrimeFactorAnimationLabPage({
  onNavigate,
}: PrimeFactorAnimationLabPageProps) {
  const [activeTab, setActiveTab] = useState<ModeTab>('animate');
  const [viewMode, setViewMode] = useState<ViewMode>('both');

  // Animasyon state
  const [targetNum, setTargetNum] = useState(72);
  const [customInput, setCustomInput] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Alıştırma (Kendin Ayır) state
  const [pracStart, setPracStart] = useState(60);
  const [pracCurrent, setPracCurrent] = useState(60);
  const [pracSteps, setPracSteps] = useState<{ quotient: number; divisor: number }[]>([]);
  const [pracError, setPracError] = useState<string | null>(null);
  const [pracDone, setPracDone] = useState(false);
  const [pracScore, setPracScore] = useState(0);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const { root: treeRoot, maxStep } = useMemo(() => buildFactorTree(targetNum), [targetNum]);
  const positionedNodes = useMemo(() => layoutTree(treeRoot), [treeRoot]);
  const ladderRows = useMemo(() => buildLadder(targetNum), [targetNum]);
  const factors = useMemo(() => primeFactorization(targetNum), [targetNum]);
  const positiveDivisorCount = useMemo(
    () => factors.reduce((acc, f) => acc * (f.exp + 1), 1),
    [factors]
  );
  const isPerfectSquare = useMemo(
    () => factors.every((f) => f.exp % 2 === 0),
    [factors]
  );

  // Otomatik adım oynatma
  useEffect(() => {
    if (activeTab !== 'animate' || !isPlaying) return;
    if (currentStep >= maxStep) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCurrentStep((s) => Math.min(maxStep, s + 1));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [activeTab, isPlaying, currentStep, maxStep]);

  const selectNumber = (num: number) => {
    const clamped = Math.max(2, Math.min(1000, Math.round(num)));
    setTargetNum(clamped);
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const handleApplyCustom = () => {
    const parsed = parseInt(customInput, 10);
    if (!Number.isFinite(parsed) || parsed < 2 || parsed > 1000) return;
    selectNumber(parsed);
    setCustomInput('');
  };

  // Kendin Ayır handler
  const handlePickDivisor = (d: number) => {
    if (pracDone) return;
    if (pracCurrent % d !== 0) {
      setPracError(`${pracCurrent} sayısı ${d} ile kalansız bölünmez. Başka bir asal bölen dene!`);
      return;
    }
    setPracError(null);
    const nextQ = pracCurrent / d;
    setPracSteps((prev) => [...prev, { quotient: pracCurrent, divisor: d }]);
    setPracCurrent(nextQ);
    if (nextQ === 1) {
      setPracDone(true);
      setPracScore((s) => s + 10);
    }
  };

  const handleNextPractice = () => {
    const candidates = PRACTICE_POOL.filter((v) => v !== pracStart);
    const next = candidates[Math.floor(Math.random() * candidates.length)] ?? 72;
    setPracStart(next);
    setPracCurrent(next);
    setPracSteps([]);
    setPracError(null);
    setPracDone(false);
  };

  const pracFactors = useMemo(() => primeFactorization(pracStart), [pracStart]);
  const quizCorrect = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const quizAnswered = Object.keys(quizAnswers).length;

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
          onClick={() => onNavigate({ name: 'prime-factor-algorithm' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Asal Çarpan Algoritması Konu Anlatımı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Başlık */}
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
          8. Sınıf Matematik · 1. Ünite · Çarpanlar ve Katlar
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          Asal Çarpanlarına Ayırma Animasyonu
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Herhangi bir sayıyı seç; hem <strong>Çarpan Ağacı</strong> hem de{' '}
          <strong>Bölme Algoritması</strong> ile adım adım asal çarpanlarına nasıl ayrıldığını
          canlı izle, ardından kendin ayırarak pekiştir.
        </p>
      </header>

      {/* Mod Sekmeleri */}
      <div
        role="tablist"
        aria-label="Etkinlik modları"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {[
          { key: 'animate' as const, label: 'Animasyon (Ağaç & Algoritma)', icon: GitBranch },
          { key: 'practice' as const, label: 'Kendin Ayır', icon: Trophy },
          { key: 'quiz' as const, label: 'Hızlı Test (5 Soru)', icon: HelpCircle },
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

      {/* SEKME 1: ANİMASYON */}
      {activeTab === 'animate' && (
        <section className="space-y-6">
          {/* Sayı seçimi ve oynatma çubuğu */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {QUICK_NUMBERS.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => selectNumber(num)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      targetNum === num
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleApplyCustom();
                }}
                className="flex items-center gap-2 shrink-0"
              >
                <input
                  type="number"
                  min={2}
                  max={1000}
                  inputMode="numeric"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="2–1000 sayı"
                  aria-label="Asal çarpanlarına ayrılacak sayı"
                  className="h-9 w-28 rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="h-9 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600"
                >
                  Ayır
                </button>
              </form>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (currentStep >= maxStep) setCurrentStep(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      Duraklat
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      {currentStep >= maxStep ? 'Yeniden Oynat' : 'Oynat'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStep((s) => Math.min(maxStep, s + 1));
                  }}
                  disabled={currentStep >= maxStep}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-45 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <SkipForward className="h-4 w-4" aria-hidden="true" />
                  Sonraki Adım
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStep(0);
                  }}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Başa Al
                </button>
                <span className="ml-2 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Adım {currentStep} / {maxStep}
                </span>
              </div>

              <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {(
                  [
                    { key: 'both', label: 'Yan Yana' },
                    { key: 'tree', label: 'Ağaç' },
                    { key: 'ladder', label: 'Algoritma' },
                  ] as const
                ).map((vm) => (
                  <button
                    key={vm.key}
                    type="button"
                    onClick={() => setViewMode(vm.key)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      viewMode === vm.key
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {vm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Animasyon Sahneleri */}
          <div
            className={`grid grid-cols-1 gap-6 ${
              viewMode === 'both' ? 'lg:grid-cols-12' : ''
            }`}
          >
            {/* Çarpan Ağacı */}
            {(viewMode === 'both' || viewMode === 'tree') && (
              <div
                className={`${
                  viewMode === 'both' ? 'lg:col-span-7' : ''
                } rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900`}
              >
                <div className="flex items-center justify-between text-xs">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Çarpan Ağacı Yöntemi
                  </h2>
                  <span className="text-slate-500 dark:text-slate-400">
                    Yeşil halkalar = Asal çarpan
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
                  <svg
                    viewBox="0 0 520 320"
                    className="block h-auto w-full"
                    role="img"
                    aria-label={`${targetNum} sayısının asal çarpan ağacı`}
                  >
                    {/* Dal çizgileri */}
                    {positionedNodes.map((node) => {
                      if (node.parentX === undefined || node.parentY === undefined) return null;
                      const visible = node.stepIndex <= currentStep;
                      return (
                        <line
                          key={`line-${node.id}`}
                          x1={node.parentX}
                          y1={node.parentY}
                          x2={node.x}
                          y2={node.y}
                          className={
                            node.isPrime
                              ? 'stroke-emerald-500/80'
                              : 'stroke-slate-400 dark:stroke-slate-600'
                          }
                          strokeWidth="2.4"
                          style={{
                            opacity: visible ? 1 : 0,
                            transition: 'opacity 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        />
                      );
                    })}

                    {/* Düğümler */}
                    {positionedNodes.map((node) => {
                      const visible = node.stepIndex <= currentStep;
                      const r = node.stepIndex === 0 ? 22 : node.isPrime ? 17 : 18;
                      return (
                        <g
                          key={node.id}
                          style={{
                            opacity: visible ? 1 : 0,
                            transformBox: 'view-box',
                            transformOrigin: `${node.x}px ${node.y}px`,
                            transform: visible ? 'scale(1)' : 'scale(0.5)',
                            transition: 'all 340ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        >
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={r}
                            className={
                              node.isPrime
                                ? 'fill-emerald-600 stroke-emerald-200 dark:fill-emerald-500 dark:stroke-emerald-900'
                                : 'fill-[#0F2D59] stroke-white dark:fill-sky-700 dark:stroke-slate-900'
                            }
                            strokeWidth="2.5"
                          />
                          <text
                            x={node.x}
                            y={node.y + 4.5}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize={String(node.value).length >= 3 ? 11 : 13}
                            fontWeight="800"
                          >
                            {node.value}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            )}

            {/* Bölme Algoritması (Çizgi Yöntemi) */}
            {(viewMode === 'both' || viewMode === 'ladder') && (
              <div
                className={`${
                  viewMode === 'both' ? 'lg:col-span-5' : ''
                } rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900`}
              >
                <div className="flex items-center justify-between text-xs">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Bölme Algoritması
                  </h2>
                  <span className="text-slate-500 dark:text-slate-400">
                    En küçük asala bölerek ilerle
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 min-h-[240px] flex items-center justify-center dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="font-mono text-lg sm:text-xl tabular-nums">
                    {ladderRows.map((row, idx) => {
                      const visible = idx <= currentStep;
                      const isCurrent = idx === currentStep;
                      if (!visible) return null;
                      return (
                        <div
                          key={`${row.quotient}-${idx}`}
                          className="grid grid-cols-[78px_2px_58px] items-center"
                          style={{
                            transition: 'opacity 300ms ease',
                          }}
                        >
                          <span
                            className={`pr-4 py-1 text-right font-bold ${
                              row.quotient === 1
                                ? 'text-slate-400 dark:text-slate-500'
                                : isCurrent
                                ? 'text-[#0F2D59] dark:text-amber-400'
                                : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {row.quotient}
                          </span>
                          <span className="h-full bg-slate-700 dark:bg-slate-400" />
                          <span
                            className={`pl-4 py-1 font-extrabold ${
                              row.divisor !== null && idx < currentStep
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : row.divisor !== null && isCurrent
                                ? 'text-emerald-600 dark:text-emerald-300'
                                : ''
                            }`}
                          >
                            {row.divisor ?? ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sonuç & Ekstra Özellikler */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/25">
              <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                Üslü Gösterim
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                {targetNum} = {formatExponential(factors)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Farklı Asal Çarpanlar</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
                {factors.map((f) => f.prime).join(', ')} ({factors.length} adet)
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Pozitif Çarpan Sayısı</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {positiveDivisorCount} adet
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">Tam Kare Durumu</p>
              <p className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                {isPerfectSquare ? 'Tam Kare (Üsler Çift)' : 'Tam Kare Değil'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* SEKME 2: KENDİN AYIR */}
      {activeTab === 'practice' && (
        <section className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Hedef sayıyı asal bölen düğmeleriyle <strong>1</strong> olana kadar böl.
            </p>
            <div className="font-mono text-sm tabular-nums text-slate-700 dark:text-slate-300">
              Puan: <strong className="text-emerald-700 dark:text-emerald-400">{pracScore}</strong>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-around">
              {/* Canlı algoritma merdiveni */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 min-w-[190px] dark:border-slate-800 dark:bg-slate-950/70">
                <div className="font-mono text-xl tabular-nums">
                  {pracSteps.map((st, idx) => (
                    <div key={idx} className="grid grid-cols-[72px_2px_48px] items-center">
                      <span className="pr-3 py-1 text-right font-bold text-slate-800 dark:text-slate-200">
                        {st.quotient}
                      </span>
                      <span className="h-full bg-slate-700 dark:bg-slate-400" />
                      <span className="pl-3 py-1 font-extrabold text-emerald-700 dark:text-emerald-400">
                        {st.divisor}
                      </span>
                    </div>
                  ))}
                  <div className="grid grid-cols-[72px_2px_48px] items-center">
                    <span
                      className={`pr-3 py-1 text-right font-extrabold ${
                        pracDone
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#0F2D59] dark:text-amber-400'
                      }`}
                    >
                      {pracCurrent}
                    </span>
                    <span className="h-full bg-slate-700 dark:bg-slate-400" />
                    <span className="pl-3 py-1 text-slate-400">{pracDone ? '' : '?'}</span>
                  </div>
                </div>
              </div>

              {/* Asal bölen tuşları */}
              <div className="space-y-4 max-w-xs w-full">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {pracDone
                    ? `Tebrikler! ${pracStart} = ${formatExponential(pracFactors)}`
                    : `${pracCurrent} sayısını hangi asal sayıya bölelim?`}
                </p>

                <div className="grid grid-cols-4 gap-2">
                  {PRIME_BUTTONS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      disabled={pracDone}
                      onClick={() => handlePickDivisor(p)}
                      className="h-11 rounded-lg border border-slate-300 bg-slate-50 font-mono text-base font-extrabold text-slate-900 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-emerald-500"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {pracError && (
                  <p className="flex items-start gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {pracError}
                  </p>
                )}

                {pracDone && (
                  <div className="space-y-3">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      Tamamen ayrıldı! (+10 puan)
                    </p>
                    <button
                      type="button"
                      onClick={handleNextPractice}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      Yeni Sayı
                    </button>
                  </div>
                )}

                {!pracDone && (
                  <button
                    type="button"
                    onClick={handleNextPractice}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                  >
                    Farklı sayıya geç
                  </button>
                )}
              </div>
            </div>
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
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {qIdx + 1}. {item.question}
                  </h3>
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
                          className={`rounded-lg border px-3 py-2 text-left text-sm font-mono transition-colors cursor-pointer disabled:cursor-default ${cls}`}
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
