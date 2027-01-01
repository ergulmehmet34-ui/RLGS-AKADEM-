import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Cog } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface PulleyBlockLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'sim' | 'quiz';
type PulleyType = 'fixed' | 'movable' | 'palanga2' | 'palanga3';

const SYSTEMS: {
  id: PulleyType;
  label: string;
  ma: number; // mechanical advantage
  pullsDown: boolean;
  desc: string;
}[] = [
  {
    id: 'fixed',
    label: 'Sabit Makara',
    ma: 1,
    pullsDown: true,
    desc: 'Kuvvetten kazanç yoktur (F = P). Yalnızca kuvvetin yönünü değiştirerek iş kolaylığı sağlar.',
  },
  {
    id: 'movable',
    label: 'Hareketli Makara',
    ma: 2,
    pullsDown: false,
    desc: 'Kuvvetten 2 kat kazanç vardır (F = P/2); ancak ip yükün yüksekliğinin 2 katı kadar çekilir.',
  },
  {
    id: 'palanga2',
    label: 'Palanga (2 İp · Aşağı)',
    ma: 2,
    pullsDown: true,
    desc: 'Sabit ve hareketli makaranın birleşimidir. İp aşağı çekilir, yük P/2 kuvvetle kaldırılır.',
  },
  {
    id: 'palanga3',
    label: 'Palanga (3 İp · Yukarı)',
    ma: 3,
    pullsDown: false,
    desc: '3 destek ipi yükü paylaşır. Kuvvet P/3 olur; yoldan 3 kat kayıp yaşanır.',
  },
];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'pl-1',
    question: 'Ağırlığı 60 N olan bir yükü sürtünmesiz sabit makarayla kaldırmak için en az kaç N kuvvet gerekir?',
    options: ['15 N', '30 N', '60 N', '120 N'],
    correctIndex: 2,
    explanation: 'Sabit makarada kuvvetten kazanç yoktur; F = P = 60 N.',
  },
  {
    id: 'pl-2',
    question: 'Ağırlıksız tek hareketli makarada 80 N’luk yükü 2 m yükseltmek için ip kaç metre çekilir ve kaç N kuvvet uygulanır?',
    options: ['2 m ve 40 N', '4 m ve 40 N', '4 m ve 80 N', '1 m ve 160 N'],
    correctIndex: 1,
    explanation: 'Hareketli makarada F = P/2 = 40 N ve h_ip = 2 × h_yük = 4 m olur.',
  },
  {
    id: 'pl-3',
    question: 'Yükü taşıyan ip sayısı 3 olan ağırlıksız bir palangada işten kazanç sağlanır mı?',
    options: [
      'Evet, 3 kat işten kazanç sağlanır',
      'Hayır, hiçbir basit makine işten kazanç sağlamaz',
      'Yalnızca ip aşağı çekilirse sağlanır',
      'Yük hafifse sağlanır',
    ],
    correctIndex: 1,
    explanation: 'F × h_ip = P × h_yük eşitliği her zaman korunur; basit makineler işten veya enerjiden kazanç sağlamaz.',
  },
  {
    id: 'pl-4',
    question: 'Kuvvet kazancı 4 olan bir düzenekte yükü 1 m yukarı çıkarmak için ip kaç metre çekilmelidir?',
    options: ['0,25 m', '1 m', '2 m', '4 m'],
    correctIndex: 3,
    explanation: 'Kuvvetten 4 kat kazanç varsa yoldan 4 kat kayıp vardır: 1 × 4 = 4 m.',
  },
  {
    id: 'pl-5',
    question: 'Sabit makaraların günlük hayatta en sık tercih edilme nedeni nedir?',
    options: [
      'Kuvvetten 2 kat kazanç sağlaması',
      'Kuvvetin yönünü değiştirerek uygulama kolaylığı sağlaması',
      'Enerji üretmesi',
      'Yükü hafifletmesi',
    ],
    correctIndex: 1,
    explanation: 'Bayrak direği veya inşaat makaralarında aşağı çekerek yukarı kaldırmak kolaylık sağlar.',
  },
];

export default function PulleyBlockLabPage({ onNavigate }: PulleyBlockLabPageProps) {
  const [tab, setTab] = useState<TabKey>('sim');
  const [sysId, setSysId] = useState<PulleyType>('movable');
  const [loadN, setLoadN] = useState(120);
  const [pullDist, setPullDist] = useState(1.2); // meters

  const sys = SYSTEMS.find((s) => s.id === sysId) ?? SYSTEMS[0];
  const effortN = loadN / sys.ma;
  const loadRise = pullDist / sys.ma; // meters
  const workJ = effortN * pullDist; // equals loadN * loadRise

  const pulleyRotDeg = pullDist * 260;
  const loadY = 235 - loadRise * 60;
  const handY = sys.pullsDown ? 130 + pullDist * 28 : 225 - pullDist * 30;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 5. Ünite (Basit Makineler)"
        title="Makara ve Palanga İp Çekme Animasyonu"
        description="İpi sürükleyerek sabit makara, hareketli makara ve palangalarda kuvvet kazancını, ip çekme miktarını ve işin korunumunu canlı karşılaştır."
        accentClass="text-sky-700 dark:text-sky-400"
        lessonRoute={{ name: 'pulleys' }}
        lessonLabel="Makaralar Konu"
        icon={Cog}
      />

      <LabTabBar
        ariaLabel="Makaralar sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'sim', label: 'Canlı Makara Düzeneği' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'sim' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap gap-1.5">
              {SYSTEMS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSysId(s.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    sysId === s.id
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 460 310" className="w-full" role="img" aria-label="Makara ve palanga düzeneği">
              <rect x="0" y="0" width="460" height="310" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
              {/* Ceiling beam */}
              <rect x="90" y="18" width="280" height="14" rx="4" className="fill-slate-700 dark:fill-slate-400" />

              {/* Support ropes */}
              {sysId === 'fixed' && (
                <>
                  <line x1="210" y1="32" x2="210" y2="54" className="stroke-slate-600" strokeWidth="3" />
                  <line x1="184" y1="78" x2="184" y2={loadY} className="stroke-amber-600" strokeWidth="3.5" />
                  <line x1="236" y1="78" x2="236" y2={handY} className="stroke-sky-600" strokeWidth="3.5" />
                </>
              )}

              {sysId === 'movable' && (
                <>
                  <line x1="184" y1="32" x2="184" y2={loadY - 40} className="stroke-amber-600" strokeWidth="3.5" />
                  <line x1="236" y1={handY - 35} x2="236" y2={loadY - 40} className="stroke-sky-600" strokeWidth="3.5" />
                  <line x1="210" y1={loadY - 14} x2="210" y2={loadY} className="stroke-slate-600" strokeWidth="3" />
                </>
              )}

              {sysId === 'palanga2' && (
                <>
                  <line x1="210" y1="32" x2="210" y2="54" className="stroke-slate-600" strokeWidth="3" />
                  <line x1="184" y1="78" x2="184" y2={loadY - 40} className="stroke-amber-600" strokeWidth="3" />
                  <line x1="236" y1="78" x2="236" y2={loadY - 40} className="stroke-amber-600" strokeWidth="3" />
                  <line x1="268" y1="78" x2="268" y2={handY} className="stroke-sky-600" strokeWidth="3.5" />
                  <line x1="210" y1={loadY - 14} x2="210" y2={loadY} className="stroke-slate-600" strokeWidth="3" />
                </>
              )}

              {sysId === 'palanga3' && (
                <>
                  <line x1="210" y1="32" x2="210" y2="54" className="stroke-slate-600" strokeWidth="3" />
                  <line x1="184" y1="78" x2="184" y2={loadY - 40} className="stroke-amber-600" strokeWidth="3" />
                  <line x1="210" y1="78" x2="210" y2={loadY - 40} className="stroke-amber-600" strokeWidth="3" />
                  <line x1="236" y1="78" x2="236" y2={loadY - 40} className="stroke-amber-600" strokeWidth="3" />
                  <line x1="268" y1={handY - 35} x2="268" y2={loadY - 40} className="stroke-sky-600" strokeWidth="3.5" />
                  <line x1="210" y1={loadY - 14} x2="210" y2={loadY} className="stroke-slate-600" strokeWidth="3" />
                </>
              )}

              {/* Upper fixed pulley wheel */}
              {(sysId === 'fixed' || sysId === 'palanga2' || sysId === 'palanga3') && (
                <g transform={`translate(210, 78) rotate(${pulleyRotDeg})`}>
                  <circle cx="0" cy="0" r="26" className="fill-slate-200 dark:fill-slate-700 stroke-slate-600 dark:stroke-slate-300" strokeWidth="3" />
                  <line x1="-22" y1="0" x2="22" y2="0" className="stroke-slate-500" strokeWidth="2" />
                  <line x1="0" y1="-22" x2="0" y2="22" className="stroke-slate-500" strokeWidth="2" />
                  <circle cx="0" cy="0" r="5" className="fill-slate-800 dark:fill-slate-200" />
                </g>
              )}

              {/* Movable pulley wheel */}
              {sysId !== 'fixed' && (
                <g transform={`translate(210, ${loadY - 40}) rotate(${-pulleyRotDeg})`}>
                  <circle cx="0" cy="0" r="26" className="fill-sky-100 dark:fill-sky-900/60 stroke-sky-700 dark:stroke-sky-300" strokeWidth="3" />
                  <line x1="-22" y1="0" x2="22" y2="0" className="stroke-sky-600" strokeWidth="2" />
                  <line x1="0" y1="-22" x2="0" y2="22" className="stroke-sky-600" strokeWidth="2" />
                  <circle cx="0" cy="0" r="5" className="fill-sky-800 dark:fill-sky-200" />
                </g>
              )}

              {/* Load box */}
              <g transform={`translate(${sysId === 'fixed' ? 149 : 175}, ${loadY})`}>
                <rect x="0" y="0" width="70" height="44" rx="8" className="fill-amber-500 stroke-amber-700" strokeWidth="2" />
                <text x="35" y="20" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">YÜK (P)</text>
                <text x="35" y="35" textAnchor="middle" fill="#fef3c7" fontSize="11.5" fontWeight="800">{loadN} N</text>
              </g>

              {/* Force indicator */}
              <g transform={`translate(${sysId === 'fixed' || sysId === 'movable' ? 236 : 268}, ${sys.pullsDown ? handY : handY - 35})`}>
                <circle cx="0" cy="0" r="10" className="fill-sky-600 stroke-white" strokeWidth="2" />
                <text x="16" y="4" fontSize="11.5" fontWeight="800" className="fill-sky-700 dark:fill-sky-400">
                  F = {effortN.toFixed(0)} N
                </text>
              </g>

              {/* Ground line */}
              <line x1="40" y1="286" x2="420" y2="286" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
            </svg>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-semibold">
                  {sys.pullsDown ? <ArrowDown className="h-3.5 w-3.5 text-sky-600" /> : <ArrowUp className="h-3.5 w-3.5 text-sky-600" />}
                  İpi Çekme Mesafesi (h_ip)
                </span>
                <span className="font-mono font-bold tabular-nums">{pullDist.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                step={0.1}
                value={pullDist}
                onChange={(e) => setPullDist(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Kuvvet ve İş Analizi</h2>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>Yük Ağırlığı (P)</span>
                <span className="font-mono font-bold tabular-nums">{loadN} N</span>
              </div>
              <input
                type="range"
                min={60}
                max={240}
                step={30}
                value={loadN}
                onChange={(e) => setLoadN(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs dark:border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Kuvvet Kazancı</span>
                <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">{sys.ma}×</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Uygulanan Kuvvet (F)</span>
                <span className="font-mono text-sm font-extrabold tabular-nums text-sky-700 dark:text-sky-400">{effortN.toFixed(0)} N</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Yükün Yükselmesi (h_yük)</span>
                <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">{loadRise.toFixed(2)} m</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Yapılan İş (F × h_ip = P × h_yük)</span>
                <span className="font-mono font-extrabold tabular-nums text-slate-900 dark:text-slate-100">{workJ.toFixed(0)} J</span>
              </div>
            </div>

            <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {sys.desc}
            </p>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Makaralar ve Palangalar Testi" />
      )}
    </div>
  );
}
