import React, { useEffect, useState } from 'react';
import { Pause, Play, Sun } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface SeasonsLightAngleLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'orbit' | 'quiz';

const KEY_DATES = [
  { label: '21 Haziran', angle: 0, note: 'KYK: Yaz başlangıcı (en uzun gündüz), GYK: Kış başlangıcı.' },
  { label: '23 Eylül', angle: 90, note: 'Ekinoks: Tüm dünyada gece–gündüz eşittir (12s / 12s).' },
  { label: '21 Aralık', angle: 180, note: 'KYK: Kış başlangıcı (en uzun gece), GYK: Yaz başlangıcı.' },
  { label: '21 Mart', angle: 270, note: 'Ekinoks: KYK’da ilkbahar, GYK’da sonbahar başlar.' },
];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'se-1',
    question: 'Mevsimlerin oluşmasının iki temel nedeni nedir?',
    options: [
      'Dünya’nın Güneş’e yaklaşması ve uzaklaşması',
      'Dünya’nın eksen eğikliği (23°27′) ve Güneş etrafındaki dolanma hareketi',
      'Ay’ın evreleri ve gelgit olayı',
      'Dünya’nın kendi ekseni etrafında dönmesi',
    ],
    correctIndex: 1,
    explanation: 'Dünya’nın eksen eğikliği ve yıllık dolanma hareketi güneş ışınlarının düşme açısını değiştirerek mevsimleri oluşturur.',
  },
  {
    id: 'se-2',
    question: 'Güneş ışınları bir bölgeye ne kadar dik açıyla düşerse aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Aydınlanan alan genişler, sıcaklık düşer',
      'Birim yüzeye düşen enerji artar, gölge boyu kısalır',
      'Gölge boyu maksimum olur',
      'Gündüz süresi kısalır',
    ],
    correctIndex: 1,
    explanation: 'Dik gelen ışınlar daha dar bir alana yoğun enerji bırakır ve gölge boyunu kısaltır.',
  },
  {
    id: 'se-3',
    question: '21 Haziran tarihinde öğle vakti güneş ışınları hangi dönenceye dik düşer?',
    options: ['Ekvator’a', 'Yengeç Dönencesi’ne (KYK)', 'Oğlak Dönencesi’ne (GYK)', 'Kutup Dairesi’ne'],
    correctIndex: 1,
    explanation: '21 Haziran’da Kuzey Yarım Küre Güneş’e dönüktür ve ışınlar Yengeç Dönencesi’ne dik düşer.',
  },
  {
    id: 'se-4',
    question: '21 Aralık’ta Güney Yarım Küre’de hangi mevsim başlar?',
    options: ['Kış', 'İlkbahar', 'Sonbahar', 'Yaz'],
    correctIndex: 3,
    explanation: 'Aynı tarihte yarım kürelerde zıt mevsimler yaşanır; KYK’da kış başlarken GYK’da yaz başlar.',
  },
  {
    id: 'se-5',
    question: '21 Mart ve 23 Eylül tarihlerinin ortak özelliği nedir?',
    options: [
      'En uzun gecenin yaşanması',
      'Tüm dünyada gece ve gündüz süresinin eşit olması (12 saat)',
      'Sadece kutuplarda yaz yaşanması',
      'Güneş ışınlarının Oğlak Dönencesi’ne dik düşmesi',
    ],
    correctIndex: 1,
    explanation: 'Ekinoks tarihlerinde güneş ışınları Ekvator’a dik düşer ve gece–gündüz eşitlenir.',
  },
];

export default function SeasonsLightAngleLabPage({ onNavigate }: SeasonsLightAngleLabPageProps) {
  const [tab, setTab] = useState<TabKey>('orbit');
  const [angle, setAngle] = useState(0); // 0=Jun21, 90=Sep23, 180=Dec21, 270=Mar21
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setAngle((prev) => (prev + 1.5) % 360);
    }, 45);
    return () => window.clearInterval(id);
  }, [playing]);

  const rad = (angle * Math.PI) / 180;
  // cos(rad): +1 at Jun21 (NH toward sun), 0 at equinox, -1 at Dec21 (SH toward sun)
  const tiltEffect = Math.cos(rad);
  const nhAngleDeg = Math.round(50 + tiltEffect * 32); // 18°..82°
  const shAngleDeg = Math.round(50 - tiltEffect * 32);
  const nhDayHours = Number((12 + tiltEffect * 3.5).toFixed(1));
  const shDayHours = Number((12 - tiltEffect * 3.5).toFixed(1));
  const nhShadowPct = Math.round(100 - ((nhAngleDeg - 15) / 70) * 80); // shorter when steeper
  const shShadowPct = Math.round(100 - ((shAngleDeg - 15) / 70) * 80);

  const nhSeason =
    angle < 45 || angle >= 315
      ? 'Yaz'
      : angle < 135
      ? 'Sonbahar'
      : angle < 225
      ? 'Kış'
      : 'İlkbahar';
  const shSeason =
    angle < 45 || angle >= 315
      ? 'Kış'
      : angle < 135
      ? 'İlkbahar'
      : angle < 225
      ? 'Yaz'
      : 'Sonbahar';

  // Orbit position (sun center at 240, 145)
  const orbitRx = 160;
  const orbitRy = 95;
  const earthX = 240 + Math.cos(rad + Math.PI) * orbitRx; // Jun21 left (axis tilted right toward sun)
  const earthY = 145 + Math.sin(rad + Math.PI) * orbitRy;

  // Beam spread width on ground (narrow = concentrated, wide = spread)
  const nhSpread = Math.round(100 - ((nhAngleDeg - 15) / 70) * 58);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 1. Ünite (Mevsimler ve İklim)"
        title="Mevsimler ve Güneş Işını Geliş Açısı"
        description="Dünya’yı yörüngede döndürerek 23°27′ eksen eğikliğinin yarım kürelere düşen ışık açısını, gölge boyunu ve gece–gündüz süresini nasıl değiştirdiğini canlı gözlemle."
        accentClass="text-amber-700 dark:text-amber-400"
        lessonRoute={{ name: 'seasons' }}
        lessonLabel="Mevsimler Konu"
        icon={Sun}
      />

      <LabTabBar
        ariaLabel="Mevsimler sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'orbit', label: 'Yörünge ve Işık Açısı' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'orbit' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {KEY_DATES.map((d) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setAngle(d.angle);
                    }}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      Math.abs(angle - d.angle) < 12
                        ? 'border-amber-500 bg-amber-500 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Durdur' : 'Yörüngeyi Oynat'}
              </button>
            </div>

            <svg viewBox="0 0 480 290" className="w-full" role="img" aria-label="Dünya yörüngesi ve eksen eğikliği">
              <rect x="0" y="0" width="480" height="290" rx="14" className="fill-slate-900 dark:fill-slate-950" />

              {/* Orbit ellipse */}
              <ellipse
                cx="240"
                cy="145"
                rx={orbitRx}
                ry={orbitRy}
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />

              {/* Date markers */}
              <text x="58" y="149" fontSize="10" fontWeight="700" fill="#fde68a" textAnchor="end">21 Haz</text>
              <text x="422" y="149" fontSize="10" fontWeight="700" fill="#bae6fd" textAnchor="start">21 Ara</text>
              <text x="240" y="34" fontSize="10" fontWeight="700" fill="#cbd5e1" textAnchor="middle">23 Eyl</text>
              <text x="240" y="266" fontSize="10" fontWeight="700" fill="#cbd5e1" textAnchor="middle">21 Mar</text>

              {/* Sun */}
              <circle cx="240" cy="145" r="34" fill="#f59e0b" opacity="0.2" />
              <circle cx="240" cy="145" r="24" fill="#f59e0b" />
              <text x="240" y="149" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
                Güneş
              </text>

              {/* Rays toward Earth */}
              <line
                x1="240"
                y1="145"
                x2={earthX}
                y2={earthY}
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.7"
              />

              {/* Earth tilted 23.5 deg */}
              <g transform={`translate(${earthX}, ${earthY})`}>
                <g transform="rotate(23.5)">
                  <circle cx="0" cy="0" r="18" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
                  <path d="M -18 0 H 18" stroke="#fef08a" strokeWidth="1.2" opacity="0.9" />
                  <line x1="0" y1="-26" x2="0" y2="26" stroke="#f8fafc" strokeWidth="2" />
                  <text x="0" y="-29" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e2e8f0">K</text>
                  <text x="0" y="35" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e2e8f0">G</text>
                </g>
              </g>
            </svg>

            <input
              type="range"
              min={0}
              max={359}
              value={Math.round(angle)}
              onChange={(e) => {
                setPlaying(false);
                setAngle(Number(e.target.value));
              }}
              aria-label="Yörünge açısı"
              className="w-full accent-amber-500 cursor-pointer"
            />
          </section>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Yarım Küre Karşılaştırması
            </h2>

            {/* Beam angle visual for NH */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>KYK Güneş Işını Açısı</span>
                <span className="font-mono tabular-nums text-amber-700 dark:text-amber-400">{nhAngleDeg}°</span>
              </div>
              <svg viewBox="0 0 320 90" className="w-full rounded-xl bg-slate-50 dark:bg-slate-950/70" role="img" aria-label="Işık düşme açısı">
                <line x1="20" y1="74" x2="300" y2="74" className="stroke-slate-500" strokeWidth="2.5" />
                <polygon
                  points={`${160 - Math.cos((nhAngleDeg * Math.PI) / 180) * 80 - 14},10 ${160 - Math.cos((nhAngleDeg * Math.PI) / 180) * 80 + 14},10 ${160 + nhSpread / 2},74 ${160 - nhSpread / 2},74`}
                  fill="#f59e0b"
                  opacity="0.4"
                />
                <text x="160" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
                  Aydınlanan Alan Genişliği: {nhSpread} birim
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
              <div className="space-y-2">
                <p className="font-bold text-slate-900 dark:text-slate-100">Kuzey (KYK)</p>
                <p className="text-sm font-extrabold text-amber-700 dark:text-amber-400">{nhSeason}</p>
                <p className="text-slate-500 dark:text-slate-400">
                  Gündüz: <strong className="font-mono tabular-nums text-slate-800 dark:text-slate-200">{nhDayHours} sa</strong>
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Gece: <strong className="font-mono tabular-nums text-slate-800 dark:text-slate-200">{(24 - nhDayHours).toFixed(1)} sa</strong>
                </p>
                <div>
                  <span className="text-slate-500">Gölge boyu</span>
                  <div className="mt-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-2 rounded-full bg-sky-600" style={{ width: `${nhShadowPct}%` }} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-bold text-slate-900 dark:text-slate-100">Güney (GYK)</p>
                <p className="text-sm font-extrabold text-sky-700 dark:text-sky-400">{shSeason}</p>
                <p className="text-slate-500 dark:text-slate-400">
                  Gündüz: <strong className="font-mono tabular-nums text-slate-800 dark:text-slate-200">{shDayHours} sa</strong>
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Gece: <strong className="font-mono tabular-nums text-slate-800 dark:text-slate-200">{(24 - shDayHours).toFixed(1)} sa</strong>
                </p>
                <div>
                  <span className="text-slate-500">Gölge boyu</span>
                  <div className="mt-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-2 rounded-full bg-amber-500" style={{ width: `${shShadowPct}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              Işınlar <strong>dik</strong> geldiğinde aynı enerji daha dar alana odaklanır, sıcaklık artar ve gölge kısalır. <strong>Eğik</strong> geldiğinde geniş alana yayılır.
            </p>
          </aside>
        </div>
      ) : (
        <LabQuizPanel items={QUIZ_ITEMS} title="Mevsimler ve İklim Testi" />
      )}
    </div>
  );
}
