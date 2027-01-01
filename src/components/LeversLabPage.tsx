import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  RotateCcw,
  Scale,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface LeversLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type LeverType = 'class1' | 'class2' | 'class3';
type InfoTab = 'missions' | 'types' | 'quiz';

interface LeverPreset {
  id: string;
  label: string;
  type: LeverType;
  loadN: number;
  effortN: number;
  fulcrumPos: number; // 0..10 birim çubuk üzerinde
  loadPos: number;
  effortPos: number;
}

interface QuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const PRESETS: LeverPreset[] = [
  {
    id: 'seesaw',
    label: 'Tahterevalli',
    type: 'class1',
    loadN: 40,
    effortN: 40,
    fulcrumPos: 5,
    loadPos: 2,
    effortPos: 8,
  },
  {
    id: 'scissors',
    label: 'Makas / Levye',
    type: 'class1',
    loadN: 60,
    effortN: 20,
    fulcrumPos: 3,
    loadPos: 1,
    effortPos: 9,
  },
  {
    id: 'wheelbarrow',
    label: 'El Arabası',
    type: 'class2',
    loadN: 80,
    effortN: 32,
    fulcrumPos: 1,
    loadPos: 4,
    effortPos: 9,
  },
  {
    id: 'nutcracker',
    label: 'Ceviz Kıracağı',
    type: 'class2',
    loadN: 90,
    effortN: 30,
    fulcrumPos: 1,
    loadPos: 3,
    effortPos: 7,
  },
  {
    id: 'tongs',
    label: 'Maşa',
    type: 'class3',
    loadN: 20,
    effortN: 60,
    fulcrumPos: 1,
    loadPos: 9,
    effortPos: 3,
  },
  {
    id: 'tweezers',
    label: 'Cımbız',
    type: 'class3',
    loadN: 15,
    effortN: 30,
    fulcrumPos: 1,
    loadPos: 9,
    effortPos: 5,
  },
];

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'lv1',
    question:
      'Destek ortada bir kaldıraçta yük 60 N ve yük kolu 2 birimdir. Kuvvet kolu 6 birim olduğuna göre sistemin dengede kalması için kaç N kuvvet uygulanmalıdır?',
    options: ['10 N', '20 N', '30 N', '180 N'],
    correctIndex: 1,
    explanation:
      'Denge şartı: F × kuvvet kolu = G × yük kolu → F × 6 = 60 × 2 ⇒ F = 120 / 6 = 20 N olur.',
  },
  {
    id: 'lv2',
    question:
      'Aşağıdaki kaldıraçlardan hangisinde HER ZAMAN kuvvetten kazanç sağlanır?',
    options: [
      'Destek ortada (ör. tahterevalli)',
      'Yük ortada (ör. el arabası, ceviz kıracağı)',
      'Kuvvet ortada (ör. maşa, cımbız)',
      'Hiçbirinde kuvvetten kazanç yoktur',
    ],
    correctIndex: 1,
    explanation:
      'Yük ortada (2. tip) kaldıraçlarda kuvvet kolu her zaman yük kolundan büyüktür. Bu nedenle daima kuvvetten kazanç, yoldan kayıp vardır.',
  },
  {
    id: 'lv3',
    question:
      'Kuvvet ortada (3. tip) bir kaldıraç olan maşa ve cımbız için aşağıdakilerden hangisi doğrudur?',
    options: [
      'Kuvvetten kazanç sağlarlar.',
      'İşten ve enerjiden kazanç sağlarlar.',
      'Yoldan (hareket kolaylığından) kazanç sağlarlar, kuvvetten kayıp vardır.',
      'Yük kolu kuvvet kolundan küçüktür.',
    ],
    correctIndex: 2,
    explanation:
      'Kuvvet ortada kaldıraçlarda yük kolu > kuvvet kolu olduğu için uygulanması gereken kuvvet yükten büyüktür; ancak küçük hareketlerle uçta büyük hareket (yoldan kazanç) elde edilir.',
  },
  {
    id: 'lv4',
    question:
      'Bir kaldıraçta kuvvet kazancını artırmak için aşağıdakilerden hangisi yapılmalıdır?',
    options: [
      'Yük kolu büyütülmelidir.',
      'Kuvvet kolu kısaltılmalıdır.',
      'Destek yüke yaklaştırılarak kuvvet kolu büyütülmelidir.',
      'Aynı yük iki kat ağır bir yükle değiştirilmelidir.',
    ],
    correctIndex: 2,
    explanation:
      'Kuvvet kazancı = Kuvvet Kolu / Yük Kolu oranıdır. Desteği yüke yaklaştırmak kuvvet kolunu büyütür, yük kolunu küçültür ve kuvvet kazancını artırır.',
  },
  {
    id: 'lv5',
    question:
      'Kaldıraçlarla ilgili tüm basit makineler için ortak olan en önemli kural hangisidir?',
    options: [
      'Her kaldıraç kuvvetin yönünü değiştirir.',
      'Kaldıraçlar işten veya enerjiden kazanç sağlamaz.',
      'Destek her zaman çubuğun tam ortasında bulunur.',
      'Kuvvet kazancı büyüdükçe yoldan da kazanç artar.',
    ],
    correctIndex: 1,
    explanation:
      'Hiçbir basit makine işten ya da enerjiden kazanç sağlamaz. Kuvvetten kazanç oranında yoldan kayıp yaşanır.',
  },
];

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  });
}

// Çubuk koordinatları (viewBox 0 0 760 400)
const BEAM_LEFT_X = 90;
const BEAM_RIGHT_X = 670;
const BEAM_WIDTH = BEAM_RIGHT_X - BEAM_LEFT_X; // 580px => 10 birim (58px/birim)
const UNIT_PX = BEAM_WIDTH / 10;
const BEAM_PIVOT_Y = 232;

function unitToX(unit: number): number {
  return BEAM_LEFT_X + unit * UNIT_PX;
}

function xToUnit(x: number): number {
  return Math.max(0, Math.min(10, Math.round((x - BEAM_LEFT_X) / UNIT_PX)));
}

export default function LeversLabPage({ onNavigate }: LeversLabPageProps) {
  const [leverType, setLeverType] = useState<LeverType>('class1');
  const [fulcrumPos, setFulcrumPos] = useState(5);
  const [loadPos, setLoadPos] = useState(2);
  const [effortPos, setEffortPos] = useState(8);
  const [loadN, setLoadN] = useState(60);
  const [effortN, setEffortN] = useState(60);

  const [showVectors, setShowVectors] = useState(true);
  const [showArms, setShowArms] = useState(true);
  const [beamAngleDeg, setBeamAngleDeg] = useState(0);

  const [infoTab, setInfoTab] = useState<InfoTab>('missions');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [seenClasses, setSeenClasses] = useState<LeverType[]>(['class1']);
  const [achievedMissions, setAchievedMissions] = useState<Record<string, boolean>>({});

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragTargetRef = useRef<'fulcrum' | 'load' | 'effort' | null>(null);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    setSeenClasses((prev) => (prev.includes(leverType) ? prev : [...prev, leverType]));
  }, [leverType]);

  // Tip değiştirince geçerli konumları ayarla
  const switchLeverType = (nextType: LeverType) => {
    setLeverType(nextType);
    if (nextType === 'class1') {
      setFulcrumPos(5);
      setLoadPos(2);
      setEffortPos(8);
      setLoadN(60);
      setEffortN(60);
    } else if (nextType === 'class2') {
      setFulcrumPos(1);
      setLoadPos(4);
      setEffortPos(9);
      setLoadN(80);
      setEffortN(30);
    } else {
      setFulcrumPos(1);
      setEffortPos(3);
      setLoadPos(9);
      setLoadN(20);
      setEffortN(60);
    }
  };

  const applyPreset = (p: LeverPreset) => {
    setLeverType(p.type);
    setFulcrumPos(p.fulcrumPos);
    setLoadPos(p.loadPos);
    setEffortPos(p.effortPos);
    setLoadN(p.loadN);
    setEffortN(p.effortN);
  };

  // Kol uzunlukları ve tork hesapları
  const loadArm = Math.max(0.5, Math.abs(loadPos - fulcrumPos));
  const effortArm = Math.max(0.5, Math.abs(effortPos - fulcrumPos));
  const loadTorque = loadN * loadArm;
  const effortTorque = effortN * effortArm;
  const balanceEffortN = loadTorque / effortArm;
  const mechanicalAdvantage = effortArm / loadArm;
  const torqueDiff = effortTorque - loadTorque;
  const isBalanced = Math.abs(torqueDiff) <= Math.max(4, loadTorque * 0.02);

  // Hedef eğim açısı (-14° .. +14°)
  // Sınıf 1'de yük soldaysa yük ağır bastığında çubuk sola (-) eğilir, kuvvet ağır basarsa sağa (+)
  // Sınıf 2 ve 3'te destek solda (1), yük sağa bastırır (+), kuvvet yukarı çeker (-)
  const targetAngleDeg = useMemo(() => {
    if (isBalanced) return 0;
    const norm = Math.max(-1, Math.min(1, torqueDiff / Math.max(40, loadTorque)));
    if (leverType === 'class1') {
      return loadPos < fulcrumPos ? norm * 14 : -norm * 14;
    }
    return -norm * 12;
  }, [isBalanced, torqueDiff, loadTorque, leverType, loadPos, fulcrumPos]);

  // Yumuşak yaylı çubuk animasyonu
  useEffect(() => {
    if (reducedMotionRef.current) {
      angleRef.current = targetAngleDeg;
      setBeamAngleDeg(targetAngleDeg);
      return;
    }
    let rafId = 0;
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const force = (targetAngleDeg - angleRef.current) * 32;
      velRef.current = (velRef.current + force * dt) * Math.exp(-6.5 * dt);
      angleRef.current += velRef.current * dt;
      setBeamAngleDeg(angleRef.current);
      if (Math.abs(targetAngleDeg - angleRef.current) > 0.03 || Math.abs(velRef.current) > 0.03) {
        rafId = requestAnimationFrame(tick);
      } else {
        angleRef.current = targetAngleDeg;
        setBeamAngleDeg(targetAngleDeg);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [targetAngleDeg]);

  // Görev takibi
  useEffect(() => {
    setAchievedMissions((prev) => {
      const next = { ...prev };
      if (leverType === 'class1' && isBalanced) next.m1 = true;
      if (leverType === 'class2' && mechanicalAdvantage >= 2) next.m2 = true;
      if (leverType === 'class3' && mechanicalAdvantage < 1) next.m3 = true;
      if (leverType === 'class1' && effortArm > loadArm) next.m4 = true;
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
  }, [leverType, isBalanced, mechanicalAdvantage, effortArm, loadArm]);

  // Çubuk üzerindeki nesneleri sürükleme
  const handleDragStart = (
    target: 'fulcrum' | 'load' | 'effort',
    e: React.PointerEvent<SVGGElement>
  ) => {
    e.preventDefault();
    dragTargetRef.current = target;
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragTargetRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 760;
    const unit = xToUnit(x);

    if (dragTargetRef.current === 'fulcrum') {
      if (leverType === 'class1') {
        const clamped = Math.max(2, Math.min(8, unit));
        if (clamped !== loadPos && clamped !== effortPos) {
          setFulcrumPos(clamped);
        }
      }
      return;
    }

    if (dragTargetRef.current === 'load') {
      if (leverType === 'class1') {
        setLoadPos(Math.max(0, Math.min(fulcrumPos - 1, unit)));
      } else if (leverType === 'class2') {
        setLoadPos(Math.max(fulcrumPos + 1, Math.min(effortPos - 1, unit)));
      } else {
        setLoadPos(Math.max(effortPos + 1, Math.min(10, unit)));
      }
      return;
    }

    if (dragTargetRef.current === 'effort') {
      if (leverType === 'class1') {
        setEffortPos(Math.max(fulcrumPos + 1, Math.min(10, unit)));
      } else if (leverType === 'class2') {
        setEffortPos(Math.max(loadPos + 1, Math.min(10, unit)));
      } else {
        setEffortPos(Math.max(fulcrumPos + 1, Math.min(loadPos - 1, unit)));
      }
    }
  };

  const handleSvgPointerUp = () => {
    dragTargetRef.current = null;
  };

  const handleSnapBalance = () => {
    setEffortN(Math.max(5, Math.min(150, Math.round(balanceEffortN))));
  };

  const handleReset = () => {
    switchLeverType('class1');
  };

  const pivotX = unitToX(fulcrumPos);
  const loadX = unitToX(loadPos);
  const effortX = unitToX(effortPos);

  const loadArrowLen = Math.max(26, Math.min(72, (loadN / 100) * 68));
  const effortArrowLen = Math.max(26, Math.min(72, (effortN / 100) * 68));

  const statusMeta = isBalanced
    ? {
        label: 'Sistem dengede',
        detail: `F · d_F (${formatTr(effortTorque, 0)}) = G · d_G (${formatTr(loadTorque, 0)})`,
        cls: 'text-emerald-700 dark:text-emerald-400',
        icon: CheckCircle2,
      }
    : torqueDiff > 0
    ? {
        label: 'Kuvvet ağır basıyor (Yük kaldırılıyor)',
        detail: `Tork farkı: +${formatTr(torqueDiff, 0)} N·birim`,
        cls: 'text-sky-700 dark:text-sky-400',
        icon: Scale,
      }
    : {
        label: 'Yük ağır basıyor',
        detail: `Denge için gereken F: ${formatTr(balanceEffortN, 1)} N`,
        cls: 'text-amber-700 dark:text-amber-400',
        icon: XCircle,
      };
  const StatusIcon = statusMeta.icon;

  const missions = [
    {
      id: 'm1',
      title: 'Destek ortada kaldıracı dengede tut',
      hint: 'Kuvvet (F) veya kol uzunluklarını ayarlayarak ya da "Dengele" tuşuna basarak eşit tork elde et.',
    },
    {
      id: 'm2',
      title: 'Yük ortada (2. tip) kaldıraçta en az 2 kat kazanç gör',
      hint: 'El arabası veya ceviz kıracağını seçerek kuvvet kolu / yük kolu ≥ 2 yap.',
    },
    {
      id: 'm3',
      title: 'Kuvvet ortada (3. tip) kaldıraçta kuvvetten kaybı gözlemle',
      hint: 'Maşa veya cımbızı seç; kuvvet kazancının 1’den küçük olduğunu gör.',
    },
    {
      id: 'm4',
      title: '1. tip kaldıraçta kuvvet kolunu yük kolundan büyük yap',
      hint: 'Desteği yüke yaklaştırarak daha küçük bir F ile yükü kaldırmayı dene.',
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
          onClick={() => onNavigate({ name: 'simple-machines-overview' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
        >
          Basit Makineler Konu Anlatımı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Başlık */}
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-sky-400">
          8. Sınıf Fen Bilimleri · 5. Ünite · Basit Makineler
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          İnteraktif Kaldıraçlar Laboratuvarı
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Üç kaldıraç tipini karşılaştır. Yükü, kuvveti veya desteği çubuk üzerinde fareyle
          sürükleyip denge şartını (F × kuvvet kolu = G × yük kolu) ve kuvvet kazancını canlı
          olarak keşfet.
        </p>
      </header>

      {/* Kaldıraç Tipi Seçici */}
      <div
        role="tablist"
        aria-label="Kaldıraç tipleri"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            { key: 'class1', label: '1. Tip · Destek Ortada' },
            { key: 'class2', label: '2. Tip · Yük Ortada' },
            { key: 'class3', label: '3. Tip · Kuvvet Ortada' },
          ] as const
        ).map((t) => {
          const active = leverType === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchLeverType(t.key)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#0F2D59] text-white dark:bg-sky-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* İki Bölgeli Simülasyon Alanı */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* SOL: Canlı Kaldıraç SVG Sahnesi */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className={`inline-flex items-center gap-1.5 font-semibold ${statusMeta.cls}`}>
                <StatusIcon className="h-4 w-4" aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </div>
              <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                {statusMeta.detail}
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
              <svg
                ref={svgRef}
                viewBox="0 0 760 400"
                className="block h-auto w-full select-none touch-none"
                onPointerMove={handleSvgPointerMove}
                onPointerUp={handleSvgPointerUp}
                onPointerLeave={handleSvgPointerUp}
                role="img"
                aria-label="İnteraktif kaldıraç animasyonu"
              >
                <defs>
                  <pattern id="lv-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      className="stroke-slate-200/70 dark:stroke-slate-800/70"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Arka plan */}
                <rect x="0" y="0" width="760" height="400" fill="url(#lv-grid)" />

                {/* Zemin */}
                <rect
                  x="28"
                  y="324"
                  width="704"
                  height="14"
                  rx="4"
                  className="fill-slate-300 dark:fill-slate-800"
                />

                {/* Yatay referans çizgisi */}
                <line
                  x1="60"
                  y1={BEAM_PIVOT_Y}
                  x2="700"
                  y2={BEAM_PIVOT_Y}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="1.2"
                  strokeDasharray="6 5"
                />

                {/* Destek (Fulcrum) */}
                <g
                  onPointerDown={(e) => leverType === 'class1' && handleDragStart('fulcrum', e)}
                  className={leverType === 'class1' ? 'cursor-ew-resize' : 'cursor-default'}
                >
                  <polygon
                    points={`${pivotX},${BEAM_PIVOT_Y + 6} ${pivotX - 30},324 ${pivotX + 30},324`}
                    fill="#334155"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <circle cx={pivotX} cy={BEAM_PIVOT_Y + 6} r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
                  <text
                    x={pivotX}
                    y="358"
                    textAnchor="middle"
                    className="fill-slate-700 dark:fill-slate-300"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Destek ({fulcrumPos})
                  </text>
                </g>

                {/* Dönen Çubuk + Yük + Kuvvet */}
                <g transform={`rotate(${beamAngleDeg} ${pivotX} ${BEAM_PIVOT_Y})`}>
                  {/* Çubuk */}
                  <rect
                    x={BEAM_LEFT_X - 18}
                    y={BEAM_PIVOT_Y - 10}
                    width={BEAM_WIDTH + 36}
                    height="20"
                    rx="6"
                    fill="#0F2D59"
                    stroke="#0A1F3D"
                    strokeWidth="2"
                  />

                  {/* Ölçek delikleri ve sayılar (0..10) */}
                  {Array.from({ length: 11 }, (_, idx) => {
                    const ux = unitToX(idx);
                    return (
                      <g key={idx}>
                        <circle cx={ux} cy={BEAM_PIVOT_Y} r="3" fill="#93C5FD" />
                        <text
                          x={ux}
                          y={BEAM_PIVOT_Y + 26}
                          textAnchor="middle"
                          className="fill-slate-500 dark:fill-slate-400"
                          fontSize="9.5"
                          fontWeight="600"
                        >
                          {idx}
                        </text>
                      </g>
                    );
                  })}

                  {/* Kol uzunluk braketleri */}
                  {showArms && (
                    <g>
                      {/* Yük kolu */}
                      <line
                        x1={pivotX}
                        y1={BEAM_PIVOT_Y + 42}
                        x2={loadX}
                        y2={BEAM_PIVOT_Y + 42}
                        stroke="#D97706"
                        strokeWidth="2.8"
                      />
                      <text
                        x={(pivotX + loadX) / 2}
                        y={BEAM_PIVOT_Y + 57}
                        textAnchor="middle"
                        fill="#B45309"
                        fontSize="11"
                        fontWeight="700"
                      >
                        Yük kolu: {loadArm} br
                      </text>

                      {/* Kuvvet kolu */}
                      <line
                        x1={pivotX}
                        y1={BEAM_PIVOT_Y - 26}
                        x2={effortX}
                        y2={BEAM_PIVOT_Y - 26}
                        stroke="#059669"
                        strokeWidth="2.8"
                      />
                      <text
                        x={(pivotX + effortX) / 2}
                        y={BEAM_PIVOT_Y - 34}
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="11"
                        fontWeight="700"
                      >
                        Kuvvet kolu: {effortArm} br
                      </text>
                    </g>
                  )}

                  {/* YÜK (G) */}
                  <g
                    onPointerDown={(e) => handleDragStart('load', e)}
                    className="cursor-ew-resize"
                  >
                    <rect
                      x={loadX - 28}
                      y={BEAM_PIVOT_Y - 62}
                      width="56"
                      height="52"
                      rx="7"
                      fill="#D97706"
                      stroke="#78350F"
                      strokeWidth="2.5"
                    />
                    <text
                      x={loadX}
                      y={BEAM_PIVOT_Y - 40}
                      textAnchor="middle"
                      fill="#FEF3C7"
                      fontSize="10"
                      fontWeight="700"
                    >
                      YÜK (G)
                    </text>
                    <text
                      x={loadX}
                      y={BEAM_PIVOT_Y - 23}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="13"
                      fontWeight="800"
                    >
                      {loadN} N
                    </text>

                    {/* Yük ağırlık vektörü (aşağı) */}
                    {showVectors && (
                      <g stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" fill="none">
                        <line
                          x1={loadX}
                          y1={BEAM_PIVOT_Y + 12}
                          x2={loadX}
                          y2={BEAM_PIVOT_Y + 12 + loadArrowLen}
                        />
                        <path
                          d={`M ${loadX - 7} ${BEAM_PIVOT_Y + 4 + loadArrowLen} L ${loadX} ${BEAM_PIVOT_Y + 14 + loadArrowLen} L ${loadX + 7} ${BEAM_PIVOT_Y + 4 + loadArrowLen}`}
                        />
                      </g>
                    )}
                  </g>

                  {/* KUVVET (F) */}
                  <g
                    onPointerDown={(e) => handleDragStart('effort', e)}
                    className="cursor-ew-resize"
                  >
                    {leverType === 'class1' ? (
                      <>
                        {/* Sınıf 1: Kuvvet aşağı doğru bastırır */}
                        <circle
                          cx={effortX}
                          cy={BEAM_PIVOT_Y - 24}
                          r="12"
                          fill="#059669"
                          stroke="#064E3B"
                          strokeWidth="2"
                        />
                        {showVectors && (
                          <g stroke="#047857" strokeWidth="4" strokeLinecap="round" fill="none">
                            <line
                              x1={effortX}
                              y1={BEAM_PIVOT_Y - 40 - effortArrowLen}
                              x2={effortX}
                              y2={BEAM_PIVOT_Y - 38}
                            />
                            <path
                              d={`M ${effortX - 8} ${BEAM_PIVOT_Y - 46} L ${effortX} ${BEAM_PIVOT_Y - 36} L ${effortX + 8} ${BEAM_PIVOT_Y - 46}`}
                            />
                          </g>
                        )}
                        <text
                          x={effortX}
                          y={Math.max(24, BEAM_PIVOT_Y - 48 - effortArrowLen)}
                          textAnchor="middle"
                          fill="#047857"
                          fontSize="13"
                          fontWeight="800"
                        >
                          F = {effortN} N
                        </text>
                      </>
                    ) : (
                      <>
                        {/* Sınıf 2 ve 3: Kuvvet yukarı doğru çeker */}
                        <circle
                          cx={effortX}
                          cy={BEAM_PIVOT_Y - 18}
                          r="12"
                          fill="#059669"
                          stroke="#064E3B"
                          strokeWidth="2"
                        />
                        {showVectors && (
                          <g stroke="#047857" strokeWidth="4" strokeLinecap="round" fill="none">
                            <line
                              x1={effortX}
                              y1={BEAM_PIVOT_Y - 34}
                              x2={effortX}
                              y2={BEAM_PIVOT_Y - 34 - effortArrowLen}
                            />
                            <path
                              d={`M ${effortX - 8} ${BEAM_PIVOT_Y - 26 - effortArrowLen} L ${effortX} ${BEAM_PIVOT_Y - 36 - effortArrowLen} L ${effortX + 8} ${BEAM_PIVOT_Y - 26 - effortArrowLen}`}
                            />
                          </g>
                        )}
                        <text
                          x={effortX}
                          y={Math.max(24, BEAM_PIVOT_Y - 44 - effortArrowLen)}
                          textAnchor="middle"
                          fill="#047857"
                          fontSize="13"
                          fontWeight="800"
                        >
                          F = {effortN} N
                        </text>
                      </>
                    )}
                  </g>
                </g>

                {/* İpucu metni */}
                <text
                  x="380"
                  y="386"
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400"
                  fontSize="10.5"
                >
                  {leverType === 'class1'
                    ? 'İpucu: Desteği, Yükü (G) veya Kuvveti (F) çubuk üzerinde sağa-sola sürükleyebilirsin.'
                    : 'İpucu: Yükü (G) veya Kuvveti (F) çubuk üzerinde sağa-sola sürükleyebilirsin.'}
                </text>
              </svg>
            </div>

            {/* Alt kontroller */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSnapBalance}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  Dengele (F = {formatTr(balanceEffortN, 0)} N)
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showArms}
                    onChange={(e) => setShowArms(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Kol Ölçüleri
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showVectors}
                    onChange={(e) => setShowVectors(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Kuvvet Okları
                </label>
              </div>
            </div>
          </div>

          {/* Anlık Ölçüm Şeridi */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Denge Kuvveti', value: `${formatTr(balanceEffortN, 1)} N` },
              {
                label: 'Kuvvet Kazancı',
                value: `${formatTr(mechanicalAdvantage, 2)} kat`,
              },
              { label: 'Yük Torku', value: `${formatTr(loadTorque, 0)} N·br` },
              { label: 'Kuvvet Torku', value: `${formatTr(effortTorque, 0)} N·br` },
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

        {/* SAĞ: Kontrol Paneli */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Deney Ayarları
              </h2>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                F · d_F = G · d_G
              </span>
            </div>

            {/* Günlük Hayat Örnekleri */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Günlük Hayat Örnekleri
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Yük Ağırlığı */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="lv-load" className="font-semibold text-slate-800 dark:text-slate-200">
                  Yük Ağırlığı (G)
                </label>
                <span className="font-mono font-bold text-amber-700 tabular-nums dark:text-amber-400">
                  {loadN} N
                </span>
              </div>
              <input
                id="lv-load"
                type="range"
                min={10}
                max={120}
                step={5}
                value={loadN}
                onChange={(e) => setLoadN(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>

            {/* Uygulanan Kuvvet */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="lv-effort" className="font-semibold text-slate-800 dark:text-slate-200">
                  Uygulanan Kuvvet (F)
                </label>
                <span className="font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {effortN} N
                </span>
              </div>
              <input
                id="lv-effort"
                type="range"
                min={5}
                max={150}
                step={1}
                value={effortN}
                onChange={(e) => setEffortN(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            {/* Durum Özeti */}
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-2 text-xs sm:text-sm dark:bg-slate-800/50 dark:border-slate-800">
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {leverType === 'class1'
                  ? 'Destek Ortada (1. Tip)'
                  : leverType === 'class2'
                  ? 'Yük Ortada (2. Tip)'
                  : 'Kuvvet Ortada (3. Tip)'}
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {leverType === 'class1'
                  ? 'Kuvvetin yönünü değiştirir. Desteğin yerine göre kuvvetten kazanç, yoldan kazanç veya eşitlik elde edilebilir.'
                  : leverType === 'class2'
                  ? 'Kuvvet kolu her zaman yük kolundan büyüktür. Daima kuvvetten kazanç, yoldan kayıp vardır; kuvvetin yönü değişmez.'
                  : 'Yük kolu her zaman kuvvet kolundan büyüktür. Daima kuvvetten kayıp, yoldan (hareket kolaylığından) kazanç vardır.'}
              </p>
              <p className="font-mono text-xs text-slate-700 tabular-nums pt-1 border-t border-slate-200 dark:border-slate-700 dark:text-slate-300">
                Kazanç = {effortArm} / {loadArm} ={' '}
                <strong>{formatTr(mechanicalAdvantage, 2)} kat</strong>
                <span className="mx-1.5" aria-hidden="true">·</span>
                {mechanicalAdvantage > 1
                  ? 'Kuvvetten kazanç var'
                  : mechanicalAdvantage < 1
                  ? 'Yoldan kazanç var'
                  : 'Ne kazanç ne kayıp'}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                İncelenen tipler: {seenClasses.length} / 3 · İşten kazanç: <strong>Yok</strong>
              </p>
            </div>
          </div>

          {/* Canlı Denklem Kartı */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Canlı Tork Hesabı
            </h3>
            <div className="font-mono text-xs sm:text-sm space-y-1 text-slate-700 tabular-nums dark:text-slate-300">
              <p>
                Yük Torku: {loadN} × {loadArm} ={' '}
                <strong className="text-amber-700 dark:text-amber-400">{loadTorque}</strong>
              </p>
              <p>
                Kuvvet Torku: {effortN} × {effortArm} ={' '}
                <strong className="text-emerald-700 dark:text-emerald-400">{effortTorque}</strong>
              </p>
              <p className="border-t border-slate-100 pt-1.5 text-slate-600 dark:border-slate-800 dark:text-slate-400">
                Denge şartı: F = ({loadN} × {loadArm}) / {effortArm} ={' '}
                <strong>{formatTr(balanceEffortN, 1)} N</strong>
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* Alt Etkinlik Sekmeleri */}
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
            { key: 'types' as const, label: '3 Kaldıraç Tipi Karşılaştırma' },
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
                          done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'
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

        {infoTab === 'types' && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    <th className="py-3 px-4 font-bold">Kaldıraç Tipi</th>
                    <th className="py-3 px-4 font-bold">Ortadaki Eleman</th>
                    <th className="py-3 px-4 font-bold">Kuvvet Kazancı</th>
                    <th className="py-3 px-4 font-bold">Örnekler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">1. Tip (Çift Taraflı)</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">Destek</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">Olabilir / Olmayabilir</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Tahterevalli, makas, kerpeten, levye, terazi</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">2. Tip (Tek Taraflı)</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">Yük</td>
                    <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-400">Daima var</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">El arabası, ceviz kıracağı, gazoz açacağı</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">3. Tip (Tek Taraflı)</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">Kuvvet</td>
                    <td className="py-3 px-4 font-semibold text-amber-700 dark:text-amber-400">Yok (Yoldan kazanç)</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">Maşa, cımbız, olta, kürek, süpürge</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
