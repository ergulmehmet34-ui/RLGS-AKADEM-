import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface ElectroscopeElectronLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'lab' | 'quiz';
type ChargeType = 'pos' | 'neg' | 'neutral';
type ModeType = 'approach' | 'touch';

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'el-1',
    question: 'Nötr bir elektroskobun topuzuna eksi (−) yüklü bir ebonit çubuk dokundurulmadan yaklaştırılırsa yapraklar nasıl yüklenir?',
    options: ['Pozitif (+) yüklenir ve açılır', 'Negatif (−) yüklenir ve açılır', 'Nötr kalır', 'Önce kapanır sonra nötr olur'],
    correctIndex: 1,
    explanation: 'Eksi yüklü çubuk topuzdaki serbest elektronları (e⁻) yapraklara iter; yapraklar (−) yüklenip birbirini iter ve açılır.',
  },
  {
    id: 'el-2',
    question: 'Bir cisimden diğerine elektriklenme sırasında hareket eden tanecik hangisidir?',
    options: ['Proton (+)', 'Nötron (0)', 'Elektron (−)', 'Atom çekirdeği'],
    correctIndex: 2,
    explanation: 'Pozitif yükler (protonlar) çekirdekte sabit durur; yalnızca negatif elektronlar (e⁻) hareket eder.',
  },
  {
    id: 'el-3',
    question: 'Nötr bir elektroskoba (+) yüklü cam çubuk dokundurulursa ne olur?',
    options: [
      'Elektroskop nötr kalır',
      'Elektroskoptan çubuğa elektron geçer, elektroskop (+) yüklenir ve yapraklar açılır',
      'Çubuktan elektroskoba proton geçer',
      'Yapraklar birbirini çeker',
    ],
    correctIndex: 1,
    explanation: 'Dokunma ile elektriklenmede elektronlar topuzdan çubuğa akar ve iki cisim aynı işaretli (+) yüklenir.',
  },
  {
    id: 'el-4',
    question: 'Yüklü bir elektroskop topraklanırsa yapraklarda nasıl bir değişim gözlenir?',
    options: ['Daha çok açılır', 'Değişmez', 'Tamamen kapanır (nötrleşir)', 'Sürekli titreşir'],
    correctIndex: 2,
    explanation: 'Topraklama fazla yükleri dengeleyerek elektroskobu nötr hâle getirir ve yapraklar kapanır.',
  },
  {
    id: 'el-5',
    question: 'Aynı cins yüklü iki cisim birbirine yaklaştırıldığında aralarında nasıl bir kuvvet oluşur?',
    options: ['Çekme kuvveti', 'İtme kuvveti', 'Kuvvet oluşmaz', 'Sürtünme kuvveti'],
    correctIndex: 1,
    explanation: 'Aynı yükler birbirini iter, zıt yükler birbirini çeker.',
  },
];

export default function ElectroscopeElectronLabPage({ onNavigate }: ElectroscopeElectronLabPageProps) {
  const [tab, setTab] = useState<TabKey>('lab');
  const [rodCharge, setRodCharge] = useState<ChargeType>('neg');
  const [mode, setMode] = useState<ModeType>('approach');
  const [distance, setDistance] = useState(40); // 100 = far, 0 = touching
  const [grounded, setGrounded] = useState(false);

  const proximity = 1 - distance / 100; // 0 = far, 1 = close/touch

  // Determine knob & leaf net charges
  let leafAngle = 4; // degrees closed
  let knobSign = 'Nötr';
  let leafSign = 'Nötr';
  let explanation = 'Çubuk uzakken elektroskop nötrdür; (+) ve (−) yükler dengededir, yapraklar kapalıdır.';

  if (grounded && proximity > 0.35 && rodCharge !== 'neutral') {
    leafAngle = 3;
    knobSign = rodCharge === 'neg' ? '+ (tutulmuş)' : '− (tutulmuş)';
    leafSign = 'Nötr (Topraklandı)';
    explanation = 'Toprak bağlantısı varken yapraklardaki serbest yükler toprağa akar/dengelenir ve yapraklar tamamen kapanır.';
  } else if (rodCharge !== 'neutral') {
    const activeLevel = mode === 'touch' ? 1 : proximity;
    if (activeLevel > 0.12) {
      leafAngle = 4 + activeLevel * 38;
      if (mode === 'approach') {
        if (rodCharge === 'neg') {
          knobSign = '+';
          leafSign = '−';
          explanation = 'Eksi (−) çubuk yaklaştıkça topuzdaki elektronları (e⁻) yapraklara iter. Yapraklar (−) yüklenir, birbirini iter ve açılır.';
        } else {
          knobSign = '−';
          leafSign = '+';
          explanation = 'Artı (+) çubuk yaklaştıkça yapraklardaki elektronları (e⁻) topuza çeker. Yapraklarda (+) fazlalığı oluşur ve açılır.';
        }
      } else {
        knobSign = rodCharge === 'neg' ? '−' : '+';
        leafSign = rodCharge === 'neg' ? '−' : '+';
        explanation =
          rodCharge === 'neg'
            ? 'Dokundurulduğunda çubuktan elektroskoba elektron (e⁻) geçer; topuz ve yapraklar (−) yüklenir.'
            : 'Dokundurulduğunda elektroskoptan çubuğa elektron (e⁻) geçer; topuz ve yapraklar (+) yüklenir.';
      }
    }
  }

  const rodX = 240 + (mode === 'touch' ? 32 : 34 + distance * 1.15);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 7. Ünite (Elektrik Yükleri ve Elektrik Enerjisi)"
        title="Elektroskop ve Elektron Akışı"
        description="Yüklü çubuğu yaklaştır veya dokundur; hareket eden elektronların (e⁻) yaprakları nasıl açıp kapattığını ve topraklamanın etkisini canlı gözlemle."
        accentClass="text-amber-700 dark:text-amber-400"
        lessonRoute={{ name: 'charged-bodies-electroscope' }}
        lessonLabel="Elektroskop Konu"
        icon={Zap}
      />

      <LabTabBar
        ariaLabel="Elektroskop sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'lab', label: 'Canlı Elektroskop' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'lab' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <svg viewBox="0 0 460 320" className="w-full" role="img" aria-label="Elektroskop ve yüklü çubuk simülasyonu">
              <rect x="0" y="0" width="460" height="320" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

              {/* Glass jar */}
              <circle cx="210" cy="215" r="78" className="fill-sky-100/35 dark:fill-sky-900/15 stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />
              <rect x="148" y="286" width="124" height="12" rx="4" className="fill-slate-600 dark:fill-slate-400" />

              {/* Metal rod */}
              <line x1="210" y1="88" x2="210" y2="195" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="6" />
              {/* Metal knob */}
              <circle cx="210" cy="88" r="24" className="fill-amber-400 stroke-amber-700" strokeWidth="2.5" />
              <text x="210" y="93" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
                {knobSign === 'Nötr' ? '0' : knobSign.startsWith('+') ? '+' : '−'}
              </text>

              {/* Leaves */}
              <g transform={`translate(210, 195) rotate(${leafAngle})`}>
                <line x1="0" y1="0" x2="0" y2="62" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
              </g>
              <g transform={`translate(210, 195) rotate(${-leafAngle})`}>
                <line x1="0" y1="0" x2="0" y2="62" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
              </g>

              {/* Leaf angle readout */}
              <text x="210" y="278" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
                Yaprak Açısı: {Math.round(leafAngle * 2)}° ({leafSign})
              </text>

              {/* Electron flow indicator arrows */}
              {rodCharge !== 'neutral' && !grounded && (mode === 'touch' || proximity > 0.25) && (
                <g>
                  <circle
                    cx="210"
                    cy={rodCharge === 'neg' ? 128 + (mode === 'touch' ? 40 : proximity * 45) : 170 - (mode === 'touch' ? 40 : proximity * 45)}
                    r="6"
                    fill="#0284c7"
                  />
                  <text
                    x="190"
                    y="150"
                    textAnchor="end"
                    fontSize="10.5"
                    fontWeight="800"
                    className="fill-sky-700 dark:fill-sky-400"
                  >
                    e⁻ {rodCharge === 'neg' ? '↓' : '↑'}
                  </text>
                </g>
              )}

              {/* Ground wire */}
              {grounded && (
                <g>
                  <path d="M 186 88 H 95 V 225" fill="none" className="stroke-emerald-600" strokeWidth="3" />
                  <line x1="77" y1="225" x2="113" y2="225" className="stroke-emerald-600" strokeWidth="3" />
                  <line x1="83" y1="232" x2="107" y2="232" className="stroke-emerald-600" strokeWidth="3" />
                  <line x1="89" y1="239" x2="101" y2="239" className="stroke-emerald-600" strokeWidth="3" />
                  <text x="95" y="256" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                    Toprak
                  </text>
                </g>
              )}

              {/* Charged rod */}
              <g transform={`translate(${rodX}, 68)`}>
                <rect
                  x="0"
                  y="0"
                  width="110"
                  height="34"
                  rx="8"
                  className={
                    rodCharge === 'neg'
                      ? 'fill-sky-600 stroke-sky-800'
                      : rodCharge === 'pos'
                      ? 'fill-rose-600 stroke-rose-800'
                      : 'fill-slate-400 stroke-slate-600'
                  }
                  strokeWidth="2"
                />
                <text x="55" y="21" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">
                  {rodCharge === 'neg' ? '−  −  −  −' : rodCharge === 'pos' ? '+  +  +  +' : 'Nötr'}
                </text>
              </g>
            </svg>

            {mode === 'approach' && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>Çubuğun Uzaklığı (yaklaştırmak için sola çek)</span>
                  <span className="font-mono tabular-nums">{distance} cm</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            )}
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Deney Kontrolleri</h2>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Çubuğun Yükü</p>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'neg' as ChargeType, label: 'Ebonit (−)' },
                  { id: 'pos' as ChargeType, label: 'Cam (+)' },
                  { id: 'neutral' as ChargeType, label: 'Nötr' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setRodCharge(c.id)}
                    className={`rounded-lg border px-2 py-2 text-xs font-semibold cursor-pointer ${
                      rodCharge === c.id
                        ? 'border-amber-500 bg-amber-500 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Etkileşim Türü</p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode('approach')}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    mode === 'approach'
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Yaklaştır (Etki ile)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('touch')}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    mode === 'touch'
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Dokundur (Temas)
                </button>
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 text-xs font-semibold text-slate-800 cursor-pointer dark:border-slate-700 dark:text-slate-200">
              <span>Topraklama Bağlantısı</span>
              <input
                type="checkbox"
                checked={grounded}
                onChange={(e) => setGrounded(e.target.checked)}
                className="h-4 w-4 accent-emerald-600"
              />
            </label>

            <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {explanation}
            </p>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Elektroskop Testi" />
      )}
    </div>
  );
}
