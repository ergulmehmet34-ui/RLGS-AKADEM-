import { useMemo, useState } from 'react';
import {
  Atom,
  ArrowRight,
  Beaker,
  Box,
  Cog,
  Dna,
  Droplets,
  FlaskConical,
  Gauge,
  GitBranch,
  Grid3X3,
  Layers,
  Leaf,
  MoveHorizontal,
  Scale,
  Square,
  Sun,
  Thermometer,
  TrendingUp,
  Triangle,
  Wind,
  Zap,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface ExperimentsHubPageProps {
  onNavigate: (route: PageRoute) => void;
}

type CategoryKey = 'tumu' | 'basinc' | 'makineler' | 'elektrik' | 'madde' | 'canli' | 'matematik';

interface ExperimentCard {
  id: string;
  title: string;
  category: Exclude<CategoryKey, 'tumu'>;
  categoryLabel: string;
  unitLabel: string;
  description: string;
  interactiveType: string;
  route: PageRoute;
  featured?: boolean;
  icon: typeof Droplets;
}

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'tumu', label: 'Tümü' },
  { key: 'basinc', label: 'Basınç' },
  { key: 'makineler', label: 'Basit Makineler' },
  { key: 'elektrik', label: 'Elektrik' },
  { key: 'madde', label: 'Madde ve Isı' },
  { key: 'canli', label: 'Dünya ve Canlılar' },
  { key: 'matematik', label: 'Matematik' },
];

const EXPERIMENTS: ExperimentCard[] = [
  {
    id: 'su-cenderesi',
    title: 'Su Cenderesi ve Pascal İlkesi',
    category: 'basinc',
    categoryLabel: 'Basınç',
    unitLabel: '8. Sınıf Fen · 3. Ünite',
    description:
      'Küçük pistonu iterek büyük yükleri kaldırın. Piston alanlarını, kuvveti ve sıvı türünü değiştirip basınç iletimini ve yol kaybını canlı izleyin.',
    interactiveType: 'Canlı Fizik Animasyonu',
    route: { name: 'hydraulic-press-lab' },
    featured: true,
    icon: Gauge,
  },
  {
    id: 'kati-basinci',
    title: 'Katı Basıncı Deney Düzeneği',
    category: 'basinc',
    categoryLabel: 'Basınç',
    unitLabel: '8. Sınıf Fen · 3. Ünite',
    description:
      'Ağırlık ve yüzey alanı değişkenlerini kontrol ederek kum üzerindeki batma derinliğini karşılaştırın.',
    interactiveType: 'Etkileşimli Laboratuvar',
    route: { name: 'solid-pressure' },
    icon: Beaker,
  },
  {
    id: 'sivi-basinci',
    title: 'U Borulu Manometre ile Sıvı Basıncı',
    category: 'basinc',
    categoryLabel: 'Basınç',
    unitLabel: '8. Sınıf Fen · 3. Ünite',
    description:
      'Huniyi farklı yoğunluktaki sıvılara daldır, yönünü ve kap şeklini değiştirip U borusundaki seviye farkını (ΔH) karşılaştır.',
    interactiveType: 'Canlı Fizik Animasyonu',
    route: { name: 'liquid-manometer-lab' },
    icon: Droplets,
  },
  {
    id: 'acik-hava-basinci',
    title: 'Torricelli ve Açık Hava Basıncı',
    category: 'basinc',
    categoryLabel: 'Basınç',
    unitLabel: '8. Sınıf Fen · 3. Ünite',
    description:
      'Yükseklik değişiminin cıva sütunu ve açık hava basıncı üzerindeki etkisini gözlemleyin.',
    interactiveType: 'Simülasyon',
    route: { name: 'atmospheric-pressure' },
    icon: Wind,
  },
  {
    id: 'gaz-basinci',
    title: 'Kapalı Kaplarda Gaz Basıncı',
    category: 'basinc',
    categoryLabel: 'Basınç',
    unitLabel: '8. Sınıf Fen · 3. Ünite',
    description:
      'Pistonu sürükle, ısıt veya gaz pompala. Canlı tanecik çarpışmalarını, manometreyi ve anlık basınç grafiğini izle.',
    interactiveType: 'Canlı Fizik Animasyonu',
    route: { name: 'gas-pressure-lab' },
    icon: Gauge,
  },
  {
    id: 'kaldiraclar',
    title: 'Kaldıraçlar ve Tork Dengesi',
    category: 'makineler',
    categoryLabel: 'Basit Makineler',
    unitLabel: '8. Sınıf Fen · 5. Ünite',
    description:
      'Destek, yük ve kuvvet ortada üç kaldıraç tipini sürükleyerek test et; tahterevalli, el arabası ve maşayı canlı karşılaştır.',
    interactiveType: 'Canlı Fizik Animasyonu',
    route: { name: 'levers-lab' },
    icon: Cog,
  },
  {
    id: 'makaralar',
    title: 'Sabit ve Hareketli Makaralar',
    category: 'makineler',
    categoryLabel: 'Basit Makineler',
    unitLabel: '8. Sınıf Fen · 5. Ünite',
    description:
      'Kuvvet kazancını, ip çekme miktarını ve yön değişimini palanga düzenekleriyle karşılaştırın.',
    interactiveType: 'Etkileşimli Düzenek',
    route: { name: 'pulleys' },
    icon: Cog,
  },
  {
    id: 'egik-duzlem',
    title: 'Eğik Düzlem ve Vida',
    category: 'makineler',
    categoryLabel: 'Basit Makineler',
    unitLabel: '8. Sınıf Fen · 5. Ünite',
    description:
      'Rampa uzunluğunu ve yüksekliğini değiştirerek uygulanan kuvvetin nasıl değiştiğini görün.',
    interactiveType: 'Etkileşimli Düzenek',
    route: { name: 'inclined-plane-screw' },
    icon: Cog,
  },
  {
    id: 'disli-kasnak',
    title: 'Dişli Çarklar ve Kasnaklar',
    category: 'makineler',
    categoryLabel: 'Basit Makineler',
    unitLabel: '8. Sınıf Fen · 5. Ünite',
    description:
      'Dönüş yönü ve tur sayısı ilişkilerini diş sayılarını ayarlayarak deneyin.',
    interactiveType: 'Hareketli Model',
    route: { name: 'gears-belts' },
    icon: Cog,
  },
  {
    id: 'elektroskop',
    title: 'Yüklü Cisimler ve Elektroskop',
    category: 'elektrik',
    categoryLabel: 'Elektrik',
    unitLabel: '8. Sınıf Fen · 7. Ünite',
    description:
      'Yaklaştırma ve dokundurma deneyleriyle elektroskop yapraklarının hareketini gözlemleyin.',
    interactiveType: 'Etkileşimli Deney',
    route: { name: 'charged-bodies-electroscope' },
    icon: Zap,
  },
  {
    id: 'asit-baz',
    title: 'Asitler, Bazlar ve pH Ölçeği',
    category: 'madde',
    categoryLabel: 'Madde ve Isı',
    unitLabel: '8. Sınıf Fen · 4. Ünite',
    description:
      'Günlük maddeleri turnusol kâğıdı ve belirteçlerle test edip pH değerlerini belirleyin.',
    interactiveType: 'Kimya Laboratuvarı',
    route: { name: 'acids-bases' },
    icon: FlaskConical,
  },
  {
    id: 'hal-degisim',
    title: 'Hâl Değişimi ve Isınma Grafiği',
    category: 'madde',
    categoryLabel: 'Madde ve Isı',
    unitLabel: '8. Sınıf Fen · 4. Ünite',
    description:
      'Isı verildikçe madde sıcaklığındaki ve tanecik yapısındaki değişimleri adım adım inceleyin.',
    interactiveType: 'Grafik Simülasyonu',
    route: { name: 'phase-changes' },
    icon: Thermometer,
  },
  {
    id: 'karenin-alani-kenar',
    title: 'Karenin Alanından Kenar Uzunluğu',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 3. Ünite',
    description:
      'Birim karelerle çizilmiş kareyi köşesinden büyütüp küçült; tam kare ve köklü kenar uzunluklarını bulma oyunu ve testle pekiştir.',
    interactiveType: 'İnteraktif Matematik Etkinliği',
    route: { name: 'square-area-side-lab' },
    icon: Grid3X3,
  },
  {
    id: 'asal-carpan-animasyonu',
    title: 'Asal Çarpanlarına Ayırma Animasyonu',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 1. Ünite',
    description:
      'Sayıların çarpan ağacı ve bölme algoritmasıyla adım adım asal çarpanlarına ayrılışını izle; üslü gösterimi, kendin ayır oyununu ve testi keşfet.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'prime-factor-animation-lab' },
    icon: GitBranch,
  },
  {
    id: 'ebob-ekok-animasyonu',
    title: 'EBOB–EKOK Canlı Animasyonu',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 1. Ünite',
    description:
      'Zillerin zaman çizelgesinde buluşmasını (EKOK) izle, dikdörtgen zemini en büyük kare fayanslarla kaplayarak (EBOB) keşfet.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'ebob-ekok-lab' },
    icon: Layers,
  },
  {
    id: 'ozdeslikler-alan-ispati',
    title: 'Özdeşliklerin Alan İspatı',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 5. Ünite',
    description:
      'Parçaları ayırıp birleştirerek (a+b)², (a−b)² ve a²−b² özdeşliklerinin geometrik alan karşılığını canlı gör.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'identities-area-lab' },
    icon: Square,
  },
  {
    id: 'sayi-dogrusunda-karekok',
    title: 'Sayı Doğrusunda Kareköklü Sayı Tahmini',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 3. Ünite',
    description:
      'Tam kareler arasında yakınlaştırarak √n sayısının yaklaşık yerini bul ve tahmin oyunuyla pratik yap.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'sqrt-number-line-lab' },
    icon: MoveHorizontal,
  },
  {
    id: 'pisagor-teoremi-ispati',
    title: 'Pisagor Teoremi · Sıvı İspatı',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 7. Ünite',
    description:
      'Dik kenarlardaki karelerin sıvısını hipotenüs karesine aktararak a² + b² = c² eşitliğini canlı doğrula.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'pythagoras-water-lab' },
    icon: Triangle,
  },
  {
    id: 'silindir-koni-acinimi',
    title: 'Silindir ve Koni Açınım Animasyonu',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 8. Ünite',
    description:
      'Tek sürgüyle silindir ve koniyi düzleme aç; yanal alanın çevreden nasıl geldiğini ve merkez açıyı izle.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'cylinder-cone-unfold-lab' },
    icon: Box,
  },
  {
    id: 'egim-ve-dogru-grafigi',
    title: 'Eğim ve Doğru Grafiği (y = mx + n)',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: '8. Sınıf Matematik · 6. Ünite',
    description:
      'm ve n değerlerini değiştirerek doğruyu canlı döndür ve kaydır; rampa eğimini yüzde olarak karşılaştır.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'slope-linear-lab' },
    icon: TrendingUp,
  },
  {
    id: 'birim-cevirme-laboratuvari',
    title: 'Birim Çevirme Laboratuvarı',
    category: 'matematik',
    categoryLabel: 'Matematik',
    unitLabel: 'Matematik · Kütle, Uzunluk, Alan, Hacim',
    description:
      't–kg–mg kütle, alan (m²–cm² ve hektar/dönüm) ile hacim–sıvı (m³–dm³–L–mL) dönüşümlerini merdiven ve pratikle öğren.',
    interactiveType: 'Canlı Matematik Animasyonu',
    route: { name: 'unit-conversion-lab' },
    featured: true,
    icon: Scale,
  },
  {
    id: 'mevsimler-isik-acisi',
    title: 'Mevsimler ve Güneş Işını Geliş Açısı',
    category: 'canli',
    categoryLabel: 'Dünya ve Canlılar',
    unitLabel: '8. Sınıf Fen · 1. Ünite',
    description:
      'Dünya’yı yörüngede döndürerek eksen eğikliğinin ışık açısını, gölge boyunu ve gece–gündüz süresini etkisini izle.',
    interactiveType: 'Canlı Fen Animasyonu',
    route: { name: 'seasons-light-angle-lab' },
    icon: Sun,
  },
  {
    id: 'dna-eslenmesi-animasyonu',
    title: 'DNA Eşlenmesi Animasyonu',
    category: 'canli',
    categoryLabel: 'Dünya ve Canlılar',
    unitLabel: '8. Sınıf Fen · 2. Ünite',
    description:
      'Fermuar gibi açılan DNA zincirine serbest nükleotidlerin yerleşmesini izle ve eşleme oyunuyla pratik yap.',
    interactiveType: 'Canlı Fen Animasyonu',
    route: { name: 'dna-replication-lab' },
    icon: Dna,
  },
  {
    id: 'kimyasal-tepkime-kutle-korunumu',
    title: 'Kimyasal Tepkime ve Kütle Korunumu',
    category: 'madde',
    categoryLabel: 'Madde ve Isı',
    unitLabel: '8. Sınıf Fen · 4. Ünite',
    description:
      'Kapalı ve açık kapta bağların yeniden oluşumunu ve dijital terazide kütlenin korunumunu canlı izle.',
    interactiveType: 'Canlı Fen Animasyonu',
    route: { name: 'chemical-reaction-mass-lab' },
    icon: Atom,
  },
  {
    id: 'oz-isi-isinma-yarisi',
    title: 'Öz Isı Isınma Yarışı',
    category: 'madde',
    categoryLabel: 'Madde ve Isı',
    unitLabel: '8. Sınıf Fen · 4. Ünite',
    description:
      'Eşit kütleli su, zeytinyağı, alüminyum ve bakırı yarıştırıp sıcaklık–zaman grafiğindeki farkı karşılaştır.',
    interactiveType: 'Canlı Fen Animasyonu',
    route: { name: 'specific-heat-race-lab' },
    icon: Thermometer,
  },
  {
    id: 'makara-ve-palanga',
    title: 'Makara ve Palanga İp Çekme',
    category: 'makineler',
    categoryLabel: 'Basit Makineler',
    unitLabel: '8. Sınıf Fen · 5. Ünite',
    description:
      'İpi sürükleyerek sabit, hareketli makara ve palangalarda kuvvet kazancını ve işin korunumunu test et.',
    interactiveType: 'Canlı Fizik Animasyonu',
    route: { name: 'pulley-block-lab' },
    icon: Cog,
  },
  {
    id: 'elektroskop-elektron-akisi',
    title: 'Elektroskop ve Elektron Akışı',
    category: 'elektrik',
    categoryLabel: 'Elektrik',
    unitLabel: '8. Sınıf Fen · 7. Ünite',
    description:
      'Yüklü çubuğu yaklaştır veya dokundur; elektron hareketini, yaprak açısını ve topraklamayı canlı incele.',
    interactiveType: 'Canlı Fizik Animasyonu',
    route: { name: 'electroscope-electron-lab' },
    icon: Zap,
  },
  {
    id: 'fotosentez-hizi-simulatoru',
    title: 'Fotosentez Hızı Simülatörü',
    category: 'canli',
    categoryLabel: 'Dünya ve Canlılar',
    unitLabel: '8. Sınıf Fen · 6. Ünite',
    description:
      'Işık rengi, ışık şiddeti, CO₂, su ve sıcaklığı değiştirerek çıkan oksijen kabarcıklarını canlı say.',
    interactiveType: 'Canlı Fen Animasyonu',
    route: { name: 'photosynthesis-rate-lab' },
    icon: Leaf,
  },
];

function HydraulicPreviewSvg() {
  return (
    <svg
      viewBox="0 0 360 220"
      className="h-full w-full"
      role="img"
      aria-label="Su cenderesi önizleme diyagramı"
    >
      <defs>
        <linearGradient id="preview-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="preview-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="360" height="220" rx="14" className="fill-slate-100 dark:fill-slate-800/80" />

      {/* Sıvı */}
      <path
        d="M52 108 H104 V162 H178 V88 H292 V190 H52 Z"
        fill="url(#preview-water)"
      />
      {/* Yüzey çizgisi parıltısı */}
      <line x1="54" y1="110" x2="102" y2="110" stroke="#BAE6FD" strokeWidth="2.5" />
      <line x1="180" y1="90" x2="290" y2="90" stroke="#BAE6FD" strokeWidth="2.5" />

      {/* Basınç okları */}
      <g stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M78 122 V170" />
        <path d="M71 163 L78 171 L85 163" />
        <path d="M108 176 H172" />
        <path d="M165 169 L173 176 L165 183" />
        <path d="M235 166 V106" />
        <path d="M227 114 L235 105 L243 114" />
      </g>

      {/* Cam duvarlar */}
      <path
        d="M48 56 V194 H296 V56 M108 56 V158 H174 V56"
        fill="none"
        className="stroke-slate-700 dark:stroke-slate-300"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Küçük piston */}
      <rect x="74" y="42" width="8" height="58" fill="url(#preview-steel)" />
      <rect x="52" y="96" width="52" height="14" rx="2" fill="#0F2D59" />
      <rect x="64" y="34" width="28" height="10" rx="3" fill="#0F2D59" />

      {/* Büyük piston */}
      <rect x="228" y="60" width="14" height="24" fill="url(#preview-steel)" />
      <rect x="178" y="80" width="114" height="14" rx="2" fill="#0F2D59" />
      {/* Yük kutusu / araç silüeti */}
      <rect x="195" y="42" width="80" height="24" rx="5" fill="#D97706" />
      <text
        x="235"
        y="58"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="700"
      >
        Yük (F₂)
      </text>

      {/* Uygulanan kuvvet oku */}
      <line x1="78" y1="10" x2="78" y2="28" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M71 22 L78 30 L85 22" fill="none" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
      <text x="108" y="25" className="fill-slate-800 dark:fill-slate-200" fontSize="11" fontWeight="700">
        F₁
      </text>

      {/* Alan etiketleri */}
      <text x="78" y="209" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11" fontWeight="600">
        A₁ (Küçük)
      </text>
      <text x="235" y="209" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11" fontWeight="600">
        A₂ (Büyük)
      </text>

      {/* Manometre */}
      <line x1="141" y1="194" x2="141" y2="178" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="3" />
      <circle cx="141" cy="145" r="16" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <line x1="141" y1="145" x2="150" y2="137" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <circle cx="141" cy="145" r="2.2" className="fill-slate-800 dark:fill-slate-200" />
      <line x1="141" y1="161" x2="141" y2="176" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" />
    </svg>
  );
}

export default function ExperimentsHubPage({ onNavigate }: ExperimentsHubPageProps) {
  const [category, setCategory] = useState<CategoryKey>('tumu');

  const featured = EXPERIMENTS.find((e) => e.featured) ?? EXPERIMENTS[0];
  const filteredExperiments = useMemo(() => {
    const rest = EXPERIMENTS.filter((e) => !e.featured);
    if (category === 'tumu') return rest;
    return EXPERIMENTS.filter((e) => e.category === category);
  }, [category]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-10">
      {/* Başlık */}
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-sky-700 dark:text-sky-400">
          Fen Bilimleri · Etkileşimli Laboratuvar
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          Deneyler ve Canlı Simülasyonlar
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Değişkenleri kendin değiştir, kuvvetleri ve basınç değişimlerini anında gözlemle.
          Ezberlemek yerine deneyerek öğren.
        </p>
      </header>

      {/* Öne Çıkan Deney: Su Cenderesi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-sky-700 dark:text-sky-400">Yeni İnteraktif Deney</span>
                <span aria-hidden="true">·</span>
                <span>{featured.unitLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.interactiveType}</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                {featured.title}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {featured.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Kontrol</p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    F₁, A₁, A₂ ve Sıvı
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Yükler</p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    4 Farklı Kütle
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400">Etkinlik</p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    4 Görev + 5 Soru
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(featured.route)}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] whitespace-nowrap shrink-0 cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                Su Cenderesini Aç
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'liquid-pressure' })}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Sıvı Basıncı Konu Anlatımı
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center">
            <button
              type="button"
              onClick={() => onNavigate(featured.route)}
              aria-label="Su Cenderesi interaktif deneyini başlat"
              className="w-full h-full min-h-[220px] rounded-xl overflow-hidden border border-slate-200 transition-transform duration-200 hover:scale-[1.01] cursor-pointer dark:border-slate-700"
            >
              <HydraulicPreviewSvg />
            </button>
          </div>
        </div>
      </section>

      {/* Kategori Filtresi ve Diğer Deneyler */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {category === 'tumu' ? 'Diğer Etkileşimli Deneyler' : `${CATEGORIES.find((c) => c.key === category)?.label} Deneyleri`}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">{filteredExperiments.length}</span> deney düzeneği listeleniyor
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Deney kategorileri"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800/80"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredExperiments.map((exp) => {
            const Icon = exp.icon;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => onNavigate(exp.route)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-sky-500/70 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500/70 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                      <Icon className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                      {exp.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{exp.unitLabel}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors dark:text-slate-100 dark:group-hover:text-sky-400">
                    {exp.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {exp.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-sky-700 dark:border-slate-800 dark:text-sky-400">
                  <span>{exp.interactiveType}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
