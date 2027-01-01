import React, { useMemo, useState } from 'react';
import { Leaf } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface PhotosynthesisRateLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'sim' | 'quiz';
type LightColor = 'white' | 'red' | 'blue' | 'green';

const LIGHT_COLORS: { id: LightColor; label: string; factor: number; hex: string }[] = [
  { id: 'white', label: 'Beyaz Işık', factor: 0.9, hex: '#fde68a' },
  { id: 'blue', label: 'Mor / Mavi', factor: 1.0, hex: '#6366f1' },
  { id: 'red', label: 'Kırmızı', factor: 0.92, hex: '#ef4444' },
  { id: 'green', label: 'Yeşil', factor: 0.18, hex: '#22c55e' },
];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'ph-1',
    question: 'Yeşil bitkiler fotosentez hızını en yüksek düzeyde hangi renk ışıkta gerçekleştirir?',
    options: ['Yeşil ışık', 'Mor ve kırmızı ışık', 'Sadece sarı ışık', 'Karanlıkta'],
    correctIndex: 1,
    explanation: 'Klorofil yeşil ışığın çoğunu yansıttığı için yeşil ışıkta fotosentez en yavaş; mor/mavi ve kırmızı ışıkta en hızlıdır.',
  },
  {
    id: 'ph-2',
    question: 'Fotosentez denkleminin ürünleri (çıktıları) hangileridir?',
    options: ['CO₂ ve Su', 'Glikoz (besin) ve O₂', 'O₂ ve CO₂', 'Azot ve Su'],
    correctIndex: 1,
    explanation: '6CO₂ + 6H₂O —(Işık/Klorofil)→ C₆H₁₂O₆ + 6O₂.',
  },
  {
    id: 'ph-3',
    question: 'Sıcaklık 30 °C civarından 55 °C’ye çıkarıldığında fotosentez hızı neden düşer?',
    options: [
      'Işık yok olduğu için',
      'Enzimlerin yapısı bozulduğu için',
      'Su tamamen oksijene döndüğü için',
      'Kökler büyüdüğü için',
    ],
    correctIndex: 1,
    explanation: 'Yüksek sıcaklıkta fotosentez enzimleri zarar görür ve tepkime hızı hızla azalır.',
  },
  {
    id: 'ph-4',
    question: 'Işık şiddeti ve su yeterli olsa bile CO₂ düzeyi sıfıra inerse fotosentez hızı ne olur?',
    options: ['Artar', 'Sabit kalır', 'Sıfıra iner (durur)', 'Yarıya iner'],
    correctIndex: 2,
    explanation: 'Fotosentez için CO₂ zorunlu girdidir; sınırlayıcı faktör sıfırsa tepkime durur.',
  },
  {
    id: 'ph-5',
    question: 'Akvaryumdaki Elodea bitkisinin yapraklarından çıkan kabarcıklar hangi gazdır?',
    options: ['Karbondioksit (CO₂)', 'Oksijen (O₂)', 'Metan (CH₄)', 'Azot (N₂)'],
    correctIndex: 1,
    explanation: 'Fotosentez sonucu üretilen oksijen gazı suda kabarcıklar hâlinde yukarı yükselir.',
  },
];

export default function PhotosynthesisRateLabPage({ onNavigate }: PhotosynthesisRateLabPageProps) {
  const [tab, setTab] = useState<TabKey>('sim');
  const [lightIntensity, setLightIntensity] = useState(75); // 0..100
  const [co2, setCo2] = useState(70); // 0..100
  const [water, setWater] = useState(80); // 0..100
  const [temp, setTemp] = useState(28); // 0..55 °C
  const [lightColor, setLightColor] = useState<LightColor>('blue');

  const colorObj = LIGHT_COLORS.find((c) => c.id === lightColor) ?? LIGHT_COLORS[0];

  // Limiting-factor photosynthesis model (0..60 bubbles/min)
  const { rate, limitingFactor } = useMemo(() => {
    const fLight = lightIntensity / 100;
    const fCo2 = co2 / 100;
    const fWater = water / 100;
    const fTemp =
      temp <= 30
        ? Math.max(0, 1 - Math.pow((30 - temp) / 30, 1.8))
        : Math.max(0, 1 - Math.pow((temp - 30) / 22, 1.4));
    const fColor = colorObj.factor;

    const minCore = Math.min(fLight, fCo2, fWater);
    let factorLabel = 'Dengeli Koşullar';
    if (fColor <= 0.25) factorLabel = 'Yeşil Işık (düşük soğurulma)';
    else if (fTemp < 0.4) factorLabel = temp < 30 ? 'Düşük Sıcaklık' : 'Yüksek Sıcaklık (enzim kaybı)';
    else if (minCore === fLight) factorLabel = 'Işık Şiddeti';
    else if (minCore === fCo2) factorLabel = 'Karbondioksit (CO₂)';
    else if (minCore === fWater) factorLabel = 'Su Miktarı';

    const bubblesPerMin = Math.round(minCore * fTemp * fColor * 60);
    return { rate: bubblesPerMin, limitingFactor: factorLabel };
  }, [lightIntensity, co2, water, temp, colorObj]);

  const bubbleCount = Math.min(12, Math.max(0, Math.round(rate / 5)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 6. Ünite (Enerji Dönüşümleri)"
        title="Fotosentez Hızı Simülatörü"
        description="Işık rengi, ışık şiddeti, CO₂, su ve sıcaklık sürgülerini değiştirerek su bitkisinden çıkan oksijen (O₂) kabarcıklarını canlı gözlemle."
        accentClass="text-emerald-700 dark:text-emerald-400"
        lessonRoute={{ name: 'food-chain' }}
        lessonLabel="Enerji Dönüşümleri Konu"
        icon={Leaf}
      />

      <LabTabBar
        ariaLabel="Fotosentez sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'sim', label: 'Canlı Deney Düzeneği' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'sim' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Üretim Hızı:{' '}
                <strong className="font-mono text-lg text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {rate} O₂ kabarcık/dk
                </strong>
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Sınırlayıcı faktör: <strong className="text-slate-800 dark:text-slate-200">{limitingFactor}</strong>
              </span>
            </div>

            <svg viewBox="0 0 480 300" className="w-full" role="img" aria-label="Su bitkisi fotosentez deneyi">
              <rect x="0" y="0" width="480" height="300" rx="14" className="fill-slate-900 dark:fill-slate-950" />

              {/* Lamp cone */}
              <polygon
                points="92,62 128,62 280,250 185,250"
                fill={colorObj.hex}
                opacity={(lightIntensity / 100) * 0.28}
              />
              {/* Lamp body */}
              <rect x="64" y="34" width="76" height="30" rx="8" fill="#334155" stroke="#64748b" strokeWidth="2" />
              <circle cx="102" cy="64" r="10" fill={colorObj.hex} opacity={Math.max(0.25, lightIntensity / 100)} />

              {/* Beaker */}
              <rect x="175" y="102" width="175" height="162" rx="12" fill="#0ea5e9" fillOpacity={0.18 + (water / 100) * 0.2} stroke="#94a3b8" strokeWidth="3" />
              <text x="262" y="284" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
              </text>

              {/* Plant (Elodea) */}
              <g transform="translate(262, 245)">
                <line x1="0" y1="0" x2="0" y2="-95" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
                {[-20, -40, -60, -80].map((ly, i) => (
                  <g key={ly}>
                    <ellipse cx={i % 2 === 0 ? -18 : 18} cy={ly} rx="18" ry="7" fill="#22c55e" transform={`rotate(${i % 2 === 0 ? -25 : 25} ${i % 2 === 0 ? -18 : 18} ${ly})`} />
                    <ellipse cx={i % 2 === 0 ? 18 : -18} cy={ly - 6} rx="16" ry="6" fill="#15803d" transform={`rotate(${i % 2 === 0 ? 25 : -25} ${i % 2 === 0 ? 18 : -18} ${ly - 6})`} />
                  </g>
                ))}
              </g>

              {/* Animated O2 bubbles */}
              {Array.from({ length: bubbleCount }).map((_, i) => {
                const bx = 245 + (i % 4) * 12;
                const by = 148 - i * 3;
                const dur = Math.max(1.2, 3.2 - rate / 25);
                return (
                  <circle key={i} cx={bx} cy={by} r={3 + (i % 2)} fill="#bae6fd" stroke="#e0f2fe" strokeWidth="0.8">
                    <animate
                      attributeName="cy"
                      from={165}
                      to={108}
                      dur={`${dur.toFixed(2)}s`}
                      begin={`${(i * 0.25).toFixed(2)}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0.8;0.1"
                      dur={`${dur.toFixed(2)}s`}
                      begin={`${(i * 0.25).toFixed(2)}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                );
              })}

              {/* Temperature gauge badge */}
              <text x="415" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill={temp > 38 ? '#fb7185' : '#34d399'}>
                {temp} °C
              </text>
              <text x="415" y="57" textAnchor="middle" fontSize="9.5" fill="#94a3b8">
                Optimum ~30°C
              </text>
            </svg>

            <div className="flex flex-wrap gap-1.5">
              {LIGHT_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setLightColor(c.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    lightColor === c.id
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.hex }} />
                  {c.label}
                </button>
              ))}
            </div>
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Çevresel Değişkenler</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Işık Şiddeti</span>
                  <span className="font-mono font-bold tabular-nums">%{lightIntensity}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={lightIntensity}
                  onChange={(e) => setLightIntensity(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Karbondioksit (CO₂)</span>
                  <span className="font-mono font-bold tabular-nums">%{co2}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={co2}
                  onChange={(e) => setCo2(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Su / Mineral Düzeyi</span>
                  <span className="font-mono font-bold tabular-nums">%{water}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={water}
                  onChange={(e) => setWater(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>Sıcaklık</span>
                  <span className="font-mono font-bold tabular-nums">{temp} °C</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={55}
                  value={temp}
                  onChange={(e) => setTemp(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>

            <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              Fotosentez hızını her zaman <strong>en az olan (sınırlayıcı)</strong> faktör belirler. Sıcaklık 30 °C civarında tepeye ulaşır, daha fazla artarsa enzimler bozulduğundan hız düşer.
            </p>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Fotosentez Testi" />
      )}
    </div>
  );
}
