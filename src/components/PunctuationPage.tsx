import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  SearchCheck,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface PunctuationPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'bosluk' | 'avci' | 'test';

const RULE_CARDS = [
  {
    title: '1. Nokta (.) ve Üç Nokta (...)',
    items: [
      {
        label: 'Nokta (.)',
        desc: 'Tamamlanmış cümle sonuna, bazı kısaltmalara (Dr., vb.), sıra sayılarına (3.), tarih ve saat arasına (29.10.1923 · 14.30) konur.',
      },
      {
        label: 'Üç Nokta (...)',
        desc: 'Yüklemi olmayan (eksiltili) cümle sonuna, benzer örneklerin sürdüğünü göstermek için ve söylenmek istenmeyen sözcüklerin yerine konur.',
      },
      {
        label: 'Ünlem ve Soru ile Kullanım',
        desc: '“?” veya “!” işaretinden sonra üç nokta değil iki nokta konur: “Ne kadar da sakin!..”, “Nasıl da geçti yıllar?..”',
      },
    ],
    trap: 'Saatlerde iki nokta değil nokta kullanılır (14.30). “vb.” gibi “ve benzeri” kısaltmasından sonra ayrıca üç nokta konmaz.',
  },
  {
    title: '2. Virgül (,)',
    items: [
      {
        label: 'Eş Görevli Ögeler ve Sıralı Cümleler',
        desc: '“Elma, armut, kiraz aldım.” / “Eve geldi, çantasını bıraktı, hemen çıktı.”',
      },
      {
        label: 'Özne, Ara Söz ve Hitap',
        desc: 'Uzun cümlede yüklemden uzak düşen özneden sonra, ara sözlerin başında ve sonunda, hitaplardan ve onay/ret sözcüklerinden (evet, hayır) sonra konur.',
      },
      {
        label: 'Anlam Karışıklığını Önleme',
        desc: '“Genç, doktora şikâyetini anlattı.” (virgül olmazsa “genç doktor” gibi anlaşılır).',
      },
    ],
    trap: 'Bağlaçlardan (“ve, veya, ya da, ki”), tekrarlı bağlaçlardan (“hem... hem..., ne... ne...”), şart ekinden (-sa/-se) ve cümlede tek olan zarf-fiilden sonra virgül KONMAZ.',
  },
  {
    title: '3. Noktalı Virgül (;)',
    items: [
      {
        label: 'Tür ve Takımları Ayırma',
        desc: 'Virgülle ayrılmış tür veya takımları birbirinden ayırır: “Erkeklere Ali, Can; kızlara Ece, Ela adı verildi.”',
      },
      {
        label: 'Virgüllü Sıralı Cümleler',
        desc: 'Ögeleri arasında virgül bulunan sıralı cümleleri ayırır: “At ölür, meydan kalır; yiğit ölür, şan kalır.”',
      },
      {
        label: 'Özneyi Belirginleştirme',
        desc: 'İkiden fazla eş değer öge arasında virgül varsa özneden sonra konur: “Yeni usul şiirimiz; zevksiz, köksüz, acemi görünüyordu.”',
      },
    ],
    trap: 'Noktalı virgülden sonra özel ad yoksa küçük harfle başlanır. Cümlede hiç virgül yoksa noktalı virgül kullanılmaz.',
  },
  {
    title: '4. İki Nokta (:) ve Tırnak (“ ”)',
    items: [
      {
        label: 'İki Nokta (:)',
        desc: 'Açıklama ve örnek verilecek cümlelerin sonuna, ayrıca karşılıklı konuşmalarda konuşan kişiden sonra konur.',
      },
      {
        label: 'İki Noktadan Sonra Harf Kuralı',
        desc: 'Cümle niteliğindeki açıklama büyük harfle, yalnızca örnekler sıralanıyorsa küçük harfle başlar: “Pazardan şunları aldım: elma, muz, nar.”',
      },
      {
        label: 'Tırnak İşareti (“ ”)',
        desc: 'Başka bir kimseden olduğu gibi aktarılan sözler, özel olarak vurgulanmak istenen sözler ve kitap/yazı adları tırnak içine alınır.',
      },
    ],
    trap: 'Tırnak içindeki sözün kendi noktalama işareti tırnak içinde kalır; tırnak sonuna yeniden nokta konmaz.',
  },
  {
    title: '5. Kesme İşareti (’)',
    items: [
      {
        label: 'Özel Adlar ve Çekim Ekleri',
        desc: 'Özel adlara getirilen iyelik, durum ve bildirme ekleri kesmeyle ayrılır: “Ankara’da”, “Atatürk’ü”, “Yunus Emre’nin”.',
      },
      {
        label: 'Kısaltma ve Sayılara Gelen Ekler',
        desc: '“TDK’nin”, “1919’da”, “7’nci”, “14.30’da” örneklerinde kesme işareti kullanılır.',
      },
      {
        label: 'Kullanılmadığı Yerler',
        desc: 'Kurum ve kuruluş adlarında (“Millî Eğitim Bakanlığına”, “Türk Dil Kurumundan”) ve yapım/çoğul ekinden sonra (“Türkçenin”, “Ankaralılar”) KULLANILMAZ.',
      },
    ],
    trap: 'TDK’ye göre kurum adları arasında yalnızca “Avrupa Birliği’ne” ifadesinde kesme işareti kullanılır.',
  },
  {
    title: '6. Soru, Ünlem, Çizgiler ve Yay Ayraç',
    items: [
      {
        label: 'Soru (?) ve Ünlem (!)',
        desc: 'Soru anlamı taşır veya bilinmeyen tarih/yeri bildirir (1496?-1556). Ünlem sevinç, şaşma, korku veya alay/küçümseme (!) anlamı katar.',
      },
      {
        label: 'Kısa Çizgi (-) ve Uzun Çizgi (—)',
        desc: 'Kısa çizgi satır sonu bölmesi, ara söz, ek gösterimi ve “ile/arasında” (Ankara-İzmir) anlamlarında; uzun çizgi konuşmalarda kullanılır.',
      },
      {
        label: 'Yay Ayraç ( )',
        desc: 'Cümledeki ek bilgiyi, yabancı sözcüğün okunuşunu veya tiyatroda oyuncuların hareketlerini göstermek için kullanılır.',
      },
    ],
    trap: '“Ne var ki...” veya “Soru eki var ama soru sormuyor” cümlelerine dikkat: “Hava karardı mı eve döneriz.” cümlesinin sonuna (?) değil (.) konur.',
  },
];

interface BlankCase {
  id: number;
  before: string;
  after: string;
  options: string[];
  correct: string;
  note: string;
}

const BLANK_CASES: BlankCase[] = [
  {
    id: 1,
    before: 'Manavdan üç çeşit meyve aldım',
    after: 'elma, armut, şeftali.',
    options: [':', ';', ','],
    correct: ':',
    note: 'Örnekler sıralanacağı için iki nokta (:) konur; örnekler küçük harfle başlar.',
  },
  {
    id: 2,
    before: 'At ölür, meydan kalır',
    after: 'yiğit ölür, şan kalır.',
    options: [',', ';', ':'],
    correct: ';',
    note: 'İçinde virgül bulunan sıralı cümleleri ayırmak için noktalı virgül (;) kullanılır.',
  },
  {
    id: 3,
    before: 'Önümüzde masmavi, uçsuz bucaksız bir deniz',
    after: '',
    options: ['.', '...', '!'],
    correct: '...',
    note: 'Yüklem söylenmediği için eksiltili cümle sonuna üç nokta (...) konur.',
  },
  {
    id: 4,
    before: 'Toplantı yarın saat 10',
    after: '30’da başlayacak.',
    options: [':', '.', ','],
    correct: '.',
    note: 'TDK’ye göre saat ve dakikaları ayırmak için iki nokta değil nokta (.) kullanılır.',
  },
  {
    id: 5,
    before: 'Hava karardı mı',
    after: 'bütün sokak lambaları aynı anda yanar.',
    options: ['?', ',', '(işaret konmaz)'],
    correct: '(işaret konmaz)',
    note: '“mı” burada zaman anlamı katar; zarf-fiil görevli bu kullanımdan sonra virgül veya soru işareti konmaz.',
  },
  {
    id: 6,
    before: 'Kırtasiyeden defter, kalem, silgi',
    after: 'marketten süt, peynir aldım.',
    options: [';', ':', '.'],
    correct: ';',
    note: 'Virgülle ayrılmış grupları (kırtasiye ve market) ayırmak için noktalı virgül (;) konur.',
  },
  {
    id: 7,
    before: 'Ne güzel bir sürpriz',
    after: 'Bunu hiç beklemiyordum.',
    options: ['!', '.', '?'],
    correct: '!',
    note: 'Şaşkınlık ve sevinç duygusu bildiren cümlenin sonuna ünlem (!) konur.',
  },
  {
    id: 8,
    before: 'Ahmet',
    after: 'yıllardır görmediğim lise arkadaşım, dün beni aradı.',
    options: [',', ';', ':'],
    correct: ',',
    note: 'Ara sözün başında ve sonunda virgül (,) kullanılır.',
  },
  {
    id: 9,
    before: 'Kendimi tanıtayım',
    after: 'Ben bu okulun yeni Türkçe öğretmeniyim.',
    options: [':', ';', ','],
    correct: ':',
    note: 'Açıklama yapılacak cümlenin sonuna iki nokta (:) konur; açıklama cümle olduğu için büyük harfle başlar.',
  },
  {
    id: 10,
    before: 'Emin',
    after: 'doktora bütün şikâyetlerini tek tek anlattı.',
    options: [',', ':', '(işaret konmaz)'],
    correct: ',',
    note: 'Anlam karışıklığını önlemek için özneden sonra virgül (,) konmalıdır.',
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
    sentence: 'Ne sıcak ne soğuk, tam bahar havası vardı.',
    isCorrect: true,
    note: 'Tekrarlı bağlaçların (“ne... ne...”) arasına virgül konmamış; doğru kullanım.',
  },
  {
    id: 2,
    sentence: 'Odaya girip, masanın üzerindeki kitabı aldı.',
    isCorrect: false,
    fixed: 'Odaya girip masanın üzerindeki kitabı aldı.',
    note: 'Cümlede tek bir zarf-fiil (“girip”) varsa ardından virgül konmaz.',
  },
  {
    id: 3,
    sentence: 'Bunu Türkçe’nin en güzel eserlerinden biri sayıyoruz.',
    isCorrect: false,
    fixed: 'Bunu Türkçenin en güzel eserlerinden biri sayıyoruz.',
    note: 'Yapım eki (“-çe”) alan özel adlara gelen ekler kesme işaretiyle ayrılmaz.',
  },
  {
    id: 4,
    sentence: 'Dün akşam eve geç geldim; çünkü otobüsü kaçırdım.',
    isCorrect: false,
    fixed: 'Dün akşam eve geç geldim çünkü otobüsü kaçırdım.',
    note: 'Bağlaçlardan (“çünkü, ve, ama”) önce noktalı virgül veya virgül konmaz.',
  },
  {
    id: 5,
    sentence: '“Sanat, toplum içindir.” sözü üzerinde uzun uzun tartıştık.',
    isCorrect: true,
    note: 'Alıntı cümlesinin noktası tırnak içinde kalmış; tırnak sonrası yeniden nokta konmamış.',
  },
  {
    id: 6,
    sentence: 'Konser saat 20:45’te başlayacakmış.',
    isCorrect: false,
    fixed: 'Konser saat 20.45’te başlayacakmış.',
    note: 'Saat ve dakika arasına iki nokta (:) değil nokta (.) konur.',
  },
  {
    id: 7,
    sentence: 'Çantasında defter, kalem, cetvel vb… vardı.',
    isCorrect: false,
    fixed: 'Çantasında defter, kalem, cetvel vb. vardı.',
    note: '“vb.” kısaltmasından sonra üç nokta (...) konmaz; yalnızca nokta konur.',
  },
  {
    id: 8,
    sentence: 'Bütün ödevlerini bitirirsen; sinemaya gidebilirsin.',
    isCorrect: false,
    fixed: 'Bütün ödevlerini bitirirsen sinemaya gidebilirsin.',
    note: 'Şart ekinden (“-sa/-se”) sonra virgül ya da noktalı virgül konmaz.',
  },
  {
    id: 9,
    sentence: 'Yeni romanı; sade, akıcı ve etkileyici bir dille yazılmış.',
    isCorrect: true,
    note: 'İkiden fazla eş değer öge arasında virgül bulunduğu için özneyi ayırmak adına noktalı virgül doğru kullanılmış.',
  },
  {
    id: 10,
    sentence: 'Pazardan domates, biber, ve patlıcan aldık.',
    isCorrect: false,
    fixed: 'Pazardan domates, biber ve patlıcan aldık.',
    note: '“ve, veya, ya da” bağlaçlarından önce ya da sonra virgül konmaz.',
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
    stem: '“Pazardan sebze( ) biber, domates, patlıcan( ) meyve( ) elma, üzüm aldım.” cümlesinde ayraçlarla belirtilen yerlere sırasıyla hangi işaretler getirilmelidir?',
    options: [
      '(:) (;) (:)',
      '(,) (;) (,)',
      '(:) (,) (:)',
      '(;) (,) (;)',
    ],
    correctIndex: 0,
    explanation: 'Sebze örnekleri öncesi (:), sebze–meyve grupları arası (;) ve meyve örnekleri öncesi (:) konur.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki cümlelerin hangisinde virgül (,) yanlış kullanılmıştır?',
    options: [
      'Sabah erkenden kalktı, kahvaltısını yaptı.',
      'Evet, bu öneriyi ben de destekliyorum.',
      'Hem çalıştı, hem de dinlenmeye vakit ayırdı.',
      'İhtiyar, çocuğa doğru gülümseyerek yürüdü.',
    ],
    correctIndex: 2,
    explanation: '“Hem... hem...” gibi tekrarlı bağlaçların arasına virgül konmaz.',
  },
  {
    id: 3,
    stem: 'Hangi cümlede kesme işaretinin (’) kullanımı doğrudur?',
    options: [
      'İstanbullu’lar boğaz kenarında yürüyüş yaptı.',
      'Yarın Ankara’dan dayım gelecek.',
      'Kültür Bakanlığı’na yeni bir başvuru yapıldı.',
      'Bu kitapta Türkçe’nin kuralları anlatılıyor.',
    ],
    correctIndex: 1,
    explanation: 'Özel ada gelen çekim eki (“-dan”) kesmeyle ayrılır. Çoğul eki, yapım eki ve kurum adlarında kesme konmaz.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki cümlelerin hangisinin sonuna soru işareti (?) KONMAZ?',
    options: [
      'Yarınki geziye katılacak mısın',
      'Bu sorunu nasıl çözmeyi düşünüyorsun',
      'Ders bitti mi bahçede buluşuruz',
      'Hangi kitabı ödünç almak istersin',
    ],
    correctIndex: 2,
    explanation: '“mı/mi” burada zaman anlamı (“bitince”) taşıdığı için soru cümlesi değildir; sonuna nokta (.) konur.',
  },
  {
    id: 5,
    stem: '“Öyle çok kitap okurdu ki( )” cümlesinde ayraçla belirtilen yere üç nokta (…) konulmasının nedeni nedir?',
    options: [
      'Soru anlamı taşıması',
      'Yüklemin söylenmemiş (eksiltili) olması',
      'Alıntı söz içermesi',
      'Karşılıklı konuşma olması',
    ],
    correctIndex: 1,
    explanation: 'Sonuç/yargı okura bırakıldığı için eksiltili cümle sonuna üç nokta konur.',
  },
  {
    id: 6,
    stem: 'Hangi cümlede iki noktadan (:) sonra büyük harfle başlanması doğrudur?',
    options: [
      'Masada şunlar vardı: Defter, kalem, silgi.',
      'Kütüphaneden üç kitap aldım: Roman, şiir, deneme.',
      'Öğretmenimiz şu öğüdü verdi: Düzenli çalışmak başarıyı getirir.',
      'Sevdiğim mevsimler şunlardır: İlkbahar ve sonbahar.',
    ],
    correctIndex: 2,
    explanation: 'C seçeneğinde iki noktadan sonra tam bir cümle geldiği için büyük harfle başlanması doğrudur. Diğerlerinde yalnızca örnek sıralanmıştır.',
  },
  {
    id: 7,
    stem: '“Bu kadar çalışkan bir öğrenci (!) sınavda tek bir soruya bile bakmamış.” cümlesindeki (!) işaretinin işlevi nedir?',
    options: [
      'Sevinç ve coşku bildirme',
      'Alay, küçümseme veya kinaye katma',
      'Bilinmeyen bir durumu sorma',
      'Seslenme ve hitap belirtme',
    ],
    correctIndex: 1,
    explanation: 'Yay ayraç içindeki ünlem (!), söze alay, küçümseme veya tersini kastetme anlamı katar.',
  },
  {
    id: 8,
    stem: 'Aşağıdakilerin hangisinde noktalı virgül (;) doğru kullanılmıştır?',
    options: [
      'Yağmur yağdığı için; piknik ertelendi.',
      'Kitaplarını; defterlerini ve kalemlerini topladı.',
      'Türkiye, İtalya, Fransa; Ankara, Roma, Paris.',
      'Çünkü; bu konuyu henüz tekrar etmedik.',
    ],
    correctIndex: 2,
    explanation: 'Virgülle ayrılmış ülke ve başkent takımlarını ayırmak için noktalı virgül (;) doğru kullanılmıştır.',
  },
];

export default function PunctuationPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PunctuationPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [blankAnswers, setBlankAnswers] = useState<Record<number, string>>({});
  const [hunterAnswers, setHunterAnswers] = useState<Record<number, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-6');

  const blankScore = useMemo(
    () =>
      BLANK_CASES.reduce(
        (sum, c) => sum + (blankAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [blankAnswers]
  );

  const hunterScore = useMemo(
    () =>
      HUNTER_CASES.reduce(
        (sum, c) => sum + (hunterAnswers[c.id] === c.isCorrect ? 1 : 0),
        0
      ),
    [hunterAnswers]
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
            Noktalama İşaretleri
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Noktadan noktalı virgüle, iki noktadan kesme işaretine kadar tüm
            kuralları; boşluk doldurma, hata avcısı ve çözümlü LGS testiyle
            çalış.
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
            { id: 'rehber', label: 'Temel İşaretler (6)', icon: BookOpen },
            { id: 'bosluk', label: 'Boşluk Doldur (10)', icon: ListChecks },
            { id: 'avci', label: 'Hata Avcısı (10)', icon: SearchCheck },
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

      {/* TAB 1: Temel İşaretler */}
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

      {/* TAB 2: Boşluk Doldur */}
      {activeTab === 'bosluk' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(blankAnswers).length}/{BLANK_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {blankScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setBlankAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {BLANK_CASES.map((c) => {
              const userAns = blankAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.correct;
              return (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                      Cümle {c.id} · Ayraç içine hangisi gelmeli?
                    </p>
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
                      “{c.before}
                      <span
                        className={`mx-1 inline-flex min-w-7 items-center justify-center rounded px-1.5 py-0.5 font-mono text-xs font-bold ${
                          answered
                            ? isRight
                              ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                              : 'bg-red-100 text-red-900 dark:bg-red-950/60 dark:text-red-200'
                            : 'bg-rose-100 text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300'
                        }`}
                      >
                        {answered
                          ? c.correct === '(işaret konmaz)'
                            ? '∅'
                            : c.correct
                          : '( )'}
                      </span>
                      {c.after}”
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {c.options.map((opt) => {
                        const chosen = userAns === opt;
                        const showGood = answered && opt === c.correct;
                        const showBad = answered && chosen && !isRight;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setBlankAnswers((prev) => ({
                                ...prev,
                                [c.id]: opt,
                              }))
                            }
                            className={`inline-flex h-9 min-w-12 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-colors ${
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
                            <span className={opt.length <= 3 ? 'font-mono text-sm' : ''}>
                              {opt}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        {c.note}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Hata Avcısı */}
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
                          { val: true, label: 'Doğru' },
                          { val: false, label: 'Noktalama Yanlışı Var' },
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
                  <h3 className="mt-2 text-sm font-bold leading-relaxed text-slate-900 dark:text-slate-100">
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
