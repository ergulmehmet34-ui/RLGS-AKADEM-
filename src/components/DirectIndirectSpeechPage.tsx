import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DirectIndirectSpeechPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type SpeechTab = 'karsilastir' | 'donustur' | 'siniflandir' | 'test';
type NarrationType = 'Doğrudan Anlatım' | 'Dolaylı Anlatım';

interface TransformPair {
  id: number;
  label: string;
  direct: string;
  indirect: string;
  shifts: string[];
}

const TRANSFORM_PAIRS: TransformPair[] = [
  {
    id: 1,
    label: 'Gelecek Zaman Bildirimi',
    direct: 'Ali: “Yarın kütüphaneye gideceğim.” dedi.',
    indirect: 'Ali, ertesi gün kütüphaneye gideceğini söyledi.',
    shifts: ['yarın → ertesi gün', 'gideceğim → gideceğini', 'tırnak kalktı'],
  },
  {
    id: 2,
    label: 'Emir / Rica Cümlesi',
    direct: 'Öğretmen: “Soruları dikkatli okuyun!” dedi.',
    indirect: 'Öğretmen, soruları dikkatli okumamızı istedi.',
    shifts: ['okuyun → okumamızı', 'dedi → istedi', 'ünlem kalktı'],
  },
  {
    id: 3,
    label: 'Virgüllü Doğrudan → Dolaylı',
    direct: 'Bu kitabı geçen ay bitirdim, dedi.',
    indirect: 'O kitabı bir önceki ay bitirdiğini belirtti.',
    shifts: ['bu → o', 'bitirdim → bitirdiğini', 'geçen ay → bir önceki ay'],
  },
  {
    id: 4,
    label: 'Şimdiki Zaman',
    direct: 'Zeynep: “Şu an resim çiziyorum.” diye seslendi.',
    indirect: 'Zeynep, o sırada resim çizdiğini ifade etti.',
    shifts: ['şu an → o sırada', 'çiziyorum → çizdiğini', 'diye seslendi → ifade etti'],
  },
  {
    id: 5,
    label: 'Soru Cümlesi (Evet/Hayır)',
    direct: 'Annem: “Ödevlerini bitirdin mi?” diye sordu.',
    indirect: 'Annem, ödevlerimi bitirip bitirmediğimi sordu.',
    shifts: ['bitirdin mi → bitirip bitirmediğimi', 'soru işareti kalktı'],
  },
  {
    id: 6,
    label: 'Genel Bilgi / Tavsiye',
    direct: 'Doktor: “Günde en az iki litre su için.” dedi.',
    indirect: 'Doktor, günde en az iki litre su içilmesini önerdi.',
    shifts: ['için → içilmesini', 'dedi → önerdi'],
  },
  {
    id: 7,
    label: 'Gereklilik Kipi',
    direct: 'Babam: “Erken yola çıkmalıyız.” dedi.',
    indirect: 'Babam, erken yola çıkmamız gerektiğini söyledi.',
    shifts: ['çıkmalıyız → çıkmamız gerektiğini'],
  },
  {
    id: 8,
    label: 'Geçmiş Zaman Aktarımı',
    direct: 'Yazar: “Bu romanı üç yılda yazdım.” diye açıkladı.',
    indirect: 'Yazar, bu romanı üç yılda yazdığını açıkladı.',
    shifts: ['yazdım → yazdığını', 'tırnak ve “diye” kalktı'],
  },
];

interface ClassifyItem {
  id: number;
  sentence: string;
  answer: NarrationType;
  explanation: string;
}

const CLASSIFY_ITEMS: ClassifyItem[] = [
  {
    id: 1,
    sentence: 'Öğretmenimiz: “Başarı, düzenli çalışmanın sonucudur.” dedi.',
    answer: 'Doğrudan Anlatım',
    explanation: 'Söz tırnak içinde hiç değiştirilmeden aktarılmıştır.',
  },
  {
    id: 2,
    sentence: 'Müdüre hanım, törenin bahçede yapılacağını duyurdu.',
    answer: 'Dolaylı Anlatım',
    explanation: '“-acağını” ekiyle sözün anlamı korunup yeniden biçimlendirilerek aktarılmıştır.',
  },
  {
    id: 3,
    sentence: 'Bu konuyu bir daha tekrar edeceğim, dedi.',
    answer: 'Doğrudan Anlatım',
    explanation: 'Tırnak olmasa da virgülden önce söz sahibinin ağzından çıktığı hâliyle aktarılmıştır.',
  },
  {
    id: 4,
    sentence: 'Doktor, ilaçlarımı düzenli kullanmam gerektiğini söyledi.',
    answer: 'Dolaylı Anlatım',
    explanation: 'Kişi ve kip ekleri dönüştürülerek dolaylı aktarım yapılmıştır.',
  },
  {
    id: 5,
    sentence: 'Kardeşim bana doğru dönüp “Ben de parka gelmek istiyorum.” diye bağırdı.',
    answer: 'Doğrudan Anlatım',
    explanation: 'Kardeşin söylediği cümle aynen tırnak içinde verilmiştir.',
  },
  {
    id: 6,
    sentence: 'Antrenörümüz yarınki maça tam kadro çıkacağımızı belirtti.',
    answer: 'Dolaylı Anlatım',
    explanation: '“-acağımızı” ekiyle cümle aktaranın anlatımına uydurulmuştur.',
  },
  {
    id: 7,
    sentence: 'Yarın mutlaka sana uğrarım, diye söz verdi.',
    answer: 'Doğrudan Anlatım',
    explanation: '“Diye” sözcüğüyle birebir aktarılan cümle doğrudan anlatımdır.',
  },
  {
    id: 8,
    sentence: 'Komşumuz, bahçedeki çiçekleri her sabah suladığını anlattı.',
    answer: 'Dolaylı Anlatım',
    explanation: '“-dığını” eki doğrudan söyleneni dolaylı cümleye çevirmiştir.',
  },
  {
    id: 9,
    sentence: 'Bilim insanı: “Su, yaşamın temel kaynağıdır.” ifadesini kullandı.',
    answer: 'Doğrudan Anlatım',
    explanation: 'Alıntılanan cümle tırnak içinde hiç bozulmadan verilmiştir.',
  },
  {
    id: 10,
    sentence: 'Görevli, sergi salonunda fotoğraf çekilmemesini rica etti.',
    answer: 'Dolaylı Anlatım',
    explanation: 'Emir/rica cümlesi “-memesini” ekiyle dolaylı aktarıma dönüştürülmüştür.',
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
    stem: 'Aşağıdaki cümlelerin hangisinde “doğrudan anlatım” vardır?',
    options: [
      'Babam bu hafta sonu köye gideceğimizi söyledi.',
      'Öğretmen, defterlerimizi kontrol edeceğini belirtti.',
      'Arkadaşım, sınavdan çok yüksek puan alacağını düşünüyor.',
      'Dedesi: “Her zaman dürüst olun.” derdi.',
    ],
    correctIndex: 3,
    explanation:
      'D seçeneğinde dedenin sözü tırnak içinde hiç değiştirilmeden verilmiştir; diğerleri “-eceğini / -acağını” ekleriyle dolaylı anlatımdır.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki cümlelerin hangisinde “dolaylı anlatım” vardır?',
    options: [
      'Bu kitabı mutlaka okumalısın, dedi.',
      'Kardeşim, ödevlerini akşam bitireceğini ifade etti.',
      'Ali: “Yarın erkenden yola çıkacağım.” diye yazmış.',
      'Öğretmen: “Sessiz olun lütfen!” diye uyardı.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde sözün sahibi yerine aktaran kişinin cümle yapısı (“bitireceğini”) kullanılmıştır.',
  },
  {
    id: 3,
    stem: '“Mert: ‘Yarın sabah kütüphaneye gideceğim.’ dedi.” cümlesinin dolaylı anlatıma çevrilmiş doğru hâli hangisidir?',
    options: [
      'Mert, ertesi sabah kütüphaneye gideceğini söyledi.',
      'Mert: “Ertesi sabah kütüphaneye gideceğim.” dedi.',
      'Mert, yarın sabah kütüphaneye gideyim, dedi.',
      'Mert kütüphaneye gidip gitmeyeceğini sordu.',
    ],
    correctIndex: 0,
    explanation:
      'Doğrudan anlatım dolaylıya çevrilirken tırnak kalkar, “yarın → ertesi”, “gideceğim → gideceğini” dönüşümü yapılır.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki cümlelerin hangisi tırnak işareti kullanılmadan yapılmış bir “doğrudan anlatım” örneğidir?',
    options: [
      'Müdür, törenin iptal edildiğini açıkladı.',
      'Gelecek hafta sınav yapacağım, dedi.',
      'Yazar, yeni kitabını sonbaharda çıkaracağını duyurdu.',
      'Komşumuz kapıyı sessizce kapatmamızı istedi.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde tırnak kullanılmamış, alıntılanan söz virgülle ayrılarak birebir aktarılmıştır.',
  },
  {
    id: 5,
    stem: '“Öğretmenimiz, soruların dikkatli okunmasını istedi.” cümlesinin doğrudan anlatım biçimi aşağıdakilerden hangisidir?',
    options: [
      'Öğretmenimiz: “Soruları dikkatli okuyun.” dedi.',
      'Öğretmenimiz soruların dikkatli okunduğunu söyledi.',
      'Öğretmenimiz soruları dikkatli okuyacağını belirtti.',
      'Öğretmenimiz soruların zor olduğunu ifade etti.',
    ],
    correctIndex: 0,
    explanation:
      '“okunmasını istedi” ifadesi doğrudan aktarımda “Okuyun.” biçiminde tırnak içinde verilir.',
  },
  {
    id: 6,
    stem: 'Aşağıdakilerin hangisinde doğrudan anlatım dolaylı anlatıma çevrilirken bir ANLAM KAYMASI yaşanmıştır?',
    options: [
      '“Bugün sinemaya gidelim.” → O gün sinemaya gitmeyi önerdi.',
      '“Bu habere çok sevindim.” → O habere çok sevindiğini söyledi.',
      '“Çiçekleri her gün sula.” → Çiçekleri haftada bir sulamasını söyledi.',
      '“Sınavı kolayca kazandım.” → Sınavı kolayca kazandığını anlattı.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğinde “her gün” zaman ifadesi “haftada bir” olarak değiştirildiği için anlam kayması olmuştur.',
  },
  {
    id: 7,
    stem: 'Dolaylı anlatım cümlelerinde yüklemden önce en sık hangi ek grupları görülür?',
    options: [
      '-dığını / -diğini, -acağını / -eceğini, -masını / -mesini',
      '-sız / -siz, -lık / -lik',
      '-cı / -ci, -daş / -deş',
      '-ıp / -ip, -ken',
    ],
    correctIndex: 0,
    explanation:
      'Dolaylı anlatımda aktarılan yargı genellikle fiilimsi ekleriyle (“-dığını, -acağını, -masını”) nesneleşerek ana yükleme bağlanır.',
  },
  {
    id: 8,
    stem: '“Annem: ‘Çantanı hazırladın mı?’ diye sordu.” cümlesinin dolaylı anlatımı aşağıdakilerden hangisidir?',
    options: [
      'Annem, çantamı hazırlamamı söyledi.',
      'Annem, çantamı hazırlayıp hazırlamadığımı sordu.',
      'Annem, çantamı hazırladığımı belirtti.',
      'Annem, çantamı yarın hazırlayacağımı sandı.',
    ],
    correctIndex: 1,
    explanation:
      'Evet/hayır soruları dolaylı anlatıma “-ıp -madığını / -ip -mediğini” yapısıyla çevrilir.',
  },
  {
    id: 9,
    stem: 'Aşağıdaki cümlelerin hangisinde başkasına ait bir söz aktarımı YOKTUR?',
    options: [
      'Uzmanlar, dengeli beslenmenin önemini vurguladı.',
      'Kaptan, fırtınanın dineceğini söyledi.',
      'Yazar: “Okumak insanı özgürleştirir.” der.',
      'Arkadaşım, geziye gelmeyeceğini haber verdi.',
    ],
    correctIndex: 0,
    explanation:
      'A seçeneğinde uzmanların bir sözü değil, eylemi (“önemini vurgulamak”) özetlenmiştir. Diğerlerinde aktarılan bir söz yargısı vardır.',
  },
  {
    id: 10,
    stem: 'Doğrudan anlatım cümlelerinde alıntı cümlesi tırnak içine alınırken aşağıdakilerden hangisine dikkat edilir?',
    options: [
      'Alıntı cümlesinin sonundaki noktalama işareti tırnak içinde kalır.',
      'Alıntı cümlesi daima küçük harfle başlar.',
      'Alıntı cümlesinin sonuna hiçbir noktalama işareti konmaz.',
      'Alıntıdaki kişi ekleri mutlaka üçüncü kişiye çevrilir.',
    ],
    correctIndex: 0,
    explanation:
      'TDK’ye göre tırnak içine alınan cümle büyük harfle başlar ve sonundaki noktalama işareti (., ?, !) tırnak içinde yer alır.',
  },
];

const TABS: { id: SpeechTab; label: string }[] = [
  { id: 'karsilastir', label: 'Konu & Karşılaştırma' },
  { id: 'donustur', label: 'Dönüştürme Laboratuvarı (8)' },
  { id: 'siniflandir', label: 'Ayrım Alıştırması (10)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function DirectIndirectSpeechPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DirectIndirectSpeechPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-2');

  const [activeTab, setActiveTab] = useState<SpeechTab>('karsilastir');
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, NarrationType>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const classifyScore = useMemo(
    () =>
      CLASSIFY_ITEMS.reduce(
        (acc, item) => acc + (classifyAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [classifyAnswers]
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
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-2' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 2. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'sentence-meaning' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Cümlede Anlam
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'sentence-building' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Cümle Oluşturma
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-2')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '2. Ünite Tamamlandı' : '2. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 2. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Doğrudan ve Dolaylı Anlatım
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Başkasının sözünü hiç değiştirmeden aktarma (doğrudan anlatım) ile kendi cümle
          yapımızla yeniden kurarak aktarma (dolaylı anlatım) arasındaki farkları, ek ve
          zaman dönüşümlerini etkileşimli etkinliklerle öğren.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-800/70">
            <p className="text-xs font-bold text-blue-800 dark:text-blue-300">Doğrudan Anlatım</p>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              “Yarın kütüphaneye gideceğim.” <strong>dedi.</strong>
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/70">
            <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Dolaylı Anlatım</p>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              Ertesi gün kütüphaneye <strong>gideceğini söyledi.</strong>
            </p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Konu bölümleri"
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
        {activeTab === 'karsilastir' && (
          <>
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-6 dark:border-blue-800/70">
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Doğrudan Anlatım (Aktarma)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Başkasına ait bir sözün <strong>hiçbir değişiklik yapılmadan</strong>,
                  ağzından çıktığı şekliyle aktarılmasıdır.
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                  <li>
                    • Tırnak içinde (“...”) veya <strong>virgül</strong> ile ayrılır.
                  </li>
                  <li>
                    • Alıntı sonundaki noktalama (<strong>. ? !</strong>) tırnak içinde kalır.
                  </li>
                  <li>
                    • Genellikle <strong>dedi, diye sordu, diye bağırdı, der</strong> ile biter.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 dark:border-emerald-800/70">
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Dolaylı Anlatım
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Başkasının sözünün <strong>anlamı bozulmadan</strong>, kişi ve zaman ekleri
                  değiştirilerek kendi cümlemiz içinde aktarılmasıdır.
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                  <li>
                    • Tırnak işareti kullanılmaz, tek yargı gibi okunur.
                  </li>
                  <li>
                    • En sık <strong>-dığını / -diğini, -acağını / -eceğini, -masını</strong>{' '}
                    ekleri görülür.
                  </li>
                  <li>
                    • Genellikle <strong>söyledi, belirtti, açıkladı, istedi, ifade etti</strong>{' '}
                    ile biter.
                  </li>
                </ul>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                Dönüşüm Kuralları Tablosu
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-4 py-3">Özellik</th>
                      <th className="px-4 py-3 text-blue-800 dark:text-blue-300">Doğrudan Anlatım</th>
                      <th className="px-4 py-3 text-emerald-800 dark:text-emerald-300">Dolaylı Anlatım</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700 sm:text-sm dark:divide-slate-800 dark:text-slate-300">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F2D59] dark:text-amber-400">Kişi</td>
                      <td className="px-4 py-3">“Ben geleceğim.”</td>
                      <td className="px-4 py-3">(O) geleceğini söyledi.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F2D59] dark:text-amber-400">Zaman Zarfı</td>
                      <td className="px-4 py-3">“Bugün / yarın / geçen ay”</td>
                      <td className="px-4 py-3">o gün / ertesi gün / bir önceki ay</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F2D59] dark:text-amber-400">Emir / Rica</td>
                      <td className="px-4 py-3">“Dikkatli okuyun!”</td>
                      <td className="px-4 py-3">dikkatli okumamızı istedi.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F2D59] dark:text-amber-400">Soru</td>
                      <td className="px-4 py-3">“Ödevini bitirdin mi?”</td>
                      <td className="px-4 py-3">ödevimi bitirip bitirmediğimi sordu.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  LGS Uyarısı: Tırnak Olmadan da Doğrudan Anlatım Olur!
                </h3>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                Her doğrudan anlatım cümlesinde tırnak işareti olmak zorunda değildir.{' '}
                <strong>“Bu maçı kesin kazanacağız, dedi.”</strong> veya{' '}
                <strong>“Yarın erken gelirim, diye ekledi.”</strong> cümleleri tırnak
                içermese de söz hiç değiştirilmediği için <strong>doğrudan anlatımdır</strong>.
              </p>
            </section>
          </>
        )}

        {activeTab === 'donustur' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Doğrudan ↔ Dolaylı Dönüştürme Laboratuvarı
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  “Dönüştür” düğmesine tıklayarak her cümlenin iki anlatım biçimini ve
                  değişen ögelerini incele.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const allFlipped = TRANSFORM_PAIRS.every((p) => flippedMap[p.id]);
                  if (allFlipped) {
                    setFlippedMap({});
                  } else {
                    const next: Record<number, boolean> = {};
                    TRANSFORM_PAIRS.forEach((p) => {
                      next[p.id] = true;
                    });
                    setFlippedMap(next);
                  }
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Tümünü {TRANSFORM_PAIRS.every((p) => flippedMap[p.id]) ? 'Doğrudana Al' : 'Dolaylıya Çevir'}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {TRANSFORM_PAIRS.map((pair) => {
                const isIndirect = Boolean(flippedMap[pair.id]);
                return (
                  <div
                    key={pair.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      isIndirect
                        ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-800/70'
                        : 'border-blue-200 bg-blue-50/40 dark:border-blue-800/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                        {pair.id}. {pair.label}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                          isIndirect
                            ? 'border-emerald-300 bg-white text-emerald-800 dark:border-emerald-700/70 dark:bg-slate-900 dark:text-emerald-300'
                            : 'border-blue-300 bg-white text-blue-800 dark:bg-slate-900 dark:text-blue-300'
                        }`}
                      >
                        {isIndirect ? 'Dolaylı Anlatım' : 'Doğrudan Anlatım'}
                      </span>
                    </div>

                    <p className="mt-3 rounded-lg border border-white/80 bg-white p-3 text-sm font-medium text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      {isIndirect ? pair.indirect : pair.direct}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFlippedMap((prev) => ({ ...prev, [pair.id]: !prev[pair.id] }))
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {isIndirect ? 'Doğrudan Hâlini Gör' : 'Dolaylıya Dönüştür'}
                      </button>
                    </div>

                    {isIndirect && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {pair.shifts.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-[11px] font-medium text-emerald-900 dark:border-emerald-800/70 dark:bg-slate-900 dark:text-emerald-200"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'siniflandir' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Etkileşimli Ayrım Alıştırması
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her cümlenin doğrudan mı yoksa dolaylı anlatım mı olduğunu seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {classifyScore} / {CLASSIFY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setClassifyAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {CLASSIFY_ITEMS.map((item) => {
                const picked = classifyAnswers[item.id];
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-1.5 font-bold text-[#0F2D59] dark:text-amber-400">{item.id}.</span>
                      {item.sentence}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(['Doğrudan Anlatım', 'Dolaylı Anlatım'] as const).map((opt) => {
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
                              setClassifyAnswers((prev) => ({ ...prev, [item.id]: opt }))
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
                          <strong>{isCorrect ? 'Doğru! ' : `${item.answer}. `}</strong>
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
                  Doğrudan ve dolaylı anlatımdan 10 soru çöz, anında açıklamaları incele.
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
                    ? 'Tebrikler! Doğrudan ve dolaylı anlatım konusuna tam olarak hâkimsin.'
                    : testScore >= 6
                      ? 'Çok iyi sonuç! Yanlışlarını inceleyerek dönüşüm kurallarını pekiştirebilirsin.'
                      : 'Dönüştürme laboratuvarını tekrar inceleyip testi yeniden çöz.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-2');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '2. Üniteyi Tamamlandı İşaretle'}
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
