import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface AnlatimBozukluklariPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'duzeltici' | 'siniflandirma' | 'test';

const ERROR_GROUPS = [
  {
    title: '1. Anlama Dayalı (Sözcük Seçimi)',
    items: [
      {
        label: 'Gereksiz Sözcük Kullanımı',
        desc: 'Aynı anlamı veren sözcüklerin birlikte kullanılması: “gizli sır” (sır zaten gizlidir), “geri iade etti”, “yüksek sesle bağırdı”.',
      },
      {
        label: 'Sözcüğün Yanlış Anlamda Kullanımı',
        desc: 'Sözcüğün anlam inceliğine dikkat edilmemesi: “Fiyatlar çok pahalı” (fiyat yüksek olur, ürün pahalı olur), “Bu yıl çok ekmek ektik” (buğday ektik).',
      },
      {
        label: 'Anlamca Çelişen Sözcükler',
        desc: 'Kesinlik ve olasılık bildiren ifadelerin çakışması: “Kesinlikle yarın yağmur yağabilir.”, “Aşağı yukarı tam yüz kişi vardı.”',
      },
    ],
    trap: 'Sınavda bir sözcüğü cümleden çıkardığında anlam daralmıyorsa o sözcük gereksizdir.',
  },
  {
    title: '2. Anlama Dayalı (Diziliş ve Anlam)',
    items: [
      {
        label: 'Sözcüğün Yanlış Yerde Kullanımı',
        desc: 'Zarf veya sıfatın yanlış sözcüğü nitelemesi: “Ağrısız kulak delinir” (kulak ağrısız delinir), “Yeni eve geldim ki...” (eve yeni geldim ki...).',
      },
      {
        label: 'Deyim ve Atasözü Yanlışlığı',
        desc: 'Deyimin anlamının veya sözcüklerinin değiştirilmesi: “Sevinçten etekleri tutuştu” (sevinç için “etekleri zil çaldı” denir).',
      },
      {
        label: 'Anlam Belirsizliği',
        desc: 'Kişi zamiri eksikliğinden iki farklı anlam çıkması: “Kayıp defterini okulda buldum.” (senin mi, onun mu?)',
      },
    ],
    trap: 'Deyimler kalıplaşmış söz gruplarıdır; içindeki bir sözcük eş anlamlısıyla bile değiştirilemez.',
  },
  {
    title: '3. Yapıya Dayalı (Özne ve Ögeler)',
    items: [
      {
        label: 'Özne–Yüklem Uyumsuzluğu',
        desc: 'İnsan dışı çoğul öznelerde yüklem tekil olur: “Kuşlar ötüyorlar” → “Kuşlar ötüyor.” (Kişileştirme varsa çoğul olabilir.)',
      },
      {
        label: 'Olumluluk–Olumsuzluk Uyumu',
        desc: '“Herkes” olumlu, “hiçbiri/kimse” olumsuz yüklem ister: “Herkes geldi, salondan ayrılmadı” → “Herkes geldi, hiçbiri salondan ayrılmadı.”',
      },
      {
        label: 'Öge Eksikliği (Sıralı/Bağlı Cümle)',
        desc: 'İki yüklemin aynı ögeye bağlanamaması: “Kitabı aldı ve hemen başladı” → “...ve kitaba hemen başladı.” (dolaylı tümleç eksik).',
      },
    ],
    trap: 'Sıralı cümlede her iki yükleme ayrı ayrı “kimi?, neyi?, neye?, nerede?” sorularını sorarak eksik ögeyi hemen yakalayabilirsin.',
  },
  {
    title: '4. Yapıya Dayalı (Çatı, Ek ve Tamlama)',
    items: [
      {
        label: 'Çatı Uyuşmazlığı',
        desc: 'Aynı cümlede fiilimsi ve yüklem ya ikisi de etken ya ikisi de edilgen olmalıdır: “Sorular okunup çözdü” → “Sorular okunup çözüldü.”',
      },
      {
        label: 'Tamlama Yanlışlığı',
        desc: 'Ortak tamlanana bağlanamayan sıfat ve isimler: “Kültür ve sanat etkinlikleri” doğru; “Siyasî ve ekonomi haberleri” → “siyasî ve ekonomik haberler”.',
      },
      {
        label: 'Ek Yanlışlığı',
        desc: 'İyelik veya hâl ekinin gereksiz/eksik kullanılması: “Resim yapmasını seviyorum” → “Resim yapmayı seviyorum.”',
      },
    ],
    trap: 'Sınavda “okunup/yazılıp/temizlenip” gibi edilgen fiilimsilerin ardından gelen yüklemin edilgen olup olmadığını mutlaka kontrol et.',
  },
];

interface AnalyzerCase {
  id: number;
  faulty: string;
  faultyPart: string;
  errorType: string;
  corrected: string;
  note: string;
}

const ANALYZER_CASES: AnalyzerCase[] = [
  {
    id: 1,
    faulty: 'Büyük ihtimalle bu sınavdan kesinlikle yüz alırsın.',
    faultyPart: 'Büyük ihtimalle ... kesinlikle',
    errorType: 'Anlamca çelişen sözcüklerin kullanımı',
    corrected: 'Bu sınavdan kesinlikle yüz alırsın. (veya: Büyük ihtimalle yüz alırsın.)',
    note: 'Olasılık ve kesinlik bildiren iki sözcük aynı cümlede birlikte kullanılamaz.',
  },
  {
    id: 2,
    faulty: 'Çalışmalarımız hakkında öğrenciye güveniyor ve her konuda destekliyorduk.',
    faultyPart: 've her konuda destekliyorduk',
    errorType: 'Nesne eksikliği',
    corrected: 'Çalışmalarımız hakkında öğrenciye güveniyor ve onu her konuda destekliyorduk.',
    note: '“güveniyor” dolaylı tümleç (“öğrenciye”), “destekliyorduk” ise belirtili nesne (“onu”) ister.',
  },
  {
    id: 3,
    faulty: 'Bütün odalar özenle temizlenip pencereleri hemen açtı.',
    faultyPart: 'temizlenip ... açtı',
    errorType: 'Çatı uyuşmazlığı',
    corrected: 'Bütün odalar özenle temizlenip pencereler hemen açıldı.',
    note: 'Fiilimsi edilgen (“temizlenip”) olduğu için yüklem de edilgen (“açıldı”) olmalıdır.',
  },
  {
    id: 4,
    faulty: 'Çok yorulduğu için gözleri fal taşı gibi açıldı ve uyudu.',
    faultyPart: 'gözleri fal taşı gibi açıldı',
    errorType: 'Deyimin yanlış anlamda kullanımı',
    corrected: 'Çok yorulduğu için gözleri kapanıyordu ve hemen uyudu.',
    note: '“Gözleri fal taşı gibi açılmak” şaşkınlık veya korku bildirir; uyku için uygun değildir.',
  },
  {
    id: 5,
    faulty: 'Ödünç aldığı kitabı ertesi gün bana geri iade etti.',
    faultyPart: 'geri iade etti',
    errorType: 'Gereksiz sözcük kullanımı',
    corrected: 'Ödünç aldığı kitabı ertesi gün bana iade etti.',
    note: '“İade etmek” zaten “geri vermek” anlamını taşır; “geri” sözcüğü gereksizdir.',
  },
  {
    id: 6,
    faulty: 'Bahçedeki bütün çiçekler susuzluktan kurudular.',
    faultyPart: 'çiçekler ... kurudular',
    errorType: 'Özne–yüklem uyumsuzluğu',
    corrected: 'Bahçedeki bütün çiçekler susuzluktan kurudu.',
    note: 'İnsan dışındaki çoğul öznelerde yüklem tekil olur (“kurudu”).',
  },
];

interface ClassifyCase {
  id: number;
  sentence: string;
  options: string[];
  correct: string;
  fixed: string;
  note: string;
}

const CLASSIFY_CASES: ClassifyCase[] = [
  {
    id: 1,
    sentence: 'Televizyonda izlediğimiz programların fiyatları çok pahalıydı.',
    options: [
      'Gereksiz sözcük',
      'Sözcüğün yanlış anlamı',
      'Çatı uyuşmazlığı',
    ],
    correct: 'Sözcüğün yanlış anlamı',
    fixed: '...fiyatları çok yüksekti.',
    note: 'Fiyat “pahalı” değil “yüksek” olur; “pahalı” ürün/mal için kullanılır.',
  },
  {
    id: 2,
    sentence: 'Tören bitince ağaçlar tek tek sulanıp bahçeden ayrıldı.',
    options: ['Çatı uyuşmazlığı', 'Anlam belirsizliği', 'Deyim yanlışlığı'],
    correct: 'Çatı uyuşmazlığı',
    fixed: 'Tören bitince ağaçları tek tek sulayıp bahçeden ayrıldı.',
    note: '“sulanıp” edilgen, “ayrıldı” etken kullanıldığı için çatı uyuşmazlığı vardır.',
  },
  {
    id: 3,
    sentence: 'Yeni okula geldiğimde herkes beni karşıladı, yalnız bırakmadı.',
    options: [
      'Özne eksikliği (Olumlu/Olumsuz)',
      'Sözcüğün yanlış yeri',
      'Tamlama yanlışlığı',
    ],
    correct: 'Özne eksikliği (Olumlu/Olumsuz)',
    fixed: 'Yeni okula geldiğimde herkes beni karşıladı, kimse yalnız bırakmadı.',
    note: '“herkes” olumsuz yüklemle (“bırakmadı”) uyuşmaz; ikinci cümleye “kimse/hiçbiri” gerekir.',
  },
  {
    id: 4,
    sentence: 'Sınıfa alçak sesle fısıldayarak önemli bir haber verdi.',
    options: [
      'Gereksiz sözcük',
      'Anlamca çelişme',
      'Özne–yüklem uyumsuzluğu',
    ],
    correct: 'Gereksiz sözcük',
    fixed: 'Sınıfa fısıldayarak önemli bir haber verdi.',
    note: '“Fısıldamak” zaten alçak sesle konuşmaktır.',
  },
  {
    id: 5,
    sentence: 'Çocukluğunda hiç görmediği büyükannesiyle ilk kez tanıştı ve çok sevdi.',
    options: ['Nesne eksikliği', 'Gereksiz sözcük', 'Ek yanlışlığı'],
    correct: 'Nesne eksikliği',
    fixed: '...ilk kez tanıştı ve onu çok sevdi.',
    note: 'İkinci yüklem “sevdi” belirtili nesne (“onu/büyükannesini”) ister.',
  },
  {
    id: 6,
    sentence: 'Aşağı yukarı tam kırk dakika boyunca kapının önünde bekledik.',
    options: [
      'Anlamca çelişen sözcük',
      'Deyim yanlışlığı',
      'Tamlama yanlışlığı',
    ],
    correct: 'Anlamca çelişen sözcük',
    fixed: 'Aşağı yukarı kırk dakika... (veya: Tam kırk dakika...)',
    note: '“Aşağı yukarı” yaklaşıklık, “tam” kesinlik bildirir.',
  },
  {
    id: 7,
    sentence: 'Buluşmaya çok geç kaldığı için heyecanından etekleri zil çaldı.',
    options: [
      'Deyim yanlışlığı',
      'Özne–yüklem uyumsuzluğu',
      'Anlam belirsizliği',
    ],
    correct: 'Deyim yanlışlığı',
    fixed: '...telaşından etekleri tutuştu.',
    note: '“Etekleri zil çalmak” sevinç bildirir; telaş için “etekleri tutuşmak” kullanılır.',
  },
  {
    id: 8,
    sentence: 'Kayıp defterini dün akşam kütüphanede buldum.',
    options: [
      'Anlam belirsizliği',
      'Sözcüğün yanlış yeri',
      'Çatı uyuşmazlığı',
    ],
    correct: 'Anlam belirsizliği',
    fixed: 'Senin kayıp defterini... (veya: Onun kayıp defterini...)',
    note: 'Başa kişi zamiri gelmediği için “defterini” sözcüğü “senin” mi yoksa “onun” mu anlamında belirsiz kalır.',
  },
  {
    id: 9,
    sentence: 'Bu hastanede ağrısız diş çekilir, güler yüzle hizmet verilir.',
    options: [
      'Sözcüğün yanlış yerde kullanımı',
      'Ek yanlışlığı',
      'Tamlama yanlışlığı',
    ],
    correct: 'Sözcüğün yanlış yerde kullanımı',
    fixed: 'Bu hastanede diş ağrısız çekilir...',
    note: '“Ağrısız” sözcüğü “diş”in değil “çekilir” eyleminin niteliğini belirtmelidir.',
  },
  {
    id: 10,
    sentence: 'Okulda yüzme ve resim kursları açıldı; spor ve müzik aletleri yenilendi.',
    options: ['Anlatım bozukluğu yok', 'Tamlama yanlışlığı', 'Nesne eksikliği'],
    correct: 'Anlatım bozukluğu yok',
    fixed: 'Cümle dil bilgisi ve anlam bakımından doğrudur.',
    note: '“yüzme/resim kursları” ve “spor/müzik aletleri” doğru isim tamlamalarıdır; bozukluk yoktur.',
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
    stem: 'Aşağıdaki cümlelerin hangisinde gereksiz sözcük kullanımından kaynaklanan anlatım bozukluğu vardır?',
    options: [
      'Bu konudaki görüşlerimizi açıkça paylaştık.',
      'Mevcut şartlar altında en iyi kararı verdik.',
      'Bu önemli haberi şimdilik gizli sır olarak saklayalım.',
      'Sabah erkenden yürüyüşe çıkmak bana iyi geliyor.',
    ],
    correctIndex: 2,
    explanation: '“Sır” zaten gizli olan şeydir; “gizlice” sözcüğü gereksizdir.',
  },
  {
    id: 2,
    stem: '“Toplantıya geç geldi, kimse de ona soru sormadı.” cümlesinin aksine aşağıdakilerin hangisinde özne–yüklem uyumsuzluğu vardır?',
    options: [
      'Yazarın yeni kitabı herkes tarafından beğenildi.',
      'Sabah erkenden kalkan işçiler işe koyuldu.',
      'Ağaçlardaki yapraklar rüzgârda savruluyorlar.',
      'Kardeşimle birlikte salondaki koltukları taşıdık.',
    ],
    correctIndex: 2,
    explanation: '“Yapraklar” insan dışı çoğul özne olduğu için yüklem tekil olmalıdır: “savruluyor”.',
  },
  {
    id: 3,
    stem: '“Öğretmenimiz soruları dikkatlice okudu ve hemen yanıtlamamızı istedi.” cümlesinde bir bozukluk yoktur. Aşağıdakilerin hangisinde çatı uyuşmazlığı vardır?',
    options: [
      'Masa örtüsü yıkanıp hemen ütülendi.',
      'Biletler internetten alınıp maça gittik.',
      'Yemekler özenle hazırlandı ve konuklara sunuldu.',
      'Kitapları toplayıp rafına güzelce yerleştirdi.',
    ],
    correctIndex: 1,
    explanation: '“alınıp” edilgen, “gittik” etken olduğu için çatı uyuşmazlığı vardır (“biletleri alıp... gittik”).',
  },
  {
    id: 4,
    stem: 'Hangi cümlede sözcüğün yanlış yerde kullanımından kaynaklanan bir anlatım bozukluğu vardır?',
    options: [
      'Yeni okuluna alışmakta biraz zorlandı.',
      'İzinsiz odaya girmemen gerektiğini söylemiştim.',
      'Törende anlamlı bir konuşma yaparak alkış aldı.',
      'Sabahki yağmurdan sonra hava epey serinledi.',
    ],
    correctIndex: 1,
    explanation: '“İzinsiz oda” değil “odaya izinsiz girmemen” denmelidir.',
  },
  {
    id: 5,
    stem: '“Bu zorlu süreçte sana hep destek olduk, asla yalnız bırakmadık.” cümlesindeki anlatım bozukluğu nasıl giderilir?',
    options: [
      '“sana” sözcüğü çıkarılarak',
      'İkinci cümleye “seni” nesnesi eklenerek',
      '“asla” yerine “kesinlikle” yazılarak',
      '“destek olduk” yerine “yardım ettik” yazılarak',
    ],
    correctIndex: 1,
    explanation: '“destek olduk” dolaylı tümleç (“sana”), “yalnız bırakmadık” ise belirtili nesne (“seni”) ister.',
  },
  {
    id: 6,
    stem: 'Aşağıdaki cümlelerin hangisinde anlamca çelişen sözcükler bir arada kullanılmıştır?',
    options: [
      'Sanırım trenimiz saat altıda istasyona ulaşacak.',
      'Bu projeyi elbette zamanında bitireceğiz.',
      'Galiba bu sorunun cevabını kesinlikle biliyorum.',
      'Belki hafta sonu köye doğru yola çıkarız.',
    ],
    correctIndex: 2,
    explanation: '“Galiba” olasılık, “kesinlikle” kesinlik bildirir; birlikte kullanılamaz.',
  },
  {
    id: 7,
    stem: 'Hangi cümlede tamlama yanlışlığı vardır?',
    options: [
      'Sınıfımıza yeni bir edebiyat öğretmeni atandı.',
      'Bugünkü gazetede siyasî ve ekonomi haberlerini okudum.',
      'Yaz tatilinde tarih ve coğrafya kitapları bitirdim.',
      'Okul bahçesine çam ve meşe ağaçları dikildi.',
    ],
    correctIndex: 1,
    explanation: '“Siyasî” sıfattır; ortak tamlananla uyuşması için “siyasî ve ekonomik haberler” ya da “siyaset ve ekonomi haberleri” denmelidir.',
  },
  {
    id: 8,
    stem: 'Aşağıdaki cümlelerin hangisinde anlatım bozukluğu YOKTUR?',
    options: [
      'Şehirdeki bu evlerin fiyatları oldukça pahalı.',
      'Bahçeye yeni fidanlar ektik.',
      'Herkes ödevini yaptı, geç kalmadı.',
      'Kitaptaki yazım ve noktalama hatalarını tek tek düzeltti.',
    ],
    correctIndex: 3,
    explanation: 'A’da “pahalı → yüksek”, B’de “fidan ekilmez, dikilir”, C’de “kimse geç kalmadı” gerekir. D seçeneği doğrudur.',
  },
];

export default function AnlatimBozukluklariPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AnlatimBozukluklariPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [caseIdx, setCaseIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-8');
  const currentCase = ANALYZER_CASES[caseIdx];

  const classifyScore = useMemo(
    () =>
      CLASSIFY_CASES.reduce(
        (sum, c) => sum + (classifyAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [classifyAnswers]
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
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-8' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 8. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 8. Ünite · Dil Bilgisi
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Anlatım Bozuklukları
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Anlama ve yapıya (dil bilgisine) dayalı anlatım bozukluklarını
            ayırt et; gereksiz sözcük, çatı uyuşmazlığı ve öge eksikliğini
            adım adım düzeltme pratikleriyle kavra.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-8')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              8. Ünite Tamamlandı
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
            { id: 'rehber', label: 'Temel Türler (4)', icon: BookOpen },
            { id: 'duzeltici', label: 'Cümle Düzeltici (6)', icon: SlidersHorizontal },
            { id: 'siniflandirma', label: 'Türünü Bul (10)', icon: Compass },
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

      {/* TAB 1: Temel Türler */}
      {activeTab === 'rehber' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ERROR_GROUPS.map((grp) => (
            <section
              key={grp.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-1 w-10 rounded-full bg-[#BE123C]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {grp.title}
              </h2>
              <div className="mt-3 space-y-2.5">
                {grp.items.map((item) => (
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
                <strong>İpucu:</strong> {grp.trap}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: Cümle Düzeltici */}
      {activeTab === 'duzeltici' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {ANALYZER_CASES.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCaseIdx(idx);
                  setRevealed(false);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === caseIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Örnek {c.id}
              </button>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
              Bozuk Cümle · Örnek {currentCase.id}
            </p>
            <blockquote className="mt-3 rounded-xl border border-slate-200 bg-[#F9F8F6] p-5 font-display text-lg font-bold leading-snug text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100">
              “{currentCase.faulty}”
            </blockquote>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setRevealed((p) => !p)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#BE123C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239]"
              >
                {revealed ? 'Çözümü Gizle' : 'Hatayı ve Düzeltilmiş Hâlini Göster'}
              </button>
            </div>

            {revealed && (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 dark:border-red-900/60 dark:bg-red-950/30">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-red-800 dark:text-red-300">
                    Sorunlu Bölüm
                  </p>
                  <p className="mt-1 text-sm font-bold text-red-950 dark:text-red-100">
                    {currentCase.faultyPart}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Bozukluk Türü
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {currentCase.errorType}
                  </p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                    Doğru Hâli
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                    “{currentCase.corrected}”
                  </p>
                </div>
                <p className="rounded-lg bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:col-span-3 dark:bg-slate-800/70 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Açıklama:{' '}
                  </strong>
                  {currentCase.note}
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: Türünü Bul */}
      {activeTab === 'siniflandirma' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(classifyAnswers).length}/{CLASSIFY_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {classifyScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setClassifyAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CLASSIFY_CASES.map((c) => {
              const userAns = classifyAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.correct;
              return (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                      Cümle {c.id} · Hangi anlatım bozukluğu var?
                    </p>
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
                      “{c.sentence}”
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
                              setClassifyAnswers((prev) => ({
                                ...prev,
                                [c.id]: opt,
                              }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              showGood
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : showBad
                                  ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {showGood && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            {showBad && (
                              <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        <p className="mb-1 font-semibold text-emerald-800 dark:text-emerald-300">
                          Doğru biçim: {c.fixed}
                        </p>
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
