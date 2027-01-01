import React, { useEffect, useState } from 'react';
import { Atom, Lock, Pause, Play, RefreshCw, Unlock } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface ChemicalReactionMassLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'lab' | 'quiz';

interface ReactionDef {
  id: string;
  label: string;
  equation: string;
  reactantsText: string;
  productsText: string;
  reactantMass: number;
  gasLostIfOpen: number;
  atoms: { symbol: string; color: string; count: number }[];
  note: string;
}

const REACTIONS: ReactionDef[] = [
  {
    id: 'water',
    label: 'Suyun Oluşumu',
    equation: '2H₂ + O₂ → 2H₂O',
    reactantsText: '2 mol H₂ (4 g) + 1 mol O₂ (32 g)',
    productsText: '2 mol H₂O (36 g)',
    reactantMass: 36,
    gasLostIfOpen: 0,
    atoms: [
      { symbol: 'H', color: '#38bdf8', count: 4 },
      { symbol: 'O', color: '#f43f5e', count: 2 },
    ],
    note: 'Tepkime öncesi ve sonrası H (4) ve O (2) atom sayıları aynıdır; kütle 36 g olarak korunur.',
  },
  {
    id: 'methane',
    label: 'Metanın Yanması',
    equation: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
    reactantsText: 'CH₄ (16 g) + 2O₂ (64 g)',
    productsText: 'CO₂ (44 g) + 2H₂O (36 g)',
    reactantMass: 80,
    gasLostIfOpen: 44,
    atoms: [
      { symbol: 'C', color: '#334155', count: 1 },
      { symbol: 'H', color: '#38bdf8', count: 4 },
      { symbol: 'O', color: '#f43f5e', count: 4 },
    ],
    note: 'Kap ağzı açıksa oluşan CO₂ gazı kaçar ve terazi eksik ölçer; ancak atomlar yok olmaz, kapalı kapta 80 g sabit kalır.',
  },
  {
    id: 'ammonia',
    label: 'Amonyak Sentezi',
    equation: 'N₂ + 3H₂ → 2NH₃',
    reactantsText: 'N₂ (28 g) + 3H₂ (6 g)',
    productsText: '2NH₃ (34 g)',
    reactantMass: 34,
    gasLostIfOpen: 34,
    atoms: [
      { symbol: 'N', color: '#6366f1', count: 2 },
      { symbol: 'H', color: '#38bdf8', count: 6 },
    ],
    note: 'Gaz hâlindeki tepkimelerde kapalı kap kullanılmazsa tüm ürün gazı dışarı kaçabilir.',
  },
];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'ch-1',
    question: 'Bir kimyasal tepkimede aşağıdakilerden hangisi kesinlikle korunur?',
    options: [
      'Molekül sayısı',
      'Hacim',
      'Toplam kütle ve atom sayısı/türü',
      'Maddelerin fiziksel hâli',
    ],
    correctIndex: 2,
    explanation: 'Kimyasal tepkimelerde atomlar yok olmaz veya yeniden oluşmaz; sadece aralarındaki bağlar değişir.',
  },
  {
    id: 'ch-2',
    question: 'Kapalı kapta 16 g CH₄ ve 64 g O₂ tamamen tepkimeye girdiğinde oluşan CO₂ ve H₂O toplam kütlesi kaç gramdır?',
    options: ['48 g', '64 g', '80 g', '96 g'],
    correctIndex: 2,
    explanation: 'Kütlenin korunumu yasasına göre girenlerin toplamı = ürünlerin toplamı → 16 + 64 = 80 g.',
  },
  {
    id: 'ch-3',
    question: 'Ağzı açık bir kapta gerçekleşen yanma tepkimesinde terazi değeri neden azalabilir?',
    options: [
      'Atomlar yok olduğu için',
      'Oluşan gaz ürün dışarı kaçtığı için',
      'Sıcaklık kütleyi sildiği için',
      'Yer çekimi değiştiği için',
    ],
    correctIndex: 1,
    explanation: 'Kütle aslında korunur; ancak gaz çıkışı açık kapta dışarı dağıldığından terazi eksik ölçer.',
  },
  {
    id: 'ch-4',
    question: '2H₂ + O₂ → 2H₂O tepkimesinde kopan ve yeni oluşan nedir?',
    options: [
      'Atomların kendisi değişir',
      'H–H ve O=O bağları kopar, yeni O–H bağları oluşur',
      'Toplam proton sayısı değişir',
      'Yeni elementler üretilir',
    ],
    correctIndex: 1,
    explanation: 'Kimyasal tepkimeler bağ kırılımı ve yeni bağ oluşumu sürecidir.',
  },
  {
    id: 'ch-5',
    question: 'Ağzı kapalı bir kapta 28 g N₂ ile 6 g H₂ artansız tepkimeye girerse kaç gram NH₃ oluşur?',
    options: ['22 g', '28 g', '34 g', '40 g'],
    correctIndex: 2,
    explanation: '28 + 6 = 34 g amonyak oluşur.',
  },
];

export default function ChemicalReactionMassLabPage({ onNavigate }: ChemicalReactionMassLabPageProps) {
  const [tab, setTab] = useState<TabKey>('lab');
  const [rxIdx, setRxIdx] = useState(0);
  const [sealed, setSealed] = useState(true);
  const [progress, setProgress] = useState(0); // 0 = reactants, 0.5 = breaking bonds, 1 = products
  const [playing, setPlaying] = useState(false);

  const rx = REACTIONS[rxIdx];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          setPlaying(false);
          return 1;
        }
        return Number(Math.min(1, prev + 0.03).toFixed(2));
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [playing]);

  const escapedMass = !sealed && progress > 0.55 ? rx.gasLostIfOpen * ((progress - 0.55) / 0.45) : 0;
  const displayedMass = Math.max(0, rx.reactantMass - escapedMass);

  // Atom animation positions (simple cluster transition inside flask)
  const atomDots = rx.atoms.flatMap((a) =>
    Array.from({ length: a.count }).map((_, i) => ({
      key: `${a.symbol}-${i}`,
      symbol: a.symbol,
      color: a.color,
    }))
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 4. Ünite (Kimyasal Tepkimeler)"
        title="Kimyasal Tepkime ve Kütle Korunumu Terazisi"
        description="Kapalı ve açık kap arasında geçiş yaparak tepkime sırasında atom bağlarının yeniden kurulmasını ve dijital terazide kütlenin nasıl korunduğunu izle."
        accentClass="text-rose-700 dark:text-rose-400"
        lessonRoute={{ name: 'chemical-reactions' }}
        lessonLabel="Kimyasal Tepkimeler Konu"
        icon={Atom}
      />

      <LabTabBar
        ariaLabel="Kimyasal tepkime sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'lab', label: 'Tepkime ve Terazi' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'lab' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {REACTIONS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setProgress(0);
                      setRxIdx(i);
                    }}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      rxIdx === i
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSealed((s) => !s)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold cursor-pointer ${
                  sealed
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                }`}
              >
                {sealed ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                {sealed ? 'Kapalı Kap' : 'Açık Kap'}
              </button>
            </div>

            <svg viewBox="0 0 460 300" className="w-full" role="img" aria-label="Kimyasal tepkime erlenmayer ve terazi">
              <rect x="0" y="0" width="460" height="300" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

              {/* Digital scale body */}
              <rect x="105" y="232" width="250" height="48" rx="10" className="fill-slate-800 dark:fill-slate-700" />
              <rect x="175" y="244" width="110" height="24" rx="5" fill="#0f172a" />
              <text x="230" y="261" textAnchor="middle" fontSize="14" fontWeight="800" fill="#34d399" fontFamily="monospace">
                {displayedMass.toFixed(1)} g
              </text>
              {/* Scale pan */}
              <rect x="135" y="220" width="190" height="10" rx="4" className="fill-slate-400" />

              {/* Flask outline */}
              <path
                d="M 195 72 V 118 L 145 218 H 315 L 265 118 V 72"
                className="fill-sky-100/50 dark:fill-sky-900/20 stroke-slate-600 dark:stroke-slate-300"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Stopper if sealed */}
              {sealed && (
                <rect x="190" y="54" width="80" height="20" rx="5" className="fill-amber-700 stroke-amber-900" strokeWidth="1.5" />
              )}

              {/* Escaping gas particles if open & product phase */}
              {!sealed && progress > 0.55 && rx.gasLostIfOpen > 0 && (
                <g opacity={Math.min(1, (progress - 0.55) * 2.5)}>
                  <circle cx="218" cy={58 - (progress - 0.55) * 85} r="6" fill="#94a3b8" />
                  <circle cx="242" cy={48 - (progress - 0.55) * 95} r="5" fill="#94a3b8" />
                  <text x="285" y="42" fontSize="10.5" fontWeight="700" className="fill-amber-700 dark:fill-amber-400">
                    Gaz kaçıyor!
                  </text>
                </g>
              )}

              {/* Atoms inside flask */}
              {atomDots.map((dot, idx) => {
                const startX = 182 + (idx % 4) * 32;
                const startY = 165 + Math.floor(idx / 4) * 28;
                const midX = 230 + Math.sin(idx * 2.1 + progress * 10) * 42;
                const midY = 168 + Math.cos(idx * 1.9 + progress * 10) * 22;
                const endX = 195 + (idx % 3) * 34;
                const endY = 162 + Math.floor(idx / 3) * 26;

                let cx = startX;
                let cy = startY;
                if (progress < 0.5) {
                  const t = progress * 2;
                  cx = startX + (midX - startX) * t;
                  cy = startY + (midY - startY) * t;
                } else {
                  const t = (progress - 0.5) * 2;
                  cx = midX + (endX - midX) * t;
                  cy = midY + (endY - midY) * t;
                }

                return (
                  <g key={dot.key}>
                    <circle cx={cx} cy={cy} r="11" fill={dot.color} stroke="#fff" strokeWidth="1.5" />
                    <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">
                      {dot.symbol}
                    </text>
                  </g>
                );
              })}

              <text x="230" y="28" textAnchor="middle" fontSize="13" fontWeight="800" className="fill-slate-800 dark:fill-slate-200">
                {rx.equation}
              </text>
            </svg>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (progress >= 1) setProgress(0);
                  setPlaying((p) => !p);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-rose-600 dark:hover:bg-rose-500"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Durdur' : progress >= 1 ? 'Tekrar Tepkimeye Sok' : 'Tepkimeyi Başlat'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setProgress(0);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Sıfırla
              </button>
              <span className="ml-auto text-xs font-semibold text-slate-500 dark:text-slate-400">
                {progress < 0.2 ? 'Girenler' : progress < 0.8 ? 'Bağlar kopuyor / yeniden kuruluyor' : 'Ürünler oluştu'}
              </span>
            </div>
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Atom ve Kütle Sayacı</h2>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Girenler</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{rx.reactantsText}</span>
              </div>
              <div className="flex justify-between">
                <span>Ürünler</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{rx.productsText}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>Terazi Ölçümü</span>
                <span className="font-mono text-sm font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {displayedMass.toFixed(1)} g / {rx.reactantMass} g
                </span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Atom Sayıları (Korunur)</p>
              <div className="flex flex-wrap gap-2">
                {rx.atoms.map((a) => (
                  <span
                    key={a.symbol}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-mono font-bold text-slate-800 dark:border-slate-700 dark:text-slate-200"
                  >
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: a.color }} />
                    {a.symbol}: {a.count}
                  </span>
                ))}
              </div>
            </div>

            <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {rx.note}
            </p>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Kimyasal Tepkimeler Testi" />
      )}
    </div>
  );
}
