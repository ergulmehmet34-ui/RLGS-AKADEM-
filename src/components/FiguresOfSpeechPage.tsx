import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface FiguresOfSpeechPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type SpeechTab = 'konular' | 'benzetme' | 'karsilastir' | 'alistirma' | 'test';
type ArtName =
  | 'Benzetme'
  | 'Kişileştirme'
  | 'Konuşturma'
  | 'Abartma'
  | 'Karşıtlık';

interface ArtInfo {
  id: string;
  name: ArtName;
  otherName: string;
  summary: string;
  tip: string;
  examples: string[];
  color: string;
}

const SPEECH_ARTS: ArtInfo[] = [
  {
    id: 'benzetme',
    name: 'Benzetme',
    otherName: 'Teşbih',
    summary:
      'Aralarında ilgi bulunan iki varlıktan zayıf olanın, nitelikçe güçlü olana benzetilmesidir.',
    tip: 'Genellikle “gibi, kadar, sanki, andırır” sözcükleri kullanılır; ancak bu sözcükler olmadan da (ör. altın saçlar) benzetme yapılabilir.',
    examples: [
      'Çocuk ceylan gibi hızlı koşuyordu.',
      'Deniz, mavi bir çarşaf kadar durgundu.',
      'İnci dişleriyle herkese içtenlikle gülümsedi.',
    ],
    color: 'border-blue-200 bg-blue-50/50',
  },
  {
    id: 'kisilestirme',
    name: 'Kişileştirme',
    otherName: 'Teşhis',
    summary:
      'İnsan dışındaki varlıklara (doğa, hayvan, eşya) insana özgü duygu, düşünce veya davranış özellikleri verilmesidir.',
    tip: 'Gülümseyen güneş, ağlayan bulutlar, kırılan papatyalar gibi ifadelerde kişileştirme vardır.',
    examples: [
      'Sabah rüzgârı pencereye vurarak bizi uyandırdı.',
      'Yalnız kalan ağaç, geçen kervana hüzünle baktı.',
      'Hırçın dalgalar kıyıdaki kayalara öfkeyle çarpıyordu.',
    ],
    color: 'border-emerald-200 bg-emerald-50/50',
  },
  {
    id: 'konusturma',
    name: 'Konuşturma',
    otherName: 'İntak',
    summary:
      'İnsan dışındaki varlıkların insan gibi konuşturulması, onlara doğrudan söz söyletilmesidir.',
    tip: 'Her konuşturmada mutlaka kişileştirme vardır; ancak her kişileştirmede konuşturma yoktur!',
    examples: [
      'Minik serçe: “Bana da birkaç kırıntı bırakır mısınız?” dedi.',
      'Kırmızı gül kibirle: “Bahçenin en güzeli benim.” diye seslendi.',
      'Karınca ağustos böceğine dönüp: “Yazın ne yaptın?” diye sordu.',
    ],
    color: 'border-purple-200 bg-purple-50/50',
  },
  {
    id: 'abartma',
    name: 'Abartma',
    otherName: 'Mübalağa',
    summary:
      'Bir durumu, duyguyu veya olayı etkileyiciliği artırmak için olduğundan çok büyük ya da çok küçük göstermektir.',
    tip: 'Mantık ve gerçeklik sınırlarını açıkça aşan ifadeler ara.',
    examples: [
      'Bir of çeksem karşıki dağlar yıkılır.',
      'Çantası o kadar ağırdı ki dünya kadar kitap sığmış gibiydi.',
      'Sıcaktan eriyip bir damla su kadar kaldık.',
    ],
    color: 'border-amber-200 bg-amber-50/50',
  },
  {
    id: 'karsitlik',
    name: 'Karşıtlık',
    otherName: 'Tezat',
    summary:
      'Birbirine zıt kavram, duygu veya durumların anlatımı güçlendirmek için bir arada kullanılmasıdır.',
    tip: 'Sözcüklerin olumsuzu (geldi/gelmedi) değil, gerçek anlamca karşıt kavramlar (ağlamak/gülmek, sıcak/soğuk) aranır.',
    examples: [
      'Ağlarım hatıra geldikçe gülüştüklerimiz.',
      'Gece karanlığında gündüzün ışığını özledik.',
      'Neden böyle düşman görünürsünüz, yıllar yılı dost bildiğim aynalar?',
    ],
    color: 'border-rose-200 bg-rose-50/50',
  },
];

interface SimileBreakdown {
  sentence: string;
  benzeyen: string;
  benzetilen: string;
  yon: string;
  edat: string;
}

const SIMILE_BREAKDOWNS: SimileBreakdown[] = [
  {
    sentence: 'Sporcu, ceylan gibi hızlı koşuyordu.',
    benzeyen: 'Sporcu',
    benzetilen: 'ceylan',
    yon: 'hızlı koşması',
    edat: 'gibi',
  },
  {
    sentence: 'Çocukların sesi, bahar rüzgârı kadar ferahlatıcıydı.',
    benzeyen: 'Çocukların sesi',
    benzetilen: 'bahar rüzgârı',
    yon: 'ferahlatıcı olması',
    edat: 'kadar',
  },
  {
    sentence: 'Minik kedinin tüyleri pamuk gibi yumuşaktı.',
    benzeyen: 'Minik kedinin tüyleri',
    benzetilen: 'pamuk',
    yon: 'yumuşak olması',
    edat: 'gibi',
  },
  {
    sentence: 'Bu eski konak sanki terk edilmiş bir ada gibiydi.',
    benzeyen: 'Bu eski konak',
    benzetilen: 'terk edilmiş bir ada',
    yon: '(Belirtilmemiş)',
    edat: 'sanki / gibi',
  },
  {
    sentence: 'İnci dişlerini göstererek neşeyle güldü.',
    benzeyen: 'dişlerini',
    benzetilen: 'İnci',
    yon: '(Belirtilmemiş)',
    edat: '(Yok — kısaltılmış benzetme)',
  },
];

interface DrillItem {
  id: number;
  sentence: string;
  answer: ArtName;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 1,
    sentence: '“Dağların tepesi pamuk gibi bembeyaz karla örtülüydü.”',
    answer: 'Benzetme',
    explanation: 'Kar beyazlık yönünden “pamuğa” benzetilmiştir.',
  },
  {
    id: 2,
    sentence: '“Akşamüstü gökyüzü yorgun gözlerini kapamaya başladı.”',
    answer: 'Kişileştirme',
    explanation: 'Gökyüzüne insana özgü “yorgun gözlerini kapama” özelliği verilmiştir.',
  },
  {
    id: 3,
    sentence: '“Yaşlı çınar ağacı rüzgâra: ‘Beni kırmadan yavaşça es!’ dedi.”',
    answer: 'Konuşturma',
    explanation: 'Çınar ağacına doğrudan söz söyletildiği için konuşturma (intak) vardır.',
  },
  {
    id: 4,
    sentence: '“Öyle çok ağladı ki gözyaşları sel olup sokakları doldurdu.”',
    answer: 'Abartma',
    explanation: 'Gözyaşlarının sokakları doldurması gerçeküstü bir büyütmedir.',
  },
  {
    id: 5,
    sentence: '“Yüzümde tebessüm olsa da içimde derin bir hüzün vardı.”',
    answer: 'Karşıtlık',
    explanation: '“Tebessüm” ve “hüzün” zıt duygular olarak bir arada verilmiştir.',
  },
  {
    id: 6,
    sentence: '“Buz gibi soğuk su, yaz sıcağında hepimize iyi geldi.”',
    answer: 'Benzetme',
    explanation: 'Suyun soğukluğu “buza” benzetilmiştir.',
  },
  {
    id: 7,
    sentence: '“Kıvrıla kıvrıla akan dere, taşlara dertlerini fısıldıyordu.”',
    answer: 'Kişileştirme',
    explanation: 'Derenin dertlerini fısıldaması insana özgüdür; ancak ağzından doğrudan bir söz aktarılmadığı için konuşturma değil kişileştirmedir.',
  },
  {
    id: 8,
    sentence: '“Bu küçücük odaya bir iğne atsan yere düşmezdi.”',
    answer: 'Abartma',
    explanation: 'Odanın kalabalıklığı aşırı büyütülerek ifade edilmiştir.',
  },
  {
    id: 9,
    sentence: '“Tilki kargaya: ‘Sesin çok güzel, bir şarkı söyle!’ dedi.”',
    answer: 'Konuşturma',
    explanation: 'Hayvana doğrudan insan sözü söyletildiği için konuşturma vardır.',
  },
  {
    id: 10,
    sentence: '“Savaşın yıkıcılığına inat barışın gücü yeniden filizlendi.”',
    answer: 'Karşıtlık',
    explanation: '“Savaş” ve “barış” karşıt kavramları aynı cümlede kullanılmıştır.',
  },
];

interface MiniQuestion {
  id: number;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const MINI_TEST: MiniQuestion[] = [
  {
    id: 1,
    stem: '“Güneş, dağların ardından utangaçça gülümseyerek başını uzattı.” cümlesindeki söz sanatı aşağıdakilerden hangisidir?',
    options: ['Benzetme', 'Kişileştirme', 'Abartma', 'Karşıtlık'],
    correctIndex: 1,
    explanation:
      'Güneşe “utangaçça gülümsemek” ve “başını uzatmak” gibi insana özgü özellikler verildiği için kişileştirme (teşhis) yapılmıştır.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki cümlelerin hangisinde konuşturma (intak) sanatı vardır?',
    options: [
      'Dalgalar kıyıya hırçın hırçın vuruyordu.',
      'Kırmızı elma sepetin içinde gururla parlıyordu.',
      'Mavi kelebek çiçeğe: “Beni bekle, hemen dönüyorum!” dedi.',
      'Kuşlar sabahın ilk ışıklarıyla gökyüzünde süzüldü.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğinde kelebeğe doğrudan söz söyletildiği için konuşturma (intak) sanatı vardır.',
  },
  {
    id: 3,
    stem: '“Çocuk, ceylan gibi hızlı koşarak bitiş çizgisine ulaştı.” cümlesinde “kendisine benzetilen” öge aşağıdakilerden hangisidir?',
    options: ['Çocuk', 'ceylan', 'hızlı koşarak', 'gibi'],
    correctIndex: 1,
    explanation:
      'Çocuk (benzeyen), hızlı koşma yönünden “ceylana” (kendisine benzetilen) benzetilmiştir; “gibi” benzetme edatıdır.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki cümlelerin hangisinde abartma (mübalağa) sanatı kullanılmıştır?',
    options: [
      'Yağmur yağdığı için bahçedeki çiçekler canlandı.',
      'O kadar sevindi ki mutluluktan ayakları yerden kesildi, göklere uçtu.',
      'Kütüphane sınava hazırlanan öğrencilerle doluydu.',
      'Kışın soğuk, yazın sıcak havalar etkili olur.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde sevinç duygusu “göklere uçma” ifadesiyle gerçeklik sınırlarını aşacak biçimde abartılmıştır.',
  },
  {
    id: 5,
    stem: 'Aşağıdaki cümlelerin hangisinde karşıtlık (tezat) sanatı YOKTUR?',
    options: [
      'Ağlayan gözlerin arkasında gülen anılar saklıydı.',
      'Zengin fakir demeden herkes bayramlaşmaya geldi.',
      'Gece gündüz demeden hedefi için çalıştı.',
      'Sınava girenler heyecanla bekledi, girmeyenler dışarı çıktı.',
    ],
    correctIndex: 3,
    explanation:
      'D seçeneğindeki “girenler — girmeyenler” olumlu/olumsuz kullanımdır; zıt kavram değildir. Diğerlerinde ağlamak/gülmek, zengin/fakir, gece/gündüz karşıtlığı vardır.',
  },
  {
    id: 6,
    stem: '“Kişileştirme ve konuşturma” ilişkisiyle ilgili aşağıdaki yargılardan hangisi DOĞRUDUR?',
    options: [
      'Konuşturma olan her yerde kişileştirme de vardır.',
      'Kişileştirme olan her yerde konuşturma da vardır.',
      'İkisi birbirine tamamen zıt sanatlardır.',
      'Konuşturma yalnızca insanlar için yapılır.',
    ],
    correctIndex: 0,
    explanation:
      'İnsan dışındaki bir varlığı konuşturmak aynı zamanda ona insani özellik vermektir; dolayısıyla her konuşturma bir kişileştirme içerir.',
  },
  {
    id: 7,
    stem: 'Aşağıdaki cümlelerin hangisinde benzetme edatı (gibi, kadar vb.) kullanılmadan benzetme yapılmıştır?',
    options: [
      'Deniz, mavi bir çarşaf gibi sakindi.',
      'Küçük çocuk aslan kadar cesurdu.',
      'Annesinin inci dişleri herkesi büyülüyordu.',
      'Bu ev sanki bir masal şatosunu andırıyordu.',
    ],
    correctIndex: 2,
    explanation:
      '“İnci dişler” ifadesinde dişler doğrudan inciye benzetilmiştir; benzetme edatı kullanılmamıştır.',
  },
  {
    id: 8,
    stem: '“Öyle zayıflamıştı ki üflesen uçacaktı.” cümlesinde hangi söz sanatı vardır?',
    options: ['Benzetme', 'Abartma', 'Karşıtlık', 'Konuşturma'],
    correctIndex: 1,
    explanation:
      'Zayıflık durumu “üflesen uçacak” biçiminde olduğundan çok küçültülerek/abartılarak anlatılmıştır.',
  },
  {
    id: 9,
    stem: '“Buzdan duvarların arkasında sıcacık dostluklar yeşerdi.” cümlesindeki baskın söz sanatı nedir?',
    options: ['Karşıtlık (Tezat)', 'Konuşturma (İntak)', 'Abartma (Mübalağa)', 'Kişileştirme (Teşhis)'],
    correctIndex: 0,
    explanation:
      '“Buz” (soğukluk, mesafe) ile “sıcacık” (samimiyet) karşıt kavramları birlikte kullanılarak tezat sanatı yapılmıştır.',
  },
  {
    id: 10,
    stem: '“Gecenin karanlığında sokak lambaları titrek birer yıldız gibi parlıyordu.” cümlesinde “benzeyen” öge hangisidir?',
    options: ['Gecenin karanlığı', 'sokak lambaları', 'titrek birer yıldız', 'parlıyordu'],
    correctIndex: 1,
    explanation:
      'Parlama yönünden yıldıza benzetilen varlık (benzeyen) “sokak lambaları”dır.',
  },
];

const TABS: { id: SpeechTab; label: string }[] = [
  { id: 'konular', label: '5 Temel Söz Sanatı' },
  { id: 'benzetme', label: 'Benzetme Ögeleri' },
  { id: 'karsilastir', label: 'Ayrım & Tuzaklar' },
  { id: 'alistirma', label: 'Sanat Bulma (10 Cümle)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

const ART_OPTIONS: ArtName[] = [
  'Benzetme',
  'Kişileştirme',
  'Konuşturma',
  'Abartma',
  'Karşıtlık',
];

export default function FiguresOfSpeechPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: FiguresOfSpeechPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-1');

  const [activeTab, setActiveTab] = useState<SpeechTab>('konular');
  const [drillAnswers, setDrillAnswers] = useState<Record<number, ArtName>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const drillScore = useMemo(
    () =>
      DRILL_ITEMS.reduce(
        (acc, item) => acc + (drillAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [drillAnswers]
  );

  const testScore = useMemo(
    () =>
      MINI_TEST.reduce(
        (acc, q) => acc + (testAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [testAnswers]
  );

  const testAnsweredCount = Object.keys(testAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-1' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 1. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'word-meaning' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Sözcükte Anlam
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'word-groups' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Söz Grupları
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-1')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '1. Ünite Tamamlandı' : '1. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 1. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Söz Sanatları (Edebî Sanatlar)
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Anlatımı zenginleştirip güçlendiren beş temel söz sanatını — benzetme,
          kişileştirme, konuşturma, abartma ve karşıtlık — renkli öge çözümleri, sınav
          tuzakları ve çözümlü mini testle pekiştir.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SPEECH_ARTS.map((art) => (
            <div
              key={art.id}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{art.name}</p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{art.otherName}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Söz sanatları bölümleri"
        className="mt-6 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === tab.id
                ? 'bg-[#0F2D59] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="mt-6 space-y-6">
        {activeTab === 'konular' && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SPEECH_ARTS.map((art) => (
              <article
                key={art.id}
                className={`rounded-2xl border ${art.color} p-6`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                    {art.name}
                  </h2>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    ({art.otherName})
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {art.summary}
                </p>

                <div className="mt-3 rounded-xl border border-white/80 bg-white p-3.5 dark:bg-slate-900">
                  <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    Örnek Cümleler
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {art.examples.map((ex) => (
                      <li key={ex}>• {ex}</li>
                    ))}
                  </ul>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>İpucu:</strong> {art.tip}
                </p>
              </article>
            ))}
          </section>
        )}

        {activeTab === 'benzetme' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Benzetmenin 4 Ögesi Çözümleyici
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tam bir benzetmede dört öge bulunur: <strong>Benzeyen</strong> (zayıf),{' '}
              <strong>Kendisine Benzetilen</strong> (güçlü), <strong>Benzetme Yönü</strong>{' '}
              ve <strong>Benzetme Edatı</strong>.
            </p>

            <div className="mt-5 space-y-4">
              {SIMILE_BREAKDOWNS.map((row) => (
                <div
                  key={row.sentence}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">“{row.sentence}”</p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 dark:border-blue-800/70 dark:bg-blue-950/40">
                      <p className="text-[11px] font-bold text-blue-800 dark:text-blue-300">Benzeyen</p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {row.benzeyen}
                      </p>
                    </div>
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 dark:border-emerald-800/70 dark:bg-emerald-950/40">
                      <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                        Kendisine Benzetilen
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {row.benzetilen}
                      </p>
                    </div>
                    <div className="rounded-lg border border-purple-200 bg-purple-50 p-2.5">
                      <p className="text-[11px] font-bold text-purple-800">
                        Benzetme Yönü
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {row.yon}
                      </p>
                    </div>
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 dark:border-amber-800/70 dark:bg-amber-950/35">
                      <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        Benzetme Edatı
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {row.edat}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'karsilastir' && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  Altın Kural: Kişileştirme ve Konuşturma Farkı
                </h2>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                    Sadece Kişileştirme (Teşhis)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    İnsana özgü davranış veya duygu yüklenir ama varlığın ağzından{' '}
                    <strong>doğrudan söz aktarılmaz</strong>.
                  </p>
                  <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                    “Rüzgâr, yapraklara kırgın kırgın fısıldadı.”
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                    Konuşturma (İntak) + Kişileştirme
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Varlığın söylediği <strong>söz cümle içinde açıkça verilir</strong>.
                    Dolayısıyla kişileştirme de otomatik olarak vardır.
                  </p>
                  <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                    “Rüzgâr yapraklara: ‘Artık gitme vakti!’ dedi.”
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Karşıtlık ≠ Olumsuzluk
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Bir sözcüğün olumsuzuyla kullanılması (<strong>geldi/gelmedi</strong>,{' '}
                  <strong>sever/sevmez</strong>) tezat sanatı oluşturmaz.
                </p>
                <p className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50/50 p-3 text-xs text-rose-900 dark:border-rose-800/70 dark:text-rose-200">
                  Yanlış: “Gelenler oturdu, gelmeyenler ayakta kaldı.” (Olumsuzluk)
                </p>
                <p className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-xs text-emerald-900 dark:border-emerald-800/70 dark:text-emerald-200">
                  Doğru: “Ağlayan gözlerin içinde gülen bir umut vardı.” (Karşıtlık)
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Benzetme ≠ Karşılaştırma
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  İki varlığı “daha, en, kadar” ile kıyaslamak her zaman benzetme değildir.
                  Benzetmede bir özelliği <strong>zayıftan güçlüye aktarma</strong> vardır.
                </p>
                <p className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                  Karşılaştırma: “Ali, Mehmet kadar hızlı koştu.”
                </p>
                <p className="mt-2 rounded-lg border border-blue-200 bg-blue-50/50 p-3 text-xs text-blue-900 dark:border-blue-800/70 dark:text-blue-200">
                  Benzetme: “Ali, ceylan kadar hızlı koştu.”
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'alistirma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Etkileşimli Söz Sanatı Bulma
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Cümledeki baskın söz sanatını seç ve anında açıklamayı gör.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {drillScore} / {DRILL_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDrillAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {DRILL_ITEMS.map((item) => {
                const picked = drillAnswers[item.id];
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800"
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-1.5 font-bold text-[#0F2D59] dark:text-amber-400">{item.id}.</span>
                      {item.sentence}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ART_OPTIONS.map((opt) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (picked) {
                          if (opt === item.answer) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (opt === picked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(picked)}
                            onClick={() =>
                              setDrillAnswers((prev) => ({ ...prev, [item.id]: opt }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p
                        className={`mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>
                          <strong>
                            {isCorrect ? 'Doğru! ' : `Doğru cevap: ${item.answer}. `}
                          </strong>
                          {item.explanation}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'test' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çözümlü LGS Tarzı Mini Test
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Söz sanatlarından 10 soru çöz, anında açıklamalarını gör.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Cevaplanan: {testAnsweredCount} / {MINI_TEST.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTestAnswers({});
                    setConfirmedSummary(false);
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Yeniden Çöz
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {MINI_TEST.map((q) => {
                const pickedIdx = testAnswers[q.id];
                const answered = pickedIdx !== undefined;
                const isCorrect = pickedIdx === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800"
                  >
                    <p className="text-sm leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                      {q.id}. {q.stem}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx];
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (idx === q.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (idx === pickedIdx) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={letter}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setTestAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed font-medium transition-colors sm:text-sm ${cls}`}
                          >
                            <span className="font-bold">{letter})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200'
                        }`}
                      >
                        <strong>
                          {isCorrect
                            ? 'Doğru cevap! '
                            : `Yanlış. Doğru yanıt: ${['A', 'B', 'C', 'D'][q.correctIndex]}. `}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {testAnsweredCount === MINI_TEST.length && (
              <div className="mt-6 rounded-xl border border-[#0F2D59]/20 bg-blue-50/70 p-5 text-center">
                <p className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Mini Test Sonucu: {testScore} / {MINI_TEST.length} Doğru
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {testScore >= 9
                    ? 'Harika! Söz sanatlarını eksiksiz ayırt edebiliyorsun.'
                    : testScore >= 6
                      ? 'Güzel sonuç! Yanlışlarını inceleyerek daha da güçlenebilirsin.'
                      : 'Konu kartları ve ayrım tuzaklarını tekrar inceleyip yeniden çözebilirsin.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-1');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '1. Üniteyi Tamamlandı İşaretle'}
                  </button>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
