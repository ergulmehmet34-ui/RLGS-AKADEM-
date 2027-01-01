import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface AtmosphericPressurePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

const INVARIANT_CARDS = [
  {
    id: 'inv-1',
    condition: 'Cam borunun kalınlığı artarsa',
    result: 'h değişmez',
    unchanged: true,
    note: 'Aynı rakım ve sıcaklıkta ince ve kalın boruda dikey cıva yüksekliği eşittir.',
  },
  {
    id: 'inv-2',
    condition: 'Cam boru eğik tutulursa',
    result: 'Dikey h değişmez',
    unchanged: true,
    note: 'Cıvanın eğik boyu uzar; ancak sıvı yüzeyinden ölçülen dik yükseklik aynı kalır.',
  },
  {
    id: 'inv-3',
    condition: 'Boru cıvaya daha çok daldırılırsa',
    result: 'Dikey h değişmez',
    unchanged: true,
    note: 'Üstteki boşluk kısalır fakat cıva yüzeyi ile üst seviye arasındaki dik mesafe korunur.',
  },
  {
    id: 'inv-4',
    condition: 'Daha yüksek rakıma çıkılırsa',
    result: 'h azalır',
    unchanged: false,
    note: 'Üstteki hava tabakası inceldiği için açık hava basıncı düşer ve cıva seviyesi iner.',
  },
];

interface ExampleDrill {
  id: string;
  scenario: string;
  answer: 'Açık Hava Basıncı' | 'Kapalı Kap Gaz Basıncı' | 'Sıvı Basıncı' | 'Katı Basıncı';
  explanation: string;
}

const EXAMPLE_DRILLS: ExampleDrill[] = [
  {
    id: 'ex-1',
    scenario: 'Ağzı kâğıtla kapatılıp ters çevrilen su dolu bardaktan suyun dökülmemesi',
    answer: 'Açık Hava Basıncı',
    explanation: 'Alttan yukarı yönlü etki eden açık hava basıncı kâğıdı dengede tutar.',
  },
  {
    id: 'ex-2',
    scenario: 'İçindeki hava çekilen teneke kutunun dışarıdan içeri doğru büzülmesi',
    answer: 'Açık Hava Basıncı',
    explanation: 'İç basınç azalınca dışarıdaki açık hava basıncı kutuyu ezer.',
  },
  {
    id: 'ex-3',
    scenario: 'Araç lastiğine pompa ile hava basıldığında lastiğin her yönden sertleşmesi',
    answer: 'Kapalı Kap Gaz Basıncı',
    explanation: 'Kapalı kaptaki gaz tanecikleri tüm iç yüzeylere eşit basınç uygular.',
  },
  {
    id: 'ex-4',
    scenario: 'Pipetle meyve suyu içerken sıvının pipetin içinde yukarı yükselmesi',
    answer: 'Açık Hava Basıncı',
    explanation: 'İçerideki hava çekildiğinde yüzeydeki açık hava basıncı sıvıyı pipete iter.',
  },
  {
    id: 'ex-5',
    scenario: 'Baraj duvarlarının alt kısımlarının üst kısımlarından daha kalın yapılması',
    answer: 'Sıvı Basıncı',
    explanation: 'Derinlik arttıkça suyun duvara uyguladığı sıvı basıncı büyür.',
  },
  {
    id: 'ex-6',
    scenario: 'Toplu iğne ve raptiyenin ucunun sivri yapılması',
    answer: 'Katı Basıncı',
    explanation: 'Temas yüzey alanı küçültülerek katı basıncı artırılır.',
  },
];

interface AtmoQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const ATMO_QUIZ: AtmoQuizQ[] = [
  {
    id: 'ah-1',
    stem: 'Açık hava basıncını cıva dolu cam boru ile ilk kez ölçen bilim insanı ve açık hava basıncını ölçen araç hangisidir?',
    options: [
      'Blaise Pascal · Manometre',
      'Evangelista Torricelli · Barometre',
      'Galileo Galilei · Termometre',
      'Isaac Newton · Dinamometre',
    ],
    correctIndex: 1,
    explanation:
      'Açık hava basıncı Evangelista Torricelli tarafından ölçülmüştür; ölçüm aracına barometre denir.',
  },
  {
    id: 'ah-2',
    stem: 'Deniz seviyesinde ve 0 °C’de yapılan Toriçelli deneyinde cam borudaki cıva yüksekliği kaç cm olarak ölçülmüştür?',
    options: ['50 cm', '76 cm', '100 cm', '103 cm'],
    correctIndex: 1,
    explanation:
      '1 atmosfer (1 atm) standart açık hava basıncı deniz seviyesinde ve 0 °C’de 76 cmHg’dir.',
  },
  {
    id: 'ah-3',
    stem: 'Toriçelli deneyinde cıva yerine yoğunluğu çok daha küçük olan su kullanılsaydı borudaki sıvı yüksekliği nasıl değişirdi?',
    options: [
      'Değişmezdi (76 cm olurdu).',
      'Azalırdı.',
      'Büyük ölçüde artardı (yaklaşık 10,3 m olurdu).',
      'Sıvı hiç yükselmezdi.',
    ],
    correctIndex: 2,
    explanation:
      'Sıvı yoğunluğu küçüldükçe aynı açık hava basıncını dengelemek için gereken sütun yüksekliği artar (13,6 × 0,76 m ≈ 10,3 m).',
  },
  {
    id: 'ah-4',
    stem: 'Deniz seviyesinden yüksek bir dağın zirvesine çıkıldıkça açık hava basıncı ve barometredeki cıva seviyesi nasıl değişir?',
    options: [
      'Açık hava basıncı artar, cıva seviyesi yükselir.',
      'Açık hava basıncı azalır, cıva seviyesi düşer.',
      'İkisi de değişmez.',
      'Açık hava basıncı azalır, cıva seviyesi yükselir.',
    ],
    correctIndex: 1,
    explanation:
      'Yükseklere çıkıldıkça atmosfer tabakasının kalınlığı ve yoğunluğu azaldığından açık hava basıncı ile cıva seviyesi düşer.',
  },
  {
    id: 'ah-5',
    stem: 'Toriçelli düzeneğinde aynı sıcaklıkta aşağıdakilerden hangisi yapılırsa cam borudaki dikey cıva yüksekliği (h) değişir?',
    options: [
      'Daha geniş bir cam boru kullanmak',
      'Cam boruyu eğik tutmak',
      'Cam boruyu cıva kabına biraz daha daldırmak',
      'Deneyi deniz seviyesinden daha yüksek bir yaylada yapmak',
    ],
    correctIndex: 3,
    explanation:
      'Boru kesiti, eğimi ve daldırma miktarı dikey yüksekliği değiştirmez; yalnızca rakım (dış basınç), sıcaklık veya sıvı cinsi değiştirir.',
  },
  {
    id: 'ah-6',
    stem: 'Ağzı bir kâğıtla kapatılıp hızlıca ters çevrilen su dolu bardaktan suyun dökülmemesi aşağıdakilerden hangisiyle açıklanır?',
    options: [
      'Kâğıdın suyu mıknatıs gibi çekmesi',
      'Açık hava basıncının kâğıda yukarı yönlü etki etmesi',
      'Bardaktaki suyun aniden donması',
      'Yer çekiminin yok olması',
    ],
    correctIndex: 1,
    explanation:
      'Dışarıdan kâğıdın alt yüzeyine etki eden açık hava basıncı suyun ağırlığını dengeleyerek dökülmesini engeller.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function AtmosphericPressurePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AtmosphericPressurePageProps) {
  const [altitudeM, setAltitudeM] = useState(0);
  const [fluid, setFluid] = useState<'mercury' | 'water'>('mercury');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-3');

  const sim = useMemo(() => {
    // Realistic linear approximation ~1 cmHg per 105 m for educational clarity
    const cmHg = Math.max(46, Math.round(76 - altitudeM / 105));
    const waterM = (cmHg / 100) * 13.6;
    const columnHeightPx =
      fluid === 'mercury'
        ? Math.round((cmHg / 76) * 124)
        : 146; // Visual max when water is chosen
    const envLabel =
      altitudeM === 0
        ? 'Deniz seviyesi'
        : altitudeM <= 1000
          ? 'Şehir / Tepe'
          : altitudeM <= 2000
            ? 'Yüksek yayla'
            : 'Dağ zirvesi';
    const atmRatio = cmHg / 76;
    return { cmHg, waterM, columnHeightPx, envLabel, atmRatio };
  }, [altitudeM, fluid]);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = EXAMPLE_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = ATMO_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = ATMO_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Konu yolu"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Açık Hava Basıncı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 3. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Açık Hava Basıncı
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Toriçelli deneyinde rakım ve sıvı cinsini değiştirerek barometre seviyesinin
            nasıl değiştiğini canlı izle, dikey yüksekliği etkilemeyen kuralları incele
            ve günlük yaşam örneklerini sınıflandır.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 lg:self-auto ${
            isCompleted
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isCompleted ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </header>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Deniz Seviyesi (0 °C)</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            76 cmHg (1 atm)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Ölçüm Aracı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Barometre
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Torricelli Barometer Simulator */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Canlı Toriçelli Deneyi ve Rakım Simülatörü
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Deniz seviyesinden yükseklere çıkıldıkça atmosferdeki hava miktarı azalır ve
            borudaki sıvı seviyesi düşer.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* SVG Barometer */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 280 245"
                className="h-60 w-full max-w-[280px]"
                role="img"
                aria-label="Toriçelli barometre deneyi düzeneği"
              >
                {/* Downward air pressure arrows */}
                {[58, 86, 194, 222].map((ax) => (
                  <g key={ax} opacity={0.35 + sim.atmRatio * 0.65}>
                    <line
                      x1={ax}
                      y1="142"
                      x2={ax}
                      y2="168"
                      stroke="#047857"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${ax - 5},163 L ${ax},170 L ${ax + 5},163`}
                      fill="none"
                      stroke="#047857"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                ))}
                <text
                  x="58"
                  y="134"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#047857"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  P₀
                </text>
                <text
                  x="222"
                  y="134"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#047857"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  P₀
                </text>

                {/* Trough liquid */}
                <rect
                  x="38"
                  y="174"
                  width="204"
                  height="42"
                  rx="2"
                  fill={fluid === 'mercury' ? '#94A3B8' : '#7DD3FC'}
                />
                {/* Trough glass wall */}
                <path
                  d="M 38,164 L 38,216 L 242,216 L 242,164"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                />

                {/* Inverted glass tube */}
                <rect
                  x="124"
                  y="24"
                  width="32"
                  height="168"
                  rx="12"
                  fill="#FFFFFF"
                  stroke="#334155"
                  strokeWidth="2.5"
                />
                {/* Liquid column inside tube */}
                <rect
                  x="126.5"
                  y={174 - sim.columnHeightPx}
                  width="27"
                  height={sim.columnHeightPx + 16}
                  fill={fluid === 'mercury' ? '#64748B' : '#0EA5E9'}
                />

                {/* Top vacuum label */}
                {fluid === 'mercury' && (
                  <text
                    x="140"
                    y="40"
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="600"
                    fill="#64748B"
                    fontFamily="DM Sans, sans-serif"
                  >
                    Boşluk
                  </text>
                )}

                {/* Vertical height bracket */}
                <line
                  x1="170"
                  y1={174 - sim.columnHeightPx}
                  x2="170"
                  y2="174"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                />
                <line
                  x1="165"
                  y1={174 - sim.columnHeightPx}
                  x2="175"
                  y2={174 - sim.columnHeightPx}
                  stroke="#0F172A"
                  strokeWidth="1.8"
                />
                <line
                  x1="165"
                  y1="174"
                  x2="175"
                  y2="174"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                />
                <text
                  x="178"
                  y={174 - sim.columnHeightPx / 2 + 4}
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {fluid === 'mercury'
                    ? `${sim.cmHg} cm`
                    : `${formatTr(sim.waterM, 1)} m!`}
                </text>

                <text
                  x="140"
                  y="234"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#334155"
                  fontFamily="DM Sans, sans-serif"
                >
                  {fluid === 'mercury'
                    ? 'Cıva (d = 13,6 g/cm³)'
                    : 'Su (d = 1,0 g/cm³) — boru taşar!'}
                </text>
              </svg>
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="atmo-alt">Rakım (Deniz seviyesinden yükseklik)</label>
                  <span className="font-mono text-base font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {altitudeM.toLocaleString('tr-TR')} m · {sim.envLabel}
                  </span>
                </div>
                <input
                  id="atmo-alt"
                  type="range"
                  min={0}
                  max={3000}
                  step={500}
                  value={altitudeM}
                  onChange={(e) => setAltitudeM(Number(e.target.value))}
                  className="mt-2.5 w-full accent-emerald-700"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>0 m</span>
                  <span>1000 m</span>
                  <span>2000 m</span>
                  <span>3000 m</span>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Kullanılan Sıvı
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFluid('mercury')}
                      className={`h-9 rounded-md border text-xs font-semibold transition-colors ${
                        fluid === 'mercury'
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      Cıva (13,6 g/cm³)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFluid('water')}
                      className={`h-9 rounded-md border text-xs font-semibold transition-colors ${
                        fluid === 'water'
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      Su (1,0 g/cm³)
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Ölçülen Açık Hava Basıncı
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {sim.cmHg} cmHg
                  <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-400">
                    ({formatTr(sim.atmRatio, 2)} atm)
                  </span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {fluid === 'water'
                    ? `Su, cıvadan 13,6 kat daha az yoğun olduğu için ${sim.cmHg} cmHg basıncı dengelemek adına yaklaşık ${formatTr(sim.waterM, 1)} metre uzunluğunda bir cam boru gerekirdi.`
                    : `Yükseklik ${altitudeM.toLocaleString('tr-TR')} m olduğundan atmosfer basıncı ${sim.cmHg} cmHg olarak ölçülür (her ~105 m yükselişte yaklaşık 1 cmHg düşer).`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: What Does NOT Change Height h */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Toriçelli Deneyinde Borudaki Yükseklik (h) Ne Zaman Değişmez?
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INVARIANT_CARDS.map((card) => (
            <div
              key={card.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.condition}</p>
              <p
                className={`mt-1.5 font-mono text-base font-bold ${
                  card.unchanged ? 'text-emerald-800 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {card.result}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {card.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Everyday Examples Classification */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hangi Basınç Türü? Günlük Yaşam Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen günlük yaşam olayını doğru basınç türüyle eşleştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{EXAMPLE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {EXAMPLE_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.scenario}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(
                    [
                      'Açık Hava Basıncı',
                      'Kapalı Kap Gaz Basıncı',
                      'Sıvı Basıncı',
                      'Katı Basıncı',
                    ] as const
                  ).map((choice) => {
                    const selected = chosen === choice;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (choice === item.answer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: choice,
                          }))
                        }
                        className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : `Yanlış (${item.answer}): `}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Açık Hava Basıncı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{ATMO_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 dark:text-emerald-300"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {ATMO_QUIZ.map((question, qIdx) => {
            const chosen = quizAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === question.correctIndex;

            return (
              <article
                key={question.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {qIdx + 1}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {question.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {question.options.map((option, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === question.correctIndex;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass =
                          'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass =
                          'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [question.id]: optIdx,
                          }))
                        }
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{option}</span>
                        </span>

                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <span
                      className={`font-semibold ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {isCorrect
                        ? 'Doğru yanıt. '
                        : `Yanlış yanıt (Doğru: ${OPTION_LETTERS[question.correctIndex]}). `}
                    </span>
                    {question.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'liquid-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Sıvı Basıncı
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'gas-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Kapalı Kap Gaz Basıncı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
