import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  RotateCw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import SimpleMachinesUnitNav from './SimpleMachinesUnitNav';

interface GearsPulleysPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type ConnectionMode = 'meshed' | 'concentric' | 'belt-parallel' | 'belt-crossed';

interface ModeInfo {
  id: ConnectionMode;
  label: string;
  directionRule: string;
  turnsFormula: string;
  sameDirection: boolean;
  summary: string;
}

const MODES: ModeInfo[] = [
  {
    id: 'meshed',
    label: 'Birbirine Geçmeli Dişliler',
    directionRule: 'Zıt Yön',
    turnsFormula: 'n₁ · r₁ = n₂ · r₂  (veya n₁ · Z₁ = n₂ · Z₂)',
    sameDirection: false,
    summary:
      'Dişliler doğrudan temas ettiği için birbirini ters yönde döndürür. Küçük dişli her zaman daha fazla tur atar.',
  },
  {
    id: 'concentric',
    label: 'Eş Merkezli (Perçinli)',
    directionRule: 'Aynı Yön',
    turnsFormula: 'n₁ = n₂  (yarıçaptan bağımsız!)',
    sameDirection: true,
    summary:
      'Aynı eksene perçinlenen dişli veya kasnaklar yarıçapları farklı olsa bile her zaman aynı yönde ve eşit tur sayısında döner.',
  },
  {
    id: 'belt-parallel',
    label: 'Düz Bağlı Kasnak',
    directionRule: 'Aynı Yön',
    turnsFormula: 'n₁ · r₁ = n₂ · r₂',
    sameDirection: true,
    summary:
      'Aynı yönde bağlanan kayış hareketi yön değiştirmeden aktarır. Tur sayısı yarıçapla ters orantılıdır.',
  },
  {
    id: 'belt-crossed',
    label: 'Çapraz Bağlı Kasnak',
    directionRule: 'Zıt Yön',
    turnsFormula: 'n₁ · r₁ = n₂ · r₂',
    sameDirection: false,
    summary:
      'Çapraz (8 şeklinde) bağlanan kayış dönme yönünü tersine çevirir. Küçük kasnak yine daha fazla tur atar.',
  },
];

const COMPARISON_ROWS = [
  {
    type: 'Birbirine Geçmeli Dişli',
    direction: 'Zıt',
    turns: 'n₁ · r₁ = n₂ · r₂',
    note: 'Diş sayısı (Z) ile yarıçap (r) doğru orantılıdır.',
  },
  {
    type: 'Eş Merkezli (Perçinli)',
    direction: 'Aynı',
    turns: 'n₁ = n₂',
    note: 'İçteki ve dıştaki çark aynı anda aynı açıyı döner.',
  },
  {
    type: 'Düz Bağlı Kasnak / Zincir',
    direction: 'Aynı',
    turns: 'n₁ · r₁ = n₂ · r₂',
    note: 'Bisiklet zinciri gibi uzak eksenlere aynı yönlü aktarım.',
  },
  {
    type: 'Çapraz Bağlı Kasnak',
    direction: 'Zıt',
    turns: 'n₁ · r₁ = n₂ · r₂',
    note: 'Dönme yönünü ters çevirmek gerektiğinde kullanılır.',
  },
];

const EVERYDAY_EXAMPLES = [
  {
    title: 'Bisiklet Zinciri ve Vites',
    body: 'Düz bağlı kasnak mantığıyla çalışır. Öndeki büyük dişli arkadaki küçük dişliyi çevirdiğinde arka teker çok daha fazla tur atar.',
  },
  {
    title: 'Analog Duvar Saati',
    body: 'Birbirine geçmeli ve eş merkezli dişliler sayesinde akrep, yelkovan ve saniye ibresi farklı hızlarla senkronize döner.',
  },
  {
    title: 'Mikser ve El Matkabı',
    body: 'Büyük çark küçük çarka hareket aktararak yüksek dönme hızı elde edilmesini sağlar; yön ve hız değişimini kontrol eder.',
  },
  {
    title: 'Otomobil Motoru V Kayışı',
    body: 'Kasnaklar ve kayış yardımıyla motor milindeki dönme hareketi alternatör ve soğutma pompası gibi parçalara aktarılır.',
  },
];

interface GearDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const GEAR_DRILLS: GearDrill[] = [
  {
    id: 'gd-1',
    prompt: 'Birbirine temas eden iki dişliden biri saat yönünde dönerse diğeri hangi yönde döner?',
    options: ['Saat yönünde', 'Saat yönünün tersine', 'Dönmez'],
    correctIndex: 1,
    explanation: 'Doğrudan temas eden dişliler birbirini her zaman zıt yönde döndürür.',
  },
  {
    id: 'gd-2',
    prompt: 'Eş merkezli (perçinli) r = 1 cm ve R = 4 cm iki kasnaktan dıştaki 5 tur dönerse içteki kaç tur döner?',
    options: ['5 tur', '20 tur', '1,25 tur'],
    correctIndex: 0,
    explanation: 'Eş merkezli kasnaklar aynı eksene bağlı olduğundan yarıçapa bakılmaksızın aynı yönde ve eşit sayıda (5 tur) döner.',
  },
  {
    id: 'gd-3',
    prompt: 'Düz kayışla bağlı r₁ = 2r ve r₂ = 1r kasnaklardan küçük olan hangi durumda daha çok tur atar?',
    options: ['Büyük olan daha çok', 'İkisi eşit tur', 'Küçük olan 2 kat çok'],
    correctIndex: 2,
    explanation: 'n₁ · r₁ = n₂ · r₂ bağıntısına göre yarıçapı küçük olan kasnak daha fazla tur atar.',
  },
  {
    id: 'gd-4',
    prompt: 'Çapraz kayışla bağlı iki kasnağın dönme yönleri için aşağıdakilerden hangisi doğrudur?',
    options: ['Birbirine zıttır', 'Her zaman aynıdır', 'Yarıçapa göre değişir'],
    correctIndex: 0,
    explanation: 'Çapraz bağlanan kayış hareketin yönünü tersine çevirir.',
  },
  {
    id: 'gd-5',
    prompt: 'Üçlü dişli zincirinde (A–B–C) A dişlisi saat yönünde dönerse C dişlisi hangi yönde döner?',
    options: ['Saat yönünün tersine', 'Saat yönünde', 'Durur'],
    correctIndex: 1,
    explanation: 'A saat yönü → B tersi → C tekrar saat yönü (A ile aynı yön).',
  },
  {
    id: 'gd-6',
    prompt: '20 dişli X dişlisi 10 dişli Y dişlisini döndürüyor. X dişlisi 3 tur dönerse Y dişlisi kaç tur döner?',
    options: ['1,5 tur', '3 tur', '6 tur'],
    correctIndex: 2,
    explanation: 'nₓ · Zₓ = nᵧ · Zᵧ ⇒ 3 × 20 = nᵧ × 10 ⇒ nᵧ = 6 tur.',
  },
];

interface GearQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const GEAR_QUIZ: GearQuizQ[] = [
  {
    id: 'gq-1',
    stem: 'Birbirine temas eden K (yarıçapı 3r) ve L (yarıçapı r) dişlilerinden K dişlisi saat yönünde 2 tur döndürülüyor. L dişlisinin dönme yönü ve tur sayısı hangisidir?',
    options: [
      'Saat yönünde, 6 tur',
      'Saat yönünün tersine, 6 tur',
      'Saat yönünün tersine, 2 tur',
      'Saat yönünde, 3 tur',
    ],
    correctIndex: 1,
    explanation:
      'Temas eden dişliler zıt yönde döner (saat yönünün tersi). Tur sayısı: 3r × 2 = r × n₂ ⇒ n₂ = 6 tur.',
  },
  {
    id: 'gq-2',
    stem: 'Merkezleri çakışık (perçinli) X (r = 4 cm) ve Y (r = 1 cm) kasnaklarından büyük olan X kasnağı saat yönünün tersine 3 tur döndürülüyor. Y kasnağının hareketi hangisidir?',
    options: [
      'Saat yönünde, 12 tur',
      'Saat yönünün tersine, 12 tur',
      'Saat yönünün tersine, 3 tur',
      'Saat yönünde, 3 tur',
    ],
    correctIndex: 2,
    explanation:
      'Eş merkezli (perçinli) kasnaklar yarıçapları farklı olsa da her zaman aynı yönde ve aynı tur sayısında (3 tur) döner.',
  },
  {
    id: 'gq-3',
    stem: 'Çapraz kayışla birbirine bağlı r₁ = 2r ve r₂ = 4r yarıçaplı kasnaklardan küçük olanı saat yönünde 8 tur dönerse büyük olanın yönü ve tur sayısı nasıl olur?',
    options: [
      'Saat yönünün tersine, 4 tur',
      'Saat yönünde, 4 tur',
      'Saat yönünün tersine, 16 tur',
      'Saat yönünde, 16 tur',
    ],
    correctIndex: 0,
    explanation:
      'Çapraz bağlama zıt yön oluşturur (saat yönünün tersi). n₂ = (2r × 8) / 4r = 4 tur.',
  },
  {
    id: 'gq-4',
    stem: 'Düz kayışla bağlı P (r) ve R (3r) kasnakları için aşağıdakilerden hangisi doğrudur?',
    options: [
      'Zıt yönde dönerler, R daha çok tur atar.',
      'Aynı yönde dönerler, P dişlisi R’nin 3 katı tur atar.',
      'Aynı yönde dönerler, ikisi de eşit tur atar.',
      'Zıt yönde dönerler, ikisi de eşit tur atar.',
    ],
    correctIndex: 1,
    explanation:
      'Düz bağlı kasnaklar aynı yönde döner. Yarıçapı küçük olan P, 3 kat daha fazla tur atar (nₚ = 3 · nᵣ).',
  },
  {
    id: 'gq-5',
    stem: 'Birbirine temas eden üç dişliden (A, B, C) A dişlisi saat yönünde döndürülüyor. A ve C dişlilerinin dönme yönleri için ne söylenebilir?',
    options: [
      'İkisi de saat yönünde döner.',
      'İkisi de saat yönünün tersine döner.',
      'A saat yönünde, C ters yönde döner.',
      'C dişlisi hareket etmez.',
    ],
    correctIndex: 0,
    explanation:
      'Temas eden her dişli yön değiştirir: A (+) → B (−) → C (+). Dolayısıyla A ve C aynı (saat) yönünde döner.',
  },
  {
    id: 'gq-6',
    stem: 'Düz yolda hızlı gitmek isteyen bir bisikletçi, pedal dişlisi ve arka teker dişlisini hangi oranda kullanmalıdır?',
    options: [
      'Önde küçük dişli, arkada büyük dişli',
      'Önde büyük dişli, arkada küçük dişli',
      'Her iki dişli de sabit olmalı',
      'Dişliler çapraz zincirle bağlanmalı',
    ],
    correctIndex: 1,
    explanation:
      'Büyük ön dişlinin 1 turu küçük arka dişliyi çok daha fazla tur döndürür; böylece bisiklet daha hızlı yol alır (hızdan kazanç).',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function buildGearPath(cx: number, cy: number, outerR: number, innerR: number, teeth: number) {
  let d = '';
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.5;
    const a3 = a0 + step * 0.75;
    const p0x = cx + innerR * Math.cos(a0);
    const p0y = cy + innerR * Math.sin(a0);
    const p1x = cx + outerR * Math.cos(a1);
    const p1y = cy + outerR * Math.sin(a1);
    const p2x = cx + outerR * Math.cos(a2);
    const p2y = cy + outerR * Math.sin(a2);
    const p3x = cx + innerR * Math.cos(a3);
    const p3y = cy + innerR * Math.sin(a3);
    d += `${i === 0 ? 'M' : 'L'} ${p0x.toFixed(1)} ${p0y.toFixed(1)} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)} L ${p3x.toFixed(1)} ${p3y.toFixed(1)} `;
  }
  return d + 'Z';
}

function GearsDiagram({
  mode,
  r1,
  r2,
  dir1CW,
  n1,
  n2,
}: {
  mode: ConnectionMode;
  r1: number;
  r2: number;
  dir1CW: boolean;
  n1: number;
  n2: number;
}) {
  const px1 = 22 + r1 * 12; // visual radius 34..82
  const px2 = 22 + r2 * 12;
  const cy = 115;

  const isSameDir = mode === 'concentric' || mode === 'belt-parallel';
  const dir2CW = isSameDir ? dir1CW : !dir1CW;

  const cx1 = mode === 'concentric' ? 210 : mode === 'meshed' ? 210 - px1 * 0.96 : 120;
  const cx2 = mode === 'concentric' ? 210 : mode === 'meshed' ? 210 + px2 * 0.96 : 300;

  const n2Text = Number.isInteger(n2) ? `${n2}` : n2.toFixed(2).replace('.', ',');

  return (
    <svg
      viewBox="0 0 420 230"
      className="h-auto w-full max-w-[440px]"
      role="img"
      aria-label="Dişli çark ve kasnak düzeneği"
    >
      {/* Belts behind pulleys */}
      {mode === 'belt-parallel' && (
        <>
          <line x1={cx1} y1={cy - px1} x2={cx2} y2={cy - px2} stroke="#475569" strokeWidth="4" />
          <line x1={cx1} y1={cy + px1} x2={cx2} y2={cy + px2} stroke="#475569" strokeWidth="4" />
        </>
      )}
      {mode === 'belt-crossed' && (
        <>
          <line x1={cx1} y1={cy - px1} x2={cx2} y2={cy + px2} stroke="#475569" strokeWidth="4" />
          <line x1={cx1} y1={cy + px1} x2={cx2} y2={cy - px2} stroke="#475569" strokeWidth="4" />
        </>
      )}

      {/* Meshed gears */}
      {mode === 'meshed' && (
        <>
          <path
            d={buildGearPath(cx1, cy, px1 + 5, px1 - 5, Math.max(8, r1 * 4))}
            fill="#ECFDF5"
            stroke="#047857"
            strokeWidth="2.5"
          />
          <path
            d={buildGearPath(cx2, cy, px2 + 5, px2 - 5, Math.max(8, r2 * 4))}
            fill="#EFF6FF"
            stroke="#0F2D59"
            strokeWidth="2.5"
          />
          <circle cx={cx1} cy={cy} r="7" fill="#047857" />
          <circle cx={cx2} cy={cy} r="7" fill="#0F2D59" />
        </>
      )}

      {/* Pulleys / Belt wheels */}
      {(mode === 'belt-parallel' || mode === 'belt-crossed') && (
        <>
          <circle cx={cx1} cy={cy} r={px1} fill="#ECFDF5" stroke="#047857" strokeWidth="4" />
          <circle cx={cx2} cy={cy} r={px2} fill="#EFF6FF" stroke="#0F2D59" strokeWidth="4" />
          <circle cx={cx1} cy={cy} r="6" fill="#047857" />
          <circle cx={cx2} cy={cy} r="6" fill="#0F2D59" />
        </>
      )}

      {/* Concentric */}
      {mode === 'concentric' && (
        <>
          <circle
            cx={210}
            cy={cy}
            r={Math.max(px1, px2)}
            fill={px1 >= px2 ? '#ECFDF5' : '#EFF6FF'}
            stroke={px1 >= px2 ? '#047857' : '#0F2D59'}
            strokeWidth="4"
          />
          <circle
            cx={210}
            cy={cy}
            r={Math.min(px1, px2) * 0.85}
            fill={px1 >= px2 ? '#EFF6FF' : '#ECFDF5'}
            stroke={px1 >= px2 ? '#0F2D59' : '#047857'}
            strokeWidth="3.5"
            strokeDasharray="6 3"
          />
          <circle cx={210} cy={cy} r="6" fill="#334155" />
        </>
      )}

      {/* Labels */}
      {mode === 'concentric' ? (
        <>
          <text x="64" y="64" fontSize="12" fontWeight="700" fill="#047857" fontFamily="monospace">
            1. Çark: r₁={r1}r · {n1} tur
          </text>
          <text x="64" y="84" fontSize="11" fontWeight="600" fill="#047857">
            Yön: {dir1CW ? '↻ Saat yönü' : '↺ Saat yönü tersi'}
          </text>
          <text x="64" y="168" fontSize="12" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            2. Çark: r₂={r2}r · {n2Text} tur
          </text>
          <text x="64" y="188" fontSize="11" fontWeight="600" fill="#0F2D59">
            Yön: {dir2CW ? '↻ Saat yönü' : '↺ Saat yönü tersi'}
          </text>
        </>
      ) : (
        <>
          <text x={cx1} y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857" fontFamily="monospace">
            1. (r₁={r1}r) · {n1} tur
          </text>
          <text x={cx1} y={214} textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
            {dir1CW ? '↻ Saat yönü' : '↺ Ters yön'}
          </text>
          <text x={cx2} y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            2. (r₂={r2}r) · {n2Text} tur
          </text>
          <text x={cx2} y={214} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F2D59">
            {dir2CW ? '↻ Saat yönü' : '↺ Ters yön'}
          </text>
        </>
      )}
    </svg>
  );
}

export default function GearsPulleysPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: GearsPulleysPageProps) {
  const [mode, setMode] = useState<ConnectionMode>('meshed');
  const [r1, setR1] = useState(3);
  const [r2, setR2] = useState(1);
  const [n1, setN1] = useState(2);
  const [dir1CW, setDir1CW] = useState(true);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-5');
  const modeInfo = MODES.find((m) => m.id === mode) ?? MODES[0];

  const n2 = mode === 'concentric' ? n1 : (n1 * r1) / r2;
  const dir2CW = modeInfo.sameDirection ? dir1CW : !dir1CW;
  const n2Display = Number.isInteger(n2) ? `${n2}` : n2.toFixed(2).replace('.', ',');

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = GEAR_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = GEAR_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = GEAR_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Dişliler ve Kasnaklar</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 5. Ünite: Basit Makineler · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Dişliler ve Kasnaklar
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Birbirine geçmeli dişliler, eş merkezli çarklar, düz ve çapraz bağlı
            kasnaklarda dönme yönünü ve tur sayılarını etkileşimli simülatörde
            karşılaştırarak öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-5')}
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

      <SimpleMachinesUnitNav active="gears-belts" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tur Sayısı Bağıntısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            n₁ · r₁ = n₂ · r₂
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Eş Merkezli</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            n₁ = n₂ (Aynı Yön)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bağlantı Yönü</p>
          <p className="mt-1 text-sm font-semibold text-[#0F2D59] dark:text-amber-400">
            Düz: Aynı · Çapraz: Zıt
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Gear & Pulley-Belt Simulator */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Dişli ve Kasnak Laboratuvarı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Bağlantı türünü, yarıçapları, tur sayısını ve dönme yönünü değiştirerek
            ikinci çarkın hareketini anında gör.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === m.id
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
          {/* Diagram */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
            <GearsDiagram
              mode={mode}
              r1={r1}
              r2={r2}
              dir1CW={dir1CW}
              n1={n1}
              n2={n2}
            />
          </div>

          {/* Controls & Readout */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="gp-r1" className="font-semibold text-slate-800 dark:text-slate-200">
                      1. Yarıçap (r₁)
                    </label>
                    <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                      {r1}r
                    </span>
                  </div>
                  <input
                    id="gp-r1"
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={r1}
                    onChange={(e) => setR1(Number(e.target.value))}
                    className="mt-1.5 w-full accent-emerald-700"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="gp-r2" className="font-semibold text-slate-800 dark:text-slate-200">
                      2. Yarıçap (r₂)
                    </label>
                    <span className="font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {r2}r
                    </span>
                  </div>
                  <input
                    id="gp-r2"
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={r2}
                    onChange={(e) => setR2(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#0F2D59]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="gp-n1" className="font-semibold text-slate-800 dark:text-slate-200">
                    1. Çarkın Tur Sayısı (n₁)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {n1} tur
                  </span>
                </div>
                <input
                  id="gp-n1"
                  type="range"
                  min={1}
                  max={12}
                  step={1}
                  value={n1}
                  onChange={(e) => setN1(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-700"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">1. Yön:</span>
                <button
                  type="button"
                  onClick={() => setDir1CW(true)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    dir1CW
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Saat Yönü
                </button>
                <button
                  type="button"
                  onClick={() => setDir1CW(false)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    !dir1CW
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Tersi
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-800/70">
                <p className="text-[11px] font-medium text-blue-900 dark:text-blue-200">
                  2. Çark Tur Sayısı (n₂)
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                  {n2Display} tur
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-800/70">
                <p className="text-[11px] font-medium text-emerald-900 dark:text-emerald-200">
                  2. Çarkın Yönü ({modeInfo.directionRule})
                </p>
                <p className="mt-1.5 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  {dir2CW ? '↻ Saat Yönü' : '↺ Saat Yönünün Tersi'}
                </p>
              </div>
              <div className="col-span-2 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <strong className="font-mono text-[#0F2D59] dark:text-amber-400">{modeInfo.turnsFormula}</strong>
                <p className="mt-1">{modeInfo.summary}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Table & Everyday Examples */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[380px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Bağlantı</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Yön</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Tur İlişkisi</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Not</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.type}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{row.type}</td>
                  <td className="px-3 py-2.5 font-semibold text-emerald-800 dark:text-emerald-300">{row.direction}</td>
                  <td className="px-3 py-2.5 font-mono text-slate-700 dark:text-slate-300">{row.turns}</td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
          {EVERYDAY_EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">{ex.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{ex.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Yön ve Tur Sayısı Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Dönme yönü ve yarıçap–tur oranı sorularını hızlıca çöz.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{GEAR_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {GEAR_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {item.prompt}
                </p>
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
                        className={`min-h-[36px] rounded-md border px-1.5 py-1 text-[11px] font-semibold leading-tight transition-colors disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-[11px] leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : 'Açıklama: '}</strong>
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
              4. Dişliler ve Kasnaklar Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{GEAR_QUIZ.length} yanıtlandı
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
          {GEAR_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'inclined-plane-screw' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Eğik Düzlem ve Vida
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'wheel-axle' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Çıkrık
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
