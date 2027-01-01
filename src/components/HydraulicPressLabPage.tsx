import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Pause,
  Play,
  RotateCcw,
  Scale,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface HydraulicPressLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type LiquidId = 'water' | 'oil' | 'glycerin' | 'mercury';
type LoadId = 'crate' | 'moto' | 'car' | 'elephant';
type InfoTab = 'missions' | 'principles' | 'quiz';

interface LiquidSpec {
  id: LiquidId;
  name: string;
  density: number; // g/cm³
  topColor: string;
  midColor: string;
  bottomColor: string;
  waveColor: string;
  note: string;
}

interface LoadSpec {
  id: LoadId;
  name: string;
  massKg: number;
  weightN: number; // g = 10 m/s²
}

interface QuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const LIQUIDS: LiquidSpec[] = [
  {
    id: 'water',
    name: 'Saf Su',
    density: 1.0,
    topColor: '#7DD3FC',
    midColor: '#0EA5E9',
    bottomColor: '#0369A1',
    waveColor: '#E0F2FE',
    note: 'Sıkıştırılamayan su, uygulanan basıncı her yöne aynen iletir.',
  },
  {
    id: 'oil',
    name: 'Hidrolik Yağ',
    density: 0.85,
    topColor: '#FDE68A',
    midColor: '#F59E0B',
    bottomColor: '#B45309',
    waveColor: '#FEF3C7',
    note: 'Gerçek fren ve lift sistemlerinde paslanmayı önlediği için yağ kullanılır.',
  },
  {
    id: 'glycerin',
    name: 'Gliserin',
    density: 1.26,
    topColor: '#DDD6FE',
    midColor: '#8B5CF6',
    bottomColor: '#5B21B6',
    waveColor: '#EDE9FE',
    note: 'Yoğunluğu sudan büyüktür; ancak Pascal’a göre ΔP yine aynı oranda iletilir.',
  },
  {
    id: 'mercury',
    name: 'Cıva',
    density: 13.6,
    topColor: '#E2E8F0',
    midColor: '#94A3B8',
    bottomColor: '#475569',
    waveColor: '#F8FAFC',
    note: 'Çok yoğun bir sıvıdır. Basınç artışını (ΔP) yine yüzey oranında iletir.',
  },
];

const LOADS: LoadSpec[] = [
  { id: 'crate', name: 'Kutu', massKg: 50, weightN: 500 },
  { id: 'moto', name: 'Motosiklet', massKg: 200, weightN: 2000 },
  { id: 'car', name: 'Otomobil', massKg: 1200, weightN: 12000 },
  { id: 'elephant', name: 'Fil', massKg: 4000, weightN: 40000 },
];

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'q1',
    question:
      'Bir su cenderesinde küçük pistonun alanı A₁ = 20 cm², büyük pistonun alanı A₂ = 200 cm²’dir. Küçük pistona 100 N kuvvet uygulandığında büyük pistondan kaç N kuvvet elde edilir?',
    options: ['200 N', '500 N', '1000 N', '2000 N'],
    correctIndex: 2,
    explanation:
      'Pascal ilkesine göre F₁ / A₁ = F₂ / A₂ → 100 / 20 = F₂ / 200 ⇒ 5 = F₂ / 200 ⇒ F₂ = 1000 N elde edilir.',
  },
  {
    id: 'q2',
    question:
      'Su cenderesinin çalışma prensibi aşağıdaki bilim insanlarından hangisinin adıyla anılan ilkeye dayanır?',
    options: ['Galileo Galilei', 'Blaise Pascal', 'Isaac Newton', 'Robert Hooke'],
    correctIndex: 1,
    explanation:
      'Kapalı kaplardaki sıvıların, üzerine uygulanan basıncı her yöne ve aynen iletmesine Pascal İlkesi denir.',
  },
  {
    id: 'q3',
    question:
      'A₁ = 10 cm² ve A₂ = 50 cm² olan ideal bir su cenderesinde küçük piston 20 cm aşağı itilirse büyük piston kaç cm yükselir?',
    options: ['2 cm', '4 cm', '10 cm', '100 cm'],
    correctIndex: 1,
    explanation:
      'Sıvı hacmi korunur: A₁ · h₁ = A₂ · h₂ → 10 · 20 = 50 · h₂ ⇒ h₂ = 200 / 50 = 4 cm yükselir. Kuvvetten 5 kat kazanç, yoldan 5 kat kayıp vardır.',
  },
  {
    id: 'q4',
    question:
      'Su cenderesi ile ilgili aşağıdakilerden hangisi DOĞRUDUR?',
    options: [
      'İşten ve enerjiden kazanç sağlar.',
      'Kuvvetten kazanç sağlanırken yoldan kayıp yaşanır.',
      'Sıvı basıncı yalnızca büyük pistona doğru iletilir.',
      'Küçük pistonun alanı büyütüldükçe kuvvet kazancı artar.',
    ],
    correctIndex: 1,
    explanation:
      'Su cendereleri işten veya enerjiden kazanç sağlamaz; kuvvetten kazanç oranında yoldan kayıp oluşturur.',
  },
  {
    id: 'q5',
    question:
      'Aşağıdaki günlük hayat araçlarından hangisi su cenderesiyle aynı ilke (Pascal) kullanılarak çalışmaz?',
    options: [
      'Otomobil hidrolik fren sistemleri',
      'Berber ve dişçi koltukları',
      'Oto servislerindeki araç kaldırma liftleri',
      'Çivinin ucunun sivri yapılması',
    ],
    correctIndex: 3,
    explanation:
      'Çivinin ucunun sivri olması katı basıncını artırma (yüzey alanını küçültme) ilkesidir; diğer üçü sıvıların basıncı iletmesiyle çalışır.',
  },
];

function formatTr(n: number, maxDigits = 2): string {
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDigits,
  });
}

function LoadGraphic({
  loadId,
  centerX,
  bottomY,
}: {
  loadId: LoadId;
  centerX: number;
  bottomY: number;
}) {
  if (loadId === 'crate') {
    return (
      <g transform={`translate(${centerX - 38}, ${bottomY - 56})`}>
        <rect
          x="0"
          y="0"
          width="76"
          height="56"
          rx="5"
          fill="#D97706"
          stroke="#78350F"
          strokeWidth="2.5"
        />
        <line x1="6" y1="6" x2="70" y2="50" stroke="#92400E" strokeWidth="2.5" />
        <line x1="70" y1="6" x2="6" y2="50" stroke="#92400E" strokeWidth="2.5" />
        <rect x="14" y="18" width="48" height="20" rx="3" fill="#FEF3C7" />
        <text x="38" y="32" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="700">
          50 kg
        </text>
      </g>
    );
  }

  if (loadId === 'moto') {
    return (
      <g transform={`translate(${centerX - 58}, ${bottomY - 58})`}>
        {/* Tekerlekler */}
        <circle cx="22" cy="44" r="13" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="22" cy="44" r="6" fill="#CBD5E1" />
        <circle cx="94" cy="44" r="13" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="94" cy="44" r="6" fill="#CBD5E1" />
        {/* Gövde */}
        <path
          d="M22 44 L42 22 H72 L86 38 L94 44 M68 22 L76 8 H88"
          fill="none"
          stroke="#0284C7"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="42" y="18" width="26" height="8" rx="4" fill="#334155" />
        <path d="M52 24 L68 24 L76 34 H44 Z" fill="#F59E0B" />
      </g>
    );
  }

  if (loadId === 'car') {
    return (
      <g transform={`translate(${centerX - 72}, ${bottomY - 58})`}>
        {/* Gövde */}
        <path
          d="M12 40 L20 22 Q24 14 34 14 H92 Q102 14 110 24 L126 28 Q134 30 134 40 Z"
          fill="#0F2D59"
          stroke="#0A1F3D"
          strokeWidth="2"
        />
        {/* Camlar */}
        <path
          d="M28 24 L35 17 H64 V24 Z M70 17 H92 L102 24 H70 Z"
          fill="#BAE6FD"
        />
        {/* Far & şerit */}
        <rect x="123" y="30" width="9" height="5" rx="2" fill="#FDE047" />
        <rect x="14" y="31" width="6" height="5" rx="1.5" fill="#F87171" />
        {/* Tekerlekler */}
        <circle cx="38" cy="44" r="13" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="38" cy="44" r="6" fill="#E2E8F0" />
        <circle cx="106" cy="44" r="13" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="106" cy="44" r="6" fill="#E2E8F0" />
      </g>
    );
  }

  // Fil
  return (
    <g transform={`translate(${centerX - 66}, ${bottomY - 76})`}>
      {/* Bacaklar */}
      <rect x="24" y="48" width="14" height="27" rx="4" fill="#64748B" />
      <rect x="46" y="48" width="14" height="27" rx="4" fill="#64748B" />
      <rect x="74" y="48" width="14" height="27" rx="4" fill="#64748B" />
      <rect x="92" y="48" width="14" height="27" rx="4" fill="#64748B" />
      {/* Gövde */}
      <ellipse cx="64" cy="36" rx="44" ry="26" fill="#64748B" />
      {/* Kafa */}
      <circle cx="24" cy="30" r="18" fill="#64748B" />
      {/* Kulak */}
      <ellipse cx="34" cy="28" rx="11" ry="15" fill="#475569" />
      {/* Hortum */}
      <path
        d="M10 34 Q4 48 12 58 Q16 62 20 58"
        fill="none"
        stroke="#64748B"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Diş */}
      <path d="M14 42 Q6 44 4 38" fill="none" stroke="#F8FAFC" strokeWidth="3.5" strokeLinecap="round" />
      {/* Göz */}
      <circle cx="18" cy="25" r="2.2" fill="#0F172A" />
      {/* Kuyruk */}
      <path d="M106 32 Q116 38 114 50" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export default function HydraulicPressLabPage({ onNavigate }: HydraulicPressLabPageProps) {
  const [forceN, setForceN] = useState(250);
  const [area1Cm2, setArea1Cm2] = useState(20);
  const [area2Cm2, setArea2Cm2] = useState(200);
  const [liquidId, setLiquidId] = useState<LiquidId>('water');
  const [loadId, setLoadId] = useState<LoadId>('car');

  const [isPlaying, setIsPlaying] = useState(false);
  const [isHoldingPress, setIsHoldingPress] = useState(false);
  const [pressRatio, setPressRatio] = useState(0); // 0 = nötr, 1 = küçük piston tamamen aşağıda
  const [showArrows, setShowArrows] = useState(true);
  const [showRuler, setShowRuler] = useState(true);
  const [showMolecules, setShowMolecules] = useState(true);
  const [pulsePhase, setPulsePhase] = useState(0);

  const [infoTab, setInfoTab] = useState<InfoTab>('missions');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [achievedMissions, setAchievedMissions] = useState<Record<string, boolean>>({});

  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingPistonRef = useRef(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const liquid = useMemo(
    () => LIQUIDS.find((l) => l.id === liquidId) ?? LIQUIDS[0],
    [liquidId]
  );
  const load = useMemo(
    () => LOADS.find((l) => l.id === loadId) ?? LOADS[2],
    [loadId]
  );

  // Fizik hesaplamaları (1 cm² = 0.0001 m²)
  const area1M2 = area1Cm2 / 10_000;
  const pressurePa = forceN / area1M2; // P = F1 / A1
  const pressureKpa = pressurePa / 1_000;
  const gain = area2Cm2 / area1Cm2; // F2 / F1 = A2 / A1
  const outputForceN = forceN * gain; // F2
  const canLift = outputForceN > load.weightN;
  const isBalanced = Math.abs(outputForceN - load.weightN) <= Math.max(20, load.weightN * 0.01);

  // Küçük piston max hareket mesafesi: 40 cm (gerçekçi eğitim simülasyonu)
  const MAX_STROKE_CM = 40;
  const h1Cm = pressRatio * MAX_STROKE_CM;
  const h2Cm = h1Cm * (area1Cm2 / area2Cm2);

  // Animasyon döngüsü (otomatik oynat veya basılı tut)
  useEffect(() => {
    if (!isPlaying && !isHoldingPress) return;

    let rafId = 0;
    let lastTime = performance.now();
    let direction = 1;
    let localPress = pressRatio;

    const speedFactor = liquidId === 'mercury' ? 0.55 : liquidId === 'glycerin' ? 0.72 : 1;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (draggingPistonRef.current) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (isHoldingPress) {
        const target = canLift ? 1 : isBalanced ? 0.25 : 0.06;
        localPress = Math.min(target, localPress + dt * 0.7 * speedFactor);
        setPressRatio(localPress);
      } else if (isPlaying) {
        const maxTravel = canLift ? 1 : isBalanced ? 0.35 : 0.1;
        localPress += direction * dt * 0.55 * speedFactor;
        if (localPress >= maxTravel) {
          localPress = maxTravel;
          direction = -1;
        } else if (localPress <= 0) {
          localPress = 0;
          direction = 1;
        }
        setPressRatio(localPress);
      }

      if (!reducedMotionRef.current) {
        setPulsePhase((prev) => (prev + dt * 1.4) % 1);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isHoldingPress, canLift, isBalanced, liquidId]);

  // Görev takibi
  useEffect(() => {
    setAchievedMissions((prev) => {
      const next = { ...prev };
      if (gain >= 5) next.m1 = true;
      if (loadId === 'car' && canLift && pressRatio > 0.2) next.m2 = true;
      if (Math.abs(area1Cm2 - area2Cm2) <= 1) next.m3 = true;
      if (h1Cm >= 15 && h2Cm < h1Cm * 0.5) next.m4 = true;
      if (
        next.m1 === prev.m1 &&
        next.m2 === prev.m2 &&
        next.m3 === prev.m3 &&
        next.m4 === prev.m4
      ) {
        return prev;
      }
      return next;
    });
  }, [gain, loadId, canLift, pressRatio, area1Cm2, area2Cm2, h1Cm, h2Cm]);

  // SVG geometri (viewBox: 0 0 760 440)
  const leftWidthPx = 46 + (area1Cm2 / 100) * 62; // 52..108
  const rightWidthPx = 110 + (area2Cm2 / 1000) * 145; // 117..255
  const leftCenterX = 148;
  const rightCenterX = 528;

  const leftInnerX1 = leftCenterX - leftWidthPx / 2;
  const leftInnerX2 = leftCenterX + leftWidthPx / 2;
  const rightInnerX1 = rightCenterX - rightWidthPx / 2;
  const rightInnerX2 = rightCenterX + rightWidthPx / 2;

  const baseBottomY = 382;
  const tubeTopY = 316;
  const neutralY = 212;

  const maxLeftDropPx = 88;
  const leftDropPx = pressRatio * maxLeftDropPx;
  const visualRightRisePx = Math.min(112, leftDropPx * (area1Cm2 / area2Cm2));

  const leftLiquidTopY = neutralY + leftDropPx;
  const rightLiquidTopY = neutralY - visualRightRisePx;
  const tankTopY = 86;

  // Manometre ibre açısı (-125° .. +125°)
  const gaugeNorm = Math.min(1, pressureKpa / 600);
  const gaugeAngleDeg = -125 + gaugeNorm * 250;

  // Sürükleyerek pistonu itme
  const handlePistonPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    e.preventDefault();
    draggingPistonRef.current = true;
    setIsPlaying(false);
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingPistonRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relY = ((e.clientY - rect.top) / rect.height) * 440;
    const nextRatio = Math.max(0, Math.min(1, (relY - (neutralY - 10)) / maxLeftDropPx));
    setPressRatio(canLift ? nextRatio : Math.min(nextRatio, 0.1));
    if (!reducedMotionRef.current) {
      setPulsePhase((p) => (p + 0.04) % 1);
    }
  };

  const handleSvgPointerUp = () => {
    draggingPistonRef.current = false;
  };

  const applyPreset = (preset: 'car' | 'equal' | 'high-gain' | 'balanced') => {
    setIsPlaying(false);
    setPressRatio(0);
    if (preset === 'car') {
      setForceN(400);
      setArea1Cm2(20);
      setArea2Cm2(650);
      setLoadId('car');
      setLiquidId('oil');
    } else if (preset === 'equal') {
      setForceN(500);
      setArea1Cm2(100);
      setArea2Cm2(100);
      setLoadId('crate');
      setLiquidId('water');
    } else if (preset === 'high-gain') {
      setForceN(250);
      setArea1Cm2(10);
      setArea2Cm2(1000);
      setLoadId('elephant');
      setLiquidId('oil');
    } else {
      setForceN(600);
      setArea1Cm2(25);
      setArea2Cm2(500);
      setLoadId('car');
      setLiquidId('water');
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setIsHoldingPress(false);
    setPressRatio(0);
    setForceN(250);
    setArea1Cm2(20);
    setArea2Cm2(200);
    setLiquidId('water');
    setLoadId('car');
  };

  // Molekül koordinatları
  const moleculeDots = useMemo(
    () => [
      { cx: leftCenterX - 14, cy: 350, dx: 18, dy: 0 },
      { cx: leftCenterX + 12, cy: 336, dx: 14, dy: 4 },
      { cx: 225, cy: 342, dx: 42, dy: 0 },
      { cx: 295, cy: 356, dx: 44, dy: 0 },
      { cx: 365, cy: 344, dx: 42, dy: 0 },
      { cx: 430, cy: 358, dx: 34, dy: -6 },
      { cx: rightCenterX - 24, cy: 342, dx: 0, dy: -32 },
      { cx: rightCenterX + 22, cy: 348, dx: 0, dy: -36 },
      { cx: rightCenterX, cy: 320, dx: 0, dy: -38 },
    ],
    [leftCenterX, rightCenterX]
  );

  const statusMeta = canLift
    ? {
        label: 'Yük kaldırılıyor',
        detail: `F₂ (${formatTr(outputForceN, 0)} N) > G (${formatTr(load.weightN, 0)} N)`,
        cls: 'text-emerald-700 dark:text-emerald-400',
        icon: CheckCircle2,
      }
    : isBalanced
    ? {
        label: 'Sistem dengede',
        detail: `F₂ (${formatTr(outputForceN, 0)} N) ≈ G (${formatTr(load.weightN, 0)} N)`,
        cls: 'text-sky-700 dark:text-sky-400',
        icon: Scale,
      }
    : {
        label: 'Yetersiz kuvvet',
        detail: `F₂ (${formatTr(outputForceN, 0)} N) < G (${formatTr(load.weightN, 0)} N) — F₁ veya A₂ değerini artır`,
        cls: 'text-amber-700 dark:text-amber-400',
        icon: XCircle,
      };
  const StatusIcon = statusMeta.icon;

  const missions = [
    {
      id: 'm1',
      title: 'En az 5 kat kuvvet kazancı elde et',
      hint: 'A₂ / A₁ oranını 5 veya üzerine çıkar (ör. A₁ = 20 cm², A₂ = 100 cm²).',
    },
    {
      id: 'm2',
      title: '1200 kg’lık otomobili yukarı kaldır',
      hint: 'Yük olarak Otomobil seç, F₂ > 12.000 N olacak şekilde ayarlayıp pistonu it.',
    },
    {
      id: 'm3',
      title: 'Eşit pistonlarda kuvvet kazancının 1 olduğunu gör',
      hint: 'A₁ ve A₂ değerlerini birbirine eşitle (ör. 100 cm² = 100 cm²).',
    },
    {
      id: 'm4',
      title: 'Yoldan kaybı gözlemle (h₂ < h₁ / 2)',
      hint: 'Küçük pistonu en az 15 cm indirerek büyük pistonun çok daha az yükseldiğini gör.',
    },
  ];

  const quizCorrectCount = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;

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
          Deneylere Dön
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'liquid-pressure' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
        >
          Sıvı Basıncı Konu Anlatımı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Başlık */}
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-sky-400">
          8. Sınıf Fen Bilimleri · 3. Ünite · Pascal İlkesi
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          İnteraktif Su Cenderesi Laboratuvarı
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Sol pistonu fareyle aşağı sürükle veya <strong>Oynat</strong> tuşuna bas. Basıncın sıvı
          içinde her yöne aynen iletildiğini ve küçük kuvvetle büyük yüklerin nasıl kaldırıldığını
          canlı gözlemle.
        </p>
      </header>

      {/* Ana İki Bölgeli Simülasyon Alanı */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* SOL / ÜST: İnteraktif Animasyon Sahnesi */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            {/* Sahne üst bilgisi */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className={`inline-flex items-center gap-1.5 font-semibold ${statusMeta.cls}`}>
                <StatusIcon className="h-4 w-4" aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </div>
              <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                {statusMeta.detail}
              </span>
            </div>

            {/* SVG Simülasyon */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
              <svg
                ref={svgRef}
                viewBox="0 0 760 440"
                className="block h-auto w-full select-none touch-none"
                onPointerMove={handleSvgPointerMove}
                onPointerUp={handleSvgPointerUp}
                onPointerLeave={handleSvgPointerUp}
                role="img"
                aria-label="İnteraktif su cenderesi animasyonu"
              >
                <defs>
                  <linearGradient id="hc-fluid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={liquid.topColor} />
                    <stop offset="55%" stopColor={liquid.midColor} />
                    <stop offset="100%" stopColor={liquid.bottomColor} />
                  </linearGradient>
                  <linearGradient id="hc-steel" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#64748B" />
                    <stop offset="35%" stopColor="#E2E8F0" />
                    <stop offset="70%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <pattern id="hc-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      className="stroke-slate-200/70 dark:stroke-slate-800/70"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Arka plan ızgarası */}
                <rect x="0" y="0" width="760" height="440" fill="url(#hc-grid)" />

                {/* Masa / zemin */}
                <rect
                  x="20"
                  y={baseBottomY + 8}
                  width="720"
                  height="14"
                  rx="4"
                  className="fill-slate-300 dark:fill-slate-800"
                />

                {/* Nötr seviye kesik çizgisi */}
                {showRuler && (
                  <g>
                    <line
                      x1="46"
                      y1={neutralY}
                      x2="710"
                      y2={neutralY}
                      className="stroke-slate-400/70 dark:stroke-slate-600"
                      strokeWidth="1.2"
                      strokeDasharray="6 5"
                    />
                    <text
                      x="54"
                      y={neutralY - 6}
                      className="fill-slate-500 dark:fill-slate-400"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Başlangıç seviyesi (0 cm)
                    </text>
                  </g>
                )}

                {/* Sıvı kütlesi */}
                <path
                  d={`M ${leftInnerX1} ${leftLiquidTopY}
                      H ${leftInnerX2}
                      V ${tubeTopY}
                      H ${rightInnerX1}
                      V ${rightLiquidTopY}
                      H ${rightInnerX2}
                      V ${baseBottomY}
                      H ${leftInnerX1}
                      Z`}
                  fill="url(#hc-fluid)"
                />

                {/* Yüzey parıltıları */}
                <line
                  x1={leftInnerX1 + 2}
                  y1={leftLiquidTopY + 2}
                  x2={leftInnerX2 - 2}
                  y2={leftLiquidTopY + 2}
                  stroke={liquid.waveColor}
                  strokeWidth="3"
                  opacity="0.85"
                />
                <line
                  x1={rightInnerX1 + 2}
                  y1={rightLiquidTopY + 2}
                  x2={rightInnerX2 - 2}
                  y2={rightLiquidTopY + 2}
                  stroke={liquid.waveColor}
                  strokeWidth="3"
                  opacity="0.85"
                />

                {/* Hareketli molekül / basınç dalgaları */}
                {showMolecules &&
                  moleculeDots.map((m, idx) => {
                    const wave = Math.sin((pulsePhase + idx * 0.14) * Math.PI * 2);
                    const shift = pressRatio > 0.02 || isPlaying ? wave * 0.5 + 0.5 : 0;
                    return (
                      <circle
                        key={idx}
                        cx={m.cx + m.dx * shift * (0.4 + gaugeNorm * 0.6)}
                        cy={m.cy + m.dy * shift * (0.4 + gaugeNorm * 0.6)}
                        r={3.5 + gaugeNorm * 1.4}
                        fill="#FFFFFF"
                        opacity={0.45 + pressRatio * 0.35}
                      />
                    );
                  })}

                {/* Pascal Basınç İletim Okları */}
                {showArrows && (
                  <g
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.6 + pressRatio * 0.35}
                  >
                    {/* Sol dikey aşağı */}
                    <path d={`M ${leftCenterX} ${leftLiquidTopY + 14} V ${baseBottomY - 38}`} />
                    <path
                      d={`M ${leftCenterX - 7} ${baseBottomY - 46} L ${leftCenterX} ${baseBottomY - 37} L ${leftCenterX + 7} ${baseBottomY - 46}`}
                    />
                    {/* Yatay bağlantı borusu */}
                    <path d={`M ${leftCenterX + 26} 350 H ${rightCenterX - 36}`} />
                    <path d={`M ${rightCenterX - 45} 342 L ${rightCenterX - 35} 350 L ${rightCenterX - 45} 358`} />
                    {/* Sağ dikey yukarı */}
                    <path d={`M ${rightCenterX} ${baseBottomY - 38} V ${rightLiquidTopY + 16}`} />
                    <path
                      d={`M ${rightCenterX - 8} ${rightLiquidTopY + 25} L ${rightCenterX} ${rightLiquidTopY + 15} L ${rightCenterX + 8} ${rightLiquidTopY + 25}`}
                    />
                  </g>
                )}

                {/* Eşit basınç etiketleri (sıvı içi) */}
                <text
                  x={(leftInnerX2 + rightInnerX1) / 2}
                  y="372"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                  opacity="0.95"
                >
                  ΔP = {formatTr(pressureKpa, 1)} kPa (her yöne eşit)
                </text>

                {/* Cam / çelik kap duvarları */}
                <path
                  d={`M ${leftInnerX1} ${tankTopY}
                      V ${baseBottomY}
                      H ${rightInnerX2}
                      V ${tankTopY}
                      M ${leftInnerX2} ${tankTopY}
                      V ${tubeTopY}
                      H ${rightInnerX1}
                      V ${tankTopY}`}
                  fill="none"
                  className="stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Manometre (basınç ölçer) bağlantı borusu ve kadranı */}
                <g>
                  <line
                    x1="312"
                    y1={tubeTopY}
                    x2="312"
                    y2="274"
                    className="stroke-slate-700 dark:stroke-slate-300"
                    strokeWidth="6"
                  />
                  <circle
                    cx="312"
                    cy="242"
                    r="34"
                    className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300"
                    strokeWidth="4"
                  />
                  {/* Kadran yay */}
                  <path
                    d="M 288 256 A 28 28 0 1 1 336 256"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 288 256 A 28 28 0 1 1 336 256"
                    fill="none"
                    stroke={canLift ? '#059669' : '#D97706'}
                    strokeWidth="4"
                    strokeDasharray="116"
                    strokeDashoffset={116 * (1 - gaugeNorm)}
                    strokeLinecap="round"
                  />
                  {/* İbre */}
                  <g transform={`rotate(${gaugeAngleDeg} 312 242)`}>
                    <line
                      x1="312"
                      y1="242"
                      x2="312"
                      y2="218"
                      stroke="#DC2626"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </g>
                  <circle cx="312" cy="242" r="4" className="fill-slate-800 dark:fill-slate-200" />
                  <text
                    x="312"
                    y="264"
                    textAnchor="middle"
                    className="fill-slate-700 dark:fill-slate-200"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {formatTr(pressureKpa, 1)} kPa
                  </text>
                  <text
                    x="312"
                    y="198"
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Manometre (P)
                  </text>
                </g>

                {/* KÜÇÜK PİSTON (Sürüklenebilir) */}
                <g
                  onPointerDown={handlePistonPointerDown}
                  className="cursor-grab active:cursor-grabbing"
                >
                  {/* Piston kolu */}
                  <rect
                    x={leftCenterX - 6}
                    y={leftLiquidTopY - 94}
                    width="12"
                    height="84"
                    fill="url(#hc-steel)"
                    rx="2"
                  />
                  {/* Tutma kolu */}
                  <rect
                    x={leftCenterX - 24}
                    y={leftLiquidTopY - 106}
                    width="48"
                    height="14"
                    rx="4"
                    fill="#0F2D59"
                  />
                  {/* Piston başı */}
                  <rect
                    x={leftInnerX1 + 2}
                    y={leftLiquidTopY - 16}
                    width={leftWidthPx - 4}
                    height="16"
                    rx="3"
                    fill="#0F2D59"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  {/* F1 Kuvvet Oku */}
                  <line
                    x1={leftCenterX}
                    y1={leftLiquidTopY - 142}
                    x2={leftCenterX}
                    y2={leftLiquidTopY - 110}
                    stroke="#D97706"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${leftCenterX - 8} ${leftLiquidTopY - 118} L ${leftCenterX} ${leftLiquidTopY - 109} L ${leftCenterX + 8} ${leftLiquidTopY - 118}`}
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x={leftCenterX}
                    y={leftLiquidTopY - 150}
                    textAnchor="middle"
                    fill="#B45309"
                    fontSize="13"
                    fontWeight="800"
                  >
                    F₁ = {formatTr(forceN, 0)} N
                  </text>
                </g>

                {/* BÜYÜK PİSTON + YÜK */}
                <g>
                  <rect
                    x={rightInnerX1 + 2}
                    y={rightLiquidTopY - 16}
                    width={rightWidthPx - 4}
                    height="16"
                    rx="3"
                    fill="#0F2D59"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  {/* Platform */}
                  <rect
                    x={rightCenterX - 78}
                    y={rightLiquidTopY - 26}
                    width="156"
                    height="10"
                    rx="3"
                    fill="#475569"
                  />
                  <LoadGraphic
                    loadId={loadId}
                    centerX={rightCenterX}
                    bottomY={rightLiquidTopY - 26}
                  />
                  {/* F2 etiketi */}
                  <text
                    x={rightCenterX}
                    y={Math.max(24, rightLiquidTopY - 108)}
                    textAnchor="middle"
                    fill={canLift ? '#047857' : '#B45309'}
                    fontSize="13"
                    fontWeight="800"
                  >
                    F₂ = {formatTr(outputForceN, 0)} N
                  </text>
                  <text
                    x={rightCenterX}
                    y={Math.max(40, rightLiquidTopY - 92)}
                    textAnchor="middle"
                    className="fill-slate-600 dark:fill-slate-300"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Yük (G): {formatTr(load.weightN, 0)} N ({formatTr(load.massKg, 0)} kg)
                  </text>
                </g>

                {/* h1 ve h2 ölçü çizgileri */}
                {showRuler && pressRatio > 0.03 && (
                  <g>
                    {/* Sol h1 */}
                    <line
                      x1={leftInnerX1 - 16}
                      y1={neutralY}
                      x2={leftInnerX1 - 16}
                      y2={leftLiquidTopY}
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                    <text
                      x={leftInnerX1 - 22}
                      y={(neutralY + leftLiquidTopY) / 2 + 4}
                      textAnchor="end"
                      fill="#B45309"
                      fontSize="11"
                      fontWeight="700"
                    >
                      h₁={formatTr(h1Cm, 1)} cm
                    </text>

                    {/* Sağ h2 */}
                    <line
                      x1={rightInnerX2 + 16}
                      y1={neutralY}
                      x2={rightInnerX2 + 16}
                      y2={rightLiquidTopY}
                      stroke="#059669"
                      strokeWidth="2"
                    />
                    <text
                      x={rightInnerX2 + 22}
                      y={(neutralY + rightLiquidTopY) / 2 + 4}
                      textAnchor="start"
                      fill="#047857"
                      fontSize="11"
                      fontWeight="700"
                    >
                      h₂={formatTr(h2Cm, 1)} cm
                    </text>
                  </g>
                )}

                {/* Piston alan etiketleri */}
                <text
                  x={leftCenterX}
                  y={baseBottomY + 34}
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200"
                  fontSize="12"
                  fontWeight="700"
                >
                  A₁ = {area1Cm2} cm²
                </text>
                <text
                  x={rightCenterX}
                  y={baseBottomY + 34}
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200"
                  fontSize="12"
                  fontWeight="700"
                >
                  A₂ = {area2Cm2} cm²
                </text>
              </svg>
            </div>

            {/* Oynatma ve görünüm kontrolleri */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      Duraklat
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      Oynat
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onPointerDown={() => {
                    setIsPlaying(false);
                    setIsHoldingPress(true);
                  }}
                  onPointerUp={() => setIsHoldingPress(false)}
                  onPointerLeave={() => setIsHoldingPress(false)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-amber-400 bg-amber-50 px-4 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100 cursor-pointer dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  Basılı Tut: İt
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showArrows}
                    onChange={(e) => setShowArrows(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Oklar
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showRuler}
                    onChange={(e) => setShowRuler(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Ölçü
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showMolecules}
                    onChange={(e) => setShowMolecules(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Tanecikler
                </label>
              </div>
            </div>
          </div>

          {/* Anlık Ölçüm Şeridi */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'İletilen Basınç (P)', value: `${formatTr(pressureKpa, 1)} kPa` },
              { label: 'Üretilen Kuvvet (F₂)', value: `${formatTr(outputForceN, 0)} N` },
              { label: 'Kuvvet Kazancı', value: `${formatTr(gain, 2)} kat` },
              { label: 'Yol (h₁ → h₂)', value: `${formatTr(h1Cm, 1)} → ${formatTr(h2Cm, 1)} cm` },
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

        {/* SAĞ / ALT: Kontrol Paneli ve Canlı Formül */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Deney Ayarları
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                g = 10 m/s²
              </span>
            </div>

            {/* Hızlı Hazır Senaryolar */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Hızlı Senaryolar
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'car' as const, label: 'Oto Lifti' },
                  { id: 'balanced' as const, label: 'Dengede Sistem' },
                  { id: 'equal' as const, label: 'Eşit Pistonlar' },
                  { id: 'high-gain' as const, label: 'Yüksek Kazanç' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p.id)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-400"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 1: Kuvvet */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-force" className="font-semibold text-slate-800 dark:text-slate-200">
                  Uygulanan Kuvvet (F₁)
                </label>
                <span className="font-mono font-bold text-amber-700 tabular-nums dark:text-amber-400">
                  {forceN} N
                </span>
              </div>
              <input
                id="slider-force"
                type="range"
                min={50}
                max={1000}
                step={10}
                value={forceN}
                onChange={(e) => setForceN(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>50 N</span>
                <span>500 N</span>
                <span>1000 N</span>
              </div>
            </div>

            {/* Slider 2: Küçük Piston */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-a1" className="font-semibold text-slate-800 dark:text-slate-200">
                  Küçük Piston Alanı (A₁)
                </label>
                <span className="font-mono font-bold text-sky-700 tabular-nums dark:text-sky-400">
                  {area1Cm2} cm²
                </span>
              </div>
              <input
                id="slider-a1"
                type="range"
                min={10}
                max={100}
                step={5}
                value={area1Cm2}
                onChange={(e) => setArea1Cm2(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>10 cm²</span>
                <span>55 cm²</span>
                <span>100 cm²</span>
              </div>
            </div>

            {/* Slider 3: Büyük Piston */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-a2" className="font-semibold text-slate-800 dark:text-slate-200">
                  Büyük Piston Alanı (A₂)
                </label>
                <span className="font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {area2Cm2} cm²
                </span>
              </div>
              <input
                id="slider-a2"
                type="range"
                min={50}
                max={1000}
                step={10}
                value={area2Cm2}
                onChange={(e) => setArea2Cm2(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>50 cm²</span>
                <span>500 cm²</span>
                <span>1000 cm²</span>
              </div>
            </div>

            {/* Sıvı Seçimi */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Sıvı Türü ({liquid.name} · {formatTr(liquid.density, 2)} g/cm³)
              </p>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {LIQUIDS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLiquidId(l.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      liquidId === l.id
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {liquid.note}
              </p>
            </div>

            {/* Yük Seçimi */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Büyük Pistondaki Yük
              </p>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {LOADS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLoadId(item.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      loadId === item.id
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {item.name} ({formatTr(item.massKg, 0)} kg)
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Canlı Hesaplama Kutusu */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Canlı Pascal İlkesi Hesabı
            </h3>
            <div className="space-y-1.5 font-mono text-xs sm:text-sm text-slate-700 tabular-nums dark:text-slate-300">
              <p>
                P = F₁ / A₁ = {forceN} N / {area1Cm2} cm² ={' '}
                <strong className="text-sky-700 dark:text-sky-400">
                  {formatTr(forceN / area1Cm2, 2)} N/cm²
                </strong>{' '}
                ({formatTr(pressureKpa, 1)} kPa)
              </p>
              <p>
                F₂ = P × A₂ = {formatTr(forceN / area1Cm2, 2)} × {area2Cm2} ={' '}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {formatTr(outputForceN, 0)} N
                </strong>
              </p>
              <p className="border-t border-slate-100 pt-1.5 text-slate-600 dark:border-slate-800 dark:text-slate-400">
                Hacim Korunumu: {area1Cm2} × {formatTr(h1Cm, 1)} = {area2Cm2} × {formatTr(h2Cm, 1)}
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* Alt Eğitim Sekmeleri: Görevler, İlkeler, Hızlı Test */}
      <section className="space-y-5">
        <div
          role="tablist"
          aria-label="Deney etkinlikleri"
          className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
        >
          {[
            {
              key: 'missions' as const,
              label: `Gözlem Görevleri (${Object.values(achievedMissions).filter(Boolean).length}/4)`,
            },
            { key: 'principles' as const, label: 'Günlük Hayat & Temel İlkeler' },
            { key: 'quiz' as const, label: 'Hızlı Test (5 Soru)' },
          ].map((tab) => {
            const active = infoTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setInfoTab(tab.key)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F2D59] text-white dark:bg-sky-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {infoTab === 'missions' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {missions.map((m) => {
              const done = Boolean(achievedMissions[m.id]);
              return (
                <div
                  key={m.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    done
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    )}
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {m.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {m.hint}
                      </p>
                      <p
                        className={`text-xs font-semibold ${
                          done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-500'
                        }`}
                      >
                        {done ? 'Tamamlandı' : 'Simülatörde dene'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {infoTab === 'principles' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                title: 'Pascal İlkesi',
                body: 'Kapalı bir kaptaki sıvının herhangi bir noktasına uygulanan basınç, sıvı tarafından tüm yönlere ve kabın iç yüzeyine aynen iletilir.',
              },
              {
                title: 'Kuvvet Kazancı, Yol Kaybı',
                body: 'Büyük pistonun alanı küçük pistonun alanından kaç kat büyükse kuvvet de o kadar kat büyür; ancak büyük piston aynı oranda daha az yükselir. İşten kazanç yoktur.',
              },
              {
                title: 'Günlük Hayat Örnekleri',
                body: 'Araç hidrolik frenleri, oto servis liftleri, berber ve dişçi koltukları, damperli kamyonlar ve hidrolik presler su cenderesi mantığıyla çalışır.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        )}

        {infoTab === 'quiz' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <p className="text-slate-600 dark:text-slate-400">
                Cevaplanan: <strong className="tabular-nums">{quizAnsweredCount} / {QUIZ_ITEMS.length}</strong>
                <span className="mx-2" aria-hidden="true">·</span>
                Doğru: <strong className="tabular-nums text-emerald-700 dark:text-emerald-400">{quizCorrectCount}</strong>
              </p>
              {quizAnsweredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer dark:text-sky-400"
                >
                  Testi Sıfırla
                </button>
              )}
            </div>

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
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.options.map((opt, idx) => {
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200';
                      if (isAnswered) {
                        if (idx === item.correctIndex) {
                          cls =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300';
                        } else if (idx === chosen) {
                          cls =
                            'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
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
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}) {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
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
        )}
      </section>
    </div>
  );
}
