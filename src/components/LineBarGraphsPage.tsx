import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  LineChart,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface LineBarGraphsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface DataSeries {
  id: string;
  name: string;
  color: string;
  values: number[];
}

interface GraphDataset {
  id: string;
  title: string;
  subtitle: string;
  unit: string;
  defaultView: ViewMode;
  categories: string[];
  minSlider: number;
  maxSlider: number;
  step: number;
  series: DataSeries[];
}

type ViewMode = 'line' | 'bar' | 'both';

const INITIAL_DATASETS: GraphDataset[] = [
  {
    id: 'temperature',
    title: 'İki Şehrin Sıcaklığı',
    subtitle: 'Zamana bağlı değişimi çizgi grafiğinde karşılaştır',
    unit: '°C',
    defaultView: 'line',
    categories: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'],
    minSlider: 0,
    maxSlider: 40,
    step: 1,
    series: [
      { id: 'ankara', name: 'Ankara', color: '#0F2D59', values: [14, 18, 16, 22, 20] },
      { id: 'izmir', name: 'İzmir', color: '#2563EB', values: [22, 24, 21, 26, 28] },
    ],
  },
  {
    id: 'exam-nets',
    title: '8. Sınıf Şube Netleri',
    subtitle: 'Farklı şubelerin ders bazlı netlerini sütunla kıyasla',
    unit: 'net',
    defaultView: 'bar',
    categories: ['Türkçe', 'Matematik', 'Fen', 'İnkılap'],
    minSlider: 0,
    maxSlider: 20,
    step: 1,
    series: [
      { id: '8a', name: '8-A', color: '#0F2D59', values: [16, 13, 15, 9] },
      { id: '8b', name: '8-B', color: '#2563EB', values: [14, 16, 13, 8] },
      { id: '8c', name: '8-C', color: '#047857', values: [17, 11, 16, 10] },
    ],
  },
  {
    id: 'reading',
    title: 'Aylık Kitap Okuma',
    subtitle: 'Ece ve Mert’in 5 aylık sayfa sayısı eğilimi',
    unit: 'sayfa',
    defaultView: 'both',
    categories: ['Oca', 'Şub', 'Mar', 'Nis', 'May'],
    minSlider: 50,
    maxSlider: 400,
    step: 10,
    series: [
      { id: 'ece', name: 'Ece', color: '#0F2D59', values: [180, 220, 200, 260, 290] },
      { id: 'mert', name: 'Mert', color: '#B45309', values: [240, 210, 200, 230, 270] },
    ],
  },
  {
    id: 'sales',
    title: 'Haftalık Satış Adedi',
    subtitle: 'Bisiklet ve scooter satışlarının karşılaştırması',
    unit: 'adet',
    defaultView: 'bar',
    categories: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'],
    minSlider: 0,
    maxSlider: 60,
    step: 5,
    series: [
      { id: 'bike', name: 'Bisiklet', color: '#0F2D59', values: [20, 35, 30, 50, 45] },
      { id: 'scooter', name: 'Scooter', color: '#047857', values: [40, 25, 30, 35, 55] },
    ],
  },
];

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

function computeNiceTicks(minY: number, maxY: number, steps = 4): number[] {
  const safeMax = maxY <= minY ? minY + 10 : maxY;
  const span = safeMax - minY;
  const arr: number[] = [];
  for (let i = 0; i <= steps; i += 1) {
    arr.push(Math.round((minY + (span * i) / steps) * 10) / 10);
  }
  return arr;
}

interface ChartPlotProps {
  mode: 'line' | 'bar';
  categories: string[];
  series: DataSeries[];
  unit: string;
  showLabels: boolean;
  showAverage: boolean;
  truncateAxis: boolean;
  selectedCategoryIndex: number | null;
  onSelectCategory: (idx: number) => void;
}

function ChartPlot({
  mode,
  categories,
  series,
  unit,
  showLabels,
  showAverage,
  truncateAxis,
  selectedCategoryIndex,
  onSelectCategory,
}: ChartPlotProps) {
  const width = 560;
  const height = 290;
  const padLeft = 52;
  const padRight = 24;
  const padTop = 32;
  const padBottom = 46;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const allValues = series.flatMap((s) => s.values);
  const rawMin = allValues.length > 0 ? Math.min(...allValues) : 0;
  const rawMax = allValues.length > 0 ? Math.max(...allValues) : 10;

  const yMin = truncateAxis ? Math.max(0, Math.floor(rawMin * 0.92)) : 0;
  const yMax = Math.max(yMin + 4, Math.ceil(rawMax * 1.12));
  const ticks = computeNiceTicks(yMin, yMax, 4);

  const scaleY = (v: number) => padTop + innerH - ((v - yMin) / (yMax - yMin)) * innerH;
  const primaryMean =
    series[0] && series[0].values.length > 0
      ? series[0].values.reduce((a, b) => a + b, 0) / series[0].values.length
      : null;

  const count = Math.max(1, categories.length);
  const slotW = innerW / count;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label={mode === 'line' ? 'Çizgi grafiği' : 'Sütun grafiği'}
    >
      {/* Grid lines & Y-axis labels */}
      {ticks.map((tick, idx) => {
        const y = scaleY(tick);
        const isBase = idx === 0;
        return (
          <g key={tick}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke={isBase ? '#475569' : '#E2E8F0'}
              strokeWidth={isBase ? '1.5' : '1'}
            />
            <text
              x={padLeft - 10}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#64748B"
              fontFamily="IBM Plex Mono, monospace"
            >
              {formatTr(tick, 1)}
            </text>
          </g>
        );
      })}

      {/* Truncated axis zig-zag warning marker */}
      {truncateAxis && yMin > 0 && (
        <g aria-label="Kesik eksen işareti">
          <rect x={padLeft - 6} y={padTop + innerH - 18} width="12" height="10" fill="#F8FAFC" />
          <path
            d={`M ${padLeft - 5} ${padTop + innerH - 17} L ${padLeft + 5} ${padTop + innerH - 14} L ${padLeft - 5} ${padTop + innerH - 11} L ${padLeft + 5} ${padTop + innerH - 8}`}
            fill="none"
            stroke="#B45309"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x={padLeft + 10}
            y={padTop + innerH - 10}
            fontSize="10"
            fontWeight="600"
            fill="#B45309"
            fontFamily="DM Sans, sans-serif"
          >
            Eksen {yMin} değerinden başlıyor
          </text>
        </g>
      )}

      {/* Highlight column for selected category */}
      {selectedCategoryIndex !== null && categories[selectedCategoryIndex] && (
        <rect
          x={padLeft + selectedCategoryIndex * slotW + 2}
          y={padTop}
          width={slotW - 4}
          height={innerH}
          rx="6"
          fill="#0F2D59"
          fillOpacity="0.06"
        />
      )}

      {/* Average dashed line for first visible series */}
      {showAverage && primaryMean !== null && series[0] && (
        <g>
          <line
            x1={padLeft}
            y1={scaleY(primaryMean)}
            x2={width - padRight}
            y2={scaleY(primaryMean)}
            stroke={series[0].color}
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.7"
          />
          <text
            x={width - padRight}
            y={scaleY(primaryMean) - 6}
            textAnchor="end"
            fontSize="10"
            fontWeight="600"
            fill={series[0].color}
            fontFamily="IBM Plex Mono, monospace"
          >
            Ort ({series[0].name}): {formatTr(primaryMean, 1)} {unit}
          </text>
        </g>
      )}

      {/* Y-axis unit */}
      <text
        x={padLeft}
        y={16}
        fontSize="10"
        fontWeight="600"
        fill="#64748B"
        fontFamily="DM Sans, sans-serif"
      >
        Birim: {unit}
      </text>

      {/* Series rendering */}
      {mode === 'bar' ? (
        categories.map((cat, catIdx) => {
          const groupW = Math.min(slotW * 0.72, series.length * 36);
          const barW = Math.max(12, (groupW - (series.length - 1) * 6) / Math.max(1, series.length));
          const startX = padLeft + catIdx * slotW + (slotW - (series.length * barW + (series.length - 1) * 6)) / 2;

          return (
            <g
              key={cat}
              onClick={() => onSelectCategory(catIdx)}
              className="cursor-pointer"
            >
              {series.map((s, sIdx) => {
                const val = s.values[catIdx] ?? 0;
                const yTop = scaleY(val);
                const h = Math.max(0, padTop + innerH - yTop);
                const x = startX + sIdx * (barW + 6);
                return (
                  <g key={s.id}>
                    <rect
                      x={x}
                      y={yTop}
                      width={barW}
                      height={h}
                      rx="3"
                      fill={s.color}
                      opacity={selectedCategoryIndex === null || selectedCategoryIndex === catIdx ? 1 : 0.65}
                    />
                    {showLabels && (
                      <text
                        x={x + barW / 2}
                        y={Math.max(padTop + 10, yTop - 6)}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="#0F172A"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {val}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Click target & X label */}
              <rect
                x={padLeft + catIdx * slotW}
                y={padTop}
                width={slotW}
                height={innerH + padBottom}
                fill="transparent"
              />
              <text
                x={padLeft + catIdx * slotW + slotW / 2}
                y={height - 18}
                textAnchor="middle"
                fontSize="12"
                fontWeight={selectedCategoryIndex === catIdx ? '700' : '600'}
                fill={selectedCategoryIndex === catIdx ? '#0F2D59' : '#334155'}
                fontFamily="DM Sans, sans-serif"
              >
                {cat}
              </text>
            </g>
          );
        })
      ) : (
        <g>
          {series.map((s, sIdx) => {
            const pts = categories.map((_, idx) => {
              const x = padLeft + idx * slotW + slotW / 2;
              const y = scaleY(s.values[idx] ?? 0);
              return { x, y, val: s.values[idx] ?? 0 };
            });

            return (
              <g key={s.id}>
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                />
                {pts.map((p, idx) => (
                  <g
                    key={`${s.id}-${categories[idx]}`}
                    onClick={() => onSelectCategory(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={selectedCategoryIndex === idx ? 7 : 5.5}
                      fill={s.color}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    {showLabels && (
                      <text
                        x={p.x}
                        y={sIdx % 2 === 0 ? p.y - 11 : p.y + 18}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fill={s.color}
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {p.val}
                      </text>
                    )}
                  </g>
                ))}
              </g>
            );
          })}

          {categories.map((cat, idx) => (
            <g
              key={cat}
              onClick={() => onSelectCategory(idx)}
              className="cursor-pointer"
            >
              <rect
                x={padLeft + idx * slotW}
                y={padTop}
                width={slotW}
                height={innerH + padBottom}
                fill="transparent"
              />
              <text
                x={padLeft + idx * slotW + slotW / 2}
                y={height - 18}
                textAnchor="middle"
                fontSize="12"
                fontWeight={selectedCategoryIndex === idx ? '700' : '600'}
                fill={selectedCategoryIndex === idx ? '#0F2D59' : '#334155'}
                fontFamily="DM Sans, sans-serif"
              >
                {cat}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

const TF_DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'];
const TF_SERIES: DataSeries[] = [
  { id: 'sube-a', name: 'A Şubesi', color: '#0F2D59', values: [20, 35, 30, 50, 45] },
  { id: 'sube-b', name: 'B Şubesi', color: '#2563EB', values: [40, 25, 30, 35, 55] },
];

interface TfQuestion {
  id: string;
  statement: string;
  answer: boolean;
  proof: string;
}

const TF_QUESTIONS: TfQuestion[] = [
  {
    id: 'tf-1',
    statement: 'Çarşamba günü iki şubenin satış sayıları birbirine eşittir.',
    answer: true,
    proof: 'Çarşamba günü hem A Şubesi hem B Şubesi 30 adet satış yapmıştır (kesişim noktası).',
  },
  {
    id: 'tf-2',
    statement: 'Beş günün sonunda toplam satışta A şubesi, B şubesini geçmiştir.',
    answer: false,
    proof: 'A Şubesi toplamı: 20+35+30+50+45 = 180. B Şubesi toplamı: 40+25+30+35+55 = 185. B şubesi 5 adet fazladır.',
  },
  {
    id: 'tf-3',
    statement: 'İki şube arasındaki en büyük günlük satış farkı Pazartesi günü yaşanmıştır.',
    answer: true,
    proof: 'Günlük farklar: Pzt |20−40|=20, Sal |35−25|=10, Çar 0, Per |50−35|=15, Cum |45−55|=10. En büyük fark 20 ile Pzt.',
  },
  {
    id: 'tf-4',
    statement: 'A şubesinin günlük satış ortalaması 38 adettir.',
    answer: false,
    proof: 'A Şubesi ortalaması = 180 ÷ 5 = 36 adettir (38 değil).',
  },
  {
    id: 'tf-5',
    statement: 'B şubesi Çarşamba gününden Cuma gününe kadar sürekli artış göstermiştir.',
    answer: true,
    proof: 'B Şubesi değerleri Çarşamba 30 → Perşembe 35 → Cuma 55 şeklinde kesintisiz yükselmiştir.',
  },
  {
    id: 'tf-6',
    statement: 'A şubesindeki en büyük günlük artış Salı’dan Çarşamba’ya geçişte olmuştur.',
    answer: false,
    proof: 'Sal→Çar geçişi 35 → 30 (−5 azalış). En büyük artış Çar→Per geçişinde 30 → 50 (+20) olmuştur.',
  },
];

interface WorkedExample {
  id: string;
  tag: string;
  question: string;
  steps: string[];
  answer: string;
}

const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'ex-1',
    tag: 'Örnek 1 · Çizgi Grafiğinde Kesişim',
    question:
      'Boyu 12 cm olan A fidesi her hafta 4 cm, boyu 20 cm olan B fidesi ise her hafta 2 cm uzamaktadır. Bu değişimi gösteren çizgi grafiğinde iki çizgi kaçıncı haftada kesişir?',
    steps: [
      'A fidesinin h. haftadaki boyu: 12 + 4h',
      'B fidesinin h. haftadaki boyu: 20 + 2h',
      'Kesişim noktasında boylar eşittir: 12 + 4h = 20 + 2h ⇒ 2h = 8 ⇒ h = 4',
      'Kontrol: 4. haftada A = 12 + 16 = 28 cm, B = 20 + 8 = 28 cm.',
    ],
    answer: '4. haftada (28 cm boyunda)',
  },
  {
    id: 'ex-2',
    tag: 'Örnek 2 · Sütun Grafiğinde Ortalama',
    question:
      'Bir öğrencinin 4 denemedeki matematik netleri sütun grafiğinde 14, 17, 15 ve x olarak verilmiştir. Dört denemenin ortalaması 16 olduğuna göre son deneme neti (x) kaçtır?',
    steps: [
      'Toplam net = Ortalama × Veri sayısı = 16 × 4 = 64',
      'İlk 3 denemenin toplamı: 14 + 17 + 15 = 46',
      'Eksik sütun değeri: x = 64 − 46 = 18',
    ],
    answer: 'x = 18 net',
  },
  {
    id: 'ex-3',
    tag: 'Örnek 3 · İkili Sütun Grafiğinde Toplam ve Yüzde',
    question:
      'İkili sütun grafiğine göre 8-A sınıfı 25 roman ve 35 bilim kitabı; 8-B sınıfı 15 roman ve 25 bilim kitabı okumuştur. Toplam bilim kitapları, tüm kitapların yüzde kaçıdır ve romanlardan kaç fazladır?',
    steps: [
      'Toplam roman = 25 + 15 = 40',
      'Toplam bilim = 35 + 25 = 60',
      'Tüm kitaplar = 40 + 60 = 100',
      'Bilim kitaplarının oranı = 60 / 100 = %60 ve fark = 60 − 40 = 20.',
    ],
    answer: '%60’ı ve 20 adet fazla',
  },
  {
    id: 'ex-4',
    tag: 'Örnek 4 · Yanıltıcı Eksen (0’dan Başlamayan Grafik)',
    question:
      'İki şirketin memnuniyet puanları 92 ve 96 iken bir sütun grafiğinde düşey eksen 90’dan başlatılmıştır. Uzun sütun kısa sütunun görsel olarak kaç katı görünür; gerçek fark nedir?',
    steps: [
      'Görsel sütun yükseklikleri 90 baz alınarak çizilir: 92 − 90 = 2 ve 96 − 90 = 6',
      'Görsel oran: 6 ÷ 2 = 3 kat gibi yanıltıcı biçimde görünür.',
      'Gerçek fark ise yalnızca 96 − 92 = 4 puandır (gerçek oran ≈ 1,04).',
    ],
    answer: 'Görsel olarak 3 kat, gerçekte 4 puan fark',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'lb-1',
    stem: 'Bir çizgi grafiğinde bir şehrin gün içindeki sıcaklıkları 08.00’de 10°C, 12.00’de 18°C, 16.00’da 16°C ve 20.00’de 12°C ölçülmüştür. Bu dört ölçümün ortalaması kaç °C’dir?',
    options: ['12°C', '14°C', '15°C', '16°C'],
    correctIndex: 1,
    explanation: 'Toplam = 10 + 18 + 16 + 12 = 56°C. Ortalama = 56 ÷ 4 = 14°C.',
  },
  {
    id: 'lb-2',
    stem: 'Dört şubenin bir günde ürettiği paket sayıları sütun grafiğinde 120, 150, 90 ve 160 olarak gösterilmiştir. En yüksek üretim ile en düşük üretim arasındaki fark kaçtır?',
    options: ['40', '60', '70', '80'],
    correctIndex: 2,
    explanation: 'En yüksek = 160, en düşük = 90. Açıklık (fark) = 160 − 90 = 70.',
  },
  {
    id: 'lb-3',
    stem: '2022–2025 yılları arası satışlar çizgi grafiğinde A ürünü için (40, 50, 60, 70), B ürünü için (70, 65, 60, 55) şeklindedir. İki ürünün satışları hangi yılda eşitlenmiştir?',
    options: ['2022', '2023', '2024', '2025'],
    correctIndex: 2,
    explanation: 'Sırasıyla 2022 (40≠70), 2023 (50≠65), 2024 (60=60), 2025 (70≠55). Eşitlik 2024 yılındadır.',
  },
  {
    id: 'lb-4',
    stem: 'Aşağıdaki veri durumlarından hangisini göstermek için sütun grafiği kullanmak en uygundur?',
    options: [
      'Bir hastanın saatlik ateş değişimi',
      'Dört farklı şehrin yıllık müze ziyaretçi sayısının karşılaştırılması',
      'Bir haftalık döviz kuru eğilimi',
      'Bir bütçenin harcama kalemlerine göre yüzdelik dağılımı',
    ],
    correctIndex: 1,
    explanation:
      'Farklı kategorilerin (şehirlerin) sayısal büyüklüklerini karşılaştırmada en uygun grafik türü sütun grafiğidir.',
  },
  {
    id: 'lb-5',
    stem: 'Üç haftada Defne’nin çözdüğü soru sayıları (300, 350, 400), Kerem’in çözdüğü soru sayıları (420, 360, 330) olarak sütun grafiğinde verilmiştir. Toplamda kim, kaç soru fazla çözmüştür?',
    options: ['Defne, 60', 'Kerem, 60', 'Defne, 40', 'Kerem, 90'],
    correctIndex: 1,
    explanation:
      'Defne = 300+350+400 = 1050. Kerem = 420+360+330 = 1110. Kerem 1110 − 1050 = 60 soru fazla çözmüştür.',
  },
  {
    id: 'lb-6',
    stem: 'Bir sütun grafiğinde düşey eksen 0 yerine 50’den başlatılmışsa ve sütun değerleri 55 ile 65 ise uzun sütun görsel olarak kısa sütunun kaç katı görünür?',
    options: ['1,2 katı', '2 katı', '3 katı', '5 katı'],
    correctIndex: 2,
    explanation:
      'Görsel yükseklikler 55 − 50 = 5 ve 65 − 50 = 15 birimdir. 15 ÷ 5 = 3 katı gibi görünür.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function LineBarGraphsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: LineBarGraphsPageProps) {
  const [datasets, setDatasets] = useState<GraphDataset[]>(INITIAL_DATASETS);
  const [activeDatasetId, setActiveDatasetId] = useState<string>(INITIAL_DATASETS[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>(INITIAL_DATASETS[0].defaultView);
  const [hiddenSeriesIds, setHiddenSeriesIds] = useState<Record<string, boolean>>({});
  const [showLabels, setShowLabels] = useState(true);
  const [showAverage, setShowAverage] = useState(true);
  const [truncateAxis, setTruncateAxis] = useState(false);
  const [editingSeriesId, setEditingSeriesId] = useState<string>(
    INITIAL_DATASETS[0].series[0].id
  );
  const [selectedCatIdx, setSelectedCatIdx] = useState<number | null>(null);

  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-4');

  const activeDataset = useMemo(
    () => datasets.find((d) => d.id === activeDatasetId) ?? datasets[0],
    [datasets, activeDatasetId]
  );

  const visibleSeries = useMemo(
    () => activeDataset.series.filter((s) => !hiddenSeriesIds[s.id]),
    [activeDataset, hiddenSeriesIds]
  );

  const editingSeries = useMemo(
    () =>
      activeDataset.series.find((s) => s.id === editingSeriesId) ??
      activeDataset.series[0],
    [activeDataset, editingSeriesId]
  );

  const statsBySeries = useMemo(() => {
    return visibleSeries.map((s) => {
      const sum = s.values.reduce((a, b) => a + b, 0);
      const mean = s.values.length > 0 ? sum / s.values.length : 0;
      const max = Math.max(...s.values);
      const min = Math.min(...s.values);
      const maxIdx = s.values.indexOf(max);
      const minIdx = s.values.indexOf(min);
      const netChange = s.values[s.values.length - 1] - s.values[0];
      return {
        ...s,
        sum,
        mean,
        max,
        min,
        range: max - min,
        maxCat: activeDataset.categories[maxIdx],
        minCat: activeDataset.categories[minIdx],
        netChange,
      };
    });
  }, [visibleSeries, activeDataset]);

  const pairwiseInsight = useMemo(() => {
    if (visibleSeries.length < 2) return null;
    const [a, b] = visibleSeries;
    let maxDiff = -1;
    let maxDiffCat = '';
    const equalCats: string[] = [];
    activeDataset.categories.forEach((cat, idx) => {
      const diff = Math.abs((a.values[idx] ?? 0) - (b.values[idx] ?? 0));
      if (diff === 0) equalCats.push(cat);
      if (diff > maxDiff) {
        maxDiff = diff;
        maxDiffCat = cat;
      }
    });
    return {
      pairLabel: `${a.name} – ${b.name}`,
      maxDiff,
      maxDiffCat,
      equalCats,
    };
  }, [visibleSeries, activeDataset]);

  const handleSelectDataset = (id: string) => {
    const found = datasets.find((d) => d.id === id);
    if (!found) return;
    setActiveDatasetId(found.id);
    setViewMode(found.defaultView);
    setHiddenSeriesIds({});
    setEditingSeriesId(found.series[0].id);
    setSelectedCatIdx(null);
  };

  const handleToggleSeries = (seriesId: string) => {
    setHiddenSeriesIds((prev) => {
      const next = { ...prev, [seriesId]: !prev[seriesId] };
      const stillVisible = activeDataset.series.filter((s) => !next[s.id]);
      if (stillVisible.length === 0) return prev;
      return next;
    });
  };

  const handleValueChange = (seriesId: string, idx: number, value: number) => {
    setDatasets((prev) =>
      prev.map((ds) => {
        if (ds.id !== activeDatasetId) return ds;
        return {
          ...ds,
          series: ds.series.map((s) => {
            if (s.id !== seriesId) return s;
            const nextVals = [...s.values];
            nextVals[idx] = Math.max(ds.minSlider, Math.min(ds.maxSlider, value));
            return { ...s, values: nextVals };
          }),
        };
      })
    );
  };

  const handleResetActiveDataset = () => {
    const initial = INITIAL_DATASETS.find((d) => d.id === activeDatasetId);
    if (!initial) return;
    setDatasets((prev) =>
      prev.map((ds) => (ds.id === activeDatasetId ? { ...initial, series: initial.series.map((s) => ({ ...s, values: [...s.values] })) } : ds))
    );
    setHiddenSeriesIds({});
    setTruncateAxis(false);
    setSelectedCatIdx(null);
  };

  const tfAnswered = Object.keys(tfAnswers).length;
  const tfCorrect = TF_QUESTIONS.filter((q) => tfAnswers[q.id] === q.answer).length;

  const quizAnswered = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] !== undefined).length;
  const quizCorrect = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Matematik
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'data-analysis' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Veri Analizi
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Çizgi ve Sütun Grafikleri</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · 4. Ünite · Veri Analizi Alt Konu
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl dark:text-slate-100">
            Çizgi ve Sütun Grafikleri
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            En fazla üç veri grubuna ait çizgi ve sütun grafiklerini canlı olarak oluştur,
            verileri değiştirip ortalama ve açıklık değişimini izle, eksen kesme tuzağını
            uygulamalı olarak test et.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-4')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">MEB Kazanım</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            M.8.4.1.1 / 1.3
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Veri Grubu</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            En fazla 3 seri
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Odak Beceriler</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Değişim · Kıyas · Tuzak
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* Core Rules Grid */}
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">01. Eğilim</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Çizgi Grafiği
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Zaman içindeki artış, azalış ve sabit kalma durumlarını göstermek için en
            uygun gösterimdir.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">02. Kıyas</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Sütun Grafiği
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Farklı kategori ve grupların sayısal büyüklüklerini yan yana karşılaştırmak
            için kullanılır.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">03. Çoklu Seri</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            En Fazla 3 Grup
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Aynı grafikte kesişim noktası, en büyük fark, toplam ve ortalama soruları
            seri renkleri takip edilerek çözülür.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">04. LGS Tuzağı</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            0’dan Başlamayan Eksen
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Düşey eksen sıfırdan başlamıyorsa sütun boyu yanıltıcı olur; daima eksendeki
            sayısal değerleri oku.
          </p>
        </div>
      </section>

      {/* SECTION 1: Interactive Two-Zone Graph Lab */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Etkileşimli Çizgi ve Sütun Grafiği Laboratuvarı
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Veri setini seç, grafik türünü değiştir ve değerleri kaydırarak eksen
              ölçeğini, ortalamayı ve farkları canlı incele.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Grafik görünümü"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'line', label: 'Çizgi', icon: LineChart },
                { id: 'bar', label: 'Sütun', icon: BarChart3 },
                { id: 'both', label: 'Yan Yana', icon: null },
              ] as const
            ).map((tab) => {
              const active = viewMode === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Dataset presets */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Veri seti:</span>
              {datasets.map((ds) => (
                <button
                  key={ds.id}
                  type="button"
                  onClick={() => handleSelectDataset(ds.id)}
                  className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDatasetId === ds.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {ds.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetActiveDataset}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Varsayılana Dön
            </button>
          </div>

          {/* Series toggles + Display toggles */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Veri grupları:</span>
              {activeDataset.series.map((s) => {
                const isHidden = Boolean(hiddenSeriesIds[s.id]);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleToggleSeries(s.id)}
                    className={`inline-flex h-8 items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isHidden
                        ? 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70'
                        : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-xs"
                      style={{ backgroundColor: isHidden ? '#CBD5E1' : s.color }}
                    />
                    {s.name}
                    {isHidden ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  showLabels
                    ? 'border-[#0F2D59]/30 bg-slate-100 text-[#0F2D59] dark:bg-slate-800 dark:text-amber-400'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Değerler: {showLabels ? 'Açık' : 'Kapalı'}
              </button>
              <button
                type="button"
                onClick={() => setShowAverage((v) => !v)}
                className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  showAverage
                    ? 'border-[#0F2D59]/30 bg-slate-100 text-[#0F2D59] dark:bg-slate-800 dark:text-amber-400'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Ortalama Çizgisi: {showAverage ? 'Açık' : 'Kapalı'}
              </button>
              <button
                type="button"
                onClick={() => setTruncateAxis((v) => !v)}
                className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  truncateAxis
                    ? 'border-amber-300 bg-amber-50 text-amber-900 dark:bg-amber-950/35 dark:text-amber-200'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Eksen Yanılsaması: {truncateAxis ? 'Kesik' : '0’dan'}
              </button>
            </div>
          </div>

          {/* Two-Zone Sandbox */}
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Interactive SVG Stage */}
            <div
              className={`space-y-4 ${
                viewMode === 'both' ? 'lg:col-span-12' : 'lg:col-span-7'
              }`}
            >
              {viewMode === 'both' ? (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Çizgi Grafiği · {activeDataset.subtitle}
                    </p>
                    <ChartPlot
                      mode="line"
                      categories={activeDataset.categories}
                      series={visibleSeries}
                      unit={activeDataset.unit}
                      showLabels={showLabels}
                      showAverage={showAverage}
                      truncateAxis={truncateAxis}
                      selectedCategoryIndex={selectedCatIdx}
                      onSelectCategory={(idx) =>
                        setSelectedCatIdx((cur) => (cur === idx ? null : idx))
                      }
                    />
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                    <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Sütun Grafiği · Kategori karşılaştırması
                    </p>
                    <ChartPlot
                      mode="bar"
                      categories={activeDataset.categories}
                      series={visibleSeries}
                      unit={activeDataset.unit}
                      showLabels={showLabels}
                      showAverage={showAverage}
                      truncateAxis={truncateAxis}
                      selectedCategoryIndex={selectedCatIdx}
                      onSelectCategory={(idx) =>
                        setSelectedCatIdx((cur) => (cur === idx ? null : idx))
                      }
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {viewMode === 'line' ? 'Çizgi Grafiği' : 'Sütun Grafiği'} ·{' '}
                    {activeDataset.subtitle}
                  </p>
                  <ChartPlot
                    mode={viewMode}
                    categories={activeDataset.categories}
                    series={visibleSeries}
                    unit={activeDataset.unit}
                    showLabels={showLabels}
                    showAverage={showAverage}
                    truncateAxis={truncateAxis}
                    selectedCategoryIndex={selectedCatIdx}
                    onSelectCategory={(idx) =>
                      setSelectedCatIdx((cur) => (cur === idx ? null : idx))
                    }
                  />
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    İpucu: Bir kategoriye tıklayarak o dönemdeki tüm değerleri öne
                    çıkarabilirsin.
                  </p>
                </div>
              )}

              {truncateAxis && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
                  <strong>Dikkat (Eksen Kesme Tuzağı):</strong> Düşey eksen 0 yerine daha
                  yüksek bir değerden başlatıldı. Görsel fark büyümüş gibi görünse de gerçek
                  sayısal değerler değişmedi.
                </div>
              )}

              {/* Selected category callout */}
              {selectedCatIdx !== null && activeDataset.categories[selectedCatIdx] && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-800/70">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Seçili dönem: {activeDataset.categories[selectedCatIdx]}
                  </span>
                  <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
                    {visibleSeries.map((s) => {
                      const val = s.values[selectedCatIdx];
                      const prev =
                        selectedCatIdx > 0 ? s.values[selectedCatIdx - 1] : null;
                      const delta = prev !== null ? val - prev : null;
                      return (
                        <span key={s.id} className="text-slate-700 dark:text-slate-300">
                          <strong style={{ color: s.color }}>{s.name}:</strong> {val}{' '}
                          {activeDataset.unit}
                          {delta !== null && (
                            <span
                              className={`ml-1 ${
                                delta > 0
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : delta < 0
                                  ? 'text-red-700 dark:text-red-400'
                                  : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              ({delta > 0 ? `+${delta}` : delta})
                            </span>
                          )}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right / Bottom Control Deck */}
            <div
              className={`rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950 ${
                viewMode === 'both' ? 'lg:col-span-12' : 'lg:col-span-5'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Veri Değerlerini Düzenle
                </p>
                <div className="flex flex-wrap gap-1">
                  {activeDataset.series.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setEditingSeriesId(s.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        editingSeries.id === s.id
                          ? 'bg-[#0F2D59] text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 dark:hover:bg-slate-800'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`mt-4 grid gap-3 ${
                  viewMode === 'both' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5' : 'grid-cols-1'
                }`}
              >
                {activeDataset.categories.map((cat, idx) => {
                  const val = editingSeries.values[idx] ?? 0;
                  return (
                    <div
                      key={`${editingSeries.id}-${cat}`}
                      className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">{cat}</span>
                        <span className="font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                          {val} {activeDataset.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={activeDataset.minSlider}
                        max={activeDataset.maxSlider}
                        step={activeDataset.step}
                        value={val}
                        aria-label={`${editingSeries.name} ${cat} değeri`}
                        onChange={(e) =>
                          handleValueChange(editingSeries.id, idx, Number(e.target.value))
                        }
                        className="mt-2 w-full accent-[#0F2D59]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Statistics Summary Table */}
          <div className="mt-6 overflow-x-auto border-t border-slate-100 pt-5 dark:border-slate-800">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Veri Grubu</th>
                  <th className="py-2 px-3 font-semibold text-right">Toplam</th>
                  <th className="py-2 px-3 font-semibold text-right">Ortalama</th>
                  <th className="py-2 px-3 font-semibold text-right">En Küçük</th>
                  <th className="py-2 px-3 font-semibold text-right">En Büyük</th>
                  <th className="py-2 px-3 font-semibold text-right">Açıklık</th>
                  <th className="py-2 pl-3 font-semibold text-right">İlk → Son Değişim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums dark:divide-slate-800">
                {statsBySeries.map((st) => (
                  <tr key={st.id} className="text-slate-800 dark:text-slate-200">
                    <td className="py-2.5 pr-4 font-sans font-semibold text-slate-900 dark:text-slate-100">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-xs"
                          style={{ backgroundColor: st.color }}
                        />
                        {st.name}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {st.sum} {activeDataset.unit}
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold text-[#0F2D59] dark:text-amber-400">
                      {formatTr(st.mean, 1)} {activeDataset.unit}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {st.min} ({st.minCat})
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {st.max} ({st.maxCat})
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {st.range} {activeDataset.unit}
                    </td>
                    <td
                      className={`py-2.5 pl-3 text-right font-semibold ${
                        st.netChange > 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : st.netChange < 0
                          ? 'text-red-700 dark:text-red-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {st.netChange > 0 ? `+${st.netChange}` : st.netChange}{' '}
                      {activeDataset.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {pairwiseInsight && (
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-100">
                  Karşılaştırma ({pairwiseInsight.pairLabel}):
                </strong>{' '}
                En büyük fark{' '}
                <strong className="font-mono text-[#0F2D59] dark:text-amber-400">
                  {pairwiseInsight.maxDiff} {activeDataset.unit}
                </strong>{' '}
                ile <strong>{pairwiseInsight.maxDiffCat}</strong> döneminde.
                {pairwiseInsight.equalCats.length > 0
                  ? ` Kesişim (eşitlik) görülen dönem: ${pairwiseInsight.equalCats.join(', ')}.`
                  : ' Bu iki seri arasında tam eşitlik (kesişim) noktası yok.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: True / False Graph Interpretation Lab */}
      <section className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Grafik Yorumlama: Doğru mu, Yanlış mı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Aşağıdaki A ve B şubesi satış grafiğini okuyarak ifadeleri değerlendir.
            </p>
          </div>
          {tfAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {tfCorrect}/{TF_QUESTIONS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Reference Graph */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Haftalık Satış Grafiği (adet)
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0F2D59]" />
                  A Şubesi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#2563EB]" />
                  B Şubesi
                </span>
              </div>
            </div>
            <div className="mt-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
              <ChartPlot
                mode="line"
                categories={TF_DAYS}
                series={TF_SERIES}
                unit="adet"
                showLabels={true}
                showAverage={false}
                truncateAxis={false}
                selectedCategoryIndex={null}
                onSelectCategory={() => {}}
              />
            </div>

            <table className="mt-4 w-full text-center font-mono text-xs tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-1.5 text-left font-sans font-semibold">Şube</th>
                  {TF_DAYS.map((d) => (
                    <th key={d} className="py-1.5 font-sans font-semibold">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800 dark:divide-slate-800 dark:text-slate-200">
                {TF_SERIES.map((s) => (
                  <tr key={s.id}>
                    <td className="py-1.5 text-left font-sans font-semibold text-slate-900 dark:text-slate-100">
                      {s.name}
                    </td>
                    {s.values.map((v, i) => (
                      <td key={`${s.id}-${i}`} className="py-1.5">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* True / False Cards */}
          <div className="space-y-2.5 lg:col-span-7">
            {TF_QUESTIONS.map((item, idx) => {
              const chosen = tfAnswers[item.id];
              const answered = chosen !== undefined;
              const isCorrect = answered && chosen === item.answer;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-1.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {idx + 1}.
                      </span>
                      {item.statement}
                    </p>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setTfAnswers((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                          chosen === true
                            ? item.answer
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        Doğru
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTfAnswers((prev) => ({ ...prev, [item.id]: false }))
                        }
                        className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                          chosen === false
                            ? !item.answer
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        Yanlış
                      </button>
                    </div>
                  </div>
                  {answered && (
                    <p
                      className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed dark:border-slate-800 ${
                        isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        <strong>
                          {isCorrect
                            ? 'Doğru karar: '
                            : `Yanlış (İfade ${item.answer ? 'Doğru' : 'Yanlış'}): `}
                        </strong>
                        {item.proof}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: 4 Worked LGS Examples */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          3. Çözümlü LGS Örnekleri
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Sınavlarda en sık karşılaşılan dört grafik yorumlama soru kalıbının adım adım
          çözümleri.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {WORKED_EXAMPLES.map((ex) => (
            <article
              key={ex.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">{ex.tag}</p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {ex.question}
              </p>
              <ol className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {ex.steps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono font-semibold text-slate-400">
                      {i + 1}.
                    </span>
                    <span className="font-mono">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-emerald-800 dark:border-slate-800 dark:text-emerald-300">
                Sonuç: <span className="font-mono">{ex.answer}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 4: 6-MCQ Mini Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru cevabı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{QUIZ_ITEMS.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-[#0F2D59] hover:text-[#193d73] dark:text-amber-400"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {QUIZ_ITEMS.map((question, qIdx) => {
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
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400">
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

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'data-analysis' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Veri Analizi Laboratuvarı
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'simple-probability' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Basit Olayların Olma Olasılığı
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'algebraic-expressions' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Sonraki Ünite: Cebirsel İfadeler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
