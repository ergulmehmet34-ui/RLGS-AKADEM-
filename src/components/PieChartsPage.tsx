import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  PieChart,
  Plus,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface PieChartsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'konu' | 'lab' | 'av' | 'test';

interface SliceInput {
  id: string;
  label: string;
  value: number;
  color: string;
}

const SLICE_COLORS = ['#0F2D59', '#D97706', '#059669', '#DC2626', '#7C3AED', '#0284C7'];

const PRESETS: { name: string; slices: Omit<SliceInput, 'id'>[] }[] = [
  {
    name: 'Meyve Dağılımı',
    slices: [
      { label: 'Elma', value: 30, color: '#0F2D59' },
      { label: 'Armut', value: 20, color: '#D97706' },
      { label: 'Muz', value: 25, color: '#059669' },
      { label: 'Portakal', value: 15, color: '#DC2626' },
    ],
  },
  {
    name: 'Sınıf Kulüpleri',
    slices: [
      { label: 'Spor', value: 18, color: '#0F2D59' },
      { label: 'Müzik', value: 12, color: '#D97706' },
      { label: 'Resim', value: 9, color: '#059669' },
      { label: 'Bilişim', value: 15, color: '#7C3AED' },
      { label: 'Bilim', value: 6, color: '#0284C7' },
    ],
  },
  {
    name: 'Günlük Zaman (24 Saat)',
    slices: [
      { label: 'Uyku', value: 8, color: '#0F2D59' },
      { label: 'Okul', value: 6, color: '#D97706' },
      { label: 'Çalışma', value: 4, color: '#059669' },
      { label: 'Dinlenme', value: 6, color: '#DC2626' },
    ],
  },
];

function fmtTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—';
  const cleaned = Math.abs(n) < 1e-9 ? 0 : n;
  return cleaned
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const diff = endAngle - startAngle;
  if (diff >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = diff <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

const SUMMARY_CARDS = [
  {
    title: '1. Daire Grafiği Ne Zaman Kullanılır?',
    subtitle: 'Bütün içindeki parça payları',
    items: [
      {
        label: 'Temel Amaç',
        desc: 'Bir bütünün parçalarının oransal veya yüzdesel dağılımını göstermek için en uygun grafik türüdür.',
      },
      {
        label: 'Altın Kural',
        desc: 'Daire grafiğindeki tüm dilimlerin merkez açıları toplamı her zaman 360°, yüzdeleri toplamı ise her zaman %100’dür.',
      },
    ],
  },
  {
    title: '2. Merkez Açı ve Yüzde Formülleri',
    subtitle: 'Doğru orantı ve pratik karşılıklar',
    items: [
      {
        label: 'Merkez Açı Bulma',
        desc: 'Merkez Açı = (Parça ÷ Bütün) × 360°. Alternatif olarak Yüzde × 3,6 ile de doğrudan açıya geçilebilir.',
      },
      {
        label: 'Pratik Eşitlikler',
        desc: '%1 = 3,6° · %10 = 36° · %20 = 72° · %25 = 90° · %50 = 180° · %75 = 270°.',
      },
    ],
  },
  {
    title: '3. Verilmeyen Açı ve En Az Veri Sayısı',
    subtitle: 'EBOB ile sadeleştirme tekniği',
    items: [
      {
        label: 'Eksik Dilimi Bulma',
        desc: 'Verilen merkez açılar toplanıp 360°’den çıkarılır. Yüzde verilmişse toplam %100’e tamamlanır.',
      },
      {
        label: 'En Az Toplam Sayı',
        desc: 'Sadece merkez açılar verilip toplam sayı verilmediğinde açılar en büyük ortak bölene (EBOB) bölünerek en küçük tam sayı oranı bulunur.',
      },
    ],
  },
  {
    title: '4. Grafikler Arası Dönüşüm ve LGS Tuzakları',
    subtitle: 'İki farklı daire grafiği uyarısı',
    items: [
      {
        label: 'Sütun ↔ Daire Geçişi',
        desc: 'Önce sütunların toplamı bulunur (bütün). Ardından her sütun değeri için (Parça / Bütün) × 360° uygulanır.',
      },
      {
        label: 'Dikkat: Büyük Açı ≠ Büyük Miktar!',
        desc: 'İki farklı daire grafiği kıyaslanırken toplam veri sayıları bilinmiyorsa yalnızca merkez açılara bakarak miktar karşılaştırması yapılamaz.',
      },
    ],
  },
];

interface DrillItem {
  id: number;
  badge: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 1,
    badge: 'Yüzde → Açı',
    prompt: 'Daire grafiğinde %25’lik bir dilimin merkez açısı kaç derecedir?',
    options: ['45°', '72°', '90°'],
    correctIndex: 2,
    explanation: '%25 = 1/4’tür. 360° ÷ 4 = 90° (veya 25 × 3,6 = 90°).',
  },
  {
    id: 2,
    badge: 'Açı → Yüzde',
    prompt: 'Merkez açısı 144° olan bir dilim bütünün yüzde kaçıdır?',
    options: ['%36', '%40', '%44'],
    correctIndex: 1,
    explanation: '144° ÷ 3,6 = %40 (144/360 = 2/5 = %40).',
  },
  {
    id: 3,
    badge: 'Açı → Miktar',
    prompt: 'Toplam 180 öğrencinin dağılımında 60° ile gösterilen grup kaç kişidir?',
    options: ['20', '30', '45'],
    correctIndex: 1,
    explanation: '180 × (60 / 360) = 180 ÷ 6 = 30 öğrenci.',
  },
  {
    id: 4,
    badge: 'Miktar → Açı',
    prompt: '72 kitaplık bir rafta 18 roman vardır. Romanların merkez açısı kaç derecedir?',
    options: ['72°', '90°', '120°'],
    correctIndex: 1,
    explanation: '(18 / 72) × 360° = (1 / 4) × 360° = 90°.',
  },
  {
    id: 5,
    badge: 'Eksik Açı',
    prompt: 'Dört dilimli bir grafikte üç açı 110°, 95° ve 85° ise 4. dilimin açısı kaç derecedir?',
    options: ['60°', '70°', '80°'],
    correctIndex: 1,
    explanation: '110° + 95° + 85° = 290°. Kalan açı: 360° − 290° = 70°.',
  },
  {
    id: 6,
    badge: 'Kesir Karşılığı',
    prompt: '72° lik bir daire dilimi bütünün kaçta kaçına eşittir?',
    options: ['1/4', '1/5', '1/6'],
    correctIndex: 1,
    explanation: '72° / 360° = 1/5 (%20).',
  },
  {
    id: 7,
    badge: 'Pratik Çarpma',
    prompt: '%15’lik dilimin merkez açısı kaç derecedir?',
    options: ['45°', '54°', '60°'],
    correctIndex: 1,
    explanation: '%1 = 3,6° olduğundan 15 × 3,6 = 54°.',
  },
  {
    id: 8,
    badge: 'EBOB Oranı',
    prompt: 'Merkez açıları 60°, 120° ve 180° olan dağılımın en sade tam sayı oranı nedir?',
    options: ['1 : 2 : 3', '2 : 3 : 4', '1 : 3 : 4'],
    correctIndex: 0,
    explanation: 'EBOB(60, 120, 180) = 60. Her açı 60’a bölündüğünde 1 : 2 : 3 elde edilir.',
  },
  {
    id: 9,
    badge: 'LGS Tuzağı',
    prompt: 'A okulunun %40’ı, B okulunun %25’inden kesinlikle daha fazladır. Bu ifade doğru mu?',
    options: ['Evet, her zaman', 'Hayır, toplam sayılar bilinmiyor'],
    correctIndex: 1,
    explanation: 'Okulların toplam öğrenci sayıları farklı olabileceğinden yalnızca yüzde veya açı ile miktar karşılaştırılamaz.',
  },
  {
    id: 10,
    badge: 'Birim Açı',
    prompt: 'Toplam 360 kişilik bir ankette 1° merkez açı kaç kişiyi temsil eder?',
    options: ['1 kişi', '3,6 kişi', '10 kişi'],
    correctIndex: 0,
    explanation: '360 kişi ÷ 360° = 1 kişi / derece.',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  pieData?: { label: string; angle: number; color: string }[];
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    stem: '36 kişilik bir sınıfta 12 kız ve 24 erkek öğrenci vardır. Kız öğrencilerin sayısı daire grafiğiyle gösterildiğinde merkez açısı kaç derece olur?',
    options: ['90°', '100°', '120°', '150°'],
    correctIndex: 2,
    explanation: 'Kızların oranı: 12 / 36 = 1/3. Merkez açı: 360° ÷ 3 = 120°.',
  },
  {
    id: 2,
    stem: 'Bir kırtasiyedeki ürünlerin dağılımını gösteren daire grafiğinde Kitap 130°, Defter 80° ve Kalem 90° ile gösterilmektedir. Silgiye ait merkez açı kaç derecedir?',
    options: ['50°', '60°', '70°', '80°'],
    correctIndex: 1,
    explanation: '130° + 80° + 90° = 300°. Silgi açısı: 360° − 300° = 60°.',
    pieData: [
      { label: 'Kitap 130°', angle: 130, color: '#0F2D59' },
      { label: 'Defter 80°', angle: 80, color: '#D97706' },
      { label: 'Kalem 90°', angle: 90, color: '#059669' },
      { label: 'Silgi ?', angle: 60, color: '#DC2626' },
    ],
  },
  {
    id: 3,
    stem: 'Bir bahçedeki toplam 120 ağacın dağılımı grafikte verilmiştir. Elma 150°, Kiraz 90° ve Armut 120° olduğuna göre bahçede kaç elma ağacı vardır?',
    options: ['40', '45', '50', '60'],
    correctIndex: 2,
    explanation: 'Elma sayısı = 120 × (150 / 360) = 120 × (5 / 12) = 50 ağaç.',
    pieData: [
      { label: 'Elma 150°', angle: 150, color: '#DC2626' },
      { label: 'Kiraz 90°', angle: 90, color: '#7C3AED' },
      { label: 'Armut 120°', angle: 120, color: '#059669' },
    ],
  },
  {
    id: 4,
    stem: 'Bir mağaza günlük 400 ürününün %35’ini giyim kategorisinde satmıştır. Giyim satışlarının daire grafiğindeki merkez açısı kaç derecedir?',
    options: ['112°', '120°', '126°', '140°'],
    correctIndex: 2,
    explanation: '35 × 3,6° = 126° (veya (35/100) × 360° = 126°).',
  },
  {
    id: 5,
    stem: 'Bir daire grafiğindeki üç kategorinin merkez açıları 90°, 120° ve 150°’dir. Bu verilerin tamamı tam sayı olduğuna göre grafikte en az toplam kaç veri vardır?',
    options: ['6', '10', '12', '30'],
    correctIndex: 2,
    explanation: 'EBOB(90, 120, 150) = 30. En az toplam veri: 360° ÷ 30° = 12 (3 + 4 + 5 = 12).',
  },
  {
    id: 6,
    stem: 'İki farklı ilin tarım ürünlerini gösteren daire grafiklerinde A ilinde elma 120°, B ilinde elma 150°’dir. Toplam üretim miktarları verilmediğine göre hangisi kesinlikle söylenemez?',
    options: [
      'B ilinde elmanın kendi üretimi içindeki payı daha büyüktür.',
      'A ilinde elma toplam üretimin üçte biridir.',
      'B ilinde üretilen elma miktarı A ilinden fazladır.',
      'A ilinde elma dışındaki ürünlerin toplam açısı 240°’dir.',
    ],
    correctIndex: 2,
    explanation:
      'İllerin toplam üretim miktarları bilinmeden yalnızca açılara bakılarak ton/miktar karşılaştırması yapılamaz.',
  },
  {
    id: 7,
    stem: 'Bir çiçekçide 45 adet gül vardır ve güller daire grafiğinde 108°’lik merkez açıyla gösterilmektedir. Bu çiçekçideki toplam çiçek sayısı kaçtır?',
    options: ['120', '135', '150', '180'],
    correctIndex: 2,
    explanation: '108° → 45 çiçek ise 360° → (45 × 360) ÷ 108 = 150 çiçek.',
  },
  {
    id: 8,
    stem: '18 saatlik haftalık çalışma programının 4,5 saati Matematik dersine ayrılmıştır. Bu çalışma programı daire grafiğinde gösterildiğinde Matematik yüzde kaçlık dilimi kaplar?',
    options: ['%20', '%25', '%30', '%35'],
    correctIndex: 1,
    explanation: '4,5 ÷ 18 = 1/4 = %25 (merkez açısı 90°).',
  },
];

function MiniPieSvg({ data }: { data: NonNullable<QuizItem['pieData']> }) {
  let cursor = 0;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-4 rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 dark:border-slate-700 dark:bg-slate-950/60">
      <svg viewBox="0 0 130 130" className="h-28 w-28 shrink-0" role="img" aria-label="Soru daire grafiği">
        {data.map((d) => {
          const start = cursor;
          const end = cursor + d.angle;
          cursor = end;
          return (
            <path
              key={d.label}
              d={describeArc(65, 65, 56, start, end)}
              fill={d.color}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          );
        })}
      </svg>
      <ul className="space-y-1.5 text-xs font-medium text-slate-800 dark:text-slate-200">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: d.color }}
            />
            <span>{d.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PieChartsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PieChartsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('mat-4');
  const [activeTab, setActiveTab] = useState<StudioTab>('konu');

  // Interactive Builder state
  const [slices, setSlices] = useState<SliceInput[]>(() =>
    PRESETS[0].slices.map((s, i) => ({ ...s, id: `s-${i}` }))
  );
  const [selectedSliceId, setSelectedSliceId] = useState<string>('s-0');

  // Reverse calculator state
  const [revTotal, setRevTotal] = useState(120);
  const [revAngle, setRevAngle] = useState(90);

  // Drill & Quiz state
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const total = useMemo(
    () => slices.reduce((acc, s) => acc + Math.max(0, s.value), 0),
    [slices]
  );

  const computedSlices = useMemo(() => {
    let angleCursor = 0;
    return slices.map((s) => {
      const val = Math.max(0, s.value);
      const ratio = total > 0 ? val / total : 0;
      const angle = ratio * 360;
      const percent = ratio * 100;
      const start = angleCursor;
      const end = angleCursor + angle;
      angleCursor = end;
      return { ...s, val, ratio, angle, percent, start, end };
    });
  }, [slices, total]);

  const activeSlice =
    computedSlices.find((s) => s.id === selectedSliceId) ?? computedSlices[0];

  const revPercent = (revAngle / 360) * 100;
  const revValue = (revTotal * revAngle) / 360;

  const drillAnsweredCount = Object.keys(drillAnswers).length;
  const drillCorrectCount = DRILL_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizCorrectCount = QUIZ_ITEMS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const addSlice = () => {
    if (slices.length >= 6) return;
    const id = `s-${Date.now()}`;
    const color = SLICE_COLORS[slices.length % SLICE_COLORS.length];
    setSlices((prev) => [...prev, { id, label: `Kategori ${prev.length + 1}`, value: 10, color }]);
    setSelectedSliceId(id);
  };

  const removeSlice = (id: string) => {
    if (slices.length <= 2) return;
    setSlices((prev) => prev.filter((s) => s.id !== id));
    if (selectedSliceId === id) {
      const next = slices.find((s) => s.id !== id);
      if (next) setSelectedSliceId(next.id);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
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
        <span className="text-slate-900 dark:text-slate-100">Daire Grafikleri</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-sky-300">
            Matematik · 4. Ünite · Etkileşimli Veri Analizi
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Daire Grafikleri
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Verileri merkez açı ve yüzdeye çevir, kendi canlı daire grafiğini oluştur,
            ters orantıyla bilinmeyen değeri bul ve LGS tarzı çözümlü sorularla pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-4')}
          className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border px-4 text-xs font-semibold transition-colors lg:self-auto ${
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Ünite</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            4. Ünite · Veri Analizi
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tam Daire</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            360° = %100
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Merkez Açı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            (Parça / Bütün) × 360°
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Hızlı Dönüşüm</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            %1 = 3,6°
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma sekmeleri"
        className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {(
          [
            { id: 'konu', label: 'Konu Özeti (4)', icon: BookOpen },
            { id: 'lab', label: 'Grafik Oluşturucu', icon: PieChart },
            { id: 'av', label: 'Orantı Avı (10)', icon: Layers },
            { id: 'test', label: 'Mini Test (8 Soru)', icon: CheckCircle2 },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Özeti */}
      {activeTab === 'konu' && (
        <section className="mt-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {SUMMARY_CARDS.map((card) => (
              <article
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {card.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#0F2D59] dark:text-sky-300">
                    {card.subtitle}
                  </p>
                </div>
                <ul className="mt-4 space-y-3">
                  {card.items.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Sık Kullanılan Açı–Yüzde–Kesir Tablosu
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { pct: '%10', deg: '36°', frac: '1/10' },
                { pct: '%20', deg: '72°', frac: '1/5' },
                { pct: '%25', deg: '90°', frac: '1/4' },
                { pct: '%33,3', deg: '120°', frac: '1/3' },
                { pct: '%50', deg: '180°', frac: '1/2' },
                { pct: '%75', deg: '270°', frac: '3/4' },
              ].map((row) => (
                <div
                  key={row.pct}
                  className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-center font-mono dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <p className="text-base font-bold text-[#0F2D59] dark:text-sky-300">
                    {row.deg}
                  </p>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                    {row.pct} · {row.frac}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Canlı Daire Grafiği Oluşturucu */}
      {activeTab === 'lab' && (
        <section className="mt-8 space-y-6">
          <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Verileri Düzenle
                </h2>
                <button
                  type="button"
                  disabled={slices.length >= 6}
                  onClick={addSlice}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Dilim Ekle
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      const next = p.slices.map((s, idx) => ({ ...s, id: `p-${idx}-${Date.now()}` }));
                      setSlices(next);
                      setSelectedSliceId(next[0].id);
                    }}
                    className="rounded-md border border-slate-200 bg-[#F9F8F6] px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {slices.map((s) => (
                  <div
                    key={s.id}
                    className={`flex items-center gap-2 rounded-lg border p-2 ${
                      selectedSliceId === s.id
                        ? 'border-[#0F2D59] bg-[#0F2D59]/5 dark:border-sky-400 dark:bg-sky-400/10'
                        : 'border-slate-200 bg-[#F9F8F6] dark:border-slate-800 dark:bg-slate-800/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSliceId(s.id)}
                      aria-label={`${s.label} dilimini incele`}
                      className="h-5 w-5 shrink-0 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    <input
                      type="text"
                      value={s.label}
                      onFocus={() => setSelectedSliceId(s.id)}
                      onChange={(e) =>
                        setSlices((prev) =>
                          prev.map((x) =>
                            x.id === s.id ? { ...x, label: e.target.value } : x
                          )
                        )
                      }
                      className="min-w-0 flex-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <input
                      type="number"
                      min={0}
                      max={1000}
                      value={s.value}
                      onFocus={() => setSelectedSliceId(s.id)}
                      onChange={(e) =>
                        setSlices((prev) =>
                          prev.map((x) =>
                            x.id === s.id
                              ? { ...x, value: Math.max(0, Number(e.target.value) || 0) }
                              : x
                          )
                        )
                      }
                      className="w-20 rounded border border-slate-200 bg-white px-2 py-1 font-mono text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      disabled={slices.length <= 2}
                      onClick={() => removeSlice(s.id)}
                      aria-label={`${s.label} dilimini sil`}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>

              {activeSlice && total > 0 && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                  <p className="font-semibold">
                    Seçili dilim: {activeSlice.label} ({activeSlice.val} / {total})
                  </p>
                  <p className="mt-1 font-mono">
                    Merkez Açı = ({activeSlice.val} ÷ {total}) × 360° ={' '}
                    <strong>{fmtTr(activeSlice.angle, 1)}°</strong> · Yüzde ={' '}
                    <strong>%{fmtTr(activeSlice.percent, 1)}</strong>
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center justify-center gap-4">
              {total > 0 ? (
                <>
                  <svg
                    viewBox="0 0 260 260"
                    className="h-auto w-full max-w-[260px]"
                    role="img"
                    aria-label="Canlı daire grafiği"
                  >
                    {computedSlices.map((s) => (
                      <path
                        key={s.id}
                        d={describeArc(130, 130, 112, s.start, s.end)}
                        fill={s.color}
                        stroke="#FFFFFF"
                        strokeWidth={selectedSliceId === s.id ? 4 : 2}
                        className="cursor-pointer transition-opacity hover:opacity-90"
                        onClick={() => setSelectedSliceId(s.id)}
                      />
                    ))}
                    {computedSlices.map((s) => {
                      if (s.angle < 26) return null;
                      const mid = (s.start + s.end) / 2;
                      const pos = polarToCartesian(130, 130, 72, mid);
                      return (
                        <text
                          key={`lbl-${s.id}`}
                          x={pos.x}
                          y={pos.y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="pointer-events-none fill-white text-[11px] font-bold"
                        >
                          {fmtTr(s.angle, 0)}°
                        </text>
                      );
                    })}
                  </svg>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                          <th className="py-1.5 pr-2 font-semibold">Kategori</th>
                          <th className="px-2 py-1.5 font-semibold">Değer</th>
                          <th className="px-2 py-1.5 font-semibold">Açı</th>
                          <th className="pl-2 py-1.5 font-semibold">Yüzde</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono dark:divide-slate-800">
                        {computedSlices.map((s) => (
                          <tr key={`row-${s.id}`}>
                            <td className="flex items-center gap-1.5 py-1.5 pr-2 font-sans font-semibold text-slate-900 dark:text-slate-100">
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: s.color }}
                              />
                              {s.label}
                            </td>
                            <td className="px-2 py-1.5 text-slate-700 dark:text-slate-300">
                              {s.val}
                            </td>
                            <td className="px-2 py-1.5 font-semibold text-[#0F2D59] dark:text-sky-300">
                              {fmtTr(s.angle, 1)}°
                            </td>
                            <td className="pl-2 py-1.5 text-slate-700 dark:text-slate-300">
                              %{fmtTr(s.percent, 1)}
                            </td>
                          </tr>
                        ))}
                        <tr className="border-t border-slate-300 font-bold dark:border-slate-700">
                          <td className="py-1.5 pr-2 font-sans">Toplam</td>
                          <td className="px-2 py-1.5">{total}</td>
                          <td className="px-2 py-1.5">360°</td>
                          <td className="pl-2 py-1.5">%100</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Grafik çizmek için en az bir kategoriye 0’dan büyük değer gir.
                </p>
              )}
            </div>
          </div>

          {/* Reverse Calculator */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Açıdan Değere Ters Hesaplayıcı
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Toplam veri sayısını ve merkez açıyı girerek o dilimin değerini anında gör.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 sm:items-end">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Toplam Veri Sayısı (Bütün)
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={revTotal}
                  onChange={(e) => setRevTotal(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Merkez Açı ({revAngle}°)
                <input
                  type="range"
                  min={1}
                  max={360}
                  step={1}
                  value={revAngle}
                  onChange={(e) => setRevAngle(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0F2D59] dark:accent-sky-400"
                />
              </label>
              <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 font-mono text-xs dark:border-slate-800 dark:bg-slate-800/50">
                <p className="text-slate-500 dark:text-slate-400">Dilim Değeri & Yüzde</p>
                <p className="mt-1 text-base font-extrabold text-[#0F2D59] dark:text-sky-300">
                  {fmtTr(revValue, 2)} · %{fmtTr(revPercent, 1)}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: Orantı Avı (10) */}
      {activeTab === 'av' && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              İlerleme: {drillAnsweredCount} / {DRILL_ITEMS.length} · Doğru:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {drillCorrectCount}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setDrillAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {DRILL_ITEMS.map((item) => {
              const selected = drillAnswers[item.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === item.correctIndex;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0F2D59] dark:text-sky-300">
                    {item.id}. {item.badge}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.prompt}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.options.map((opt, idx) => {
                      const chosen = selected === idx;
                      const correctOpt = idx === item.correctIndex;
                      let cls =
                        'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls =
                            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setDrillAnswers((prev) => ({ ...prev, [item.id]: idx }))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    >
                      {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 4: Mini Test (8 Soru) */}
      {activeTab === 'test' && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Çözülen: {quizAnsweredCount} / {QUIZ_ITEMS.length} · Doğru:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {quizCorrectCount}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_ITEMS.map((q) => {
              const selected = quizAnswers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-semibold text-[#0F2D59] dark:text-sky-300">
                    Soru {q.id}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                    {q.stem}
                  </h3>
                  {q.pieData && <MiniPieSvg data={q.pieData} />}

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const chosen = selected === idx;
                      const correctOpt = idx === q.correctIndex;
                      let cls =
                        'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls =
                            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${cls}`}
                        >
                          <span className="font-mono font-bold">{letter})</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed sm:text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <p>
                        <strong className="font-semibold">
                          {isCorrect ? 'Doğru! ' : 'Çözüm: '}
                        </strong>
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2D59] hover:underline dark:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Matematik ünitelerine dön
        </button>
      </div>
    </div>
  );
}
