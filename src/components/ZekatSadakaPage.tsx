import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  HeartHandshake,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ZekatSadakaPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/zekat_sadaka_hero_1797842480838.jpg';

type CalcType = 'para' | 'altin' | 'toprak-sulama' | 'toprak-yagmur';

const CALC_CONFIG: Record<
  CalcType,
  {
    label: string;
    rateLabel: string;
    divisor: number;
    unit: string;
    defaultVal: string;
    note: string;
  }
> = {
  para: {
    label: 'Nakit / Ticaret Malı',
    rateLabel: '1/40 (%2,5)',
    divisor: 40,
    unit: 'TL',
    defaultVal: '400000',
    note: 'Temel ihtiyaçlar ve borçlar çıkarıldıktan sonra 80,18 g altın değerine ulaşan ve üzerinden 1 kameri yıl geçen para için uygulanır.',
  },
  altin: {
    label: 'Altın (Gram)',
    rateLabel: '1/40 (%2,5)',
    divisor: 40,
    unit: 'g',
    defaultVal: '120',
    note: 'Altının nisap miktarı 80,18 gramdır (yaklaşık 20 miskal). 80,18 gram altının altındaki birikim için zekât farz değildir.',
  },
  'toprak-sulama': {
    label: 'Toprak (Sulama Masraflı)',
    rateLabel: '1/20 (%5)',
    divisor: 20,
    unit: 'kg',
    defaultVal: '2000',
    note: 'Sulama, gübre ve emek masrafı gerektiren toprak ürünlerinde öşür oranı 1/20 (%5) olarak uygulanır.',
  },
  'toprak-yagmur': {
    label: 'Toprak (Yağmurla Sulanan)',
    rateLabel: '1/10 (%10)',
    divisor: 10,
    unit: 'kg',
    defaultVal: '2000',
    note: 'Yağmur ve akarsu gibi doğal yollarla sulanan, ek sulama masrafı olmayan ürünlerde oran 1/10 (%10) olur.',
  },
};

type RecipientTab = 'verilir' | 'verilmez';

const RECIPIENTS: Record<
  RecipientTab,
  { label: string; desc: string; items: { title: string; detail: string }[] }
> = {
  verilir: {
    label: 'Verilebilenler (Tevbe, 60)',
    desc: 'Kur’an-ı Kerim’de Tevbe Suresi 60. ayette zekât verilebilecek sekiz grup açıkça belirtilmiştir:',
    items: [
      { title: 'Yoksullar (Fakirler)', detail: 'Temel ihtiyaçlarını karşılayacak kadar geliri olmayan, nisap miktarının altında malı bulunanlar.' },
      { title: 'Düşkünler (Miskinler)', detail: 'Hiçbir geliri ve malı olmayan, yardıma en fazla muhtaç kişiler.' },
      { title: 'Borçlular', detail: 'Ödeyemeyecek durumda gerçek borcu olan kişiler.' },
      { title: 'Yolda Kalmışlar', detail: 'Kendi memleketinde malı olsa da yolculukta imkânsızlığa düşmüş yolcular.' },
      { title: 'Zekât Memurları', detail: 'Devlet veya yetkili kurum adına zekât toplayıp dağıtan görevliler.' },
      { title: 'Kalpleri Isındırılmak İstenenler', detail: 'İslam’a ilgi duyan veya yeni Müslüman olup desteğe ihtiyaç duyan kimseler.' },
      { title: 'Özgürlüğünü Yitirenler', detail: 'Özgürlüğüne kavuşmak isteyen esir ve köleler.' },
      { title: 'Allah Yolunda Olanlar', detail: 'İslam’ı anlatmak, ilim tahsil etmek ve hayır hizmetlerinde çalışmak için emek verenler.' },
    ],
  },
  verilmez: {
    label: 'Verilemeyenler',
    desc: 'Bakmakla yükümlü olduğumuz yakınlara ve ihtiyaç sahibi olmayanlara zekât verilmez (fakat sadaka verilebilir):',
    items: [
      { title: 'Usul (Üstsoy)', detail: 'Anne, baba, büyükanne (nine) ve büyükbabaya (dede) zekât verilmez.' },
      { title: 'Füru (Altsoy)', detail: 'Öz çocuklara ve torunlara zekât verilmez; onların geçimi zaten anne-babanın görevidir.' },
      { title: 'Eş', detail: 'Karı ve koca birbirine zekât veremez.' },
      { title: 'Zenginler ve Müslüman Olmayanlar', detail: 'Nisap miktarı malı bulunan kişilere zekât verilmez; fakat komşu veya diğer ihtiyaç sahiplerine sadaka ve ikramda bulunulabilir.' },
      { title: 'Akraba Notu (Verilebilir!)', detail: 'Kardeş, amca, dayı, hala, teyze, kuzen ve yeğenler fakir iseler zekât verilebilir ve akrabalık bağı güçlenir.' },
    ],
  },
};

type CharityTab = 'sadaka' | 'fitre' | 'cariye';

const CHARITY_INFO: Record<
  CharityTab,
  {
    label: string;
    ruling: string;
    summary: string;
    points: string[];
    example: string;
  }
> = {
  sadaka: {
    label: 'Sadaka ve İnfak',
    ruling: 'Sünnet · Gönüllü Paylaşma',
    summary:
      'Sadaka, Allah rızası için yapılan her türlü maddi ve manevi iyiliktir. Zengin olma, nisap veya belirli bir zaman şartı aranmaz.',
    points: [
      'Güzel söz söylemek, güler yüz göstermek, yoldaki bir engeli kaldırmak da sadakadır.',
      'İnfak, Allah’ın verdiği rızıktan ihtiyaç sahipleri için gönüllü olarak harcama yapmaktır.',
      'Alan elin onuru korunmalı; başa kakma ve gösterişten kaçınılmalıdır.',
    ],
    example: 'Bir öğrenciye kitap hediye etmek veya yaşlı bir komşunun alışverişine yardımcı olmak.',
  },
  fitre: {
    label: 'Fıtır Sadakası (Fitre)',
    ruling: 'Vacip · Ramazan Ayı',
    summary:
      'Ramazan Bayramı’na kavuşan ve temel ihtiyaçları dışında nisap miktarı malı bulunan Müslümanların, bayram namazından önce ailedeki her birey adına verdiği sadakadır.',
    points: [
      'Tutarı, bir kişinin bir günlük normal yiyecek ihtiyacını (sabah–akşam) karşılayacak miktardır.',
      'Ailede yeni doğmuş bebekler dâhil her fert için ayrı ayrı verilir.',
      'İhtiyaç sahiplerinin bayram sevincine ortak olmasını sağlar.',
    ],
    example: 'Dört kişilik bir aile, belirlenen günlük bedeli dört ile çarparak bayramdan önce fitre verir.',
  },
  cariye: {
    label: 'Sadaka-i Cariye',
    ruling: 'Kesintisiz Hayır',
    summary:
      'İnsanların yararlanmaya devam ettiği, kişinin vefatından sonra da sevabı kesilmeyen kalıcı iyiliklerdir.',
    points: [
      'Okul, kütüphane, hastane, cami veya çeşme yaptırmak.',
      'Ağaç dikmek, temiz su kuyusu açtırmak, faydalı bir eser veya ilim bırakmak.',
      'Hayırlı, topluma faydalı bir evlat yetiştirmek.',
    ],
    example: 'Susuz bir köye çeşme yaptırmak veya okul bahçesine gölge veren ağaçlar dikmek.',
  },
};

interface DrillItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MATCH_DRILL: DrillItem[] = [
  {
    id: 'zs-d1',
    clue: 'Altın, gümüş, nakit para ve ticaret mallarından verilmesi gereken zekât oranı nedir?',
    options: ['1/10 (%10)', '1/20 (%5)', '1/40 (%2,5)'],
    correctIndex: 2,
    explanation: 'Altın, para ve ticaret mallarında zekât oranı kırkta bir (1/40 = %2,5) şeklindedir.',
  },
  {
    id: 'zs-d2',
    clue: 'İnsan vefat ettikten sonra da sevabı devam eden kalıcı hayır işlerine ne denir?',
    options: ['Sadaka-i Cariye', 'Fıtır Sadakası', 'Nisap'],
    correctIndex: 0,
    explanation: 'Okul, çeşme, ağaç dikmek ve faydalı eser bırakmak sadaka-i cariye kapsamındadır.',
  },
  {
    id: 'zs-d3',
    clue: 'Aşağıdakilerden hangisine fakir olsa dahi zekât VERİLMEZ?',
    options: ['Kardeş', 'Anne ve baba', 'Teyze'],
    correctIndex: 1,
    explanation: 'Anne, baba, dede, nine, çocuk, torun ve eşe zekât verilmez; bakmakla yükümlü olmadığımız kardeş ve teyze gibi akrabalara verilebilir.',
  },
  {
    id: 'zs-d4',
    clue: 'Ramazan Bayramı’na yetişmenin şükrü olarak ailedeki her fert için verilen vacip sadaka hangisidir?',
    options: ['Zekât', 'Öşür', 'Fıtır Sadakası (Fitre)'],
    correctIndex: 2,
    explanation: 'Fitre, Ramazan ayı içinde ve bayram namazından önce her aile bireyi için verilen sadakadır.',
  },
  {
    id: 'zs-d5',
    clue: 'Medyen halkını ölçü ve tartıda dürüst olmaya çağıran peygamber kimdir?',
    options: ['Hz. Şuayb (a.s.)', 'Hz. Musa (a.s.)', 'Hz. Yusuf (a.s.)'],
    correctIndex: 0,
    explanation: 'Hz. Şuayb (a.s.) Medyen halkına ticarette adalet, ölçü ve tartıda hile yapmama çağrısında bulundu.',
  },
  {
    id: 'zs-d6',
    clue: 'Yetimi itip kakanları, yoksulu doyurmaya yanaşmayanları ve gösteriş için ibadet edenleri uyaran sure hangisidir?',
    options: ['Ayetel Kürsi', 'Maûn Suresi', 'Asr Suresi'],
    correctIndex: 1,
    explanation: 'Maûn Suresi sosyal yardımlaşmanın önemini ve ihlaslı ibadeti vurgular.',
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
    id: 'zs-q1',
    stem: 'Temel ihtiyaçları ve borçları dışında 320.000 TL nakit birikimi üzerinden bir kameri yıl geçen kişinin vermesi gereken zekât tutarı kaç TL’dir?',
    options: ['4.000 TL', '8.000 TL', '16.000 TL', '32.000 TL'],
    correctIndex: 1,
    explanation: 'Nakit paranın zekât oranı 1/40’tır: 320.000 ÷ 40 = 8.000 TL.',
  },
  {
    id: 'zs-q2',
    stem: 'Bir çiftçi yağmur suyuyla (ek sulama masrafı yapmadan) yetiştirdiği 3.000 kg buğdaydan kaç kg zekât (öşür) vermelidir?',
    options: ['75 kg', '150 kg', '300 kg', '600 kg'],
    correctIndex: 2,
    explanation: 'Masrafsız (doğal) sulanan toprak ürünlerinde oran 1/10’dur: 3.000 ÷ 10 = 300 kg.',
  },
  {
    id: 'zs-q3',
    stem: 'Zekât ile sadaka arasındaki temel fark aşağıdakilerden hangisidir?',
    options: [
      'Zekât zenginlere farzdır ve belirli bir oranı vardır; sadaka gönüllüdür ve her türlü iyiliği kapsar.',
      'Sadaka yalnızca Ramazan ayında verilebilir.',
      'Zekât sadece para ile değil gülümsemeyle de verilir.',
      'Sadaka için nisap miktarı mal sahibi olmak şarttır.',
    ],
    correctIndex: 0,
    explanation:
      'Zekât farz, mali ve belirli oranlı bir ibadettir; sadaka ise maddi-manevi her türlü gönüllü iyiliktir.',
  },
  {
    id: 'zs-q4',
    stem: 'Aşağıdaki davranışlardan hangisi “sadaka-i cariye” kapsamında değerlendirilemez?',
    options: [
      'Okul ve kütüphane yaptırmak',
      'İnsanların yararlanacağı bir çeşme açmak',
      'Çevreye ağaç ve fidan dikmek',
      'Bir arkadaşa bayramda tek seferlik hediye almak',
    ],
    correctIndex: 3,
    explanation:
      'Sadaka-i cariye etkisi uzun süre devam eden kalıcı hayır işleridir; tek seferlik hediye genel sadakadır.',
  },
  {
    id: 'zs-q5',
    stem: 'Ahmet Bey, zekâtını öncelikle en yakın çevresindeki ihtiyaç sahiplerine vermek istemektedir. Buna göre Ahmet Bey aşağıdaki kişilerden hangisine zekât verebilir?',
    options: [
      'Yaşlı dedesine',
      'Üniversite okuyan öz kızına',
      'İhtiyaç sahibi erkek kardeşine',
      'Eşine',
    ],
    correctIndex: 2,
    explanation:
      'Dede, öz çocuk ve eşe zekât verilmez; fakir olan kardeşe zekât verilebilir.',
  },
  {
    id: 'zs-q6',
    stem: 'Küçükbaş hayvanlardan (koyun ve keçi) zekât verilebilmesi için alt sınır (nisap) kaçtır ve oran nedir?',
    options: [
      '30’da 1',
      '40’ta 1',
      '5’te 1',
      '10’da 1',
    ],
    correctIndex: 1,
    explanation:
      'Koyun ve keçi için nisap 40 adettir; 40’tan 120’ye kadar 1 koyun veya keçi zekât verilir.',
  },
  {
    id: 'zs-q7',
    stem: 'Maûn Suresi’nde aşağıdaki tutumlardan hangisi özellikle eleştirilir?',
    options: [
      'Düzenli olarak zekât vermek',
      'Yetimi itip kakmak ve yoksulu doyurmaya teşvik etmemek',
      'Ticarette dürüst davranmak',
      'Misafire ikramda bulunmak',
    ],
    correctIndex: 1,
    explanation:
      'Maûn Suresi yetimi gözetmeyen, yoksulu ihmal eden ve ibadetlerini gösterişle yapan kimseleri uyarır.',
  },
  {
    id: 'zs-q8',
    stem: 'Hz. Şuayb (a.s.)’ın kıssasından günlük hayata çıkarabileceğimiz en temel ahlaki ilke aşağıdakilerden hangisidir?',
    options: [
      'Alışverişte ölçü ve tartıda dürüst, adaletli olmak',
      'Yalnızca kendi çıkarımızı gözetmek',
      'Çalışmadan başkasından yardım beklemek',
      'Zekâtı gizlemeyip herkese duyurmak',
    ],
    correctIndex: 0,
    explanation:
      'Hz. Şuayb (a.s.) Medyen halkına ticari ahlak, dürüstlük ve insanların hakkına girmeme uyarısında bulunmuştur.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ZekatSadakaPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ZekatSadakaPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [calcType, setCalcType] = useState<CalcType>('para');
  const [amountText, setAmountText] = useState(CALC_CONFIG.para.defaultVal);
  const [recipientTab, setRecipientTab] = useState<RecipientTab>('verilir');
  const [charityTab, setCharityTab] = useState<CharityTab>('sadaka');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('din-2');
  const cfg = CALC_CONFIG[calcType];
  const parsedVal = Number(amountText.replace(',', '.'));
  const validVal = Number.isFinite(parsedVal) && parsedVal >= 0 ? parsedVal : 0;
  const resultVal = validVal / cfg.divisor;
  const belowGoldNisap = calcType === 'altin' && validVal > 0 && validVal < 80.18;

  const formattedInput = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 2,
  }).format(validVal);
  const formattedResult = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 2,
  }).format(resultVal);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MATCH_DRILL.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const handleCalcType = (next: CalcType) => {
    setCalcType(next);
    setAmountText(CALC_CONFIG[next].defaultVal);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'din-kulturu', unitId: 'din-2' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Din Kültürü · 2. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Din Kültürü ve Ahlak Bilgisi</span>
                <span aria-hidden="true">·</span>
                <span>2. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Zekât ve Sadaka
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                İslam’da paylaşma ve yardımlaşma bilincini; nisap miktarı ve zekât
                hesaplayıcısı, Tevbe Suresi 60. ayet ışığında zekâtın verileceği yerler,
                fitre, sadaka-i cariye, Hz. Şuayb (a.s.) ve Maûn Suresi ile öğren.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Zekât Hesaplayıcı · Tevbe 60 · Fitre &amp; Cariye · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('din-2')}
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

          <div className="h-56 border-t border-slate-200 bg-teal-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-teal-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-teal-50/70 p-8 text-center">
                <HeartHandshake className="h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Zekât ve Sadaka
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Paylaşma · Dayanışma · Adalet
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Turkuaz çinili avlu taş masası üzerinde dengede duran pirinç terazi, hurma ve buğday başağı kasesi, ekmek sepeti ve genç zeytin fidanı illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Conditions & Interactive Zekat Calculator */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">01. Zekât İbadeti ve Oranlar</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Zekâtın Şartları ve Hesaplama Aracı
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Farz olma şartları + hayvanlar */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Kimlere Farzdır?
              </h3>
              <ol className="mt-3 space-y-2.5">
                {[
                  'Müslüman, akıllı ve ergenlik çağına ulaşmış olmak.',
                  'Temel ihtiyaçlar ve borçlar dışında nisap miktarı (80,18 g altın veya eşdeğeri) mala sahip olmak.',
                  'Malın üzerinden 1 kameri (Hicri) yıl geçmiş olması ve artıcı nitelikte bulunması.',
                ].map((rule, i) => (
                  <li key={rule} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Hayvanların Zekât Oranları
              </h3>
              <dl className="mt-3 divide-y divide-slate-200 text-sm dark:divide-slate-800">
                <div className="flex items-center justify-between py-2">
                  <dt className="text-slate-700 dark:text-slate-300">Koyun ve Keçi</dt>
                  <dd className="font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    40–120 arası 1 adet (1/40)
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <dt className="text-slate-700 dark:text-slate-300">Sığır ve Manda</dt>
                  <dd className="font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    30’da 1 adet (1/30)
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <dt className="text-slate-700 dark:text-slate-300">Deve</dt>
                  <dd className="font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    Her 5 deve için 1 koyun/keçi
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Interactive Calculator */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Etkileşimli Zekât Oran Hesaplayıcısı
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Mal türünü seç ve miktarı girerek ödenecek zekât tutarını adım adım gör.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
                {(['para', 'altin', 'toprak-sulama', 'toprak-yagmur'] as const).map(
                  (key) => {
                    const active = calcType === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCalcType(key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                        }`}
                      >
                        {CALC_CONFIG[key].label}
                      </button>
                    );
                  }
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Birikim / Ürün Miktarı ({cfg.unit})
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={amountText}
                    onChange={(e) => setAmountText(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-teal-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>

                <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-800/70">
                  <p className="text-xs font-medium text-teal-800 dark:text-teal-300">
                    Uygulanan Oran: {cfg.rateLabel}
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {belowGoldNisap ? '0' : formattedResult}{' '}
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                      {cfg.unit}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-700 tabular-nums dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                {belowGoldNisap ? (
                  <span>
                    Girilen {formattedInput} g altın, nisap sınırı olan 80,18 gramın altında
                    olduğundan zekât farz değildir.
                  </span>
                ) : (
                  <span>
                    İşlem: {formattedInput} {cfg.unit} ÷ {cfg.divisor} ={' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {formattedResult} {cfg.unit}
                    </strong>
                  </span>
                )}
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{cfg.note}</p>
          </div>
        </div>
      </section>

      {/* Section 2: Recipients */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">02. Tevbe Suresi 60. Ayet</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Zekât Kimlere Verilir, Kimlere Verilmez?
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['verilir', 'verilmez'] as const).map((key) => {
            const active = recipientTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setRecipientTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {RECIPIENTS[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {RECIPIENTS[recipientTab].desc}
          </p>

          <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {RECIPIENTS[recipientTab].items.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900 sm:col-span-4 dark:text-slate-100">
                  <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.title}
                </dt>
                <dd className="text-sm leading-relaxed text-slate-600 sm:col-span-8 dark:text-slate-400">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Section 3: Charity Types, Hz. Şuayb & Maûn Suresi */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">03. Sadaka ve Örnek Şahsiyetler</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Sadaka Türleri, Hz. Şuayb (a.s.) ve Maûn Suresi
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['sadaka', 'fitre', 'cariye'] as const).map((key) => {
            const active = charityTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCharityTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {CHARITY_INFO[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {CHARITY_INFO[charityTab].label}
              </h3>
              <span className="font-mono text-xs font-medium text-[#0F766E]">
                {CHARITY_INFO[charityTab].ruling}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {CHARITY_INFO[charityTab].summary}
            </p>

            <ol className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              {CHARITY_INFO[charityTab].points.map((pt, idx) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 rounded-lg border border-teal-200 bg-teal-50/60 px-4 py-3 text-xs leading-relaxed text-teal-950 sm:text-sm dark:border-teal-800/70 dark:bg-teal-950/30 dark:text-teal-100">
              <strong className="font-semibold text-teal-900 dark:text-teal-200">Örnek:</strong>{' '}
              {CHARITY_INFO[charityTab].example}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-mono text-xs font-medium text-[#0F766E]">Peygamber Kıssası</p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Hz. Şuayb (a.s.) ve Medyen
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Medyen halkına gönderilen Hz. Şuayb (a.s.), insanları Allah’a imana ve
                ticarette dürüst davranmaya çağırdı. Ölçü ve tartıda hile yapılmasını,
                insanların hakkının yenmesini kesinlikle yasakladı.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-mono text-xs font-medium text-[#0F766E]">Sure Tanıtımı</p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Maûn Suresi’nin Mesajı
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                “Maûn” sözlükte yardım ve zekât anlamına gelir. Sure; yetimi itip
                kakanları, yoksulu doyurmayı teşvik etmeyenleri, ibadetlerini gösterişle
                yapanları ve en küçük yardımı dahi esirgeyenleri uyarır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">04. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Kavram ve Hüküm Eşleştirme
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {drillAnswered}/{MATCH_DRILL.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong>
            </span>
            {drillAnswered > 0 && (
              <button
                type="button"
                onClick={() => setDrillAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {MATCH_DRILL.map((item, idx) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const correct = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / {String(MATCH_DRILL.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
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
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${cls}`}
                      >
                        {opt}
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

      {/* Section 5: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">05. Değerlendirme</p>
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
          onClick={() => onNavigate({ name: 'destiny-and-decree' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          1. Ünite: Kader ve Kaza
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'din-kulturu' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'religion-and-life' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            3. Ünite: Din ve Hayat
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
