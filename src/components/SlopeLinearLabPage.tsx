import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface SlopeLinearLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'graph' | 'ramp' | 'quiz';

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'sl-1',
    question: 'y = 3x − 6 doğrusunun eğimi (m) ve y eksenini kestiği nokta hangisidir?',
    options: ['m = −6, (0, 3)', 'm = 3, (0, −6)', 'm = 3, (0, 6)', 'm = 2, (0, −6)'],
    correctIndex: 1,
    explanation: 'y = mx + n biçiminde x’in katsayısı eğim (m = 3), sabit terim y-kesişimidir (0, −6).',
  },
  {
    id: 'sl-2',
    question: 'Dikey yüksekliği 3 m, yatay uzunluğu 12 m olan bir rampanın eğimi yüzde kaçtır?',
    options: ['%20', '%25', '%30', '%40'],
    correctIndex: 1,
    explanation: 'Eğim = dikey / yatay = 3 / 12 = 1 / 4 = %25 bulunur.',
  },
  {
    id: 'sl-3',
    question: 'Sağa doğru aşağı inen (azalan) bir doğrunun eğimi için hangisi doğrudur?',
    options: ['Pozitiftir', 'Negatiftir', 'Sıfırdır', 'Tanımsızdır'],
    correctIndex: 1,
    explanation: 'x arttıkça y azalıyorsa eğim (m) negatiftir.',
  },
  {
    id: 'sl-4',
    question: '2x + 4y = 8 doğrusunun eğimi kaçtır?',
    options: ['−2', '−0,5', '0,5', '2'],
    correctIndex: 1,
    explanation: '4y = −2x + 8 → y = −0,5x + 2 olduğundan eğim m = −0,5’tir.',
  },
  {
    id: 'sl-5',
    question: 'y = 5 yatay doğrusunun eğimi kaçtır?',
    options: ['0', '1', '5', 'Tanımsız'],
    correctIndex: 0,
    explanation: 'Dikey değişim 0 olduğundan yatay doğruların eğimi 0’dır.',
  },
];

export default function SlopeLinearLabPage({ onNavigate }: SlopeLinearLabPageProps) {
  const [tab, setTab] = useState<TabKey>('graph');
  const [m, setM] = useState(1);
  const [n, setN] = useState(1);

  // Ramp tab state
  const [rise, setRise] = useState(3);
  const [run, setRun] = useState(6);

  // Coordinate mapping (-6..6) inside 420x420 SVG
  const cx = 210;
  const cy = 210;
  const step = 30;
  const toX = (x: number) => cx + x * step;
  const toY = (y: number) => cy - y * step;

  const x1 = -7;
  const x2 = 7;
  const y1 = m * x1 + n;
  const y2 = m * x2 + n;

  const xIntercept = m !== 0 ? -n / m : null;
  const rampPct = (rise / run) * 100;
  const rampAngle = (Math.atan(rise / run) * 180) / Math.PI;

  const eqText = (() => {
    const mPart = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${m}x`;
    const nPart =
      n === 0
        ? m === 0
          ? '0'
          : ''
        : n > 0
        ? m === 0
          ? `${n}`
          : ` + ${n}`
        : m === 0
        ? `−${Math.abs(n)}`
        : ` − ${Math.abs(n)}`;
    return `y = ${mPart}${nPart}`;
  })();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="8. Sınıf · 6. Ünite (Doğrusal Denklemler)"
        title="Eğim ve Doğru Grafiği (y = mx + n)"
        description="m (eğim) ve n (y-kesişimi) sürgülerini oynatarak doğruyu canlı döndür ve kaydır; eğim üçgenini ve gerçek hayat rampalarını karşılaştır."
        accentClass="text-emerald-700 dark:text-emerald-400"
        lessonRoute={{ name: 'linear-equations' }}
        lessonLabel="Doğrusal Denklemler Konu"
        icon={TrendingUp}
      />

      <LabTabBar
        ariaLabel="Eğim sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'graph', label: 'Doğru Grafiği (y = mx + n)' },
          { key: 'ramp', label: 'Rampa ve % Eğim' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'graph' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                {eqText}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {m > 0 ? 'Artan (Pozitif Eğim)' : m < 0 ? 'Azalan (Negatif Eğim)' : 'Yatay (Eğim = 0)'}
              </span>
            </div>

            <svg viewBox="0 0 420 420" className="w-full max-w-[440px] mx-auto" role="img" aria-label="Koordinat düzleminde doğru grafiği">
              <rect x="0" y="0" width="420" height="420" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

              {/* Grid */}
              {Array.from({ length: 13 }).map((_, i) => {
                const v = i - 6;
                return (
                  <g key={v}>
                    <line
                      x1={toX(v)}
                      y1={15}
                      x2={toX(v)}
                      y2={405}
                      className={v === 0 ? 'stroke-slate-700 dark:stroke-slate-300' : 'stroke-slate-200 dark:stroke-slate-800'}
                      strokeWidth={v === 0 ? 2 : 1}
                    />
                    <line
                      x1={15}
                      y1={toY(v)}
                      x2={405}
                      y2={toY(v)}
                      className={v === 0 ? 'stroke-slate-700 dark:stroke-slate-300' : 'stroke-slate-200 dark:stroke-slate-800'}
                      strokeWidth={v === 0 ? 2 : 1}
                    />
                    {v !== 0 && v % 2 === 0 && (
                      <>
                        <text x={toX(v)} y={cy + 15} textAnchor="middle" fontSize="9.5" className="fill-slate-500 dark:fill-slate-400">
                          {v}
                        </text>
                        <text x={cx - 12} y={toY(v) + 3} textAnchor="end" fontSize="9.5" className="fill-slate-500 dark:fill-slate-400">
                          {v}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}

              {/* Slope staircase triangle from (0,n) to (1, n+m) */}
              {m !== 0 && Math.abs(n + m) <= 6.5 && (
                <g>
                  <line
                    x1={toX(0)}
                    y1={toY(n)}
                    x2={toX(1)}
                    y2={toY(n)}
                    className="stroke-sky-600"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={toX(1)}
                    y1={toY(n)}
                    x2={toX(1)}
                    y2={toY(n + m)}
                    className="stroke-amber-500"
                    strokeWidth="2.5"
                  />
                  <text x={toX(0.5)} y={toY(n) + (m > 0 ? 14 : -7)} textAnchor="middle" fontSize="10" fontWeight="700" className="fill-sky-700 dark:fill-sky-400">
                    +1
                  </text>
                  <text x={toX(1) + 6} y={toY(n + m / 2) + 4} fontSize="10.5" fontWeight="700" className="fill-amber-600 dark:fill-amber-400">
                    {m > 0 ? `+${m}` : m}
                  </text>
                </g>
              )}

              {/* Clipped line */}
              <defs>
                <clipPath id="coord-clip">
                  <rect x="15" y="15" width="390" height="390" rx="10" />
                </clipPath>
              </defs>
              <line
                clipPath="url(#coord-clip)"
                x1={toX(x1)}
                y1={toY(y1)}
                x2={toX(x2)}
                y2={toY(y2)}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* y-intercept */}
              <circle cx={toX(0)} cy={toY(n)} r="5.5" className="fill-rose-600 stroke-white" strokeWidth="2" />
              <text x={toX(0) - 8} y={toY(n) - 9} textAnchor="end" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-400">
                (0, {n})
              </text>

              {/* x-intercept */}
              {xIntercept !== null && Math.abs(xIntercept) <= 6 && Math.abs(xIntercept) > 0.1 && (
                <circle cx={toX(xIntercept)} cy={toY(0)} r="5" className="fill-indigo-600 stroke-white" strokeWidth="2" />
              )}
            </svg>
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Parametreler</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Eğim (m)</span>
                  <span className="font-mono font-bold tabular-nums">{m}</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={m}
                  onChange={(e) => setM(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>y ekseni kesişimi (n)</span>
                  <span className="font-mono font-bold tabular-nums">{n}</span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={1}
                  value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 text-xs dark:border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">y eksenini kestiği nokta</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">(0, {n})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">x eksenini kestiği nokta</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {xIntercept !== null ? `(${Number(xIntercept.toFixed(2))}, 0)` : n === 0 ? 'Tüm x ekseni' : 'Kesmez'}
                </span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Hızlı Doğrular</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'y = x', m: 1, n: 0 },
                  { label: 'y = 2x − 1', m: 2, n: -1 },
                  { label: 'y = −x + 3', m: -1, n: 3 },
                  { label: 'y = 2 (yatay)', m: 0, n: 2 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setM(preset.m);
                      setN(preset.n);
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {tab === 'ramp' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <svg viewBox="0 0 480 280" className="w-full" role="img" aria-label="Rampa eğim diyagramı">
              <rect x="0" y="0" width="480" height="280" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
              {/* Ground */}
              <line x1="30" y1="230" x2="450" y2="230" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="3" />
              {/* Triangle ramp */}
              <polygon
                points={`60,230 ${60 + Math.min(360, run * 36)},230 ${60 + Math.min(360, run * 36)},${230 - Math.min(180, rise * 22)}`}
                className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="3"
              />
              {/* Angle arc */}
              <text
                x="110"
                y="218"
                fontSize="11.5"
                fontWeight="700"
                className="fill-emerald-700 dark:fill-emerald-400"
              >
                {rampAngle.toFixed(1)}°
              </text>
              {/* Rise label */}
              <text
                x={60 + Math.min(360, run * 36) + 10}
                y={230 - Math.min(180, rise * 22) / 2 + 4}
                fontSize="12"
                fontWeight="700"
                className="fill-amber-600 dark:fill-amber-400"
              >
                {rise} m
              </text>
              {/* Run label */}
              <text
                x={60 + Math.min(360, run * 36) / 2}
                y="252"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                className="fill-sky-700 dark:fill-sky-400"
              >
                Yatay: {run} m
              </text>
            </svg>
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Rampa Ölçüleri</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Dikey yükseklik</span>
                  <span className="font-mono font-bold tabular-nums">{rise} m</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={rise}
                  onChange={(e) => setRise(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Yatay uzunluk</span>
                  <span className="font-mono font-bold tabular-nums">{run} m</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={run}
                  onChange={(e) => setRun(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 text-sm dark:border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Eğim (Dikey / Yatay)</span>
                <span className="font-mono font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {rise}/{run} = %{rampPct.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {rampPct <= 10
                  ? 'Erişilebilir / çok rahat rampa eğimi.'
                  : rampPct <= 35
                  ? 'Orta eğimli yokuş.'
                  : 'Dik yokuş — çıkmak için daha fazla kuvvet gerekir.'}
              </p>
            </div>
          </aside>
        </div>
      )}

      {tab === 'quiz' && <LabQuizPanel items={QUIZ_ITEMS} title="Eğim ve Doğrular Testi" />}
    </div>
  );
}
