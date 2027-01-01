import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Sun,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import BookletTopicTestsSection from './BookletTopicTestsSection';
import { FEN1_MO_TESTS } from '../data/bookletFen1Tests';

interface SeasonsFormationPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface LandmarkDate {
  id: string;
  label: string;
  shortLabel: string;
  angle: number; // degrees: 0 = Left (21 Haziran), 90 = Bottom (23 Eylül), 180 = Right (21 Aralık), 270 = Top (21 Mart)
  kykSeason: string;
  gykSeason: string;
  directTarget: string;
  kykDaylightText: string;
  kykShadowText: string;
  note: string;
}

const LANDMARKS: LandmarkDate[] = [
  {
    id: 'haziran',
    label: '21 Haziran',
    shortLabel: '21 Haz',
    angle: 0,
    kykSeason: 'Yaz Başlangıcı',
    gykSeason: 'Kış Başlangıcı',
    directTarget: 'Yengeç Dönencesi (23°27′ K)',
    kykDaylightText: 'En uzun gündüz, en kısa gece',
    kykShadowText: 'En kısa öğle gölgesi',
    note: 'Güneş ışınları öğle vakti Yengeç Dönencesi’ne dik (90°) açı ile düşer. Bu tarihten sonra KYK’de gündüzler kısalmaya başlar.',
  },
  {
    id: 'eylul',
    label: '23 Eylül',
    shortLabel: '23 Eyl',
    angle: 90,
    kykSeason: 'Sonbahar Başlangıcı',
    gykSeason: 'İlkbahar Başlangıcı',
    directTarget: 'Ekvator (0°)',
    kykDaylightText: '12 saat gündüz = 12 saat gece',
    kykShadowText: 'Orta uzunlukta gölge',
    note: 'Sonbahar ekinoksudur. Eksen eğikliğinin etkisi geçici olarak ortadan kalkar; Dünya’nın her yerinde gece ve gündüz eşittir.',
  },
  {
    id: 'aralik',
    label: '21 Aralık',
    shortLabel: '21 Ara',
    angle: 180,
    kykSeason: 'Kış Başlangıcı',
    gykSeason: 'Yaz Başlangıcı',
    directTarget: 'Oğlak Dönencesi (23°27′ G)',
    kykDaylightText: 'En kısa gündüz, en uzun gece',
    kykShadowText: 'En uzun öğle gölgesi',
    note: 'Güneş ışınları öğle vakti Oğlak Dönencesi’ne dik düşer. Kuzey Yarım Küre’de bu tarihten sonra gündüzler uzamaya başlar.',
  },
  {
    id: 'mart',
    label: '21 Mart',
    shortLabel: '21 Mar',
    angle: 270,
    kykSeason: 'İlkbahar Başlangıcı',
    gykSeason: 'Sonbahar Başlangıcı',
    directTarget: 'Ekvator (0°)',
    kykDaylightText: '12 saat gündüz = 12 saat gece',
    kykShadowText: 'Orta uzunlukta gölge',
    note: 'İlkbahar ekinoksudur. Aydınlanma çemberi kutup noktalarından geçer ve tüm dünyada 12 saat gündüz, 12 saat gece yaşanır.',
  },
];

interface MiniQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const SEASONS_QUIZ: MiniQuestion[] = [
  {
    id: 'sq-1',
    stem: 'Mevsimlerin oluşmasının iki temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Dünya’nın kendi ekseni etrafında dönmesi ve Güneş’e uzaklığının değişmesi',
      'Dünya’nın eksen eğikliği (23°27′) ve Güneş etrafındaki dolanma hareketi',
      'Ay’ın Dünya etrafında dolanması ve gelgit olayları',
      'Atmosferdeki gazların oranının yıl boyunca değişmesi',
    ],
    correctIndex: 1,
    explanation:
      'Mevsimlerin temel nedeni Dünya’nın 23°27′ eksen eğikliği ve Güneş etrafındaki yıllık dolanma hareketidir. Dünya’nın kendi ekseni etrafında dönmesi gece-gündüzü oluşturur.',
  },
  {
    id: 'sq-2',
    stem: 'Dünya’nın Güneş’e en yakın olduğu tarih 3 Ocak olmasına rağmen Türkiye’de bu tarihte kış yaşanır. Bu durum aşağıdakilerden hangisini kanıtlar?',
    options: [
      'Güneş ışınlarının sıcaklığının ocak ayında düştüğünü',
      'Mevsimlerin oluşumunda Güneş’e olan uzaklığın belirleyici olmadığını',
      'Türkiye’nin Güney Yarım Küre’de yer aldığını',
      'Eksen eğikliğinin sadece yaz aylarında etkili olduğunu',
    ],
    correctIndex: 1,
    explanation:
      '3 Ocak’ta Dünya Güneş’e en yakın konumda olmasına rağmen KYK’ye ışınlar eğik açıyla geldiği için kış yaşanır. Sıcaklık farkını uzaklık değil, ışınların gelme açısı belirler.',
  },
  {
    id: 'sq-3',
    stem: 'Bir öğrenci özdeş iki el fenerinden birini zemine 90°, diğerini 45° açı ile tutuyor. Buna göre hangi çıkarım doğrudur?',
    options: [
      '45° açı ile tutulan fener daha küçük bir alanı aydınlatır.',
      '90° açı ile tutulan fenerde birim yüzeye düşen ışık enerjisi daha fazladır.',
      'Her iki fenerin aydınlattığı yüzey sıcaklıkları eşittir.',
      'Işınların eğik gelmesi birim alandaki ısı enerjisini artırır.',
    ],
    correctIndex: 1,
    explanation:
      'Dik (90°) gelen ışınlar daha dar bir alana toplandığı için birim yüzeye düşen enerji miktarı daha yüksektir ve yüzeyi daha fazla ısıtır.',
  },
  {
    id: 'sq-4',
    stem: '21 Aralık tarihinde öğle vakti düz bir zeminde dik duran bir çubuğun gölge boyunun sıfır olduğu nokta aşağıdakilerden hangisidir?',
    options: [
      'Ekvator üzerindeki bir kent',
      'Yengeç Dönencesi üzerindeki bir kent',
      'Oğlak Dönencesi üzerindeki bir kent',
      'Kuzey Kutup Noktası',
    ],
    correctIndex: 2,
    explanation:
      '21 Aralık’ta Güneş ışınları öğle vakti Oğlak Dönencesi’ne dik (90°) açıyla geldiği için bu enlemde gölge boyu sıfır olur.',
  },
  {
    id: 'sq-5',
    stem: 'Eğer Dünya’nın eksen eğikliği 23°27′ yerine 0° olsaydı aşağıdakilerden hangisi gerçekleşirdi?',
    options: [
      'Yıl boyunca mevsimler daha sert yaşanırdı.',
      'Yıllık sıcaklık farkları ve mevsimler ortadan kalkardı.',
      'Dünya’nın her yerinde sürekli yaz yaşanırdı.',
      'Gece ve gündüz süreleri yaz aylarında daha çok uzardı.',
    ],
    correctIndex: 1,
    explanation:
      'Eksen eğikliği olmasaydı Güneş ışınları yıl boyunca Ekvator’a dik gelir, her yerde daima 12 saat gece ve 12 saat gündüz yaşanır ve mevsimler oluşmazdı.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const MONTHS_TR = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
];

function angleToDateLabel(angleDeg: number): string {
  const normalized = ((angleDeg % 360) + 360) % 360;
  // Angle 0 corresponds to 21 Haziran (day index 171 of non-leap 365)
  const dayOffset = Math.round((normalized / 360) * 365);
  const dayOfYear = (171 + dayOffset) % 365;
  const date = new Date(2026, 0, 1 + dayOfYear);
  return `${date.getDate()} ${MONTHS_TR[date.getMonth()]}`;
}

function formatHoursMinutes(hoursFloat: number): string {
  const clamped = Math.max(0, Math.min(24, hoursFloat));
  const h = Math.floor(clamped);
  const m = Math.round((clamped - h) * 60);
  if (m === 60) return `${h + 1} sa 00 dk`;
  return `${h} sa ${String(m).padStart(2, '0')} dk`;
}

function getSeasonFromAngle(
  angleDeg: number,
  tiltEnabled: boolean,
  hemisphere: 'kyk' | 'gyk'
): { name: string; status: string } {
  if (!tiltEnabled) {
    return { name: 'Mevsim Oluşmaz', status: 'Sabit İklim' };
  }
  const norm = ((angleDeg % 360) + 360) % 360;
  const isNorth = hemisphere === 'kyk';
  if (norm < 90) {
    return isNorth
      ? { name: 'Yaz', status: 'Gündüzler kısalıyor' }
      : { name: 'Kış', status: 'Gündüzler uzuyor' };
  }
  if (norm < 180) {
    return isNorth
      ? { name: 'Sonbahar', status: 'Geceler uzuyor' }
      : { name: 'İlkbahar', status: 'Gündüzler uzuyor' };
  }
  if (norm < 270) {
    return isNorth
      ? { name: 'Kış', status: 'Gündüzler uzuyor' }
      : { name: 'Yaz', status: 'Gündüzler kısalıyor' };
  }
  return isNorth
    ? { name: 'İlkbahar', status: 'Gündüzler uzuyor' }
    : { name: 'Sonbahar', status: 'Geceler uzuyor' };
}

export default function SeasonsFormationPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SeasonsFormationPageProps) {
  const [orbitAngle, setOrbitAngle] = useState(0); // Start on 21 Haziran
  const [isPlaying, setIsPlaying] = useState(false);
  const [tiltEnabled, setTiltEnabled] = useState(true);
  const [beamAngle, setBeamAngle] = useState(90);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setOrbitAngle((prev) => (prev + 1) % 360);
    }, 45);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const metrics = useMemo(() => {
    const tiltDeg = tiltEnabled ? 23.44 : 0;
    const rad = (orbitAngle * Math.PI) / 180;
    const declination = tiltDeg * Math.cos(rad); // +23.44 at June 21, -23.44 at Dec 21

    // Approximate daylight hours at 40°N (Türkiye ortalama enlemi)
    const latRad = (40 * Math.PI) / 180;
    const decRad = (declination * Math.PI) / 180;
    const cosH = Math.max(-1, Math.min(1, -Math.tan(latRad) * Math.tan(decRad)));
    const hourAngleDeg = (Math.acos(cosH) * 180) / Math.PI;
    const kykDayHours = (2 * hourAngleDeg) / 15;
    const kykNightHours = 24 - kykDayHours;

    // Noon solar elevation angle at 40°N
    const kykNoonAngle = 90 - Math.abs(40 - declination);
    const gykNoonAngle = 90 - Math.abs(-40 - declination);

    let directTarget = 'Ekvator (0°)';
    if (!tiltEnabled) {
      directTarget = 'Daima Ekvator (0°)';
    } else if (declination > 2) {
      directTarget = `${declination.toFixed(1)}° Kuzey Enlemi`;
      if (declination >= 22.5) directTarget = 'Yengeç Dönencesi (23°27′ K)';
    } else if (declination < -2) {
      directTarget = `${Math.abs(declination).toFixed(1)}° Güney Enlemi`;
      if (declination <= -22.5) directTarget = 'Oğlak Dönencesi (23°27′ G)';
    }

    return {
      dateLabel: angleToDateLabel(orbitAngle),
      declination,
      kykDayHours,
      kykNightHours,
      kykNoonAngle,
      gykNoonAngle,
      directTarget,
      kykSeason: getSeasonFromAngle(orbitAngle, tiltEnabled, 'kyk'),
      gykSeason: getSeasonFromAngle(orbitAngle, tiltEnabled, 'gyk'),
    };
  }, [orbitAngle, tiltEnabled]);

  // Orbital SVG geometry
  const cx = 360;
  const cy = 225;
  const rx = 228;
  const ry = 132;
  const earthRad = (orbitAngle * Math.PI) / 180;
  const ex = cx - rx * Math.cos(earthRad);
  const ey = cy + ry * Math.sin(earthRad);
  const tiltVisualDeg = tiltEnabled ? 23.44 : 0;

  // Sun-to-Earth vector for lighting terminator shading
  const dx = cx - ex;
  const dy = cy - ey;
  const dist = Math.hypot(dx, dy) || 1;
  const sunDirAngleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  // Beam Angle Mini-Lab math
  const beamRad = (beamAngle * Math.PI) / 180;
  const relativeEnergy = Math.round(Math.sin(beamRad) * 100);
  const spreadFactor = 1 / Math.max(0.25, Math.sin(beamRad));
  const litHalfWidth = Math.min(125, 28 * spreadFactor);
  const stickHeight = 68;
  const shadowLength = Math.min(165, stickHeight / Math.max(0.26, Math.tan(beamRad)));
  const beamStartX = 240 - Math.cos(beamRad) * 155;
  const beamStartY = 185 - Math.sin(beamRad) * 155;

  const isUnitDone = progress.completedUnitIds.includes('fen-1');
  const answeredCount = SEASONS_QUIZ.filter((q) => quizAnswers[q.id] !== undefined).length;
  const correctCount = SEASONS_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb & Header */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
        <span className="text-slate-900 dark:text-slate-100">Mevsimlerin Oluşumu</span>
      </div>

      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            8. Sınıf Fen Bilimleri · 1. Ünite Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Mevsimlerin Oluşumu
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Dünya’nın Güneş etrafındaki dolanma hareketini ve 23°27′ eksen eğikliğini
            etkileşimli model üzerinde incele; ışınların gelme açısı, gece-gündüz süreleri
            ve gölge boyu değişimlerini canlı olarak gözlemle.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-1')}
          className={`inline-flex h-10 items-center gap-2 self-start rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 md:self-auto ${
            isUnitDone
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isUnitDone ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </div>

      {/* TWO-ZONE INTERACTIVE ORBITAL SANDBOX */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Stage: Interactive Orbital SVG */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">Yörünge Simülasyonu</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                {metrics.dateLabel}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#0F2D59] px-3 text-xs font-semibold text-white hover:bg-[#193d73]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Duraklat
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Dolanmayı Başlat
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="21 Haziran konumuna sıfırla"
                onClick={() => {
                  setIsPlaying(false);
                  setOrbitAngle(0);
                  setTiltEnabled(true);
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Orbital Canvas */}
          <div className="relative flex-1 bg-[#0B1220]">
            <svg
              viewBox="0 0 720 450"
              className="h-full w-full min-h-[300px]"
              role="img"
              aria-label="Dünya'nın Güneş etrafındaki yörünge hareketi ve eksen eğikliği simülasyonu"
            >
              <defs>
                <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FDE047" stopOpacity="1" />
                  <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
                <clipPath id="earthClip">
                  <circle cx="0" cy="0" r="28" />
                </clipPath>
              </defs>

              {/* Subtle starfield dots */}
              {[
                [64, 52],
                [148, 84],
                [264, 38],
                [462, 46],
                [610, 68],
                [668, 152],
                [88, 355],
                [172, 405],
                [565, 392],
                [652, 344],
                [42, 210],
                [680, 265],
              ].map(([sx, sy], i) => (
                <circle key={i} cx={sx} cy={sy} r="1.3" fill="#CBD5E1" fillOpacity="0.4" />
              ))}

              {/* Orbit Ellipse */}
              <ellipse
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {/* Direction Arrows on Orbit */}
              <path
                d="M 185 316 L 198 323 L 191 310"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 535 134 L 522 127 L 529 140"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Landmark Nodes on Orbit */}
              {LANDMARKS.map((lm) => {
                const rad = (lm.angle * Math.PI) / 180;
                const lx = cx - rx * Math.cos(rad);
                const ly = cy + ry * Math.sin(rad);
                const isNear =
                  Math.abs((((orbitAngle - lm.angle) % 360) + 540) % 360 - 180) < 12;

                const labelOffsetX =
                  lm.angle === 0 ? -80 : lm.angle === 180 ? 80 : 0;
                const labelOffsetY =
                  lm.angle === 90 ? 52 : lm.angle === 270 ? -48 : -44;

                return (
                  <g
                    key={lm.id}
                    className="cursor-pointer"
                    onClick={() => {
                      setIsPlaying(false);
                      setOrbitAngle(lm.angle);
                    }}
                  >
                    <circle
                      cx={lx}
                      cy={ly}
                      r={isNear ? 6 : 4.5}
                      fill={isNear ? '#38BDF8' : '#64748B'}
                      stroke="#0B1220"
                      strokeWidth="2"
                    />
                    <text
                      x={lx + labelOffsetX}
                      y={ly + labelOffsetY}
                      textAnchor="middle"
                      fill={isNear ? '#F8FAFC' : '#94A3B8'}
                      fontSize="12"
                      fontWeight={isNear ? '700' : '500'}
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {lm.label}
                    </text>
                  </g>
                );
              })}

              {/* Sunlight Ray connecting Sun to Earth */}
              <line
                x1={cx + (ex - cx) * (46 / dist)}
                y1={cy + (ey - cy) * (46 / dist)}
                x2={ex - (ex - cx) * (36 / dist)}
                y2={ey - (ey - cy) * (36 / dist)}
                stroke="#FDE047"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="5 5"
              />

              {/* Sun */}
              <circle cx={cx} cy={cy} r="64" fill="url(#sunGlow)" />
              <circle cx={cx} cy={cy} r="36" fill="#F59E0B" />
              <circle cx={cx} cy={cy} r="28" fill="#FCD34D" />
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fill="#78350F"
                fontSize="11"
                fontWeight="700"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Güneş
              </text>

              {/* Moving Earth Group */}
              <g transform={`translate(${ex}, ${ey})`}>
                {/* Earth Base Sphere (Day side base) */}
                <circle r="28" fill="#0284C7" stroke="#E2E8F0" strokeOpacity="0.35" strokeWidth="1" />

                {/* Subtle Continent Shapes */}
                <g clipPath="url(#earthClip)" transform={`rotate(${tiltVisualDeg})`}>
                  <path
                    d="M -18 -14 C -8 -18, 2 -12, 4 -4 C 6 2, -2 8, -10 10 C -18 6, -22 -4, -18 -14 Z"
                    fill="#10B981"
                    fillOpacity="0.72"
                  />
                  <path
                    d="M 10 -6 C 18 -8, 24 0, 20 12 C 14 16, 8 10, 10 -6 Z"
                    fill="#10B981"
                    fillOpacity="0.6"
                  />
                  {/* Equator */}
                  <line
                    x1="-28"
                    y1="0"
                    x2="28"
                    y2="0"
                    stroke="#F8FAFC"
                    strokeWidth="1.2"
                    strokeOpacity="0.85"
                  />
                  {/* Tropic of Cancer */}
                  <line
                    x1="-25"
                    y1="-11"
                    x2="25"
                    y2="-11"
                    stroke="#FDE047"
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                    strokeOpacity="0.8"
                  />
                  {/* Tropic of Capricorn */}
                  <line
                    x1="-25"
                    y1="11"
                    x2="25"
                    y2="11"
                    stroke="#FDE047"
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                    strokeOpacity="0.8"
                  />
                </g>

                {/* Dynamic Night Side Shadow oriented directly away from Sun */}
                <g
                  clipPath="url(#earthClip)"
                  transform={`rotate(${sunDirAngleDeg})`}
                >
                  <rect x="-32" y="-32" width="32" height="64" fill="#020617" fillOpacity="0.68" />
                </g>

                {/* Axis Tilt Rod */}
                <g transform={`rotate(${tiltVisualDeg})`}>
                  <line
                    x1="0"
                    y1="-40"
                    x2="0"
                    y2="40"
                    stroke="#F8FAFC"
                    strokeWidth="1.8"
                    strokeDasharray="3 2"
                  />
                  <text
                    x="0"
                    y="-45"
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize="10"
                    fontWeight="700"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    K
                  </text>
                  <text
                    x="0"
                    y="53"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontWeight="700"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    G
                  </text>
                </g>
              </g>

              {/* Bottom corner legend */}
              <text
                x="20"
                y="432"
                fill="#94A3B8"
                fontSize="11"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Dolanma yönü: Saat yönünün tersi · Eksen eğikliği:{' '}
                {tiltEnabled ? '23°27′' : '0° (Kapalı)'}
              </text>
            </svg>
          </div>

          {/* Orbital Slider Controls */}
          <div className="border-t border-slate-100 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="orbit-slider" className="font-semibold text-slate-700 dark:text-slate-300">
                Yörünge Konumu ({metrics.dateLabel})
              </label>
              <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                {orbitAngle}°
              </span>
            </div>
            <input
              id="orbit-slider"
              type="range"
              min={0}
              max={359}
              value={orbitAngle}
              onChange={(e) => {
                setIsPlaying(false);
                setOrbitAngle(Number(e.target.value));
              }}
              className="mt-2.5 w-full accent-[#0F2D59]"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {LANDMARKS.map((lm) => {
                  const active = Math.abs(orbitAngle - lm.angle) < 10;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setOrbitAngle(lm.angle);
                      }}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {lm.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setTiltEnabled((prev) => !prev)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tiltEnabled
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:bg-amber-950/35 dark:text-amber-200'
                }`}
              >
                {tiltEnabled ? 'Eksen: 23°27′ (Açık)' : 'Eksen: 0° (Eğik Değil)'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Deck: Live Telemetry & Daylight Breakdown */}
        <aside className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Seçili Tarih Verileri</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              {metrics.dateLabel}
            </h2>

            <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Güneş Işınlarının Dik Geldiği Yer
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                {metrics.directTarget}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Kuzey Yarım Küre (Türkiye)</span>
                  <span className="font-mono font-medium text-slate-700 tabular-nums dark:text-slate-300">
                    {metrics.kykNoonAngle.toFixed(0)}° açı
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {metrics.kykSeason.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {tiltEnabled ? metrics.kykSeason.status : 'Yıl boyunca değişim olmaz'}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Güney Yarım Küre</span>
                  <span className="font-mono font-medium text-slate-700 tabular-nums dark:text-slate-300">
                    {metrics.gykNoonAngle.toFixed(0)}° açı
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {metrics.gykSeason.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {tiltEnabled ? metrics.gykSeason.status : 'Yıl boyunca değişim olmaz'}
                </p>
              </div>
            </div>

            {/* Daylight vs Night Duration Bar (40°N Türkiye) */}
            <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Türkiye’de Gündüz / Gece (40° K)
                </span>
              </div>

              <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-amber-400 transition-all duration-150"
                  style={{ width: `${(metrics.kykDayHours / 24) * 100}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-xs tabular-nums">
                <span className="font-mono font-medium text-amber-800 dark:text-amber-300">
                  Gündüz: {formatHoursMinutes(metrics.kykDayHours)}
                </span>
                <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                  Gece: {formatHoursMinutes(metrics.kykNightHours)}
                </span>
              </div>
            </div>
          </div>

          <p className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            İpucu: <strong>Eksen: 0°</strong> düğmesine basarak Dünya’nın eksen eğikliği
            olmasaydı mevsimlerin ve gündüz-gece farklarının nasıl tamamen kaybolduğunu
            gözlemleyebilirsin.
          </p>
        </aside>
      </section>

      {/* SECTION 2: Interactive Solar Angle & Unit Energy Mini-Lab */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Etkileşimli Deney</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Işın Açısı, Aydınlanan Alan ve Gölge Boyu
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Aynı ışık demeti dik geldiğinde dar bir alana toplanır ve birim yüzeyi daha
              çok ısıtır. Eğik geldiğinde geniş alana dağılır, birim yüzeye düşen enerji
              azalır ve gölge boyu uzar.
            </p>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="beam-angle-slider" className="font-semibold text-slate-800 dark:text-slate-200">
                  Güneş Işınının Gelme Açısı
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {beamAngle}°
                </span>
              </div>
              <input
                id="beam-angle-slider"
                type="range"
                min={20}
                max={90}
                step={1}
                value={beamAngle}
                onChange={(e) => setBeamAngle(Number(e.target.value))}
                className="mt-2.5 w-full accent-amber-600"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>20° (Eğik · Kış)</span>
                <span>55° (Ara Mevsim)</span>
                <span>90° (Dik · Yaz)</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs text-slate-500 dark:text-slate-400">Birim Yüzey Enerjisi</p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  %{relativeEnergy}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs text-slate-500 dark:text-slate-400">Gölge Durumu</p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {beamAngle >= 88
                    ? 'Sıfıra yakın'
                    : beamAngle >= 55
                      ? 'Kısa gölge'
                      : 'Uzun gölge'}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox="0 0 520 240"
              className="h-full w-full"
              role="img"
              aria-label="Güneş ışınlarının gelme açısına göre aydınlanan alan ve gölge boyu karşılaştırması"
            >
              {/* Ground */}
              <rect x="0" y="185" width="520" height="55" fill="#E2E8F0" />
              <line x1="0" y1="185" x2="520" y2="185" stroke="#94A3B8" strokeWidth="1.5" />

              {/* Illuminated surface segment */}
              <line
                x1={Math.max(40, 240 - litHalfWidth)}
                y1="185"
                x2={Math.min(480, 240 + litHalfWidth)}
                y2="185"
                stroke="#F59E0B"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Incoming Beam Cone */}
              <polygon
                points={`${beamStartX - 24},${beamStartY} ${beamStartX + 24},${beamStartY} ${Math.min(
                  480,
                  240 + litHalfWidth
                )},185 ${Math.max(40, 240 - litHalfWidth)},185`}
                fill="#FDE047"
                fillOpacity={0.2 + (relativeEnergy / 100) * 0.25}
              />
              <line
                x1={beamStartX}
                y1={beamStartY}
                x2="240"
                y2="185"
                stroke="#D97706"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Sun source circle */}
              <circle cx={beamStartX} cy={beamStartY} r="14" fill="#F59E0B" />
              <circle cx={beamStartX} cy={beamStartY} r="9" fill="#FDE047" />

              {/* Vertical Stick & Shadow */}
              <line
                x1="240"
                y1="185"
                x2="240"
                y2={185 - stickHeight}
                stroke="#0F172A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="240"
                y1="185"
                x2={Math.min(490, 240 + shadowLength)}
                y2="185"
                stroke="#0F172A"
                strokeWidth="4"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />

              {/* Angle Arc */}
              <text
                x="196"
                y="174"
                fill="#B45309"
                fontSize="12"
                fontWeight="700"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {beamAngle}°
              </text>

              {/* Labels */}
              <text
                x="240"
                y="214"
                textAnchor="middle"
                fill="#334155"
                fontSize="12"
                fontWeight="600"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Aydınlanan alan genişliği · Gölge boyu sağda siyah çizgi
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* SECTION 3: 4 Key Dates Comparison Table */}
      <section className="mt-12">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            4 Özel Tarih Karşılaştırma Tablosu
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tablodaki herhangi bir tarihe tıklayarak yukarıdaki yörünge modelini o güne
            getirebilirsin.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Tarih</th>
                <th className="px-4 py-3.5">KYK Mevsimi</th>
                <th className="px-4 py-3.5">GYK Mevsimi</th>
                <th className="px-4 py-3.5">Dik Geldiği Yer</th>
                <th className="px-5 py-3.5">KYK Gece / Gündüz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LANDMARKS.map((lm) => {
                const active = Math.abs(orbitAngle - lm.angle) < 12;
                return (
                  <tr
                    key={lm.id}
                    onClick={() => {
                      setIsPlaying(false);
                      setOrbitAngle(lm.angle);
                      window.scrollTo({ top: 140, behavior: 'smooth' });
                    }}
                    className={`cursor-pointer transition-colors ${
                      active ? 'bg-blue-50/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0F2D59] whitespace-nowrap dark:text-amber-400">
                      {lm.label}
                    </td>
                    <td className="px-4 py-4 font-medium text-slate-900 dark:text-slate-100">
                      {lm.kykSeason}
                    </td>
                    <td className="px-4 py-4 text-slate-700 dark:text-slate-300">{lm.gykSeason}</td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-800 dark:text-slate-200">
                      {lm.directTarget}
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{lm.kykDaylightText}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 4: Common Misconception & Key Takeaways */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
            <Sun className="h-4 w-4" aria-hidden="true" />
            En Sık Yapılan LGS Yanılgısı
          </div>
          <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            “Dünya Güneş’e yaklaştığı için yaz olur” ifadesi yanlıştır
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Dünya’nın Güneş’e en yakın olduğu tarih <strong>3 Ocak</strong>’tır (günberi,
            ~147 milyon km), en uzak olduğu tarih ise <strong>4 Temmuz</strong>’dur
            (günöte, ~152 milyon km). Türkiye’de en soğuk aylar Ocak’ta, en sıcak aylar
            Temmuz’da yaşanır; yani mevsimleri uzaklık değil <strong>eksen eğikliği</strong>{' '}
            belirler.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">LGS Özet Kuralları</p>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              <strong>01.</strong> Aynı tarihte Kuzey ve Güney Yarım Küre’de daima zıt
              mevsimler yaşanır.
            </li>
            <li>
              <strong>02.</strong> 21 Mart ve 23 Eylül ekinoks tarihlerinde tüm dünyada
              12 saat gece, 12 saat gündüz olur.
            </li>
            <li>
              <strong>03.</strong> Ekvator’da yıl boyunca gece ve gündüz süreleri her gün
              12’şer saattir.
            </li>
            <li>
              <strong>04.</strong> Işınların geliş açısı büyüdükçe gölge boyu kısalır,
              birim yüzeye düşen ısı enerjisi artar.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 5: Mini LGS Test */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Mevsimlerin Oluşumu Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {answeredCount} / {SEASONS_QUIZ.length} yanıtlandı
              {answeredCount > 0 ? ` · ${correctCount} doğru` : ''}
            </p>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Testi Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {SEASONS_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Fen Bilimleri (Mevsimlerin Oluşumu)
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isCorrect
                        ? 'Doğru. '
                        : `Yanlış (Doğru: ${OPTION_LETTERS[q.correctIndex]}). `}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <BookletTopicTestsSection
        storageKey="rlgs-booklet-fen1-mo"
        sectionTitle="Kitapçık Konu Testleri · Mevsimlerin Oluşumu"
        sectionSubtitle="Fen Bilimleri 1. Ünite kitapçığındaki 3 konu testi (23 soru · tüm şekiller ve grafiklerle)"
        tests={FEN1_MO_TESTS}
        accentHex="#047857"
      />

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Fen Bilimleri Dersi
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'climate' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          İklim ve Hava Olayları
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
