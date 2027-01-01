import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  SearchCheck,
  SplitSquareHorizontal,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SpellingRulesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'avci' | 'secici' | 'test';

const RULE_CARDS = [
  {
    title: '1. Büyük Harflerin Kullanımı',
    items: [
      {
        label: 'Belirli Tarihli Ay ve Gün Adları',
        desc: 'Belirli bir tarih varsa büyük: “29 Ekim 1923 Pazartesi”, “18 Mart’ta”. Tarih yoksa küçük: “Okullar eylül ayında açılır.”',
      },
      {
        label: 'Yer, Eser ve Yayın Adları',
        desc: 'Özel ada dâhil tür adları büyük: “Ağrı Dağı”, “Van Gölü”. Gazete ve dergi sözcükleri küçük: “Hürriyet gazetesi” (istisna: Resmî Gazete).',
      },
      {
        label: 'Yön ve Unvan Adları',
        desc: 'Yön özel addan önceyse büyük: “Doğu Anadolu”; sonraysa küçük: “Anadolu’nun doğusu”. Saygı/unvan adları büyük: “Doktor Ahmet”, “Zeynep Hanım”.',
      },
    ],
    trap: 'Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmaz: “Türk Dil Kurumundan”, “Millî Eğitim Bakanlığına”.',
  },
  {
    title: '2. “de / da” ve “ki”nin Yazımı',
    items: [
      {
        label: 'Bağlaç olan “de / da” (Ayrı)',
        desc: 'Cümleden çıkarıldığında anlam bozulmaz; asla “-te/-ta” biçimine dönüşmez. Örnek: “Bu kitabı ben de okudum.”',
      },
      {
        label: 'Ek olan “-de / -da” (Bitişik)',
        desc: 'Cümleden çıkarıldığında anlam bozulur; sertleşerek “-te/-ta” olabilir. Örnek: “Kalemim sınıfta kaldı.”',
      },
      {
        label: '“ki” Ayrımı (-lar Testi)',
        desc: 'Sözcüğe “-ler/-lar” getirilebiliyorsa bitişik (“masadaki → masadakiler”), getirilemiyorsa ayrı bağlaçtır (“Duydum ki gelmişsin.”).',
      },
    ],
    trap: 'Kalıplaşmış bitişik “ki”leri unutma (SOMBaHÇeM): sanki, oysaki, mademki, belki, hâlbuki, çünkü, meğerki, illaki.',
  },
  {
    title: '3. Soru Eki “mi” ve Sayıların Yazımı',
    items: [
      {
        label: 'Soru Eki “mı / mi / mu / mü”',
        desc: 'Kendinden önceki sözcükten her zaman ayrı yazılır; kendinden sonra gelen ekler ise ona bitişir. Örnek: “Eve gelecek misiniz?”, “Güzel mi güzel…”',
      },
      {
        label: 'Birden Çok Sözcüklü Sayılar',
        desc: 'Metin içinde her zaman ayrı yazılır: “yüz yirmi beş”, “üç yüz altmış beş gün”. Yalnızca çek/senet gibi mali belgelerde bitişiktir.',
      },
      {
        label: 'Üleştirme ve Sıra Sayıları',
        desc: 'Üleştirme sayıları rakamla değil yazıyla yazılır: “ikişer” (2’şer değil!). Sıra sayılarında ek ses uyumuna uyar: “7’nci”, “2’nci”.',
      },
    ],
    trap: '“4’üncü”, “6’ncı”, “8’inci” örneklerinde sayı okunuşunun son harfine bak; ünlü varsa yeniden ünlü ekleme.',
  },
  {
    title: '4. Kısaltmaların Yazımı',
    items: [
      {
        label: 'Büyük Harfli Kısaltmalar',
        desc: 'Aralarına nokta konmaz (yalnızca “T.C.” ve “T.” istisna). Ek kısaltmanın okunuşuna göre getirilir: “TDK’nin”, “MEB’den”, “TBMM’de”.',
      },
      {
        label: 'Küçük Harfli Kısaltmalar',
        desc: 'Ek sözcüğün açılımına göre getirilir: “kg’dan”, “cm’yi”, “kr.un”. Ölçü birimlerinde nokta kullanılmaz: “m, kg, L, sn”.',
      },
      {
        label: 'Noktalı Kısaltmalar',
        desc: 'Noktadan sonra ayrıca kesme işareti konmaz: “vb.leri”, “Alm.yı”, “İng.den”.',
      },
    ],
    trap: '“K” harfi Türkçede “ke” diye okunur; bu yüzden “TDK’nın” değil “TDK’nin” doğrudur!',
  },
  {
    title: '5. Birleşik Sözcükler (Bitişik / Ayrı)',
    items: [
      {
        label: 'Anlam Kaybı ve Ses Olayı',
        desc: 'Sözcüklerden en az biri gerçek anlamını yitirirse (“keçiboynuzu”, “bülbülyuvası”) ya da ses düşmesi/türemesi olursa (“affetmek”, “kaybolmak”, “hissetmek”) bitişik yazılır.',
      },
      {
        label: 'Anlamı Koruyan Tamlamalar',
        desc: 'İkinci sözcük kendi anlamını koruyorsa ayrı yazılır: “köpek balığı”, “kuru fasulye”, “yeşil biber”, “fark etmek”, “terk etmek”.',
      },
      {
        label: 'Kurallı Birleşik Fiiller',
        desc: 'Yeterlilik, tezlik, sürerlilik ve yaklaşma fiilleri daima bitişik yazılır: “gidebilmek”, “gelivermek”, “bakakalmak”, “düşeyazmak”.',
      },
    ],
    trap: '“Her şey”, “ya da”, “art arda”, “yanı sıra”, “ön yargı”, “sağ ol” ve “hoşça kal” ayrı; “hiçbir”, “birçok”, “birkaç” ve “biraz” bitişiktir.',
  },
  {
    title: '6. Sık Karıştırılan Sözcükler',
    items: [
      {
        label: 'Doğru Yazımlar (Ünlü / Ünsüz)',
        desc: 'herkes (herkez değil), yalnız (yanlız değil), yanlış (yalnış değil), tıraş (traş değil), kılavuz (klavuz değil), şoför (şöför değil).',
      },
      {
        label: 'Yabancı Kökenli Sözcükler',
        desc: 'sürpriz (süpriz değil), egzoz (egsoz değil), maydanoz (maydonoz değil), stüdyo (sütüdyo değil), orijinal (orjinal değil).',
      },
      {
        label: 'Ayrı Yazılan İkilemeler ve Deyimler',
        desc: '“peş peşe”, “göz göze”, “sıra dışı”, “iş birliği”, “söz konusu”, “pek çok”.',
      },
    ],
    trap: '“Bir” sözcüğüyle kurulan belgisizlerde anlam kaynaşmasına dikkat: “birçok / birkaç / biraz” bitişik, “her şey / pek çok / bir gün” ayrı.',
  },
];

interface HunterCase {
  id: number;
  sentence: string;
  isCorrect: boolean;
  fixed?: string;
  note: string;
}

const HUNTER_CASES: HunterCase[] = [
  {
    id: 1,
    sentence: 'Sınav sonuçları TDK’nın yeni duyurusuyla açıklandı.',
    isCorrect: false,
    fixed: 'Sınav sonuçları TDK’nin yeni duyurusuyla açıklandı.',
    note: '“K” harfi “ke” okunduğu için ek “TDK’nin” biçiminde yazılmalıdır.',
  },
  {
    id: 2,
    sentence: '29 Ekim 1923 Pazartesi günü Cumhuriyet ilan edildi.',
    isCorrect: true,
    note: 'Belirli bir tarih bildirdiği için ay ve gün adları büyük harfle başlar.',
  },
  {
    id: 3,
    sentence: 'Öğrenciler yarışmaya 2’şer kişilik gruplarla katıldı.',
    isCorrect: false,
    fixed: 'Öğrenciler yarışmaya ikişer kişilik gruplarla katıldı.',
    note: 'Üleştirme sayıları rakamla değil yazıyla yazılır: “ikişer”.',
  },
  {
    id: 4,
    sentence: 'Toplantıdaki öneriyi ben de çok beğendim.',
    isCorrect: true,
    note: '“Toplantıdaki” sıfat yapan “-ki” (bitişik), “ben de” ise bağlaç (ayrı) olduğu için doğrudur.',
  },
  {
    id: 5,
    sentence: 'Madem ki gelmeyecektin, önceden haber vermeliydin.',
    isCorrect: false,
    fixed: 'Mademki gelmeyecektin, önceden haber vermeliydin.',
    note: '“Mademki” kalıplaşmış bağlaçtır (SOMBaHÇeM) ve bitişik yazılır.',
  },
  {
    id: 6,
    sentence: 'Bu konuda Millî Eğitim Bakanlığı’na dilekçe verdik.',
    isCorrect: false,
    fixed: 'Bu konuda Millî Eğitim Bakanlığına dilekçe verdik.',
    note: 'Kurum ve kuruluş adlarına gelen ekler kesme işaretiyle ayrılmaz.',
  },
  {
    id: 7,
    sentence: 'Kütüphanede çalışan herkes sessiz olmaya özen gösterdi.',
    isCorrect: true,
    note: '“Herkes” (s ile) doğru yazılmıştır; yazım yanlışı yoktur.',
  },
  {
    id: 8,
    sentence: 'Annem pazardan beş kg’dan fazla elma aldı.',
    isCorrect: true,
    note: 'Küçük harfli kısaltmada ek açılıma göre (“kilogramdan” → “kg’dan”) getirilir ve nokta konmaz.',
  },
  {
    id: 9,
    sentence: 'Çantasını evde unuttuğunu farkettiği an geri döndü.',
    isCorrect: false,
    fixed: 'Çantasını evde unuttuğunu fark ettiği an geri döndü.',
    note: 'Ses olayı olmayan yardımcı fiil birleşmeleri ayrı yazılır: “fark ettiği”.',
  },
  {
    id: 10,
    sentence: 'Köyde ki eski evin çatısı yeniden onarıldı.',
    isCorrect: false,
    fixed: 'Köydeki eski evin çatısı yeniden onarıldı.',
    note: 'Bulunma ekinden sonra gelen sıfat yapan “-ki” bitişik yazılır: “köydeki”.',
  },
  {
    id: 11,
    sentence: 'Yarınki konsere senin de katılmanı çok isterim.',
    isCorrect: true,
    note: '“Yarınki” sıfat yapan ek (bitişik), “senin de” bağlaç (ayrı) olarak doğru kullanılmıştır.',
  },
  {
    id: 12,
    sentence: 'Bu işin altından kalkabilmek için artarda üç gün çalıştık.',
    isCorrect: false,
    fixed: 'Bu işin altından kalkabilmek için art arda üç gün çalıştık.',
    note: 'İkilemeler ayrı yazılır: “art arda” (d ile değil, t ile ve ayrı).',
  },
];

interface PairCase {
  id: number;
  options: [string, string];
  correct: string;
  hint: string;
}

const PAIR_CASES: PairCase[] = [
  {
    id: 1,
    options: ['her şey', 'herşey'],
    correct: 'her şey',
    hint: '“Şey” sözcüğü her zaman kendinden önceki sözcükten ayrı yazılır.',
  },
  {
    id: 2,
    options: ['hiç bir', 'hiçbir'],
    correct: 'hiçbir',
    hint: 'Belgisiz sıfat olarak kalıplaşmıştır; bitişik yazılır.',
  },
  {
    id: 3,
    options: ['ya da', 'yada'],
    correct: 'ya da',
    hint: 'Bağlaç olan “ya da” her zaman ayrı yazılır.',
  },
  {
    id: 4,
    options: ['birçok', 'bir çok'],
    correct: 'birçok',
    hint: 'Belgisiz sıfat olan “birçok” ve “birkaç” bitişik yazılır.',
  },
  {
    id: 5,
    options: ['pekçok', 'pek çok'],
    correct: 'pek çok',
    hint: '“Birçok” bitişiktir ancak “pek çok” ayrı yazılır.',
  },
  {
    id: 6,
    options: ['sağol', 'sağ ol'],
    correct: 'sağ ol',
    hint: 'Ses olayı olmayan birleşik ifade olduğu için ayrı yazılır.',
  },
  {
    id: 7,
    options: ['affetmek', 'af etmek'],
    correct: 'affetmek',
    hint: 'Ünsüz türemesi (f → ff) olduğu için bitişik yazılır.',
  },
  {
    id: 8,
    options: ['önyargı', 'ön yargı'],
    correct: 'ön yargı',
    hint: '“Ön” sözcüğüyle kurulan tamlamalar (ön yargı, ön söz, ön ad) ayrı yazılır.',
  },
  {
    id: 9,
    options: ['yanısıra', 'yanı sıra'],
    correct: 'yanı sıra',
    hint: '“Sıra” sözcüğüyle kurulan birleşik sözcükler ayrı yazılır (yanı sıra, peşi sıra, ardı sıra).',
  },
  {
    id: 10,
    options: ['kılavuz', 'klavuz'],
    correct: 'kılavuz',
    hint: 'İlk hecede “ı” ünlüsü bulunur: “kılavuz” (tıraş gibi).',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    stem: 'Aşağıdaki cümlelerin hangisinde “de / da”nın yazımıyla ilgili bir yanlışlık yapılmıştır?',
    options: [
      'Bu konuyu öğretmenimize de danışalım.',
      'Defterim evde kalmış, bugün derste yazamadım.',
      'Akşamki toplantı da sen de söz almalısın.',
      'Sabahki yürüyüşte parkta pek kimse yoktu.',
    ],
    correctIndex: 2,
    explanation: 'İlk “da” bulunma durumu eki olduğu için bitişik yazılmalıdır: “toplantıda”.',
  },
  {
    id: 2,
    stem: 'Hangi cümlede büyük harflerin kullanımı doğrudur?',
    options: [
      'Okullar bu yıl 11 eylül Pazartesi günü açılacak.',
      'Geçen yaz Anadolu’nun Doğusu’nu baştan sona gezdik.',
      'Kardeşimle birlikte Bilim Çocuk dergisini her ay alıyoruz.',
      'Öğretmenimiz Milliyet Gazetesindeki bir yazıyı okudu.',
    ],
    correctIndex: 2,
    explanation: 'Özel ada dâhil olmayan “dergi” ve “gazete” sözcükleri küçük yazılır: “Bilim Çocuk dergisi”.',
  },
  {
    id: 3,
    stem: 'Aşağıdaki cümlelerin hangisinde kısaltmaların yazımıyla ilgili bir yanlışlık vardır?',
    options: [
      'Yarın TDK’nin yayımladığı sözlüğü inceleyeceğiz.',
      'T.C. Anayasası ilgili maddeyle güncellendi.',
      'Kargo ücreti 15 kg’dan ağır paketlerde değişiyor.',
      'Bu çalışma MEB’nın yeni programına göre hazırlandı.',
    ],
    correctIndex: 3,
    explanation: '“MEB” harf harf değil, kelime gibi “meb” okunur; ek “MEB’in” biçiminde getirilmelidir.',
  },
  {
    id: 4,
    stem: 'Hangi cümlede sayıların yazımıyla ilgili bir yanlışlık yapılmıştır?',
    options: [
      'Kütüphaneye üç yüz elli yeni kitap bağışlandı.',
      'Yarışmacılar parkura 3’er dakikalık arayla çıktı.',
      'Toplantı yarın saat 14.30’da başlayacak.',
      'Binamızın 6’ncı katında geniş bir teras var.',
    ],
    correctIndex: 1,
    explanation: 'Üleştirme sayıları rakamla değil yazıyla yazılır: “üçer”.',
  },
  {
    id: 5,
    stem: 'Aşağıdaki cümlelerin hangisinde birleşik sözcüklerin yazımında yanlışlık vardır?',
    options: [
      'Kıyıya vuran köpek balığını uzaktan izledik.',
      'Bu zorluğu da el birliğiyle aşacağımıza inanıyorum.',
      'Uzun süredir beklediği fırsatı birdenbire yakaladı.',
      'Hatayı farkeder etmez hemen düzeltme yaptı.',
    ],
    correctIndex: 3,
    explanation: 'Ses olayı olmadığı için “fark eder” ayrı yazılmalıdır.',
  },
  {
    id: 6,
    stem: 'Hangi cümlede “ki”nin yazımı doğrudur?',
    options: [
      'Oysaki bütün hazırlıklarımızı dün tamamlamıştık.',
      'Sınavda ki soruları dikkatle okumak gerekiyor.',
      'Duydumki gelecek hafta şehir dışına çıkacakmışsın.',
      'Çocuklar o kadar hızlı koşuyorlardıki yetişemedik.',
    ],
    correctIndex: 0,
    explanation: '“Oysaki” kalıplaşmış bağlaçtır (SOMBaHÇeM) ve bitişik yazılır. Diğerlerinde sıfat yapan “-ki” bitişik, bağlaç “ki” ayrı olmalıdır.',
  },
  {
    id: 7,
    stem: 'Aşağıdaki cümlelerin hangisinde yazım yanlışı YOKTUR?',
    options: [
      'Herşeyden önce sağlığımıza dikkat etmeliyiz.',
      'Bugün hava soğuk ama pek çok kişi parkta yürüyor.',
      'Yanlız kalınca daha iyi düşündüğünü söyledi.',
      'Ona yeni bir traş makinesi hediye ettik.',
    ],
    correctIndex: 1,
    explanation: '“Her şey” ayrı, “yalnız” ve “tıraş” biçiminde yazılmalıdır. B seçeneğinde hiçbir yanlış yoktur.',
  },
  {
    id: 8,
    stem: 'Hangi cümlede soru eki “mi”nin yazımı doğrudur?',
    options: [
      'Akşam sinemaya bizimle gelirmisin?',
      'Bu güzel kitabı bir günde bitirdinmi?',
      'Söylediklerimi dikkatlice dinliyor musunuz?',
      'Çaylar hazır, sen de içermisin?',
    ],
    correctIndex: 2,
    explanation: 'Soru eki kendinden önceki sözcükten ayrı, sonraki eklerle bitişik yazılır: “dinliyor musunuz?”.',
  },
];

export default function SpellingRulesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SpellingRulesPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [hunterAnswers, setHunterAnswers] = useState<Record<number, boolean>>({});
  const [pairAnswers, setPairAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-6');

  const hunterScore = useMemo(
    () =>
      HUNTER_CASES.reduce(
        (sum, c) => sum + (hunterAnswers[c.id] === c.isCorrect ? 1 : 0),
        0
      ),
    [hunterAnswers]
  );

  const pairScore = useMemo(
    () =>
      PAIR_CASES.reduce(
        (sum, c) => sum + (pairAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [pairAnswers]
  );

  const quizScore = useMemo(
    () =>
      QUIZ_ITEMS.reduce(
        (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [quizAnswers]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-6' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 6. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 6. Ünite · Yazım ve Noktalama
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Yazım Kuralları
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Büyük harflerden “de/ki/mi” ayrımına, kısaltmalardan birleşik
            sözcüklere kadar tüm TDK kurallarını özet kartları, yazım avcısı ve
            çözümlü testle pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-6')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              6. Ünite Tamamlandı
            </>
          ) : (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Üniteyi Tamamlandı İşaretle
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma bölümleri"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            { id: 'rehber', label: 'Temel Kurallar (6)', icon: BookOpen },
            { id: 'avci', label: 'Yazım Avcısı (12)', icon: SearchCheck },
            { id: 'secici', label: 'Bitişik / Ayrı (10)', icon: SplitSquareHorizontal },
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
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#BE123C] bg-[#BE123C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Temel Kurallar */}
      {activeTab === 'rehber' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {RULE_CARDS.map((card) => (
            <section
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-1 w-10 rounded-full bg-[#BE123C]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {card.title}
              </h2>
              <div className="mt-3 space-y-2.5">
                {card.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-lg bg-amber-50/70 px-3 py-2 text-[11.5px] leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                <strong>Dikkat:</strong> {card.trap}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: Yazım Avcısı (Doğru mu Yanlış mı?) */}
      {activeTab === 'avci' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(hunterAnswers).length}/{HUNTER_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {hunterScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setHunterAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {HUNTER_CASES.map((c) => {
              const userAns = hunterAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.isCorrect;
              return (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                      Cümle {c.id}
                    </p>
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
                      “{c.sentence}”
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { val: true, label: 'Doğru Yazılmış' },
                          { val: false, label: 'Yazım Yanlışı Var' },
                        ] as const
                      ).map((btn) => {
                        const chosen = userAns === btn.val;
                        const showGood = answered && btn.val === c.isCorrect;
                        const showBad = answered && chosen && !isRight;
                        return (
                          <button
                            key={String(btn.val)}
                            type="button"
                            onClick={() =>
                              setHunterAnswers((prev) => ({
                                ...prev,
                                [c.id]: btn.val,
                              }))
                            }
                            className={`flex h-9 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                              showGood
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : showBad
                                  ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {showGood && (
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {showBad && (
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {btn.label}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        {c.fixed && (
                          <p className="mb-1 font-semibold text-emerald-800 dark:text-emerald-300">
                            Doğrusu: “{c.fixed}”
                          </p>
                        )}
                        <p>{c.note}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Bitişik / Ayrı Seçici */}
      {activeTab === 'secici' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(pairAnswers).length}/{PAIR_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {pairScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setPairAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PAIR_CASES.map((p) => {
              const userAns = pairAnswers[p.id];
              const answered = userAns !== undefined;
              const isRight = userAns === p.correct;
              return (
                <article
                  key={p.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Sözcük {p.id} · Hangisi TDK’ye göre doğru?
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {p.options.map((opt) => {
                      const chosen = userAns === opt;
                      const showGood = answered && opt === p.correct;
                      const showBad = answered && chosen && !isRight;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setPairAnswers((prev) => ({ ...prev, [p.id]: opt }))
                          }
                          className={`flex h-11 items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-bold transition-colors ${
                            showGood
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : showBad
                                ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                                : 'border-slate-200 bg-[#F9F8F6] text-slate-900 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100'
                          }`}
                        >
                          {showGood && (
                            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                          {showBad && (
                            <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      {p.hint}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Çözülen:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(quizAnswers).length}/{QUIZ_ITEMS.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {quizScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_ITEMS.map((q) => {
              const userAns = quizAnswers[q.id];
              const answered = userAns !== undefined;
              const isCorrect = userAns === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Soru {q.id}
                  </p>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {q.stem}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D'][idx];
                      const chosen = userAns === idx;
                      const showRight = answered && idx === q.correctIndex;
                      const showWrong = answered && chosen && !isCorrect;
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                            showRight
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : showWrong
                                ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                                : chosen
                                  ? 'border-[#BE123C] bg-rose-50 dark:border-rose-500 dark:bg-rose-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          <span className="font-mono font-bold">{letter})</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        Açıklama:{' '}
                      </strong>
                      {q.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
