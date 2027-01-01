import React, { useEffect, useMemo, useState } from 'react';
import { Layers, Pause, Play, RefreshCw, Timer } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface EbobEkokAnimationLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'ekok' | 'ebob' | 'quiz';

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.round((a * b) / gcd(a, b));
}

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'q1',
    question: 'Biri 6 dakikada bir, diğeri 8 dakikada bir çalan iki zil ilk kez birlikte çaldıktan en az kaç dakika sonra tekrar birlikte çalar?',
    options: ['14 dakika', '24 dakika', '48 dakika', '2 dakika'],
    correctIndex: 1,
    explanation: 'Aralıkların en küçük ortak katı EKOK(6, 8) = 24 olduğundan 24 dakika sonra yeniden birlikte çalarlar.',
  },
  {
    id: 'q2',
    question: 'Boyutları 12 m ve 18 m olan dikdörtgen bir zemin, hiç boşluk kalmadan en büyük boyutlu eş kare fayanslarla kaplanacaktır. Bir fayansın kenarı kaç metredir?',
    options: ['2 m', '3 m', '6 m', '36 m'],
    correctIndex: 2,
    explanation: 'En büyük kare kenarı EBOB(12, 18) = 6 metredir.',
  },
  {
    id: 'q3',
    question: 'Boyutları 12 m ve 18 m olan zemini 6 m × 6 m kare fayanslarla kaplamak için toplam kaç fayans gerekir?',
    options: ['5 fayans', '6 fayans', '12 fayans', '30 fayans'],
    correctIndex: 1,
    explanation: '12 ÷ 6 = 2 sıra ve 18 ÷ 6 = 3 sütun olduğu için 2 × 3 = 6 fayans gerekir.',
  },
  {
    id: 'q4',
    question: 'İki sayının EBOB değeri 1 ise bu iki sayı için hangisi doğrudur?',
    options: [
      'İkisi de asal sayıdır',
      'EKOK değeri toplamlarına eşittir',
      'Aralarında asaldır ve EKOK’ları çarpımlarına eşittir',
      'Biri diğerinin tam katıdır',
    ],
    correctIndex: 2,
    explanation: 'EBOB(a, b) = 1 olan sayılar aralarında asaldır ve EKOK(a, b) = a × b olur.',
  },
  {
    id: 'q5',
    question: 'Bir koşucu 10 dakikada, diğeri 15 dakikada bir tur atıyor. Aynı anda başladıklarında 1 saat (60 dk) içinde başlangıçta hariç kaç kez daha aynı noktada buluşurlar?',
    options: ['1 kez', '2 kez', '3 kez', '4 kez'],
    correctIndex: 1,
    explanation: 'EKOK(10, 15) = 30 dk olduğundan 30. ve 60. dakikalarda toplam 2 kez daha buluşurlar.',
  },
];

export default function EbobEkokAnimationLabPage({ onNavigate }: EbobEkokAnimationLabPageProps) {
  const [tab, setTab] = useState<TabKey>('ekok');

  // EKOK state
  const [intervalA, setIntervalA] = useState(6);
  const [intervalB, setIntervalB] = useState(8);
  const [time, setTime] = useState(0);
  const [playingEkok, setPlayingEkok] = useState(false);

  // EBOB state
  const [width, setWidth] = useState(18);
  const [height, setHeight] = useState(12);
  const [tileSizeOverride, setTileSizeOverride] = useState<number | null>(null);
  const [placedCount, setPlacedCount] = useState(0);
  const [playingEbob, setPlayingEbob] = useState(false);

  const lcmVal = useMemo(() => lcm(intervalA, intervalB), [intervalA, intervalB]);
  const gcdEkokVal = useMemo(() => gcd(intervalA, intervalB), [intervalA, intervalB]);
  const maxTime = useMemo(() => Math.min(120, Math.max(lcmVal * 2, 24)), [lcmVal]);

  useEffect(() => {
    if (!playingEkok) return;
    const id = window.setInterval(() => {
      setTime((prev) => {
        if (prev >= maxTime) {
          setPlayingEkok(false);
          return maxTime;
        }
        return Number((prev + 0.5).toFixed(1));
      });
    }, 80);
    return () => window.clearInterval(id);
  }, [playingEkok, maxTime]);

  const ebobVal = useMemo(() => gcd(width, height), [width, height]);
  const commonDivisors = useMemo(() => {
    const list: number[] = [];
    for (let i = 1; i <= ebobVal; i += 1) {
      if (ebobVal % i === 0) list.push(i);
    }
    return list;
  }, [ebobVal]);
  const activeTile =
    tileSizeOverride !== null && commonDivisors.includes(tileSizeOverride)
      ? tileSizeOverride
      : ebobVal;
  const cols = width / activeTile;
  const rows = height / activeTile;
  const totalTiles = cols * rows;

  useEffect(() => {
    if (!playingEbob) return;
    const delay = totalTiles > 36 ? 45 : 150;
    const id = window.setInterval(() => {
      setPlacedCount((prev) => {
        if (prev >= totalTiles) {
          setPlayingEbob(false);
          return totalTiles;
        }
        return prev + 1;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playingEbob, totalTiles]);

  const resetEkok = (a = intervalA, b = intervalB) => {
    setPlayingEkok(false);
    setIntervalA(a);
    setIntervalB(b);
    setTime(0);
  };

  const resetEbob = (w = width, h = height, tile: number | null = null) => {
    setPlayingEbob(false);
    setWidth(w);
    setHeight(h);
    setTileSizeOverride(tile);
    setPlacedCount(0);
  };

  const hitsA = useMemo(() => {
    const arr: number[] = [];
    for (let t = intervalA; t <= maxTime; t += intervalA) arr.push(t);
    return arr;
  }, [intervalA, maxTime]);

  const hitsB = useMemo(() => {
    const arr: number[] = [];
    for (let t = intervalB; t <= maxTime; t += intervalB) arr.push(t);
    return arr;
  }, [intervalB, maxTime]);

  const meetings = useMemo(() => {
    const arr: number[] = [];
    for (let t = lcmVal; t <= maxTime; t += lcmVal) arr.push(t);
    return arr;
  }, [lcmVal, maxTime]);

  // SVG sizing for EBOB floor
  const maxDrawW = 460;
  const maxDrawH = 260;
  const scale = Math.min(maxDrawW / width, maxDrawH / height);
  const drawW = width * scale;
  const drawH = height * scale;
  const offsetX = (520 - drawW) / 2;
  const offsetY = (300 - drawH) / 2;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="8. Sınıf · 1. Ünite (Çarpanlar ve Katlar)"
        title="EBOB–EKOK Canlı Animasyonu"
        description="Zil ve araçların zaman çizelgesinde eş zamanlı buluşmasını (EKOK) izle, dikdörtgen zemini en büyük eş kare fayanslarla canlı kaplayarak (EBOB) mantığını keşfet."
        accentClass="text-indigo-700 dark:text-indigo-400"
        lessonRoute={{ name: 'factors' }}
        lessonLabel="EBOB–EKOK Konu"
        icon={Layers}
      />

      <LabTabBar
        ariaLabel="EBOB EKOK sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'ekok', label: 'EKOK · Buluşma Çizelgesi' },
          { key: 'ebob', label: 'EBOB · Fayans Döşeme' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'ekok' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Timer className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>Zaman:</span>
                <span className="font-mono tabular-nums text-indigo-700 dark:text-indigo-300">
                  {time.toFixed(1)} dk
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (time >= maxTime) setTime(0);
                    setPlayingEkok((p) => !p);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  {playingEkok ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {playingEkok ? 'Durdur' : 'Oynat'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlayingEkok(false);
                    setTime(lcmVal);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  İlk Buluşmaya Git
                </button>
                <button
                  type="button"
                  onClick={() => resetEkok()}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  aria-label="Sıfırla"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 640 245" className="w-full min-w-[480px]" role="img" aria-label="EKOK zaman çizelgesi">
                <rect x="0" y="0" width="640" height="245" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

                {/* Meeting vertical guides */}
                {meetings.map((m) => {
                  const mx = 68 + (m / maxTime) * 540;
                  const reached = time >= m;
                  return (
                    <g key={m}>
                      <line
                        x1={mx}
                        y1={36}
                        x2={mx}
                        y2={198}
                        className={reached ? 'stroke-emerald-500' : 'stroke-slate-200 dark:stroke-slate-800'}
                        strokeWidth={reached ? 2.5 : 1.5}
                        strokeDasharray={reached ? undefined : '4 4'}
                      />
                      <text
                        x={mx}
                        y={220}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        className={reached ? 'fill-emerald-700 dark:fill-emerald-400' : 'fill-slate-400 dark:fill-slate-600'}
                      >
                        {m} dk
                      </text>
                      {reached && (
                        <g>
                          <rect x={mx - 26} y={12} width="52" height="19" rx="5" className="fill-emerald-600" />
                          <text x={mx} y={25} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                            BULUŞMA
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Track A */}
                <text x="16" y="82" fontSize="12" fontWeight="700" className="fill-sky-700 dark:fill-sky-400">
                  Zil A
                </text>
                <text x="16" y="96" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
                  her {intervalA} dk
                </text>
                <line x1="68" y1="86" x2="608" y2="86" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="4" strokeLinecap="round" />
                <line
                  x1="68"
                  y1="86"
                  x2={68 + (time / maxTime) * 540}
                  y2="86"
                  className="stroke-sky-500"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {hitsA.map((t) => {
                  const cx = 68 + (t / maxTime) * 540;
                  const active = time >= t;
                  const isMeet = t % lcmVal === 0;
                  return (
                    <circle
                      key={`a-${t}`}
                      cx={cx}
                      cy="86"
                      r={isMeet ? 7 : 5}
                      className={
                        active
                          ? isMeet
                            ? 'fill-emerald-500 stroke-white dark:stroke-slate-900'
                            : 'fill-sky-500 stroke-white dark:stroke-slate-900'
                          : 'fill-slate-200 dark:fill-slate-700'
                      }
                      strokeWidth="2"
                    />
                  );
                })}

                {/* Track B */}
                <text x="16" y="152" fontSize="12" fontWeight="700" className="fill-amber-700 dark:fill-amber-400">
                  Zil B
                </text>
                <text x="16" y="166" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
                  her {intervalB} dk
                </text>
                <line x1="68" y1="156" x2="608" y2="156" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="4" strokeLinecap="round" />
                <line
                  x1="68"
                  y1="156"
                  x2={68 + (time / maxTime) * 540}
                  y2="156"
                  className="stroke-amber-500"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {hitsB.map((t) => {
                  const cx = 68 + (t / maxTime) * 540;
                  const active = time >= t;
                  const isMeet = t % lcmVal === 0;
                  return (
                    <circle
                      key={`b-${t}`}
                      cx={cx}
                      cy="156"
                      r={isMeet ? 7 : 5}
                      className={
                        active
                          ? isMeet
                            ? 'fill-emerald-500 stroke-white dark:stroke-slate-900'
                            : 'fill-amber-500 stroke-white dark:stroke-slate-900'
                          : 'fill-slate-200 dark:fill-slate-700'
                      }
                      strokeWidth="2"
                    />
                  );
                })}

                {/* Sweeping playhead */}
                <line
                  x1={68 + (time / maxTime) * 540}
                  y1={42}
                  x2={68 + (time / maxTime) * 540}
                  y2={196}
                  className="stroke-indigo-600 dark:stroke-indigo-400"
                  strokeWidth="2"
                />
                <circle cx={68 + (time / maxTime) * 540} cy="86" r="6" className="fill-indigo-600 dark:fill-indigo-400" />
                <circle cx={68 + (time / maxTime) * 540} cy="156" r="6" className="fill-indigo-600 dark:fill-indigo-400" />
              </svg>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Zamanı elle kaydır</span>
                <span className="font-mono tabular-nums">0 – {maxTime} dk</span>
              </div>
              <input
                type="range"
                min={0}
                max={maxTime}
                step={0.5}
                value={time}
                onChange={(e) => {
                  setPlayingEkok(false);
                  setTime(Number(e.target.value));
                }}
                aria-label="Zaman çizelgesi sürgüsü"
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>
          </section>

          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Aralık Kontrolleri
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Zil A aralığı</span>
                  <span className="font-mono font-bold tabular-nums">{intervalA} dk</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={20}
                  value={intervalA}
                  onChange={(e) => resetEkok(Number(e.target.value), intervalB)}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Zil B aralığı</span>
                  <span className="font-mono font-bold tabular-nums">{intervalB} dk</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={20}
                  value={intervalB}
                  onChange={(e) => resetEkok(intervalA, Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3 dark:border-slate-800">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">EKOK({intervalA}, {intervalB})</span>
                <span className="font-mono text-lg font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {lcmVal} dk
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>EBOB({intervalA}, {intervalB})</span>
                <span className="font-mono font-semibold tabular-nums">{gcdEkokVal}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                İlk ortak kat <strong className="text-slate-900 dark:text-slate-100">{lcmVal}. dakikada</strong> gerçekleşir.
                A bu sürede <strong className="tabular-nums">{lcmVal / intervalA}</strong> kez, B ise{' '}
                <strong className="tabular-nums">{lcmVal / intervalB}</strong> kez çalar.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Hızlı Örnekler</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  [4, 6],
                  [6, 8],
                  [5, 7],
                  [9, 12],
                  [10, 15],
                ].map(([a, b]) => (
                  <button
                    key={`${a}-${b}`}
                    type="button"
                    onClick={() => resetEkok(a, b)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {a} & {b}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {tab === 'ebob' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Yerleşen Fayans:{' '}
                <span className="font-mono tabular-nums text-indigo-700 dark:text-indigo-300">
                  {placedCount} / {totalTiles}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (placedCount >= totalTiles) setPlacedCount(0);
                    setPlayingEbob((p) => !p);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  {playingEbob ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {playingEbob ? 'Durdur' : 'Döşemeyi Başlat'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlayingEbob(false);
                    setPlacedCount(totalTiles);
                  }}
                  className="inline-flex h-9 items-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Hepsini Doldur
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlayingEbob(false);
                    setPlacedCount(0);
                  }}
                  aria-label="Sıfırla"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-2.5 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 520 310" className="w-full min-w-[400px]" role="img" aria-label="EBOB kare fayans döşeme">
                <rect x="0" y="0" width="520" height="310" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

                <rect
                  x={offsetX}
                  y={offsetY}
                  width={drawW}
                  height={drawH}
                  className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth="2"
                />

                {Array.from({ length: totalTiles }).map((_, i) => {
                  const r = Math.floor(i / cols);
                  const c = i % cols;
                  const placed = i < placedCount;
                  const tx = offsetX + c * activeTile * scale;
                  const ty = offsetY + r * activeTile * scale;
                  const ts = activeTile * scale;
                  return (
                    <g
                      key={i}
                      style={{
                        opacity: placed ? 1 : 0.14,
                        transition: 'opacity 180ms ease',
                      }}
                    >
                      <rect
                        x={tx + 1}
                        y={ty + 1}
                        width={Math.max(1, ts - 2)}
                        height={Math.max(1, ts - 2)}
                        rx={3}
                        className={
                          (r + c) % 2 === 0
                            ? 'fill-indigo-500/85 dark:fill-indigo-500/75'
                            : 'fill-sky-500/80 dark:fill-sky-500/70'
                        }
                      />
                      {placed && ts >= 32 && (
                        <text
                          x={tx + ts / 2}
                          y={ty + ts / 2 + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="#fff"
                        >
                          {activeTile}×{activeTile}
                        </text>
                      )}
                    </g>
                  );
                })}

                <text
                  x={offsetX + drawW / 2}
                  y={offsetY + drawH + 18}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  className="fill-slate-700 dark:fill-slate-300"
                >
                  Genişlik: {width} m
                </text>
                <text
                  x={offsetX - 10}
                  y={offsetY + drawH / 2}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  transform={`rotate(-90 ${offsetX - 10} ${offsetY + drawH / 2})`}
                  className="fill-slate-700 dark:fill-slate-300"
                >
                  Yükseklik: {height} m
                </text>
              </svg>
            </div>
          </section>

          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Zemin ve Fayans Seçimi
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Genişlik</span>
                  <span className="font-mono font-bold tabular-nums">{width} m</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={36}
                  step={2}
                  value={width}
                  onChange={(e) => resetEbob(Number(e.target.value), height)}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Yükseklik</span>
                  <span className="font-mono font-bold tabular-nums">{height} m</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={24}
                  step={2}
                  value={height}
                  onChange={(e) => resetEbob(width, Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Ortak Bölen Fayans Boyutları
              </p>
              <div className="flex flex-wrap gap-1.5">
                {commonDivisors.map((d) => {
                  const selected = d === activeTile;
                  const isMax = d === ebobVal;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setPlayingEbob(false);
                        setTileSizeOverride(d);
                        setPlacedCount(0);
                      }}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-mono font-semibold cursor-pointer ${
                        selected
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {d}×{d}{isMax ? ' (EBOB)' : ''}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <div className="flex justify-between text-sm">
                <span>En Büyük Fayans (EBOB)</span>
                <span className="font-mono font-extrabold tabular-nums text-indigo-700 dark:text-indigo-400">
                  {ebobVal} × {ebobVal} m
                </span>
              </div>
              <div className="flex justify-between">
                <span>Seçili fayansla gereken adet</span>
                <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {totalTiles} adet ({cols} × {rows})
                </span>
              </div>
              <p className="leading-relaxed">
                Fayans büyüdükçe gereken adet azalır. En az fayans için kenar uzunluğu{' '}
                <strong className="text-slate-900 dark:text-slate-100">EBOB({width}, {height}) = {ebobVal} m</strong> seçilir.
              </p>
            </div>
          </aside>
        </div>
      )}

      {tab === 'quiz' && <LabQuizPanel items={QUIZ_ITEMS} title="EBOB–EKOK Testi" />}
    </div>
  );
}
