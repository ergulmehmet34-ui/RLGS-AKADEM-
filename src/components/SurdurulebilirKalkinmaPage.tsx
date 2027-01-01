import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Recycle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SurdurulebilirKalkinmaPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/surdurulebilir_kalkinma_hero_1797844844132.jpg';

type PillarTab = 'ilke' | 'enerji' | 'tasarruf';

const PILLAR_CONTENT: Record<
  PillarTab,
  {
    label: string;
    subtitle: string;
    cards: { title: string; meta: string; text: string }[];
    tip: string;
  }
> = {
  ilke: {
    label: 'Sürdürülebilir Kalkınmanın 3 Boyutu',
    subtitle:
      'Bugünün ihtiyaçlarını karşılarken gelecek nesillerin kendi ihtiyaçlarını karşılayabilme hakkını koruyan kalkınma anlayışıdır.',
    cards: [
      {
        title: 'Çevresel Sürdürülebilirlik',
        meta: 'Doğa ve Kaynaklar',
        text: 'Ormanların, su havzalarının ve biyoçeşitliliğin korunması; kirliliğin ve atık miktarının en aza indirilmesidir.',
      },
      {
        title: 'Ekonomik Sürdürülebilirlik',
        meta: 'Verimli Üretim',
        text: 'Ham madde ve enerji israfını önleyerek geri dönüşümlü, uzun ömürlü ve düşük maliyetli üretim modellerine geçmektir.',
      },
      {
        title: 'Toplumsal Sürdürülebilirlik',
        meta: 'Eşitlik ve Bilinç',
        text: 'Temiz su, sağlıklı çevre, nitelikli eğitim ve güvenli yaşam koşullarına herkesin erişimini güvence altına almaktır.',
      },
    ],
    tip: 'Sürdürülebilir kalkınma “üretimi durdurmak” demek değildir; doğaya zarar vermeden verimli ve dengeli üretmeyi hedefler.',
  },
  enerji: {
    label: 'Yenilenebilir Enerji Kaynakları',
    subtitle:
      'Doğada kendini sürekli yenileyen, sera gazı salımı çok düşük ve tükenmeyen temiz enerji türleridir.',
    cards: [
      {
        title: 'Güneş ve Rüzgâr Enerjisi',
        meta: 'Temiz ve Tükenmez',
        text: 'Güneş panelleri ışığı elektriğe, rüzgâr türbinleri ise hareket enerjisini elektrik enerjisine dönüştürür.',
      },
      {
        title: 'Hidroelektrik ve Jeotermal',
        meta: 'Su ve Yer Altı Isısı',
        text: 'Barajlardaki akışkan sudan ve yer altındaki sıcak su kaynaklarından çevreye düşük etkili enerji üretilir.',
      },
      {
        title: 'Biyokütle Enerjisi',
        meta: 'Organik Atıklardan',
        text: 'Tarımsal ve organik atıkların işlenmesiyle biyogaz ve biyodizel gibi yenilenebilir yakıtlar elde edilir.',
      },
    ],
    tip: 'Kömür, petrol ve doğal gaz yenilenemez (fosil) kaynaklardır; yandıklarında atmosfere yüksek CO₂ ve kirletici gaz salarlar.',
  },
  tasarruf: {
    label: 'Kaynakların Tasarruflu Kullanımı',
    subtitle: 'Evde, okulda ve sanayide uygulanabilen yüksek etkili günlük tasarruf adımları.',
    cards: [
      {
        title: 'Su Tasarrufu',
        meta: 'Damlatmayan Musluk · Tasarruflu Başlık',
        text: 'Sebze-meyveleri akan suda değil kapta yıkamak, damlatan muslukları onarmak ve bulaşık/çamaşır makinelerini tam dolu çalıştırmak tonlarca su kazandırır.',
      },
      {
        title: 'Elektrik Tasarrufu',
        meta: 'A Sınıfı Cihaz · LED Aydınlatma',
        text: 'LED ampuller akkor ampullere göre aynı ışığı çok daha az elektrikle üretir. Kullanılmayan fişleri çekmek bekleme tüketimini önler.',
      },
      {
        title: 'Isı Yalıtımı',
        meta: 'Binalarda Mantolama',
        text: 'Çift cam ve dış cephe ısı yalıtımı kışın ısınma, yazın soğutma için harcanan enerjiyi belirgin biçimde azaltır.',
      },
    ],
    tip: 'Sıfır atık hiyerarşisinde ilk adım “atığı azaltmak ve yeniden kullanmak”, sonraki adım ise “geri dönüşümdür”.',
  },
};

type BinKey = 'kagit' | 'plastik' | 'cam' | 'metal' | 'ozel';

const BINS: { key: BinKey; label: string }[] = [
  { key: 'kagit', label: 'Kâğıt' },
  { key: 'plastik', label: 'Plastik' },
  { key: 'cam', label: 'Cam' },
  { key: 'metal', label: 'Metal' },
  { key: 'ozel', label: 'Özel Atık' },
];

interface WasteItem {
  id: string;
  name: string;
  correctBin: BinKey;
  explanation: string;
}

const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'w1',
    name: 'Eski gazete ve defter yaprakları',
    correctBin: 'kagit',
    explanation: 'Kâğıt geri dönüşümü ağaç kesimini azaltır ve ham madde ile su tasarrufu sağlar.',
  },
  {
    id: 'w2',
    name: 'Boş pet su şişesi',
    correctBin: 'plastik',
    explanation: 'Plastikler doğada yüzlerce yılda çözünür; geri dönüşümle tekstil elyafı veya yeni ambalaja dönüşür.',
  },
  {
    id: 'w3',
    name: 'Cam reçel kavanozu',
    correctBin: 'cam',
    explanation: 'Cam kalite kaybı olmadan sonsuz kez geri dönüştürülebilen en verimli ambalaj malzemesidir.',
  },
  {
    id: 'w4',
    name: 'Alüminyum içecek kutusu',
    correctBin: 'metal',
    explanation: 'Alüminyum kutu geri dönüştürüldüğünde yeni ham maddeden üretime göre büyük enerji tasarrufu sağlar.',
  },
  {
    id: 'w5',
    name: 'Bitmiş kalem pil',
    correctBin: 'ozel',
    explanation: 'Piller ağır metaller içerir; kesinlikle çöpe atılmamalı, atık pil kutularında toplanmalıdır.',
  },
  {
    id: 'w6',
    name: 'Kızartma sonrası bitkisel atık yağ',
    correctBin: 'ozel',
    explanation: 'Lavaboya dökülen 1 L atık yağ yaklaşık 1 milyon L suyu kirletir; ayrı biriktirilip lisanslı noktalara teslim edilmelidir.',
  },
  {
    id: 'w7',
    name: 'Temiz karton kargo kutusu',
    correctBin: 'kagit',
    explanation: 'Yağlanmamış temiz karton ve kâğıtlar geri dönüşüm için en değerli lif kaynaklarındandır.',
  },
  {
    id: 'w8',
    name: 'Boş metal konserve kutusu',
    correctBin: 'metal',
    explanation: 'Çelik ve teneke kutular ergitilerek yeni metal ürünlerin yapımında yeniden kullanılır.',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: QuizItem[] = [
  {
    id: 'sk-q1',
    stem: 'Sürdürülebilir kalkınmanın en temel amacı aşağıdakilerden hangisidir?',
    options: [
      'Doğal kaynakları hızla tüketip üretimi yalnızca bugün için artırmak',
      'Bugünün ihtiyaçlarını karşılarken gelecek nesillerin kaynaklarını korumak',
      'Tüm fabrikaları tamamen kapatmak',
      'Yenilenemez enerji kaynaklarına öncelik vermek',
    ],
    correctIndex: 1,
    explanation:
      'Sürdürülebilir kalkınma, çevre–ekonomi–toplum dengesini kurarak gelecek nesillerin hakkını gözetir.',
  },
  {
    id: 'sk-q2',
    stem: 'Aşağıdaki enerji kaynaklarından hangisi yenilenebilir ve çevre dostu bir kaynaktır?',
    options: ['Taş kömürü', 'Petrol', 'Doğal gaz', 'Rüzgâr enerjisi'],
    correctIndex: 3,
    explanation:
      'Rüzgâr enerjisi kendini sürekli yeniler; kömür, petrol ve doğal gaz ise fosil (yenilenemez) yakıtlardır.',
  },
  {
    id: 'sk-q3',
    stem: 'Bitkisel atık yağların lavaboya dökülmesi yerine ayrı kaplarda toplanıp geri dönüşüme verilmesinin en önemli nedeni nedir?',
    options: [
      'Su kaynaklarını ve kanalizasyon sistemlerini kirletmesini önlemek',
      'Lavabonun daha parlak görünmesini sağlamak',
      'Suyun daha hızlı buharlaşmasını sağlamak',
      'Toprağın tuzluluğunu artırmak',
    ],
    correctIndex: 0,
    explanation:
      'Atık yağlar suyun üzerini film gibi kaplayarak oksijen geçişini keser ve ciddi su kirliliğine yol açar.',
  },
  {
    id: 'sk-q4',
    stem: 'Aşağıdaki ambalaj malzemelerinden hangisi geri dönüştürüldüğünde kalitesini kaybetmeden defalarca yeniden üretilebilir?',
    options: ['Cam', 'Islak peçete', 'Karışık evsel atık', 'Strafor köpük'],
    correctIndex: 0,
    explanation:
      'Cam, yapısal özelliğini kaybetmeden sonsuz kez geri dönüştürülebilen bir malzemedir.',
  },
  {
    id: 'sk-q5',
    stem: 'Bir binanın dış cephesine ısı yalıtımı (mantolama) yapılması sürdürülebilir kalkınmaya hangi yolla katkı sağlar?',
    options: [
      'Kışın ısınma ve yazın soğutma için harcanan enerjiyi azaltarak',
      'İçerideki oksijen miktarını düşürerek',
      'Fosil yakıt kullanımını iki katına çıkararak',
      'Atık su miktarını artırarak',
    ],
    correctIndex: 0,
    explanation:
      'Isı yalıtımı enerji kaybını azaltır; hem aile bütçesine hem de hava kirliliğinin azalmasına katkı sağlar.',
  },
  {
    id: 'sk-q6',
    stem: 'Sıfır atık yaklaşımında “geri dönüşüm”den daha önce uygulanması gereken en etkili adım hangisidir?',
    options: [
      'Daha fazla tek kullanımlık ürün satın almak',
      'Atık oluşumunu azaltmak ve ürünleri yeniden kullanmak',
      'Atıkları açık alanda yakmak',
      'Tüm atıkları tek poşette toplamak',
    ],
    correctIndex: 1,
    explanation:
      'En çevreci yaklaşım tüketimi azaltmak (reduce) ve mevcut eşyayı yeniden kullanmaktır (reuse).',
  },
  {
    id: 'sk-q7',
    stem: 'Bir evde 60 W’lık akkor ampul yerine aynı aydınlatmayı sağlayan 9 W’lık LED ampul kullanmak öncelikle neyi sağlar?',
    options: [
      'Elektrik enerjisi tasarrufu',
      'Daha fazla ısı yayılımı',
      'Su tüketiminin artması',
      'Kısa ampul ömrü',
    ],
    correctIndex: 0,
    explanation:
      'LED ampuller akkor ampullere göre aynı ışığı çok daha düşük elektrik gücüyle üretir.',
  },
  {
    id: 'sk-q8',
    stem: 'Aşağıdaki davranışlardan hangisi kaynakların tasarruflu kullanımına UYGUN DEĞİLDİR?',
    options: [
      'Bulaşık makinesini tam dolu çalıştırmak',
      'Atık pilleri özel toplama kutularına atmak',
      'Kâğıtların yalnızca tek yüzünü kullanıp çöpe atmak',
      'Alışverişte bez çanta kullanmak',
    ],
    correctIndex: 2,
    explanation:
      'Kâğıtların tek yüzünü kullanmak gereksiz ağaç ve su tüketimine yol açar; çift yönlü kullanılmalıdır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SurdurulebilirKalkinmaPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SurdurulebilirKalkinmaPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [pillarTab, setPillarTab] = useState<PillarTab>('ilke');
  const [binChoices, setBinChoices] = useState<Record<string, BinKey>>({});
  const [bulbCount, setBulbCount] = useState<number>(5);
  const [dailyHours, setDailyHours] = useState<number>(4);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-6');
  const activePillar = PILLAR_CONTENT[pillarTab];

  // Real LED (9W) vs incandescent (60W) energy calculation
  const oldYearlyKwh = (bulbCount * 60 * dailyHours * 365) / 1000;
  const ledYearlyKwh = (bulbCount * 9 * dailyHours * 365) / 1000;
  const savedYearlyKwh = oldYearlyKwh - ledYearlyKwh;
  const formatNum = (val: number) =>
    new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 }).format(val);

  const wasteAnswered = Object.keys(binChoices).length;
  const wasteCorrect = WASTE_ITEMS.filter(
    (w) => binChoices[w.id] === w.correctBin
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri', unitId: 'fen-6' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Fen Bilimleri · 6. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Fen Bilimleri</span>
                <span aria-hidden="true">·</span>
                <span>6. Ünite · 3. Konu</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Sürdürülebilir Kalkınma
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Doğal kaynakların verimli kullanımı, yenilenebilir enerji, sıfır atık
                bilinci, etkileşimli atık ayrıştırma uygulaması ve yıllık enerji tasarrufu
                hesaplayıcısıyla sürdürülebilir geleceği keşfet.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                3 Boyut · Atık Ayrıştırma · Tasarruf Hesaplayıcı · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('fen-6')}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isCompleted ? 'Ünite Tamamlandı' : 'Tamamlandı İşaretle'}
              </button>
            </div>
          </div>

          <div className="h-56 border-t border-slate-200 bg-emerald-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-emerald-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-emerald-50/70 p-8 text-center">
                <Recycle className="h-8 w-8 text-[#047857]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Sürdürülebilir Kalkınma
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Tasarruf · Yenilenebilir Enerji · Geri Dönüşüm
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Rüzgâr türbinleri, güneş panelli taş ev, ahşap sera, zeytin bahçeleri ve temiz dereyi gösteren sürdürülebilir yeşil vadi illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Pillars, Renewable Energy & Savings */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">01. Temel Kavramlar</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Kaynak Yönetimi ve Sürdürülebilir Gelecek
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['ilke', 'enerji', 'tasarruf'] as const).map((key) => {
            const active = pillarTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPillarTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {PILLAR_CONTENT[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{activePillar.subtitle}</p>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {activePillar.cards.map((card, i) => (
              <div key={card.title} className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <span className="font-mono text-xs text-[#047857] tabular-nums">
                  {String(i + 1).padStart(2, '0')} · {card.meta}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            <strong className="font-semibold text-emerald-900 dark:text-emerald-200">Sınav İpucu:</strong>{' '}
            {activePillar.tip}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Waste Sorting Activity */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">02. Geri Dönüşüm Uygulaması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Atık Ayrıştırma Alıştırması
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {wasteAnswered}/{WASTE_ITEMS.length} ayrıştırıldı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{wasteCorrect}</strong>
            </span>
            {wasteAnswered > 0 && (
              <button
                type="button"
                onClick={() => setBinChoices({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {WASTE_ITEMS.map((item, idx) => {
            const chosen = binChoices[item.id];
            const answered = chosen !== undefined;
            const correct = chosen === item.correctBin;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / {String(WASTE_ITEMS.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.name}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {BINS.map((bin) => {
                    const isPicked = chosen === bin.key;
                    const isAnswer = bin.key === item.correctBin;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }
                    return (
                      <button
                        key={bin.key}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setBinChoices((prev) => ({ ...prev, [item.id]: bin.key }))
                        }
                        className={`rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${cls}`}
                      >
                        {bin.label}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Real Energy Savings Calculator */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">03. Etkileşimli Hesaplayıcı</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            LED ve Akkor Ampul Yıllık Enerji Karşılaştırması
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <label className="block">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-900 dark:text-slate-100">Evdeki Ampul Sayısı</span>
                <span className="font-mono font-bold text-[#047857] tabular-nums">
                  {bulbCount} adet
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={bulbCount}
                onChange={(e) => setBulbCount(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
            </label>

            <label className="block">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-900 dark:text-slate-100">Günlük Ortalama Kullanım</span>
                <span className="font-mono font-bold text-[#047857] tabular-nums">
                  {dailyHours} saat
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
            </label>

            <p className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              Hesaplamada aynı ışık gücüne sahip <strong>60 W akkor ampul</strong> ile{' '}
              <strong>9 W LED ampul</strong> karşılaştırılmıştır (365 gün üzerinden).
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Akkor Ampul (60 W)</p>
                <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatNum(oldYearlyKwh)} <span className="text-xs font-normal">kWh/yıl</span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">LED Ampul (9 W)</p>
                <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatNum(ledYearlyKwh)} <span className="text-xs font-normal">kWh/yıl</span>
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Yıllık Tasarruf</p>
                <p className="mt-1 font-mono text-xl font-bold text-emerald-950 tabular-nums dark:text-emerald-100">
                  {formatNum(savedYearlyKwh)} <span className="text-xs font-normal">kWh/yıl</span>
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-700 tabular-nums dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
              Formül: E = (Güç × Süre × 365) ÷ 1000 → LED kullanımı elektrik tüketimini{' '}
              <strong className="text-emerald-800 dark:text-emerald-300">%85</strong> azaltır.
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">04. Değerlendirme</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Çözümlü Konu Testi (8 Soru)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {quizAnswered}/{TOPIC_QUIZ.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{quizCorrect}</strong>
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Testi Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {TOPIC_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  Soru {idx + 1} / {TOPIC_QUIZ.length}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {LETTERS[optIdx]})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{correct ? 'Doğru!' : 'Yanlış.'}</strong> {q.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'matter-cycles' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Madde Döngüleri ve Çevre
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri', unitId: 'fen-6' })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Fen Bilimleri Üniteleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'fen-bilimleri' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Branş Denemesi
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
