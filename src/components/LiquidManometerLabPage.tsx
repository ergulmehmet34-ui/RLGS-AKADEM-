import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Circle,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface LiquidManometerLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type LiquidId = 'alcohol' | 'oil' | 'water' | 'saltwater' | 'glycerin';
type FunnelDir = 'down' | 'side' | 'up';
type BeakerShape = 'wide' | 'narrow' | 'conical';
type InfoTab = 'missions' | 'variables' | 'quiz';

interface LiquidSpec {
  id: LiquidId;
  name: string;
  densityGcm3: number;
  densityKgm3: number;
  topColor: string;
  bottomColor: string;
  surfaceLine: string;
}

interface RecordedMeasurement {
  id: string;
  liquidName: string;
  densityGcm3: number;
  depthCm: number;
  funnelDirLabel: string;
  shapeLabel: string;
  deltaHCm: number;
  pressurePa: number;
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
    id: 'alcohol',
    name: 'Alkol',
    densityGcm3: 0.8,
    densityKgm3: 800,
    topColor: '#DBEAFE',
    bottomColor: '#60A5FA',
    surfaceLine: '#EFF6FF',
  },
  {
    id: 'oil',
    name: 'Zeytinyağı',
    densityGcm3: 0.9,
    densityKgm3: 900,
    topColor: '#FEF08A',
    bottomColor: '#EAB308',
    surfaceLine: '#FEF9C3',
  },
  {
    id: 'water',
    name: 'Saf Su',
    densityGcm3: 1.0,
    densityKgm3: 1000,
    topColor: '#BAE6FD',
    bottomColor: '#0284C7',
    surfaceLine: '#E0F2FE',
  },
  {
    id: 'saltwater',
    name: 'Tuzlu Su',
    densityGcm3: 1.2,
    densityKgm3: 1200,
    topColor: '#A7F3D0',
    bottomColor: '#059669',
    surfaceLine: '#D1FAE5',
  },
  {
    id: 'glycerin',
    name: 'Gliserin',
    densityGcm3: 1.3,
    densityKgm3: 1300,
    topColor: '#DDD6FE',
    bottomColor: '#7C3AED',
    surfaceLine: '#EDE9FE',
  },
];

const FUNNEL_LABELS: Record<FunnelDir, string> = {
  down: 'Aşağı',
  side: 'Yana',
  up: 'Yukarı',
};

const SHAPE_LABELS: Record<BeakerShape, string> = {
  wide: 'Geniş Kap',
  narrow: 'Dar Kap',
  conical: 'Konik Kap',
};

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'lm1',
    question:
      'U borulu manometrenin hunisi aynı derinlikte (20 cm) sırasıyla alkol (0,8), su (1,0) ve tuzlu suya (1,2) daldırılıyor. U borusundaki seviye farklarının (ΔH) sıralaması nasıl olur?',
    options: [
      'Alkol > Su > Tuzlu Su',
      'Tuzlu Su > Su > Alkol',
      'Alkol = Su = Tuzlu Su',
      'Su > Tuzlu Su > Alkol',
    ],
    correctIndex: 1,
    explanation:
      'Derinlik sabitken sıvı basıncı yoğunlukla doğru orantılıdır. Yoğunluğu en büyük olan tuzlu su en büyük seviye farkını (ΔH) oluşturur.',
  },
  {
    id: 'lm2',
    question:
      'Sıvı basıncının yoğunluğa bağlı olduğunu kanıtlamak isteyen bir öğrenci deneyinde hangi değişkeni kontrol (sabit) tutmalıdır?',
    options: [
      'Sıvının cinsi / yoğunluğu',
      'Huninin daldırıldığı derinlik (h)',
      'U borusundaki seviye farkı',
      'Sadece odanın rengi',
    ],
    correctIndex: 1,
    explanation:
      'Yoğunluğun etkisini test etmek için yalnızca sıvının yoğunluğu değiştirilir (bağımsız değişken); derinlik (h) sabit tutulur (kontrol değişkeni).',
  },
  {
    id: 'lm3',
    question:
      'Saf su dolu bir kapta 25 cm derinlikteki huni aşağı bakarken ΔH = 25 cm ölçülüyor. Huni derinliği değişmeden yana çevrilirse ΔH kaç cm olur?',
    options: ['0 cm', '12,5 cm', '25 cm', '50 cm'],
    correctIndex: 2,
    explanation:
      'Sıvı basıncı aynı derinlikte her yöne eşittir. Huninin ağzının aşağı, yana veya yukarı dönmesi basıncı ve ΔH değerini değiştirmez.',
  },
  {
    id: 'lm4',
    question:
      'Aynı yükseklikte ve aynı cins sıvı içeren geniş, dar ve konik üç kabın tabanındaki sıvı basınçları U borulu manometreyle ölçülürse ne gözlemlenir?',
    options: [
      'En geniş kaptaki basınç en büyüktür.',
      'En dar kaptaki basınç en büyüktür.',
      'Üç kapta da aynı ΔH değeri ölçülür.',
      'Konik kapta basınç sıfır olur.',
    ],
    correctIndex: 2,
    explanation:
      'Sıvı basıncı kabın şekline ve sıvının toplam hacmine bağlı değildir; yalnızca derinlik (h) ve yoğunluğa (d) bağlıdır.',
  },
  {
    id: 'lm5',
    question:
      'Yoğunluğu 1,2 g/cm³ (1200 kg/m³) olan tuzlu suda 0,3 m (30 cm) derinlikteki sıvı basıncı kaç Pa’dır? (g = 10 m/s²)',
    options: ['360 Pa', '1200 Pa', '3600 Pa', '4000 Pa'],
    correctIndex: 2,
    explanation:
      'P = h × d × g = 0,3 × 1200 × 10 = 3600 Pa bulunur.',
  },
];

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('tr-TR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function formatIntTr(n: number): string {
  return Math.round(n).toLocaleString('tr-TR');
}

// SVG koordinat sabitleri (viewBox 0 0 760 440)
const SURFACE_Y = 128;
const MAX_DEPTH_PX = 216; // 40 cm => 216 px
const BEAKER_BOTTOM_Y = 368;
const BEAKER_CENTER_X = 205;

export default function LiquidManometerLabPage({ onNavigate }: LiquidManometerLabPageProps) {
  const [liquidId, setLiquidId] = useState<LiquidId>('water');
  const [depthCm, setDepthCm] = useState(20);
  const [funnelDir, setFunnelDir] = useState<FunnelDir>('down');
  const [beakerShape, setBeakerShape] = useState<BeakerShape>('wide');

  const [showGuides, setShowGuides] = useState(true);
  const [showArrows, setShowArrows] = useState(true);
  const [records, setRecords] = useState<RecordedMeasurement[]>([]);

  const [infoTab, setInfoTab] = useState<InfoTab>('missions');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [seenDirs, setSeenDirs] = useState<FunnelDir[]>(['down']);
  const [seenShapes, setSeenShapes] = useState<BeakerShape[]>(['wide']);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingFunnelRef = useRef(false);

  const liquid = useMemo(
    () => LIQUIDS.find((l) => l.id === liquidId) ?? LIQUIDS[2],
    [liquidId]
  );

  // Fizik: P = h(m) * d(kg/m³) * g(10)
  const depthM = depthCm / 100;
  const pressurePa = depthM * liquid.densityKgm3 * 10;
  // Gösterge sıvısı su (1.0 g/cm³) olduğundan ΔH (cm) = d(g/cm³) * h(cm)
  const deltaHCm = liquid.densityGcm3 * depthCm;

  // Görev takibi
  useEffect(() => {
    setSeenDirs((prev) => (prev.includes(funnelDir) ? prev : [...prev, funnelDir]));
  }, [funnelDir]);

  useEffect(() => {
    setSeenShapes((prev) => (prev.includes(beakerShape) ? prev : [...prev, beakerShape]));
  }, [beakerShape]);

  const distinctRecordedLiquids = useMemo(
    () => new Set(records.map((r) => r.liquidName)).size,
    [records]
  );

  const missions = [
    {
      id: 'm1',
      title: 'En az 2 farklı sıvıyı ölçüm tablosuna kaydet',
      hint: 'Sıvı türünü değiştirip "Ölçümü Kaydet" düğmesiyle aynı derinlikteki ΔH farkını karşılaştır.',
      done: distinctRecordedLiquids >= 2,
    },
    {
      id: 'm2',
      title: 'Huniyi en az 2 farklı yöne çevir',
      hint: 'Aşağı / Yana / Yukarı seçeneklerini deneyerek ΔH değerinin sabit kaldığını gör.',
      done: seenDirs.length >= 2,
    },
    {
      id: 'm3',
      title: 'Kabın şeklini değiştirip karşılaştır',
      hint: 'Geniş, Dar veya Konik kap seç; aynı derinlikte basıncın değişmediğini gözlemle.',
      done: seenShapes.length >= 2,
    },
    {
      id: 'm4',
      title: 'Huniyi 35 cm veya daha derine indir',
      hint: 'Huniyi aşağı sürükleyerek veya derinlik sürgüsünü artırarak en yüksek ΔH değerine ulaş.',
      done: depthCm >= 35,
    },
  ];

  // Beaker geometrisi
  const beakerPath = useMemo(() => {
    if (beakerShape === 'narrow') {
      return {
        liquid: `M 145 ${SURFACE_Y} H 265 V ${BEAKER_BOTTOM_Y} H 145 Z`,
        wall: `M 145 ${SURFACE_Y - 34} V ${BEAKER_BOTTOM_Y} H 265 V ${SURFACE_Y - 34}`,
        leftEdge: 145,
        rightEdge: 265,
      };
    }
    if (beakerShape === 'conical') {
      return {
        liquid: `M 145 ${SURFACE_Y} H 265 L 315 ${BEAKER_BOTTOM_Y} H 95 Z`,
        wall: `M 136 ${SURFACE_Y - 34} L 145 ${SURFACE_Y} L 95 ${BEAKER_BOTTOM_Y} H 315 L 265 ${SURFACE_Y} L 274 ${SURFACE_Y - 34}`,
        leftEdge: 105,
        rightEdge: 305,
      };
    }
    return {
      liquid: `M 95 ${SURFACE_Y} H 315 V ${BEAKER_BOTTOM_Y} H 95 Z`,
      wall: `M 95 ${SURFACE_Y - 34} V ${BEAKER_BOTTOM_Y} H 315 V ${SURFACE_Y - 34}`,
      leftEdge: 95,
      rightEdge: 315,
    };
  }, [beakerShape]);

  // Huni merkezi
  const funnelY = SURFACE_Y + (depthCm / 40) * MAX_DEPTH_PX;
  const funnelX = BEAKER_CENTER_X;
  const membraneBow = Math.min(12, (deltaHCm / 52) * 12);

  // U borusu koordinatları
  const uLeftX = 516;
  const uRightX = 636;
  const uNeutralY = 224;
  const uBottomY = 366;
  const uTopY = 74;
  // Max ΔH = 1.3 * 40 = 52 cm => ~230px toplam fark (+/- 115px)
  const shiftPx = (deltaHCm / 52) * 110;
  const uLeftTopY = Math.min(uBottomY - 18, uNeutralY + shiftPx);
  const uRightTopY = Math.max(uTopY + 14, uNeutralY - shiftPx);

  // Hortum başlangıç noktası (huni yönüne göre)
  const hoseStartX =
    funnelDir === 'side' ? funnelX + 26 : funnelX;
  const hoseStartY =
    funnelDir === 'down' ? funnelY - 22 : funnelDir === 'up' ? funnelY + 22 : funnelY;

  const hosePath =
    funnelDir === 'up'
      ? `M ${hoseStartX} ${hoseStartY} C ${hoseStartX + 44} ${hoseStartY + 34}, 370 110, 415 58 C 460 12, ${uLeftX} 20, ${uLeftX} ${uTopY}`
      : `M ${hoseStartX} ${hoseStartY} C ${hoseStartX + 40} 50, 390 42, ${uLeftX - 58} 48 C ${uLeftX - 18} 52, ${uLeftX} 54, ${uLeftX} ${uTopY}`;

  // Sürükleyerek huniyi hareket ettirme
  const handleFunnelPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    e.preventDefault();
    draggingFunnelRef.current = true;
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingFunnelRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relY = ((e.clientY - rect.top) / rect.height) * 440;
    const nextDepth = ((relY - SURFACE_Y) / MAX_DEPTH_PX) * 40;
    const clamped = Math.max(0, Math.min(40, Math.round(nextDepth)));
    setDepthCm(clamped);
  };

  const handleSvgPointerUp = () => {
    draggingFunnelRef.current = false;
  };

  const handleRecord = () => {
    const newRow: RecordedMeasurement = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      liquidName: liquid.name,
      densityGcm3: liquid.densityGcm3,
      depthCm,
      funnelDirLabel: FUNNEL_LABELS[funnelDir],
      shapeLabel: SHAPE_LABELS[beakerShape],
      deltaHCm,
      pressurePa,
    };
    setRecords((prev) => [newRow, ...prev].slice(0, 8));
  };

  const handleReset = () => {
    setLiquidId('water');
    setDepthCm(20);
    setFunnelDir('down');
    setBeakerShape('wide');
  };

  const applyPreset = (preset: 'density' | 'depth' | 'direction' | 'deep') => {
    if (preset === 'density') {
      setDepthCm(20);
      setBeakerShape('wide');
      setFunnelDir('down');
      setLiquidId((prev) => (prev === 'glycerin' ? 'alcohol' : 'glycerin'));
    } else if (preset === 'depth') {
      setLiquidId('water');
      setFunnelDir('down');
      setDepthCm((prev) => (prev >= 30 ? 10 : 35));
    } else if (preset === 'direction') {
      setLiquidId('saltwater');
      setDepthCm(25);
      setFunnelDir((prev) => (prev === 'down' ? 'side' : prev === 'side' ? 'up' : 'down'));
    } else {
      setLiquidId('glycerin');
      setDepthCm(40);
      setBeakerShape('narrow');
      setFunnelDir('down');
    }
  };

  const maxRecordedDeltaH = Math.max(10, ...records.map((r) => r.deltaHCm));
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
          8. Sınıf Fen Bilimleri · 3. Ünite · Sıvı Basıncı ve U Borulu Manometre
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          Farklı Yoğunlukta Sıvıların Basınç Ölçümü
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Huniyi sıvı içinde yukarı-aşağı sürükle, farklı yoğunluktaki sıvıları seç ve U borulu
          manometredeki seviye farkını (ΔH) karşılaştır. Aynı derinlikte huni yönü ve kap şeklinin
          sonucu değiştirip değiştirmediğini test et.
        </p>
      </header>

      {/* Ana İki Bölgeli Simülasyon Alanı */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* SOL: U Borulu Manometre SVG Sahnesi */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>
                <strong className="text-slate-900 dark:text-slate-100">{liquid.name}</strong>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Yoğunluk: {formatTr(liquid.densityGcm3, 1)} g/cm³</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Gösterge: Renkli Su (1,0 g/cm³)</span>
              </span>
              <span className="font-mono font-bold text-rose-700 tabular-nums dark:text-rose-400">
                ΔH = {formatTr(deltaHCm, 1)} cm
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
              <svg
                ref={svgRef}
                viewBox="0 0 760 440"
                className="block h-auto w-full select-none touch-none"
                onPointerMove={handleSvgPointerMove}
                onPointerUp={handleSvgPointerUp}
                onPointerLeave={handleSvgPointerUp}
                role="img"
                aria-label="U borulu manometre ile sıvı basıncı ölçüm düzeneği"
              >
                <defs>
                  <linearGradient id="lm-liquid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={liquid.topColor} />
                    <stop offset="100%" stopColor={liquid.bottomColor} />
                  </linearGradient>
                  <linearGradient id="lm-manometer" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FB7185" />
                    <stop offset="100%" stopColor="#E11D48" />
                  </linearGradient>
                  <pattern id="lm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      className="stroke-slate-200/70 dark:stroke-slate-800/70"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Arka plan */}
                <rect x="0" y="0" width="760" height="440" fill="url(#lm-grid)" />

                {/* Masa yüzeyi */}
                <rect
                  x="28"
                  y="376"
                  width="704"
                  height="16"
                  rx="4"
                  className="fill-slate-300 dark:fill-slate-800"
                />

                {/* Kaptaki sıvı */}
                <path d={beakerPath.liquid} fill="url(#lm-liquid)" />
                <line
                  x1="147"
                  y1={SURFACE_Y + 2}
                  x2="263"
                  y2={SURFACE_Y + 2}
                  stroke={liquid.surfaceLine}
                  strokeWidth="3"
                />

                {/* Derinlik cetveli */}
                {showGuides && (
                  <g>
                    {[0, 10, 20, 30, 40].map((cm) => {
                      const y = SURFACE_Y + (cm / 40) * MAX_DEPTH_PX;
                      return (
                        <g key={cm}>
                          <line
                            x1="72"
                            y1={y}
                            x2="86"
                            y2={y}
                            className="stroke-slate-500 dark:stroke-slate-400"
                            strokeWidth="1.5"
                          />
                          <text
                            x="66"
                            y={y + 4}
                            textAnchor="end"
                            className="fill-slate-600 dark:fill-slate-400"
                            fontSize="10"
                            fontWeight="600"
                          >
                            {cm} cm
                          </text>
                        </g>
                      );
                    })}
                    {/* Aktif derinlik çizgisi */}
                    {depthCm > 0 && (
                      <line
                        x1="88"
                        y1={funnelY}
                        x2={funnelX - 30}
                        y2={funnelY}
                        stroke="#0F2D59"
                        strokeWidth="1.3"
                        strokeDasharray="4 4"
                      />
                    )}
                  </g>
                )}

                {/* Kap duvarları */}
                <path
                  d={beakerPath.wall}
                  fill="none"
                  className="stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Esnek hortum */}
                <path
                  d={hosePath}
                  fill="none"
                  className="stroke-slate-600 dark:stroke-slate-400"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d={hosePath}
                  fill="none"
                  className="stroke-slate-300 dark:stroke-slate-600"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />

                {/* Sürüklenebilir Huni */}
                <g
                  onPointerDown={handleFunnelPointerDown}
                  className="cursor-ns-resize"
                  transform={`translate(${funnelX}, ${funnelY})`}
                >
                  {funnelDir === 'down' && (
                    <g>
                      <polygon
                        points="-8,-22 8,-22 24,10 -24,10"
                        fill="#334155"
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                      {/* Esnek zar (basınçla içe çöker) */}
                      <path
                        d={`M -24 10 Q 0 ${10 - membraneBow} 24 10`}
                        fill="#FDE68A"
                        stroke="#B45309"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}

                  {funnelDir === 'up' && (
                    <g>
                      <polygon
                        points="-24,-10 24,-10 8,22 -8,22"
                        fill="#334155"
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                      <path
                        d={`M -24 -10 Q 0 ${-10 + membraneBow} 24 -10`}
                        fill="#FDE68A"
                        stroke="#B45309"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}

                  {funnelDir === 'side' && (
                    <g>
                      <polygon
                        points="26,-8 26,8 -10,24 -10,-24"
                        fill="#334155"
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                      <path
                        d={`M -10 -24 Q ${-10 + membraneBow} 0 -10 24`}
                        fill="#FDE68A"
                        stroke="#B45309"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}

                  {/* Sıvı basınç okları */}
                  {showArrows && depthCm > 2 && (
                    <g stroke="#0F2D59" strokeWidth="2.2" strokeLinecap="round" fill="none">
                      {funnelDir === 'down' && (
                        <>
                          <path d="M -12 28 V 14" />
                          <path d="M -16 18 L -12 13 L -8 18" />
                          <path d="M 0 30 V 14" />
                          <path d="M -4 18 L 0 13 L 4 18" />
                          <path d="M 12 28 V 14" />
                          <path d="M 8 18 L 12 13 L 16 18" />
                        </>
                      )}
                      {funnelDir === 'up' && (
                        <>
                          <path d="M -12 -28 V -14" />
                          <path d="M -16 -18 L -12 -13 L -8 -18" />
                          <path d="M 0 -30 V -14" />
                          <path d="M -4 -18 L 0 -13 L 4 -18" />
                          <path d="M 12 -28 V -14" />
                          <path d="M 8 -18 L 12 -13 L 16 -18" />
                        </>
                      )}
                      {funnelDir === 'side' && (
                        <>
                          <path d="M -28 -10 H -14" />
                          <path d="M -18 -14 L -13 -10 L -18 -6" />
                          <path d="M -30 0 H -14" />
                          <path d="M -18 -4 L -13 0 L -18 4" />
                          <path d="M -28 10 H -14" />
                          <path d="M -18 6 L -13 10 L -18 14" />
                        </>
                      )}
                    </g>
                  )}
                </g>

                {/* U Borusu Destek Panosu */}
                <rect
                  x="484"
                  y="62"
                  width="186"
                  height="314"
                  rx="10"
                  className="fill-white/80 dark:fill-slate-900/80 stroke-slate-200 dark:stroke-slate-700"
                  strokeWidth="1.5"
                />

                {/* U Borusu Sıvısı (gösterge) */}
                <path
                  d={`M ${uLeftX - 10} ${uLeftTopY}
                      V ${uBottomY - 30}
                      A 70 70 0 0 0 ${uRightX + 10} ${uBottomY - 30}
                      V ${uRightTopY}
                      H ${uRightX - 10}
                      V ${uBottomY - 30}
                      A 50 50 0 0 1 ${uLeftX + 10} ${uBottomY - 30}
                      V ${uLeftTopY}
                      Z`}
                  fill="url(#lm-manometer)"
                />

                {/* U Borusu Dış ve İç Cam Hatları */}
                <path
                  d={`M ${uLeftX - 10} ${uTopY}
                      V ${uBottomY - 30}
                      A 70 70 0 0 0 ${uRightX + 10} ${uBottomY - 30}
                      V ${uTopY}`}
                  fill="none"
                  className="stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${uLeftX + 10} ${uTopY}
                      V ${uBottomY - 30}
                      A 50 50 0 0 0 ${uRightX - 10} ${uBottomY - 30}
                      V ${uTopY}`}
                  fill="none"
                  className="stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* U Borusu Nötr Çizgisi & Seviye Farkı Ölçü Braketi */}
                {showGuides && (
                  <g>
                    <line
                      x1="494"
                      y1={uNeutralY}
                      x2="660"
                      y2={uNeutralY}
                      className="stroke-slate-400 dark:stroke-slate-600"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    <text
                      x="576"
                      y={uNeutralY - 5}
                      textAnchor="middle"
                      className="fill-slate-500 dark:fill-slate-400"
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      0 çizgisi
                    </text>

                    {deltaHCm > 0.5 && (
                      <g>
                        {/* Sol seviye uzatması */}
                        <line
                          x1={uLeftX + 10}
                          y1={uLeftTopY}
                          x2="684"
                          y2={uLeftTopY}
                          stroke="#E11D48"
                          strokeWidth="1.3"
                          strokeDasharray="3 3"
                        />
                        {/* Sağ seviye uzatması */}
                        <line
                          x1={uRightX + 10}
                          y1={uRightTopY}
                          x2="684"
                          y2={uRightTopY}
                          stroke="#E11D48"
                          strokeWidth="1.3"
                          strokeDasharray="3 3"
                        />
                        {/* Dikey ΔH ölçüsü */}
                        <line
                          x1="680"
                          y1={uRightTopY}
                          x2="680"
                          y2={uLeftTopY}
                          stroke="#E11D48"
                          strokeWidth="2.5"
                        />
                        <text
                          x="688"
                          y={(uLeftTopY + uRightTopY) / 2 + 4}
                          fill="#BE123C"
                          fontSize="12"
                          fontWeight="800"
                        >
                          ΔH={formatTr(deltaHCm, 1)} cm
                        </text>
                      </g>
                    )}
                  </g>
                )}

                {/* Açık uç etiketi */}
                <text
                  x={uRightX}
                  y={uTopY - 16}
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300"
                  fontSize="10"
                  fontWeight="600"
                >
                  Açık Uç (P₀)
                </text>
                <text
                  x={BEAKER_CENTER_X}
                  y="412"
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200"
                  fontSize="12"
                  fontWeight="700"
                >
                  {SHAPE_LABELS[beakerShape]} · {liquid.name} (d={formatTr(liquid.densityGcm3, 1)})
                </text>
                <text
                  x="576"
                  y="412"
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200"
                  fontSize="12"
                  fontWeight="700"
                >
                  U Borulu Manometre
                </text>
              </svg>
            </div>

            {/* Alt kontroller */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleRecord}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Ölçümü Kaydet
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
                    checked={showGuides}
                    onChange={(e) => setShowGuides(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Ölçü Çizgileri
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showArrows}
                    onChange={(e) => setShowArrows(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Basınç Okları
                </label>
              </div>
            </div>
          </div>

          {/* Anlık Ölçüm Şeridi */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Sıvı Basıncı (P)', value: `${formatIntTr(pressurePa)} Pa` },
              { label: 'Seviye Farkı (ΔH)', value: `${formatTr(deltaHCm, 1)} cm` },
              { label: 'Derinlik (h)', value: `${depthCm} cm` },
              { label: 'Yoğunluk (d)', value: `${formatTr(liquid.densityGcm3, 1)} g/cm³` },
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

        {/* SAĞ: Kontrol Paneli & Kayıt Tablosu */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Deney Ayarları
              </h2>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                P = h · d · g
              </span>
            </div>

            {/* Hızlı Karşılaştırmalar */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => applyPreset('density')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                Yoğunluk Değiştir
              </button>
              <button
                type="button"
                onClick={() => applyPreset('depth')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                Derinlik Değiştir
              </button>
              <button
                type="button"
                onClick={() => applyPreset('direction')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                Huni Yönü Testi
              </button>
              <button
                type="button"
                onClick={() => applyPreset('deep')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                En Yüksek Basınç
              </button>
            </div>

            {/* Sıvı Seçimi */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Ölçüm Kabındaki Sıvı
              </p>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 sm:grid-cols-3">
                {LIQUIDS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLiquidId(item.id)}
                    className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      liquidId === item.id
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {item.name} ({formatTr(item.densityGcm3, 1)})
                  </button>
                ))}
              </div>
            </div>

            {/* Derinlik Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="lm-depth" className="font-semibold text-slate-800 dark:text-slate-200">
                  Huni Derinliği (h)
                </label>
                <span className="font-mono font-bold text-sky-700 tabular-nums dark:text-sky-400">
                  {depthCm} cm
                </span>
              </div>
              <input
                id="lm-depth"
                type="range"
                min={0}
                max={40}
                step={1}
                value={depthCm}
                onChange={(e) => setDepthCm(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>0 cm (Yüzey)</span>
                <span>20 cm</span>
                <span>40 cm (Taban)</span>
              </div>
            </div>

            {/* Huni Yönü */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Huni Ağzının Yönü (Basıncı değiştirmez)
              </p>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {(
                  [
                    { key: 'down', label: 'Aşağı', icon: ArrowDown },
                    { key: 'side', label: 'Yana', icon: ArrowLeft },
                    { key: 'up', label: 'Yukarı', icon: ArrowUp },
                  ] as const
                ).map((d) => {
                  const Icon = d.icon;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setFunnelDir(d.key)}
                      className={`inline-flex items-center justify-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        funnelDir === d.key
                          ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kap Şekli */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Kap Şekli (Basıncı değiştirmez)
              </p>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {(['wide', 'narrow', 'conical'] as BeakerShape[]).map((shape) => (
                  <button
                    key={shape}
                    type="button"
                    onClick={() => setBeakerShape(shape)}
                    className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      beakerShape === shape
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {SHAPE_LABELS[shape].replace(' Kap', '')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Canlı Hesap & Ölçüm Karşılaştırma Tablosu */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Canlı Hesap & Kaydedilen Ölçümler
              </h3>
              {records.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRecords([])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline cursor-pointer dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Temizle
                </button>
              )}
            </div>

            <div className="font-mono text-xs text-slate-700 tabular-nums space-y-1 border-b border-slate-100 pb-3 dark:border-slate-800 dark:text-slate-300">
              <p>
                P = {formatTr(depthM, 2)} m × {liquid.densityKgm3} kg/m³ × 10 ={' '}
                <strong className="text-sky-700 dark:text-sky-400">
                  {formatIntTr(pressurePa)} Pa
                </strong>
              </p>
              <p>
                ΔH = {depthCm} × {formatTr(liquid.densityGcm3, 1)} ={' '}
                <strong className="text-rose-700 dark:text-rose-400">
                  {formatTr(deltaHCm, 1)} cm
                </strong>
              </p>
            </div>

            {records.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Karşılaştırmak için farklı sıvılarda <strong>Ölçümü Kaydet</strong> düğmesine
                tıkla. Sonuçlar burada çubuk grafikle sıralanacak.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[210px] overflow-y-auto pr-1">
                {records.map((rec) => {
                  const pct = Math.max(6, (rec.deltaHCm / maxRecordedDeltaH) * 100);
                  return (
                    <div key={rec.id} className="space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {rec.liquidName} · {rec.depthCm} cm · {rec.funnelDirLabel}
                        </span>
                        <span className="font-mono font-bold text-rose-700 tabular-nums shrink-0 dark:text-rose-400">
                          {formatTr(rec.deltaHCm, 1)} cm
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-rose-500 transition-all duration-200"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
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
              label: `Gözlem Görevleri (${missions.filter((m) => m.done).length}/4)`,
            },
            { key: 'variables' as const, label: 'Deney Değişkenleri' },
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
            {missions.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl border p-4 transition-colors ${
                  m.done
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start gap-3">
                  {m.done ? (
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
                        m.done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {m.done ? 'Tamamlandı' : 'Simülatörde dene'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {infoTab === 'variables' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                title: 'Bağımsız Değişken',
                body: 'Deneyde öğrencinin bilerek değiştirdiği değişkendir. Farklı yoğunluktaki sıvıları karşılaştırırken bağımsız değişken sıvının yoğunluğudur (d).',
              },
              {
                title: 'Bağımlı Değişken',
                body: 'Yapılan değişiklikten etkilenip ölçülen sonuçtur. Bu deneyde U borulu manometredeki seviye farkı (ΔH) ve ölçülen sıvı basıncıdır (P).',
              },
              {
                title: 'Kontrol Edilen Değişken',
                body: 'Deney boyunca sabit tutulan değişkenlerdir. Yoğunluğu test ederken huninin derinliği (h) ve ortam sıcaklığı sabit tutulur; kap şekli ve huni yönü basıncı değiştirmez.',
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
