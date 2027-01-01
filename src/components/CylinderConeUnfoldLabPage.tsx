import React, { useEffect, useState } from 'react';
import { Box, Pause, Play, RefreshCw } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface CylinderConeUnfoldLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'cylinder' | 'cone' | 'quiz';

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'cc-1',
    question: 'Bir dik dairesel silindir açıldığında yanal yüzeyi hangi geometrik şekil olur?',
    options: ['Üçgen', 'Dikdörtgen', 'Daire dilimi', 'Yamuk'],
    correctIndex: 1,
    explanation: 'Silindirin yanal yüzeyi açıldığında uzun kenarı taban çevresi (2πr), diğer kenarı yükseklik (h) olan bir dikdörtgen oluşturur.',
  },
  {
    id: 'cc-2',
    question: 'Taban yarıçapı r = 4 cm ve yüksekliği h = 10 cm olan silindirin yanal alanı kaç cm²’dir? (π = 3 alınız.)',
    options: ['120 cm²', '180 cm²', '240 cm²', '300 cm²'],
    correctIndex: 2,
    explanation: 'Yanal alan = 2 · π · r · h = 2 × 3 × 4 × 10 = 240 cm² bulunur.',
  },
  {
    id: 'cc-3',
    question: 'Taban yarıçapı r = 3 cm ve ana doğrusu l = 12 cm olan bir dik koninin yanal açınımındaki merkez açı (α) kaç derecedir?',
    options: ['60°', '90°', '120°', '180°'],
    correctIndex: 1,
    explanation: 'r / l = α / 360 → 3 / 12 = α / 360 → α = 90° bulunur.',
  },
  {
    id: 'cc-4',
    question: 'Silindirin açınımındaki dikdörtgenin yatay kenarı neye eşittir?',
    options: ['Taban çapına (2r)', 'Taban çevresine (2πr)', 'Taban alanına (πr²)', 'Yüksekliğe (h)'],
    correctIndex: 1,
    explanation: 'Dikdörtgenin taban dairesini tam sarması için uzunluğunun taban çevresine (2πr) eşit olması gerekir.',
  },
  {
    id: 'cc-5',
    question: 'Bir dik konide taban yarıçapı (r), yükseklik (h) ve ana doğru (l) arasında hangi bağıntı vardır?',
    options: ['r + h = l', 'r² + h² = l²', 'r² + l² = h²', '2r = l'],
    correctIndex: 1,
    explanation: 'Koninin kesiti bir dik üçgen oluşturduğu için Pisagor bağıntısı r² + h² = l² geçerlidir.',
  },
];

export default function CylinderConeUnfoldLabPage({ onNavigate }: CylinderConeUnfoldLabPageProps) {
  const [tab, setTab] = useState<TabKey>('cylinder');
  const [unfold, setUnfold] = useState(0); // 0 = closed 3D, 1 = flat 2D net
  const [playing, setPlaying] = useState(false);
  const [radius, setRadius] = useState(3);
  const [height, setHeight] = useState(6);
  const [piMode, setPiMode] = useState<'3' | 'exact'>('3');

  const piVal = piMode === '3' ? 3 : Math.PI;
  const piStr = piMode === '3' ? '3' : 'π';

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setUnfold((prev) => {
        if (prev >= 1) {
          setPlaying(false);
          return 1;
        }
        return Number(Math.min(1, prev + 0.025).toFixed(3));
      });
    }, 35);
    return () => window.clearInterval(id);
  }, [playing]);

  const slant = Math.sqrt(radius * radius + height * height);
  const centralAngleDeg = Math.min(350, (radius / slant) * 360);

  // Cylinder metrics
  const cylCircumference = 2 * piVal * radius;
  const cylBaseArea = piVal * radius * radius;
  const cylLateralArea = cylCircumference * height;
  const cylTotalArea = cylLateralArea + 2 * cylBaseArea;
  const cylVolume = cylBaseArea * height;

  // Cone metrics
  const coneLateralArea = piVal * radius * slant;
  const coneTotalArea = coneLateralArea + cylBaseArea;
  const coneVolume = (cylBaseArea * height) / 3;

  // Cylinder SVG interpolation
  const cylRx = 42 + radius * 7;
  const cylH = 60 + height * 16;
  const flatW = Math.min(360, cylRx * 2 * Math.PI * 0.65);
  const curW = cylRx * 2 * (1 - unfold) + flatW * unfold;
  const curCapRy = (cylRx * 0.32) * (1 - unfold) + cylRx * 0.62 * unfold;
  const curCapRx = cylRx * (1 - unfold) + cylRx * 0.62 * unfold;
  const capOffsetTop = 10 * (1 - unfold) + curCapRy * unfold;

  // Cone SVG interpolation (sector path for unfolded lateral surface)
  const sectorR = Math.min(155, 78 + slant * 8);
  const curSweepDeg = Math.max(28, 36 * (1 - unfold) + centralAngleDeg * unfold);
  const sweepRad = (curSweepDeg * Math.PI) / 180;
  const startRad = -Math.PI / 2 - sweepRad / 2;
  const endRad = -Math.PI / 2 + sweepRad / 2;
  const sx1 = 260 + sectorR * Math.cos(startRad);
  const sy1 = 150 + sectorR * Math.sin(startRad);
  const sx2 = 260 + sectorR * Math.cos(endRad);
  const sy2 = 150 + sectorR * Math.sin(endRad);
  const largeArc = curSweepDeg > 180 ? 1 : 0;
  const coneCenterY = 58 * (1 - unfold) + 46 * unfold;
  const sectorOriginY = coneCenterY;
  const psx1 = 260 + sectorR * Math.cos(Math.PI / 2 - sweepRad / 2);
  const psy1 = sectorOriginY + sectorR * Math.sin(Math.PI / 2 - sweepRad / 2);
  const psx2 = 260 + sectorR * Math.cos(Math.PI / 2 + sweepRad / 2);
  const psy2 = sectorOriginY + sectorR * Math.sin(Math.PI / 2 + sweepRad / 2);
  void sx1;
  void sy1;
  void sx2;
  void sy2;

  const baseR2D = Math.min(52, 24 + radius * 5);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="8. Sınıf · 8. Ünite (Geometrik Cisimler)"
        title="Silindir ve Koni Açınım Animasyonu"
        description="Açma sürgüsüyle 3 boyutlu silindir ve koniyi düzleme aç; taban çevresinin yanal alan dikdörtgenine ve koni merkez açısına nasıl dönüştüğünü canlı izle."
        accentClass="text-violet-700 dark:text-violet-400"
        lessonRoute={{ name: 'transformation-solid-geometry' }}
        lessonLabel="Geometrik Cisimler Konu"
        icon={Box}
      />

      <LabTabBar
        ariaLabel="Silindir ve Koni sekmeleri"
        activeTab={tab}
        onChange={(next) => {
          setTab(next);
          setPlaying(false);
        }}
        tabs={[
          { key: 'cylinder', label: 'Silindir Açınımı' },
          { key: 'cone', label: 'Koni Açınımı' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab !== 'quiz' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Açılma Oranı:{' '}
                <span className="font-mono tabular-nums text-violet-700 dark:text-violet-400">
                  %{Math.round(unfold * 100)}
                </span>
                <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                  ({unfold === 0 ? 'Kapalı Cisim' : unfold === 1 ? 'Açık Şekil' : 'Açılıyor…'})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (unfold >= 1) setUnfold(0);
                    setPlaying((p) => !p);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {playing ? 'Durdur' : unfold >= 1 ? 'Tekrar Aç' : 'Açınımı Oynat'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setUnfold(unfold < 0.5 ? 1 : 0);
                  }}
                  className="inline-flex h-9 items-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {unfold < 0.5 ? 'Tam Aç' : 'Kapat'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setUnfold(0);
                  }}
                  aria-label="Sıfırla"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-2.5 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              {tab === 'cylinder' ? (
                <svg viewBox="0 0 520 340" className="w-full min-w-[400px]" role="img" aria-label="Silindir açınım animasyonu">
                  <rect x="0" y="0" width="520" height="340" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

                  {/* Lateral surface transitioning from curved cylinder body to rectangle */}
                  <rect
                    x={260 - curW / 2}
                    y={170 - cylH / 2}
                    width={curW}
                    height={cylH}
                    rx={10 * (1 - unfold)}
                    className="fill-sky-500/80 stroke-sky-700 dark:stroke-sky-300"
                    strokeWidth="2"
                  />

                  {/* Subtle shading curve only when closed */}
                  {unfold < 0.8 && (
                    <rect
                      x={260 - curW / 2 + curW * 0.14}
                      y={170 - cylH / 2 + 2}
                      width={curW * 0.22}
                      height={cylH - 4}
                      fill="#fff"
                      opacity={0.2 * (1 - unfold)}
                    />
                  )}

                  {/* Top cap */}
                  <ellipse
                    cx="260"
                    cy={170 - cylH / 2 - capOffsetTop + 10 * (1 - unfold)}
                    rx={curCapRx}
                    ry={curCapRy}
                    className="fill-amber-400/90 stroke-amber-700 dark:stroke-amber-300"
                    strokeWidth="2"
                  />

                  {/* Bottom cap */}
                  <ellipse
                    cx="260"
                    cy={170 + cylH / 2 + capOffsetTop - 10 * (1 - unfold)}
                    rx={curCapRx}
                    ry={curCapRy}
                    className="fill-amber-400/90 stroke-amber-700 dark:stroke-amber-300"
                    strokeWidth="2"
                  />

                  {/* Labels */}
                  <text
                    x="260"
                    y={170 + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#fff"
                  >
                    {unfold > 0.6
                      ? `Taban Çevresi = 2${piStr}r = ${cylCircumference.toFixed(1)}`
                      : `Yanal Yüzey`}
                  </text>
                  <text
                    x={260 + curW / 2 + 12}
                    y="174"
                    fontSize="11.5"
                    fontWeight="700"
                    className="fill-slate-700 dark:fill-slate-300"
                  >
                    h = {height}
                  </text>
                  <text
                    x="260"
                    y="326"
                    textAnchor="middle"
                    fontSize="11"
                    className="fill-slate-500 dark:fill-slate-400"
                  >
                    Taban yarıçapı r = {radius} br · Yükseklik h = {height} br
                  </text>
                </svg>
              ) : (
                <svg viewBox="0 0 520 340" className="w-full min-w-[400px]" role="img" aria-label="Koni açınım animasyonu">
                  <rect x="0" y="0" width="520" height="340" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

                  {/* Lateral sector unfolding */}
                  <path
                    d={`M 260 ${sectorOriginY} L ${psx2} ${psy2} A ${sectorR} ${sectorR} 0 ${largeArc} 0 ${psx1} ${psy1} Z`}
                    className="fill-violet-500/80 stroke-violet-700 dark:stroke-violet-300"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  {/* Central angle arc indicator when opening */}
                  {unfold > 0.25 && (
                    <g>
                      <path
                        d={`M ${260 + 28 * Math.cos(Math.PI / 2 + sweepRad / 2)} ${sectorOriginY + 28 * Math.sin(Math.PI / 2 + sweepRad / 2)} A 28 28 0 ${largeArc} 0 ${260 + 28 * Math.cos(Math.PI / 2 - sweepRad / 2)} ${sectorOriginY + 28 * Math.sin(Math.PI / 2 - sweepRad / 2)}`}
                        fill="none"
                        stroke="#fef08a"
                        strokeWidth="2.5"
                      />
                      <text
                        x="260"
                        y={sectorOriginY + 46}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="800"
                        fill="#fff"
                      >
                        α = {Math.round(centralAngleDeg)}°
                      </text>
                    </g>
                  )}

                  {/* Base circle detaching downward */}
                  <ellipse
                    cx="260"
                    cy={sectorOriginY + sectorR + (baseR2D * 0.95 + 12) * unfold - 8 * (1 - unfold)}
                    rx={baseR2D}
                    ry={baseR2D * (0.28 * (1 - unfold) + 1 * unfold)}
                    className="fill-amber-400/90 stroke-amber-700 dark:stroke-amber-300"
                    strokeWidth="2"
                  />

                  <text
                    x="260"
                    y="326"
                    textAnchor="middle"
                    fontSize="11"
                    className="fill-slate-600 dark:fill-slate-400"
                  >
                    r = {radius} br · h = {height} br · Ana doğru l = √(r² + h²) ≈ {slant.toFixed(2)} br
                  </text>
                </svg>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Açma / Kapatma Sürgüsü</span>
                <span className="font-mono tabular-nums">Kapalı → Açık</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={unfold}
                onChange={(e) => {
                  setPlaying(false);
                  setUnfold(Number(e.target.value));
                }}
                className="w-full accent-violet-600 cursor-pointer"
              />
            </div>
          </section>

          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Boyutlar</h2>
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setPiMode('3')}
                  className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${piMode === '3' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100' : 'text-slate-500'}`}
                >
                  π = 3
                </button>
                <button
                  type="button"
                  onClick={() => setPiMode('exact')}
                  className={`rounded-md px-2 py-1 font-semibold cursor-pointer ${piMode === 'exact' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100' : 'text-slate-500'}`}
                >
                  π = 3,14
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Taban yarıçapı (r)</span>
                  <span className="font-mono font-bold tabular-nums">{radius} br</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Yükseklik (h)</span>
                  <span className="font-mono font-bold tabular-nums">{height} br</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={9}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs dark:border-slate-800">
              {tab === 'cylinder' ? (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Taban Çevresi (2πr)</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{cylCircumference.toFixed(1)} br</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Taban Alanı (πr²)</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{cylBaseArea.toFixed(1)} br²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Yanal Alan (2πr·h)</span>
                    <span className="font-mono font-bold tabular-nums text-sky-700 dark:text-sky-400">{cylLateralArea.toFixed(1)} br²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Toplam Yüzey Alanı</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{cylTotalArea.toFixed(1)} br²</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Hacim (πr²·h)</span>
                    <span className="font-mono text-sm font-extrabold tabular-nums text-violet-700 dark:text-violet-400">{cylVolume.toFixed(1)} br³</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Ana Doğru (l)</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{slant.toFixed(2)} br</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Merkez Açı (r/l · 360°)</span>
                    <span className="font-mono font-bold tabular-nums text-violet-700 dark:text-violet-400">{centralAngleDeg.toFixed(1)}°</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Yanal Alan (πrl)</span>
                    <span className="font-mono font-bold tabular-nums text-sky-700 dark:text-sky-400">{coneLateralArea.toFixed(1)} br²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Toplam Yüzey Alanı</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{coneTotalArea.toFixed(1)} br²</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Hacim (⅓πr²·h)</span>
                    <span className="font-mono text-sm font-extrabold tabular-nums text-violet-700 dark:text-violet-400">{coneVolume.toFixed(1)} br³</span>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Silindir ve Koni Testi" />
      )}
    </div>
  );
}
