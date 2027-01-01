import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import BookletTopicTestsSection from './BookletTopicTestsSection';
import { TR1_OKUMA_TESTS } from '../data/bookletTr1Tests';

interface WordMeaningPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface PolysemyUsage {
  sentence: string;
  highlighted: string;
  meaningType: 'Gerçek Anlam' | 'Mecaz Anlam' | 'Terim Anlam';
  explanation: string;
}

interface PolysemyWord {
  word: string;
  usages: PolysemyUsage[];
}

const POLYSEMY_WORDS: PolysemyWord[] = [
  {
    word: 'kırmak',
    usages: [
      {
        sentence: 'Çocuk koşarken vazoyu yere düşürüp kırdı.',
        highlighted: 'kırdı',
        meaningType: 'Gerçek Anlam',
        explanation: 'Sert bir cismi parçalara ayırmak anlamıyla sözcüğün akla ilk gelen temel anlamıdır.',
      },
      {
        sentence: 'Sert sözleriyle sınıf arkadaşının kalbini kırdı.',
        highlighted: 'kırdı',
        meaningType: 'Mecaz Anlam',
        explanation: 'Somut parçalama anlamından uzaklaşarak “incitmek, gücendirmek” anlamında kullanılmıştır.',
      },
      {
        sentence: 'Optik dersinde ışığın prizmadan geçerken nasıl kırıldığını gözlemledik.',
        highlighted: 'kırıldığını',
        meaningType: 'Terim Anlam',
        explanation: 'Işığın ortam değiştirirken yön değiştirmesini anlatan fizik bilimine özgü terimdir.',
      },
    ],
  },
  {
    word: 'açmak',
    usages: [
      {
        sentence: 'Sabah odaya girince ilk iş pencereyi açtı.',
        highlighted: 'açtı',
        meaningType: 'Gerçek Anlam',
        explanation: 'Kapalı bir şeyi açık duruma getirmek temel anlamıyla kullanılmıştır.',
      },
      {
        sentence: 'Bu açık mavi renk odanın havasını çok açtı.',
        highlighted: 'açtı',
        meaningType: 'Mecaz Anlam',
        explanation: '“Ferahlatmak, güzelleştirmek” anlamında mecazlaşmıştır.',
      },
      {
        sentence: 'Yeni açtığı dükkan kısa sürede mahallede sevildi.',
        highlighted: 'açtığı',
        meaningType: 'Gerçek Anlam',
        explanation: 'Bir iş yerini faaliyete geçirmek, kurulmuş hâle getirmek anlamında kullanılır.',
      },
    ],
  },
  {
    word: 'çekmek',
    usages: [
      {
        sentence: 'Halatı iki ucundan sıkıca çekerek gerdiler.',
        highlighted: 'çekerek',
        meaningType: 'Gerçek Anlam',
        explanation: 'Bir şeyi kendine doğru getirmek için kuvvet uygulama temel anlamıdır.',
      },
      {
        sentence: 'Büyükannesinin gençliğinde çok zorluk çektiğini söyledi.',
        highlighted: 'çektiğini',
        meaningType: 'Mecaz Anlam',
        explanation: '“Sıkıntıya, acıya katlanmak” anlamıyla soyut ve mecaz bir kullanım vardır.',
      },
      {
        sentence: 'Geometri sınavında üçgenin köşegenlerini yanlış yere çekti.',
        highlighted: 'çekti',
        meaningType: 'Terim Anlam',
        explanation: 'Matematik ve geometri çiziminde doğru parçası oluşturmak anlamıyla kullanılmıştır.',
      },
    ],
  },
  {
    word: 'perde',
    usages: [
      {
        sentence: 'Güneş içeri girsin diye salonun perdelerini araladı.',
        highlighted: 'perdelerini',
        meaningType: 'Gerçek Anlam',
        explanation: 'Pencereye takılan kumaş örtü anlamında günlük temel kullanımdır.',
      },
      {
        sentence: 'İki perdelik tiyatro oyunu izleyenlerden tam not aldı.',
        highlighted: 'perdelik',
        meaningType: 'Terim Anlam',
        explanation: 'Tiyatro sanatında oyunun ana bölümlerinden her birini karşılayan terim anlamıdır.',
      },
      {
        sentence: 'Yıllar sonra gözündeki önyargı perdesi nihayet kalktı.',
        highlighted: 'perdesi',
        meaningType: 'Mecaz Anlam',
        explanation: 'Gerçeği görmeyi engelleyen soyut düşünce anlamında mecazdır.',
      },
    ],
  },
];

interface MeaningClassifyItem {
  id: string;
  sentence: string;
  target: string;
  answer: 'Gerçek Anlam' | 'Mecaz Anlam' | 'Terim Anlam';
  reason: string;
}

const CLASSIFY_ITEMS: MeaningClassifyItem[] = [
  {
    id: 'mc-1',
    sentence: 'Fırtına yüzünden bahçedeki yaşlı çam ağacının dalları eğildi.',
    target: 'dalları',
    answer: 'Gerçek Anlam',
    reason: 'Ağacın gövdesinden ayrılan kolları; akla ilk gelen temel anlamdır.',
  },
  {
    id: 'mc-2',
    sentence: 'Yeni öğrencinin sıcak karşılanması onu hemen rahatlattı.',
    target: 'sıcak',
    answer: 'Mecaz Anlam',
    reason: 'Isı ölçüsü olan temel anlamından çıkıp “içten, samimi” anlamına gelmiştir.',
  },
  {
    id: 'mc-3',
    sentence: 'Tiyatro oyununda ilk sahnenin dekoru oldukça sade hazırlanmıştı.',
    target: 'sahnenin',
    answer: 'Terim Anlam',
    reason: 'Tiyatro sanatına özgü bölüm kavramını karşılamaktadır.',
  },
  {
    id: 'mc-4',
    sentence: 'Kışın ağır paltosunu giyince yürümekte biraz zorlandı.',
    target: 'ağır',
    answer: 'Gerçek Anlam',
    reason: 'Tartıda çok çeken, ağırlığı fazla olan anlamında temel kullanımdır.',
  },
  {
    id: 'mc-5',
    sentence: 'Bu cümledeki yüklem isim soylu olduğu için fiilde çatı aranmaz.',
    target: 'yüklem',
    answer: 'Terim Anlam',
    reason: 'Dil bilgisinde cümle ögesini karşılayan doğrudan terimdir.',
  },
  {
    id: 'mc-6',
    sentence: 'Boş sözlerle toplantının vaktini boşa harcamamalıyız.',
    target: 'Boş',
    answer: 'Mecaz Anlam',
    reason: 'İçinde madde olmayan anlamından uzaklaşıp “anlamsız, gereksiz” olmuştur.',
  },
];

interface IdiomItem {
  id: string;
  type: 'Deyim' | 'Atasözü';
  text: string;
  meaning: string;
  example: string;
}

const IDIOM_LIST: IdiomItem[] = [
  {
    id: 'id-1',
    type: 'Deyim',
    text: 'Göze girmek',
    meaning: 'Davranışları ve başarısıyla birinin sevgi ve güvenini kazanmak.',
    example: 'Düzenli çalışmasıyla tüm öğretmenlerinin gözüne girdi.',
  },
  {
    id: 'id-2',
    type: 'Deyim',
    text: 'Ağzı kulaklarına varmak',
    meaning: 'Çok sevinmek, büyük mutluluk duymak.',
    example: 'Denemede hedeflediği neti görünce ağzı kulaklarına vardı.',
  },
  {
    id: 'id-3',
    type: 'Deyim',
    text: 'Kılı kırk yarmak',
    meaning: 'Bir işi en ince ayrıntısına kadar titizlikle incelemek.',
    example: 'Soru hazırlarken kılı kırk yarar, her ifadeyi kontrol eder.',
  },
  {
    id: 'id-4',
    type: 'Deyim',
    text: 'Etekleri zil çalmak',
    meaning: 'Çok heyecanlanıp sevinçten ne yapacağını bilememek.',
    example: 'Tatil haberi gelince çocukların etekleri zil çaldı.',
  },
  {
    id: 'id-5',
    type: 'Atasözü',
    text: 'Damlaya damlaya göl olur.',
    meaning: 'Küçük birikimler veya düzenli küçük çabalar zamanla büyük sonuç verir.',
    example: 'Her gün çözülen 20 soru sınavda büyük fark yaratır.',
  },
  {
    id: 'id-6',
    type: 'Atasözü',
    text: 'Ağaç yaşken eğilir.',
    meaning: 'Eğitim ve güzel alışkanlıklar en kolay küçük yaşlarda kazanılır.',
    example: 'Kitap okuma alışkanlığı çocuklukta kazandırılmalıdır.',
  },
  {
    id: 'id-7',
    type: 'Atasözü',
    text: 'Sakla samanı, gelir zamanı.',
    meaning: 'Önemsiz görülen şeyler bile ileride gerekli olabilir; tutumlu olunmalıdır.',
    example: 'Eski defterlerini atma, genel tekrarda işine yarayabilir.',
  },
  {
    id: 'id-8',
    type: 'Atasözü',
    text: 'Bir elin nesi var, iki elin sesi var.',
    meaning: 'Dayanışma ve iş birliği ile zor işler çok daha kolay başarılır.',
    example: 'Proje ödevini görev paylaşımıyla kısa sürede tamamladık.',
  },
];

interface TrQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const WORD_QUIZ: TrQuestion[] = [
  {
    id: 'wq-1',
    stem: '“Bu kadar ince düşünmen beni çok mutlu etti.” cümlesindeki “ince” sözcüğünün anlam özelliği aşağıdakilerden hangisidir?',
    options: ['Gerçek anlam', 'Mecaz anlam', 'Terim anlam', 'Eş sesli kullanım'],
    correctIndex: 1,
    explanation:
      '“İnce”, kalınlığın karşıtı olan somut anlamından uzaklaşarak “nazik, duyarlı, ayrıntıya dikkat eden” anlamında mecazlaşmıştır.',
  },
  {
    id: 'wq-2',
    stem: 'Aşağıdaki cümlelerin hangisinde bir bilim, sanat veya spor dalına özgü terim anlamlı sözcük kullanılmıştır?',
    options: [
      'Güneşli havada parkta uzun bir yürüyüş yaptık.',
      'Matematik dersinde üçgenin iç açıları toplamını işledik.',
      'Soğuk rüzgâr yüzümüze vurunca eve döndük.',
      'Kitabın son sayfasını merakla okudum.',
    ],
    correctIndex: 1,
    explanation:
      '“Üçgen” ve “açı” sözcükleri matematik (geometri) bilimine özgü terim anlamlı kavramlardır.',
  },
  {
    id: 'wq-3',
    stem: '“Büyük sorunları küçük adımlarla çözmek gerekir.” anlamına en uygun atasözü aşağıdakilerden hangisidir?',
    options: [
      'Sakla samanı, gelir zamanı.',
      'Damlaya damlaya göl olur.',
      'Güneş balçıkla sıvanmaz.',
      'Üzüm üzüme baka baka kararır.',
    ],
    correctIndex: 1,
    explanation:
      'Küçük ama düzenli çabaların ve birikimlerin zamanla büyük sonuç doğurmasını anlatan atasözü “Damlaya damlaya göl olur.” sözüdür.',
  },
  {
    id: 'wq-4',
    stem: 'Aşağıdakilerin hangisinde deyim ile açıklaması yanlış eşleştirilmiştir?',
    options: [
      'Gözden düşmek — Eskiden sevilen birinin değerini yitirmesi',
      'İpe un sermek — Geçerli bir bahane bulmak için çaba göstermek',
      'Kulak kabartmak — Belli etmeden dinlemeye çalışmak',
      'Burun kıvırmak — Beğenmeyip küçümsemek',
    ],
    correctIndex: 1,
    explanation:
      '“İpe un sermek”, geçerli olmayan uydurma bahaneler ileri sürerek bir işi yapmaktan kaçınmak demektir.',
  },
  {
    id: 'wq-5',
    stem: 'Aşağıdaki cümlelerin hangisinde altı çizili sözcük yerine verilen parantez içindeki ifade getirilirse cümlenin anlamı değişir?',
    options: [
      'Bu konu üzerinde (hakkında) biraz daha düşünelim.',
      'Yazarın üslubu (anlatım biçimi) oldukça akıcıdır.',
      'Sınava kısa (uzun) bir süre kala heyecanı arttı.',
      'Önerini dikkatle (özenle) dinledim.',
    ],
    correctIndex: 2,
    explanation:
      '“Kısa” ve “uzun” birbirinin zıt anlamlısıdır; yer değiştirilirse cümlenin anlamı tamamen değişir.',
  },
  {
    id: 'wq-6',
    stem: 'Aşağıdaki cümlelerin hangisinde eş sesli (sesteş) olabilen bir sözcük somut anlamda kullanılmıştır?',
    options: [
      'Sabah erkenden çayı demleyip balkonda içti.',
      'Yaptığı konuşma herkesi derinden etkiledi.',
      'Bütün gece ödevini bitirmeye çalıştı.',
      'Bu fikri kesinlikle destekliyorum.',
    ],
    correctIndex: 0,
    explanation:
      '“Çay” hem içecek adı hem de küçük akarsu anlamında sesteş bir sözcüktür; cümlede beş duyuyla algılanan somut bir içecek anlamındadır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function WordMeaningPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: WordMeaningPageProps) {
  const [selectedWordIdx, setSelectedWordIdx] = useState(0);
  const [selectedUsageIdx, setSelectedUsageIdx] = useState(0);
  const [classifyAnswers, setClassifyAnswers] = useState<
    Record<string, 'Gerçek Anlam' | 'Mecaz Anlam' | 'Terim Anlam'>
  >({});
  const [idiomFilter, setIdiomFilter] = useState<'Tümü' | 'Deyim' | 'Atasözü'>('Tümü');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeWord = POLYSEMY_WORDS[selectedWordIdx];
  const activeUsage = activeWord.usages[selectedUsageIdx] ?? activeWord.usages[0];

  const filteredIdioms = useMemo(() => {
    if (idiomFilter === 'Tümü') return IDIOM_LIST;
    return IDIOM_LIST.filter((item) => item.type === idiomFilter);
  }, [idiomFilter]);

  const isUnitDone = progress.completedUnitIds.includes('tr-1');
  const classAnswered = Object.keys(classifyAnswers).length;
  const classCorrect = CLASSIFY_ITEMS.filter(
    (item) => classifyAnswers[item.id] === item.answer
  ).length;
  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = WORD_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'turkce' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Türkçe
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Sözcükte ve Söz Öbeklerinde Anlam</span>
      </div>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            8. Sınıf Türkçe · 1. Ünite Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Sözcükte ve Söz Öbeklerinde Anlam
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Aynı sözcüğün bağlama göre nasıl gerçek, mecaz veya terim anlam kazandığını
            etkileşimli örneklerde incele; deyim ve atasözleri rehberiyle pratik yap.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-1')}
          className={`inline-flex h-10 items-center gap-2 self-start rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 md:self-auto ${
            isUnitDone
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isUnitDone ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </div>

      {/* SECTION 1: INTERACTIVE POLYSEMY & CONTEXT LAB */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Çok Anlamlılık ve Bağlam İnceleyici
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Bir sözcük seç ve farklı cümlelerdeki anlam değişimini karşılaştır.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {POLYSEMY_WORDS.map((item, idx) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    setSelectedWordIdx(idx);
                    setSelectedUsageIdx(0);
                  }}
                  className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                    selectedWordIdx === idx
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  “{item.word}”
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-2.5">
              {activeWord.usages.map((usage, uIdx) => {
                const active = selectedUsageIdx === uIdx;
                return (
                  <button
                    key={uIdx}
                    type="button"
                    onClick={() => setSelectedUsageIdx(uIdx)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-[#0F2D59] bg-blue-50/50 text-slate-950'
                        : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Kullanım {uIdx + 1} · {usage.meaningType}
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                      {usage.sentence}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Bağlam Çözümlemesi</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              {activeUsage.meaningType}
            </h3>

            <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">İncelenen sözcük</p>
              <p className="mt-1 font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                “{activeUsage.highlighted}”
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeUsage.explanation}
            </p>
          </div>

          <p className="mt-6 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <strong>LGS İpucu:</strong> Tek başına bir sözcüğün gerçek mi yoksa mecaz mı
            olduğu söylenemez. Karar vermek için mutlaka <strong>cümledeki anlamına</strong>{' '}
            bakılmalıdır.
          </p>
        </aside>
      </section>

      {/* SECTION 2: GERÇEK / MECAZ / TERİM CLASSIFIER */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Gerçek, Mecaz ve Terim Anlam Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {classAnswered} / {CLASSIFY_ITEMS.length} yanıtlandı
              {classAnswered > 0 ? ` · ${classCorrect} doğru` : ''}
            </p>
          </div>
          {classAnswered > 0 && (
            <button
              type="button"
              onClick={() => setClassifyAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CLASSIFY_ITEMS.map((item) => {
            const chosen = classifyAnswers[item.id];
            const isAnswered = chosen !== undefined;
            const isRight = chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Hedef sözcük: <strong className="text-slate-900 dark:text-slate-100">“{item.target}”</strong>
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.sentence}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {(['Gerçek Anlam', 'Mecaz Anlam', 'Terim Anlam'] as const).map((opt) => {
                    const selected = chosen === opt;
                    const shortLabel = opt.replace(' Anlam', '');
                    let cls =
                      'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (item.answer === opt) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300';
                      } else {
                        cls = 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setClassifyAnswers((prev) => ({ ...prev, [item.id]: opt }))
                        }
                        className={`h-9 rounded-lg border text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong className={isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isRight ? 'Doğru: ' : `Yanlış (${item.answer}): `}
                    </strong>
                    {item.reason}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: IDIOMS & PROVERBS GUIDE */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Söz Öbekleri</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Deyimler ve Atasözleri Rehberi
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Söz öbeği filtresi"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            {(['Tümü', 'Deyim', 'Atasözü'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={idiomFilter === tab}
                onClick={() => setIdiomFilter(tab)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  idiomFilter === tab
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Özellik</th>
                <th className="px-4 py-3">Deyimler</th>
                <th className="px-4 py-3">Atasözleri</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Temel Amaç</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  Bir durumu çarpıcı biçimde betimlemek
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  Genel yargı ve öğüt vermek
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Sözcük Yapısı</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  Kalıplaşmıştır; eş anlamlısı bile yerine konulamaz
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  Kalıplaşmıştır; genellikle cümle biçimindedir
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredIdioms.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.type}</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {item.text}
              </h3>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{item.meaning}</p>
              <p className="mt-2 border-t border-slate-200/70 pt-2 text-xs text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
                Örnek: {item.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Meaning Relations Summary */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            01. Eş, Zıt ve Eş Sesli
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Eş anlamlı sözcüklerin yazılışı farklı anlamı aynıdır (okul–mektep). Eş sesli
            sözcüklerin yazılışı aynı anlamları tamamen farklıdır (yüz, çay, gül).
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            02. Somut ve Soyut Anlam
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Beş duyu organından en az biriyle algılanabilenler somut (rüzgâr, ışık),
            algılanamayan kavramlar soyuttur (sevgi, cesaret, umut).
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            03. Yansıma ve İkilemeler
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Doğadaki seslerin taklidi yansıma sözcüktür (şırıl şırıl, tıkırtı). İkilemeler
            anlatımı güçlendirir ve aralarına noktalama işareti konmaz.
          </p>
        </div>
      </section>

      {/* SECTION 5: MINI LGS QUIZ */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Sözcükte ve Söz Öbeklerinde Anlam Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered} / {WORD_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </p>
          </div>
          {quizAnswered > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Testi Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {WORD_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Türkçe (Sözcükte Anlam)
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isCorrect
                        ? 'Doğru. '
                        : `Yanlış (Doğru: ${OPTION_LETTERS[q.correctIndex]}). `}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <BookletTopicTestsSection
        storageKey="rlgs-booklet-tr1-okuma"
        sectionTitle="Kitapçık Konu Testleri · Okuma ve Söz Varlığı"
        sectionSubtitle="Türkçe 1. Ünite kitapçığındaki 3 konu testi (24 soru · grafik ve metin analizleriyle)"
        tests={TR1_OKUMA_TESTS}
        accentHex="#B45309"
      />

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'turkce' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe Dersi
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'sentence-meaning' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Cümlede Anlam
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
