import React, { useState } from 'react';
import { Maximize2, Shrink, Square } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface IdentitiesAreaLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type IdentityTab = 'sum-sq' | 'diff-sq' | 'diff-of-sq' | 'quiz';

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'id-1',
    question: '(x + 3)² özdeşliğinin alan modelindeki 4 parçanın toplamı hangisidir?',
    options: ['x² + 9', 'x² + 3x + 9', 'x² + 6x + 9', '2x² + 6'],
    correctIndex: 2,
    explanation: 'Büyük kare x², iki dikdörtgen 3x + 3x = 6x ve küçük kare 3² = 9 olduğundan toplam x² + 6x + 9 olur.',
  },
  {
    id: 'id-2',
    question: 'Bir kenarı a olan kareden bir kenarı b olan küçük kare kesilip çıkarıldığında kalan alan hangi özdeşlikle ifade edilir?',
    options: ['(a − b)²', 'a² − b² = (a − b)(a + b)', 'a² + b²', '2(a − b)'],
    correctIndex: 1,
    explanation: 'Kalan L şeklindeki parça kesilip yan yana getirildiğinde kenarları (a − b) ve (a + b) olan bir dikdörtgen oluşur.',
  },
  {
    id: 'id-3',
    question: '(2x − 5)² ifadesinin açılımı aşağıdakilerden hangisidir?',
    options: ['4x² − 25', '4x² − 10x + 25', '4x² − 20x + 25', '2x² − 20x + 25'],
    correctIndex: 2,
    explanation: '(2x)² − 2·(2x)·5 + 5² = 4x² − 20x + 25 bulunur.',
  },
  {
    id: 'id-4',
    question: 'a = 7 ve b = 3 için a² − b² değeri kaçtır?',
    options: ['16', '40', '49', '58'],
    correctIndex: 1,
    explanation: '(7 − 3)(7 + 3) = 4 × 10 = 40 olarak hızlıca hesaplanır.',
  },
  {
    id: 'id-5',
    question: '(a − b)² açılımında sondaki b² terimi neden toplama (+) işaretlidir?',
    options: [
      'a²’den iki dikdörtgen çıkarıldığında b² köşesi iki kez çıkarıldığı için geri eklenir',
      'a sayısı her zaman negatiftir',
      'b² her zaman sıfırdır',
      'Çarpma işleminin değişme özelliği yüzünden',
    ],
    correctIndex: 0,
    explanation: 'İki adet a·b şeridini çıkarırken kesiştikleri b² köşesi iki kere silinmiş olur; dengelemek için +b² eklenir.',
  },
];

export default function IdentitiesAreaLabPage({ onNavigate }: IdentitiesAreaLabPageProps) {
  const [tab, setTab] = useState<IdentityTab>('sum-sq');
  const [aVal, setAVal] = useState(6);
  const [bVal, setBVal] = useState(3);
  const [separated, setSeparated] = useState(false);

  const safeB = tab === 'sum-sq' ? bVal : Math.min(bVal, aVal - 1);
  const unit = tab === 'sum-sq' ? 240 / (aVal + safeB) : 240 / aVal;
  const aPx = aVal * unit;
  const bPx = safeB * unit;
  const gap = separated ? 14 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="8. Sınıf · 5. Ünite (Cebirsel İfadeler ve Özdeşlikler)"
        title="Özdeşliklerin Alan İspatı"
        description="a ve b kenarlarını değiştir, parçaları ayırıp birleştirerek (a+b)², (a−b)² ve a²−b² özdeşliklerinin geometrik alan karşılığını canlı gör."
        accentClass="text-emerald-700 dark:text-emerald-400"
        lessonRoute={{ name: 'identities' }}
        lessonLabel="Özdeşlikler Konu"
        icon={Square}
      />

      <LabTabBar
        ariaLabel="Özdeşlik sekmeleri"
        activeTab={tab}
        onChange={(next) => {
          setTab(next);
          setSeparated(false);
        }}
        tabs={[
          { key: 'sum-sq', label: '(a + b)²' },
          { key: 'diff-sq', label: '(a − b)²' },
          { key: 'diff-of-sq', label: 'a² − b²' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab !== 'quiz' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                {tab === 'sum-sq' && `(a + b)² = a² + 2ab + b²`}
                {tab === 'diff-sq' && `(a − b)² = a² − 2ab + b²`}
                {tab === 'diff-of-sq' && `a² − b² = (a − b)(a + b)`}
              </div>

              <button
                type="button"
                onClick={() => setSeparated((s) => !s)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                {separated ? <Shrink className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                {separated
                  ? 'Parçaları Birleştir'
                  : tab === 'diff-of-sq'
                  ? 'Kes ve Dikdörtgene Dönüştür'
                  : 'Parçaları Ayır'}
              </button>
            </div>

            <div className="w-full overflow-x-auto">
              {tab === 'sum-sq' && (
                <svg viewBox="0 0 420 330" className="w-full max-w-[460px] mx-auto" role="img" aria-label="(a+b)^2 alan modeli">
                  <rect x="0" y="0" width="420" height="330" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
                  <g transform={`translate(${90 - gap / 2}, ${42 - gap / 2})`}>
                    {/* a^2 */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${-gap / 2}px, ${-gap / 2}px)` }}>
                      <rect x="0" y="0" width={aPx} height={aPx} rx="6" className="fill-sky-500/90" />
                      <text x={aPx / 2} y={aPx / 2 - 4} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">a²</text>
                      <text x={aPx / 2} y={aPx / 2 + 13} textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="600">{aVal * aVal}</text>
                    </g>

                    {/* ab top right */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${aPx + gap / 2}px, ${-gap / 2}px)` }}>
                      <rect x="0" y="0" width={bPx} height={aPx} rx="6" className="fill-amber-500/90" />
                      <text x={bPx / 2} y={aPx / 2 - 3} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">ab</text>
                      <text x={bPx / 2} y={aPx / 2 + 12} textAnchor="middle" fill="#fef3c7" fontSize="10" fontWeight="600">{aVal * safeB}</text>
                    </g>

                    {/* ab bottom left */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${-gap / 2}px, ${aPx + gap / 2}px)` }}>
                      <rect x="0" y="0" width={aPx} height={bPx} rx="6" className="fill-amber-500/90" />
                      <text x={aPx / 2} y={bPx / 2 - 3} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">ab</text>
                      <text x={aPx / 2} y={bPx / 2 + 12} textAnchor="middle" fill="#fef3c7" fontSize="10" fontWeight="600">{aVal * safeB}</text>
                    </g>

                    {/* b^2 */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${aPx + gap / 2}px, ${aPx + gap / 2}px)` }}>
                      <rect x="0" y="0" width={bPx} height={bPx} rx="6" className="fill-emerald-500/90" />
                      <text x={bPx / 2} y={bPx / 2 - 2} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">b²</text>
                      <text x={bPx / 2} y={bPx / 2 + 12} textAnchor="middle" fill="#d1fae5" fontSize="9.5" fontWeight="600">{safeB * safeB}</text>
                    </g>
                  </g>

                  {/* side annotations */}
                  <text x="210" y="308" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
                    Kenar: a + b = {aVal} + {safeB} = {aVal + safeB}
                  </text>
                </svg>
              )}

              {tab === 'diff-sq' && (
                <svg viewBox="0 0 420 330" className="w-full max-w-[460px] mx-auto" role="img" aria-label="(a-b)^2 alan modeli">
                  <rect x="0" y="0" width="420" height="330" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
                  <g transform={`translate(${90 - gap / 2}, ${38 - gap / 2})`}>
                    {/* (a-b)^2 */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${-gap / 2}px, ${-gap / 2}px)` }}>
                      <rect x="0" y="0" width={aPx - bPx} height={aPx - bPx} rx="6" className="fill-emerald-500/90" />
                      <text x={(aPx - bPx) / 2} y={(aPx - bPx) / 2 - 4} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">(a−b)²</text>
                      <text x={(aPx - bPx) / 2} y={(aPx - bPx) / 2 + 12} textAnchor="middle" fill="#d1fae5" fontSize="10.5" fontWeight="600">{(aVal - safeB) ** 2}</text>
                    </g>

                    {/* subtracted strip right */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${aPx - bPx + gap / 2}px, ${-gap / 2}px)` }}>
                      <rect x="0" y="0" width={bPx} height={aPx - bPx} rx="6" className="fill-rose-500/75" />
                      <text x={bPx / 2} y={(aPx - bPx) / 2} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">−(a−b)b</text>
                    </g>

                    {/* subtracted strip bottom */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${-gap / 2}px, ${aPx - bPx + gap / 2}px)` }}>
                      <rect x="0" y="0" width={aPx - bPx} height={bPx} rx="6" className="fill-rose-500/75" />
                      <text x={(aPx - bPx) / 2} y={bPx / 2 + 4} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">−(a−b)b</text>
                    </g>

                    {/* overlap corner b^2 */}
                    <g style={{ transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)', transform: `translate(${aPx - bPx + gap / 2}px, ${aPx - bPx + gap / 2}px)` }}>
                      <rect x="0" y="0" width={bPx} height={bPx} rx="6" className="fill-amber-500/90" />
                      <text x={bPx / 2} y={bPx / 2 - 2} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">b²</text>
                      <text x={bPx / 2} y={bPx / 2 + 11} textAnchor="middle" fill="#fef3c7" fontSize="8.5" fontWeight="600">2 kez −</text>
                    </g>
                  </g>

                  <text x="210" y="308" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
                    Büyük kare a² = {aVal * aVal} içinde kalan yeşil alan: ({aVal} − {safeB})² = {(aVal - safeB) ** 2}
                  </text>
                </svg>
              )}

              {tab === 'diff-of-sq' && (
                <svg viewBox="0 0 460 320" className="w-full max-w-[500px] mx-auto" role="img" aria-label="a^2 - b^2 alan modeli">
                  <rect x="0" y="0" width="460" height="320" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
                  <g transform={`translate(${separated ? 42 : 110}, 40)`}>
                    {/* Main remaining rectangle (a-b) x a */}
                    <rect x="0" y="0" width={aPx - bPx} height={aPx} rx="6" className="fill-sky-600/90" />
                    <text x={(aPx - bPx) / 2} y={aPx / 2 - 4} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">
                      (a−b)·a
                    </text>
                    <text x={(aPx - bPx) / 2} y={aPx / 2 + 12} textAnchor="middle" fill="#e0f2fe" fontSize="10">
                      {(aVal - safeB) * aVal}
                    </text>

                    {/* Removed b^2 ghost */}
                    <rect
                      x={aPx - bPx}
                      y={0}
                      width={bPx}
                      height={bPx}
                      rx="6"
                      className="fill-rose-500/20 stroke-rose-400"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <text x={aPx - bPx + bPx / 2} y={bPx / 2 + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-400">
                      −b²
                    </text>

                    {/* Moving strip b x (a-b) */}
                    <g
                      style={{
                        transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
                        transform: separated
                          ? `translate(${aPx - bPx + 8}px, ${aPx - (aPx - bPx)}px)`
                          : `translate(${aPx - bPx}px, ${bPx}px)`,
                      }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width={separated ? bPx : bPx}
                        height={aPx - bPx}
                        rx="6"
                        className="fill-emerald-500/90"
                      />
                    </g>

                    {/* Better visual: when separated show full (a+b) x (a-b) bar below */}
                    {separated && (
                      <g transform="translate(0, 12)">
                        <rect x="190" y="65" width={Math.min(180, (aVal + safeB) * 16)} height={Math.max(28, (aVal - safeB) * 18)} rx="6" className="fill-indigo-600/90" />
                        <text
                          x={190 + Math.min(180, (aVal + safeB) * 16) / 2}
                          y={65 + Math.max(28, (aVal - safeB) * 18) / 2 + 4}
                          textAnchor="middle"
                          fill="#fff"
                          fontSize="11.5"
                          fontWeight="700"
                        >
                          (a−b)(a+b) = {aVal - safeB} × {aVal + safeB}
                        </text>
                        <text
                          x={190 + Math.min(180, (aVal + safeB) * 16) / 2}
                          y={55}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          className="fill-slate-600 dark:fill-slate-300"
                        >
                          Aynı Alan: {aVal * aVal - safeB * safeB}
                        </text>
                      </g>
                    )}
                  </g>

                  <text x="230" y="302" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
                    {aVal}² − {safeB}² = {aVal * aVal} − {safeB * safeB} = {aVal * aVal - safeB * safeB}
                  </text>
                </svg>
              )}
            </div>
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Kenar Uzunlukları</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>a kenarı</span>
                  <span className="font-mono font-bold tabular-nums">{aVal}</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={9}
                  value={aVal}
                  onChange={(e) => {
                    const nextA = Number(e.target.value);
                    setAVal(nextA);
                    if (tab !== 'sum-sq' && bVal >= nextA) setBVal(nextA - 1);
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span>b kenarı</span>
                  <span className="font-mono font-bold tabular-nums">{safeB}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={tab === 'sum-sq' ? 7 : aVal - 1}
                  value={safeB}
                  onChange={(e) => setBVal(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3 text-sm dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Adım Adım Doğrulama</p>

              {tab === 'sum-sq' && (
                <div className="space-y-2 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <div>({aVal} + {safeB})² = {aVal + safeB}² = <strong className="text-emerald-700 dark:text-emerald-400">{(aVal + safeB) ** 2}</strong></div>
                  <div>a² + 2ab + b² = {aVal * aVal} + {2 * aVal * safeB} + {safeB * safeB} = <strong className="text-emerald-700 dark:text-emerald-400">{aVal * aVal + 2 * aVal * safeB + safeB * safeB}</strong></div>
                </div>
              )}

              {tab === 'diff-sq' && (
                <div className="space-y-2 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <div>({aVal} − {safeB})² = {aVal - safeB}² = <strong className="text-emerald-700 dark:text-emerald-400">{(aVal - safeB) ** 2}</strong></div>
                  <div>a² − 2ab + b² = {aVal * aVal} − {2 * aVal * safeB} + {safeB * safeB} = <strong className="text-emerald-700 dark:text-emerald-400">{aVal * aVal - 2 * aVal * safeB + safeB * safeB}</strong></div>
                </div>
              )}

              {tab === 'diff-of-sq' && (
                <div className="space-y-2 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <div>a² − b² = {aVal * aVal} − {safeB * safeB} = <strong className="text-emerald-700 dark:text-emerald-400">{aVal * aVal - safeB * safeB}</strong></div>
                  <div>(a − b)(a + b) = {aVal - safeB} × {aVal + safeB} = <strong className="text-emerald-700 dark:text-emerald-400">{(aVal - safeB) * (aVal + safeB)}</strong></div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {tab === 'sum-sq' && 'Bir kenarı (a + b) olan büyük karenin alanı; bir adet a², iki adet ab ve bir adet b² parçasının toplamına eşittir.'}
              {tab === 'diff-sq' && 'a² karesinden iki ab şeridi çıkarılırken kesişimdeki b² köşesi iki kere silinir; bu yüzden formülde +b² geri eklenir.'}
              {tab === 'diff-of-sq' && 'b² köşesi çıkarıldığında kalan iki parça birleşerek kenarları (a − b) ve (a + b) olan tek bir dikdörtgen oluşturur.'}
            </div>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Özdeşlikler Testi" />
      )}
    </div>
  );
}
