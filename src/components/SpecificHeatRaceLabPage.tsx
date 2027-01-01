import React, { useEffect, useState } from 'react';
import { Flame, Pause, Play, RefreshCw, Thermometer } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface SpecificHeatRaceLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'race' | 'quiz';

interface Substance {
  id: string;
  name: string;
  c: number; // J/(g·°C)
  color: string;
}

const SUBSTANCES: Substance[] = [
  { id: 'water', name: 'Su', c: 4.18, color: '#0284c7' },
  { id: 'oil', name: 'Zeytinyağı', c: 1.97, color: '#eab308' },
  { id: 'aluminum', name: 'Alüminyum', c: 0.90, color: '#64748b' },
  { id: 'copper', name: 'Bakır', c: 0.39, color: '#d97706' },
];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'sh-1',
    question: 'Eşit kütleli su, zeytinyağı ve bakıra eşit ısı verildiğinde hangisinin sıcaklığı en hızlı artar?',
    options: ['Su', 'Zeytinyağı', 'Bakır', 'Hepsi eşit artar'],
    correctIndex: 2,
    explanation: 'Öz ısısı en küçük olan madde (bakır: 0,39 J/g·°C) aynı ısıyla en fazla sıcaklık artışı gösterir.',
  },
  {
    id: 'sh-2',
    question: 'Öz ısı (c) maddeler için nasıl bir özelliktir?',
    options: ['Ayırt edici bir özelliktir', 'Kütleye bağlıdır', 'Sadece sıvılarda vardır', 'Bütün metallerde aynıdır'],
    correctIndex: 0,
    explanation: 'Öz ısı her saf madde için sabit ve ayırt edici bir özelliktir.',
  },
  {
    id: 'sh-3',
    question: 'Deniz kenarındaki şehirlerin gece–gündüz sıcaklık farkının az olmasının temel sebebi nedir?',
    options: [
      'Suyun öz ısısının çok yüksek olması',
      'Suyun renginin mavi olması',
      'Rüzgârların sadece karadan esmesi',
      'Denizin tuzlu olmaması',
    ],
    correctIndex: 0,
    explanation: 'Suyun öz ısısı yüksektir; geç ısınır ve geç soğur, bu da kıyı iklimini ılımanlaştırır.',
  },
  {
    id: 'sh-4',
    question: 'Eşit kütleli X ve Y maddeleri özdeş ısıtıcılarda ısıtıldığında X’in sıcaklığı daha hızlı artıyorsa hangisi doğrudur?',
    options: ['c_X > c_Y', 'c_X < c_Y', 'c_X = c_Y', 'X’in kütlesi daha büyüktür'],
    correctIndex: 1,
    explanation: 'Aynı ısıda daha hızlı ısınan maddenin öz ısısı daha küçüktür (c_X < c_Y).',
  },
  {
    id: 'sh-5',
    question: '100 g suyun (c ≈ 4,2) sıcaklığını 10 °C artırmak için gereken ısı enerjisi yaklaşık kaç Joule’dür?',
    options: ['420 J', '1000 J', '4200 J', '42000 J'],
    correctIndex: 2,
    explanation: 'Q = m · c · ΔT = 100 × 4,2 × 10 = 4200 J.',
  },
];

export default function SpecificHeatRaceLabPage({ onNavigate }: SpecificHeatRaceLabPageProps) {
  const [tab, setTab] = useState<TabKey>('race');
  const [seconds, setSeconds] = useState(0); // 0..30s
  const [power, setPower] = useState(120); // Watts (J/s)
  const [playing, setPlaying] = useState(false);

  const mass = 100; // grams
  const baseTemp = 20;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev >= 30) {
          setPlaying(false);
          return 30;
        }
        return Number(Math.min(30, prev + 0.5).toFixed(1));
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [playing]);

  const tempAt = (s: Substance, t: number) => Math.min(100, baseTemp + (power * t) / (mass * s.c));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 4. Ünite (Öz Isı)"
        title="Öz Isı Isınma Yarışı"
        description="Eşit kütleli (100 g) su, zeytinyağı, alüminyum ve bakırı özdeş ısıtıcılarda yarıştır; öz ısısı küçük olanın sıcaklık grafiğinde nasıl öne geçtiğini izle."
        accentClass="text-orange-700 dark:text-orange-400"
        lessonRoute={{ name: 'specific-heat' }}
        lessonLabel="Öz Isı Konu"
        icon={Thermometer}
      />

      <LabTabBar
        ariaLabel="Öz ısı sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'race', label: 'Canlı Isınma Yarışı' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'race' ? (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Flame className="h-4 w-4 text-orange-500" aria-hidden="true" />
                <span>Süre:</span>
                <span className="font-mono tabular-nums text-orange-600 dark:text-orange-400">{seconds.toFixed(1)} sn</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">(Verilen ısı: {Math.round(power * seconds)} J)</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (seconds >= 30) setSeconds(0);
                    setPlaying((p) => !p);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-orange-600 dark:hover:bg-orange-500"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {playing ? 'Durdur' : seconds >= 30 ? 'Tekrar Yarıştır' : 'Isıtmayı Başlat'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setSeconds(0);
                  }}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-2.5 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  aria-label="Sıfırla"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Thermometers */}
              <div className="lg:col-span-6 grid grid-cols-4 gap-3">
                {SUBSTANCES.map((s) => {
                  const t = tempAt(s, seconds);
                  const pct = ((t - baseTemp) / (100 - baseTemp)) * 100;
                  return (
                    <div key={s.id} className="flex flex-col items-center gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                      <span className="font-mono text-sm font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
                        {t.toFixed(1)}°
                      </span>
                      <div className="relative h-36 w-5 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
                        <div
                          className="absolute inset-x-0 bottom-0 rounded-full transition-all duration-100"
                          style={{ height: `${Math.max(8, pct)}%`, backgroundColor: s.color }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{s.name}</span>
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">c={s.c}</span>
                    </div>
                  );
                })}
              </div>

              {/* Live Temperature-Time Graph */}
              <div className="lg:col-span-6">
                <svg viewBox="0 0 420 240" className="w-full" role="img" aria-label="Sıcaklık zaman grafiği">
                  <rect x="0" y="0" width="420" height="240" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
                  <line x1="48" y1="20" x2="48" y2="200" className="stroke-slate-400" strokeWidth="1.5" />
                  <line x1="48" y1="200" x2="400" y2="200" className="stroke-slate-400" strokeWidth="1.5" />

                  {[20, 40, 60, 80, 100].map((tv) => {
                    const y = 200 - ((tv - 20) / 80) * 170;
                    return (
                      <g key={tv}>
                        <line x1="48" y1={y} x2="400" y2={y} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                        <text x="42" y={y + 4} textAnchor="end" fontSize="9.5" className="fill-slate-500">
                          {tv}°
                        </text>
                      </g>
                    );
                  })}

                  {SUBSTANCES.map((s) => {
                    const pts: string[] = [];
                    const maxT = Math.max(0.5, seconds);
                    const steps = Math.max(2, Math.round(maxT * 2));
                    for (let i = 0; i <= steps; i += 1) {
                      const t = (maxT * i) / steps;
                      const x = 48 + (t / 30) * 350;
                      const y = 200 - ((tempAt(s, t) - 20) / 80) * 170;
                      pts.push(`${x},${y}`);
                    }
                    return (
                      <polyline
                        key={s.id}
                        fill="none"
                        stroke={s.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        points={pts.join(' ')}
                      />
                    );
                  })}

                  <text x="225" y="226" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-slate-500">
                    Zaman (0 – 30 sn)
                  </text>
                </svg>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Isıtıcı Gücü</span>
                <span className="font-mono font-bold tabular-nums">{power} W (J/sn)</span>
              </div>
              <input
                type="range"
                min={60}
                max={240}
                step={20}
                value={power}
                onChange={(e) => setPower(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>
          </section>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Öz Isı Testi" />
      )}
    </div>
  );
}
