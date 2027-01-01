import React, { useEffect, useState } from 'react';
import { Droplets, Pause, Play, RefreshCw, Triangle } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface PythagorasWaterLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'proof' | 'quiz';

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'py-1',
    question: 'Dik kenarları 6 cm ve 8 cm olan bir dik üçgenin hipotenüs uzunluğu kaç santimetredir?',
    options: ['9 cm', '10 cm', '12 cm', '14 cm'],
    correctIndex: 1,
    explanation: '6² + 8² = 36 + 64 = 100 olduğundan hipotenüs c = √100 = 10 cm bulunur.',
  },
  {
    id: 'py-2',
    question: 'Bir dik üçgende hipotenüs 13 cm ve dik kenarlardan biri 5 cm ise diğer dik kenar kaç cm’dir?',
    options: ['8 cm', '10 cm', '12 cm', '14 cm'],
    correctIndex: 2,
    explanation: '13² − 5² = 169 − 25 = 144 olduğundan diğer dik kenar √144 = 12 cm’dir.',
  },
  {
    id: 'py-3',
    question: 'Aşağıdaki kenar üçlülerinden hangisi bir dik üçgen oluşturur?',
    options: ['4, 5, 6', '5, 12, 13', '6, 7, 10', '7, 8, 12'],
    correctIndex: 1,
    explanation: '5² + 12² = 25 + 144 = 169 = 13² eşitliğini sağlar.',
  },
  {
    id: 'py-4',
    question: 'Dik kenarları a ve b olan karelerin alanları toplamı 81 birim² ise hipotenüs üzerindeki karenin alanı ve hipotenüs uzunluğu nedir?',
    options: ['Alan 81, hipotenüs 9', 'Alan 9, hipotenüs 3', 'Alan 162, hipotenüs 9√2', 'Alan 81, hipotenüs 18'],
    correctIndex: 0,
    explanation: 'Pisagor bağıntısına göre a² + b² = c² olduğundan c² = 81 ve c = √81 = 9 birimdir.',
  },
  {
    id: 'py-5',
    question: 'İkizkenar dik üçgenin dik kenarları 4 cm ise hipotenüs uzunluğu kaç cm’dir?',
    options: ['4√2 cm', '6 cm', '8 cm', '4√3 cm'],
    correctIndex: 0,
    explanation: '4² + 4² = 32 → c = √32 = 4√2 cm bulunur.',
  },
];

export default function PythagorasWaterLabPage({ onNavigate }: PythagorasWaterLabPageProps) {
  const [tab, setTab] = useState<TabKey>('proof');
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [pourProgress, setPourProgress] = useState(0); // 0 = water in a^2 & b^2, 1 = water in c^2
  const [pouring, setPouring] = useState(false);

  const cSq = a * a + b * b;
  const c = Math.sqrt(cSq);
  const isIntC = Number.isInteger(c);

  useEffect(() => {
    if (!pouring) return;
    const id = window.setInterval(() => {
      setPourProgress((prev) => {
        if (prev >= 1) {
          setPouring(false);
          return 1;
        }
        return Number(Math.min(1, prev + 0.025).toFixed(3));
      });
    }, 40);
    return () => window.clearInterval(id);
  }, [pouring]);

  // Triangle geometry scaled cleanly inside 560x380 viewBox
  const scale = Math.min(120 / Math.max(a, b), 22);
  const ax = 215;
  const ay = 225;
  const bx = ax + b * scale;
  const by = ay;
  const cx = ax;
  const cy = ay - a * scale;

  // Outward vector for hypotenuse square (from (bx,by) to (cx,cy))
  const dx = cx - bx; // -b*scale
  const dy = cy - by; // -a*scale
  // Rotate outward (top-right normal): (-dy, dx) = (a*scale, -b*scale)
  const nx = -dy;
  const ny = dx;

  const h1x = bx + nx;
  const h1y = by + ny;
  const h2x = cx + nx;
  const h2y = cy + ny;

  // Water fill clipping levels
  const aWaterH = a * scale * (1 - pourProgress);
  const bWaterH = b * scale * (1 - pourProgress);

  // Hypotenuse square partial fill polygon interpolating along normal
  const pBx = bx + nx * pourProgress;
  const pBy = by + ny * pourProgress;
  const pCx = cx + nx * pourProgress;
  const pCy = cy + ny * pourProgress;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="8. Sınıf · 7. Ünite (Üçgenler, Eşlik ve Benzerlik)"
        title="Pisagor Teoremi · Alan ve Sıvı İspatı"
        description="Dik kenarlardaki karelerin sıvısını hipotenüs karesine canlı aktar; a² + b² = c² eşitliğinin her dik üçgende nasıl tam dolduğunu gözlemle."
        accentClass="text-cyan-700 dark:text-cyan-400"
        lessonRoute={{ name: 'triangles-similarity' }}
        lessonLabel="Üçgenler Konu"
        icon={Triangle}
      />

      <LabTabBar
        ariaLabel="Pisagor sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'proof', label: 'Canlı Sıvı İspatı' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'proof' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Droplets className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>Aktarım:</span>
                <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                  %{Math.round(pourProgress * 100)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (pourProgress >= 1) setPourProgress(0);
                    setPouring((p) => !p);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  {pouring ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {pouring ? 'Durdur' : pourProgress >= 1 ? 'Tekrar Dök' : 'Sıvıyı Aktar'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPouring(false);
                    setPourProgress(0);
                  }}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-2.5 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  aria-label="Sıfırla"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 560 390" className="w-full min-w-[440px]" role="img" aria-label="Pisagor teoremi su ispatı">
                <rect x="0" y="0" width="560" height="390" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

                {/* Square on a (left) */}
                <rect
                  x={ax - a * scale}
                  y={cy}
                  width={a * scale}
                  height={a * scale}
                  className="fill-white dark:fill-slate-900 stroke-sky-600/70"
                  strokeWidth="2"
                />
                <rect
                  x={ax - a * scale}
                  y={ay - aWaterH}
                  width={a * scale}
                  height={aWaterH}
                  className="fill-sky-500/75"
                />
                <text
                  x={ax - (a * scale) / 2}
                  y={cy + (a * scale) / 2 - 3}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  a² = {a * a}
                </text>
                <text
                  x={ax - (a * scale) / 2}
                  y={cy + (a * scale) / 2 + 12}
                  textAnchor="middle"
                  fontSize="10"
                  className="fill-slate-600 dark:fill-slate-300"
                >
                  a = {a}
                </text>

                {/* Square on b (bottom) */}
                <rect
                  x={ax}
                  y={ay}
                  width={b * scale}
                  height={b * scale}
                  className="fill-white dark:fill-slate-900 stroke-amber-500/80"
                  strokeWidth="2"
                />
                <rect
                  x={ax}
                  y={ay + (b * scale - bWaterH)}
                  width={b * scale}
                  height={bWaterH}
                  className="fill-amber-500/75"
                />
                <text
                  x={ax + (b * scale) / 2}
                  y={ay + (b * scale) / 2 - 3}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  b² = {b * b}
                </text>
                <text
                  x={ax + (b * scale) / 2}
                  y={ay + (b * scale) / 2 + 12}
                  textAnchor="middle"
                  fontSize="10"
                  className="fill-slate-600 dark:fill-slate-300"
                >
                  b = {b}
                </text>

                {/* Square on c (hypotenuse) */}
                <polygon
                  points={`${bx},${by} ${cx},${cy} ${h2x},${h2y} ${h1x},${h1y}`}
                  className="fill-white dark:fill-slate-900 stroke-emerald-600/80"
                  strokeWidth="2"
                />
                {/* Filled portion in c^2 */}
                {pourProgress > 0 && (
                  <polygon
                    points={`${bx},${by} ${cx},${cy} ${pCx},${pCy} ${pBx},${pBy}`}
                    className="fill-emerald-500/75"
                  />
                )}
                <text
                  x={(bx + cx + h1x + h2x) / 4}
                  y={(by + cy + h1y + h2y) / 4 - 4}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="800"
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  c² = {cSq}
                </text>
                <text
                  x={(bx + cx + h1x + h2x) / 4}
                  y={(by + cy + h1y + h2y) / 4 + 12}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  className="fill-slate-700 dark:fill-slate-200"
                >
                  c = {isIntC ? c : c.toFixed(2)}
                </text>

                {/* Right triangle */}
                <polygon
                  points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
                  className="fill-slate-200/80 dark:fill-slate-800 stroke-slate-900 dark:stroke-slate-100"
                  strokeWidth="2.5"
                />
                {/* Right angle symbol */}
                <path
                  d={`M ${ax + 12} ${ay} V ${ay - 12} H ${ax}`}
                  fill="none"
                  className="stroke-slate-800 dark:stroke-slate-200"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Sıvı aktarımını elle kontrol et</span>
                <span className="font-mono tabular-nums">
                  c² doluluk: {Math.round(cSq * pourProgress)} / {cSq} br²
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={pourProgress}
                onChange={(e) => {
                  setPouring(false);
                  setPourProgress(Number(e.target.value));
                }}
                aria-label="Sıvı aktarım sürgüsü"
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </section>

          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Dik Kenar Ayarları</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>a dik kenarı</span>
                  <span className="font-mono font-bold tabular-nums">{a} br</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={a}
                  onChange={(e) => {
                    setPouring(false);
                    setA(Number(e.target.value));
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>b dik kenarı</span>
                  <span className="font-mono font-bold tabular-nums">{b} br</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={b}
                  onChange={(e) => {
                    setPouring(false);
                    setB(Number(e.target.value));
                  }}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-sm dark:border-slate-800">
              <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                a² + b² = {a * a} + {b * b} ={' '}
                <strong className="text-emerald-700 dark:text-emerald-400">{cSq}</strong>
              </div>
              <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                c = √{cSq} ={' '}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {isIntC ? `${c} br (Özel Üçgen!)` : `≈ ${c.toFixed(2)} br`}
                </strong>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Özel Dik Üçgenler</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  [3, 4],
                  [6, 8],
                  [5, 6],
                  [4, 4],
                ].map(([na, nb]) => (
                  <button
                    key={`${na}-${nb}`}
                    type="button"
                    onClick={() => {
                      setPouring(false);
                      setPourProgress(0);
                      setA(na);
                      setB(nb);
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {na}-{nb}-{Number.isInteger(Math.sqrt(na * na + nb * nb)) ? Math.sqrt(na * na + nb * nb) : `√${na * na + nb * nb}`}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Pisagor Teoremi Testi" />
      )}
    </div>
  );
}
