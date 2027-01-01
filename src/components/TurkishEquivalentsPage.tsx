import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TurkishEquivalentsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type EqTab = 'sozluk' | 'donustur' | 'eslestir' | 'test';
type EqCategory = 'Tümü' | 'Teknoloji' | 'Günlük Yaşam' | 'Eğitim & İş' | 'Medya & Spor';

interface EquivalentEntry {
  foreign: string;
  turkish: string;
  category: Exclude<EqCategory, 'Tümü'>;
  example: string;
}

const EQUIVALENT_LIST: EquivalentEntry[] = [
  {
    foreign: 'online',
    turkish: 'çevrim içi',
    category: 'Teknoloji',
    example: 'Toplantıya çevrim içi olarak katıldık.',
  },
  {
    foreign: 'offline',
    turkish: 'çevrim dışı',
    category: 'Teknoloji',
    example: 'İnternet kesilince uygulama çevrim dışı çalıştı.',
  },
  {
    foreign: 'link',
    turkish: 'bağlantı',
    category: 'Teknoloji',
    example: 'Çalışma sayfasının bağlantısını paylaştım.',
  },
  {
    foreign: 'update',
    turkish: 'güncelleme',
    category: 'Teknoloji',
    example: 'Telefonun son güncellemesini yükledim.',
  },
  {
    foreign: 'download',
    turkish: 'indirmek',
    category: 'Teknoloji',
    example: 'Ders özetini bilgisayara indirdim.',
  },
  {
    foreign: 'upload',
    turkish: 'yüklemek',
    category: 'Teknoloji',
    example: 'Hazırladığımız sunumu sisteme yükledik.',
  },
  {
    foreign: 'selfie',
    turkish: 'özçekim',
    category: 'Teknoloji',
    example: 'Mezuniyet günü sınıfça özçekim yaptık.',
  },
  {
    foreign: 'feedback',
    turkish: 'geri bildirim',
    category: 'Teknoloji',
    example: 'Öğretmenimiz ödevlerimiz hakkında geri bildirim verdi.',
  },
  {
    foreign: 'data',
    turkish: 'veri',
    category: 'Teknoloji',
    example: 'Grafiklerdeki verileri dikkatle inceledik.',
  },
  {
    foreign: 'trend',
    turkish: 'eğilim',
    category: 'Teknoloji',
    example: 'Gençler arasında geri dönüşüm eğilimi artıyor.',
  },
  {
    foreign: 'dizayn',
    turkish: 'tasarım',
    category: 'Günlük Yaşam',
    example: 'Bu kitabın kapak tasarımı çok sade ve güzel.',
  },
  {
    foreign: 'show',
    turkish: 'gösteri',
    category: 'Günlük Yaşam',
    example: 'Bilim şenliğindeki deney gösterisi ilgi çekti.',
  },
  {
    foreign: 'spontane',
    turkish: 'kendiliğinden',
    category: 'Günlük Yaşam',
    example: 'Sohbetimiz tamamen kendiliğinden gelişti.',
  },
  {
    foreign: 'jenerasyon',
    turkish: 'kuşak',
    category: 'Günlük Yaşam',
    example: 'Her kuşak kendi döneminin alışkanlıklarını taşır.',
  },
  {
    foreign: 'orijinal',
    turkish: 'özgün',
    category: 'Günlük Yaşam',
    example: 'Yarışmada en özgün proje birincilik aldı.',
  },
  {
    foreign: 'obje',
    turkish: 'nesne',
    category: 'Günlük Yaşam',
    example: 'Sergideki tarihî nesneler cam bölmelerde korunuyor.',
  },
  {
    foreign: 'reaksiyon',
    turkish: 'tepki',
    category: 'Günlük Yaşam',
    example: 'Bu açıklamaya izleyicilerden olumlu tepki geldi.',
  },
  {
    foreign: 'maksimum',
    turkish: 'en çok',
    category: 'Günlük Yaşam',
    example: 'Bu salona en çok yüz kişi alınabiliyor.',
  },
  {
    foreign: 'minimum',
    turkish: 'en az',
    category: 'Günlük Yaşam',
    example: 'Günde en az yirmi sayfa kitap okuyorum.',
  },
  {
    foreign: 'lokasyon',
    turkish: 'konum',
    category: 'Günlük Yaşam',
    example: 'Buluşma yerinin konumunu mesajla gönderdi.',
  },
  {
    foreign: 'konfor',
    turkish: 'rahatlık',
    category: 'Günlük Yaşam',
    example: 'Yeni trenler yolculara büyük rahatlık sağlıyor.',
  },
  {
    foreign: 'alternatif',
    turkish: 'seçenek',
    category: 'Günlük Yaşam',
    example: 'Önümüzde değerlendirebileceğimiz iki seçenek var.',
  },
  {
    foreign: 'detay',
    turkish: 'ayrıntı',
    category: 'Günlük Yaşam',
    example: 'Metindeki küçük ayrıntıları gözden kaçırma.',
  },
  {
    foreign: 'empati',
    turkish: 'duygudaşlık',
    category: 'Eğitim & İş',
    example: 'Sağlıklı iletişim için duygudaşlık kurmalıyız.',
  },
  {
    foreign: 'kriter',
    turkish: 'ölçüt',
    category: 'Eğitim & İş',
    example: 'Değerlendirme ölçütleri önceden açıklandı.',
  },
  {
    foreign: 'koordinasyon',
    turkish: 'eş güdüm',
    category: 'Eğitim & İş',
    example: 'Ekip içi eş güdüm sayesinde iş erken bitti.',
  },
  {
    foreign: 'analiz',
    turkish: 'çözümleme',
    category: 'Eğitim & İş',
    example: 'Deneme sonuçlarını konu bazında çözümledik.',
  },
  {
    foreign: 'doküman',
    turkish: 'belge',
    category: 'Eğitim & İş',
    example: 'Gerekli belgeleri dosyaya düzenli yerleştirdi.',
  },
  {
    foreign: 'perspektif',
    turkish: 'bakış açısı',
    category: 'Eğitim & İş',
    example: 'Soruna farklı bir bakış açısıyla yaklaştı.',
  },
  {
    foreign: 'performans',
    turkish: 'başarım',
    category: 'Eğitim & İş',
    example: 'Bu dönemdeki başarım grafiği sürekli yükseldi.',
  },
  {
    foreign: 'faktör',
    turkish: 'etken',
    category: 'Eğitim & İş',
    example: 'Düzenli uyku, başarıyı etkileyen önemli bir etkendir.',
  },
  {
    foreign: 'fonksiyon',
    turkish: 'işlev',
    category: 'Eğitim & İş',
    example: 'Bu düğmenin cihazda hangi işlevi gördüğünü öğrendik.',
  },
  {
    foreign: 'konsensüs',
    turkish: 'uzlaşı',
    category: 'Eğitim & İş',
    example: 'Öğrenciler arasında gezi tarihi için uzlaşı sağlandı.',
  },
  {
    foreign: 'revizyon',
    turkish: 'gözden geçirme',
    category: 'Eğitim & İş',
    example: 'Taslak metin son bir gözden geçirmeye alındı.',
  },
  {
    foreign: 'prestij',
    turkish: 'saygınlık',
    category: 'Eğitim & İş',
    example: 'Yazar son romanıyla büyük bir saygınlık kazandı.',
  },
  {
    foreign: 'spiker',
    turkish: 'sunucu',
    category: 'Medya & Spor',
    example: 'Haber sunucusu haberi akıcı bir Türkçeyle aktardı.',
  },
  {
    foreign: 'fragman',
    turkish: 'tanıtım',
    category: 'Medya & Spor',
    example: 'Belgeselin tanıtım videosu çok beğenildi.',
  },
  {
    foreign: 'reyting',
    turkish: 'izlenme oranı',
    category: 'Medya & Spor',
    example: 'Bilim yarışması yüksek izlenme oranına ulaştı.',
  },
  {
    foreign: 'sponsor',
    turkish: 'destekçi',
    category: 'Medya & Spor',
    example: 'Okul takımımıza mahalle esnafı destekçi oldu.',
  },
  {
    foreign: 'skor',
    turkish: 'sonuç / sayı',
    category: 'Medya & Spor',
    example: 'Karşılaşma dostça bir sonuçla sona erdi.',
  },
  {
    foreign: 'final',
    turkish: 'son / bitiş',
    category: 'Medya & Spor',
    example: 'Münazaranın son oturumu cuma günü yapılacak.',
  },
  {
    foreign: 'fanatik',
    turkish: 'aşırı taraftar',
    category: 'Medya & Spor',
    example: 'Aşırı taraftarlık yerine saygılı rekabeti seçmeliyiz.',
  },
  {
    foreign: 'modern',
    turkish: 'çağdaş',
    category: 'Günlük Yaşam',
    example: 'Yeni kütüphane çağdaş bir anlayışla düzenlendi.',
  },
  {
    foreign: 'sembol',
    turkish: 'simge',
    category: 'Günlük Yaşam',
    example: 'Zeytin dalı barışın evrensel simgesidir.',
  },
];

const TRANSFORM_SENTENCES: {
  id: number;
  before: string;
  after: string;
  changes: string[];
}[] = [
  {
    id: 1,
    before: 'Online dersin linkini gönderirsen dokümanları download edip analiz yapacağım.',
    after:
      'Çevrim içi dersin bağlantısını gönderirsen belgeleri indirip çözümleme yapacağım.',
    changes: [
      'online → çevrim içi',
      'link → bağlantı',
      'doküman → belge',
      'download → indir',
      'analiz → çözümleme',
    ],
  },
  {
    id: 2,
    before: 'Ekibin dizaynı çok orijinal ama feedback’lere göre maksimum iki detay değişmeli.',
    after:
      'Ekibin tasarımı çok özgün ama geri bildirimlere göre en çok iki ayrıntı değişmeli.',
    changes: [
      'dizayn → tasarım',
      'orijinal → özgün',
      'feedback → geri bildirim',
      'maksimum → en çok',
      'detay → ayrıntı',
    ],
  },
  {
    id: 3,
    before: 'Yarışmanın kriterleri ve lokasyonu hakkında spiker bilgi verdi.',
    after: 'Yarışmanın ölçütleri ve konumu hakkında sunucu bilgi verdi.',
    changes: ['kriter → ölçüt', 'lokasyon → konum', 'spiker → sunucu'],
  },
  {
    id: 4,
    before: 'Bu jenerasyonun empati ve koordinasyon becerileri oldukça yüksek.',
    after: 'Bu kuşağın duygudaşlık ve eş güdüm becerileri oldukça yüksek.',
    changes: [
      'jenerasyon → kuşak',
      'empati → duygudaşlık',
      'koordinasyon → eş güdüm',
    ],
  },
  {
    id: 5,
    before: 'Belgeselin fragmanındaki veriler çok yüksek reyting elde etti.',
    after: 'Belgeselin tanıtımındaki veriler çok yüksek izlenme oranı elde etti.',
    changes: ['fragman → tanıtım', 'reyting → izlenme oranı'],
  },
];

interface MatchDrillItem {
  id: number;
  foreign: string;
  answer: string;
  options: string[];
}

const MATCH_DRILL: MatchDrillItem[] = [
  {
    id: 1,
    foreign: 'empati',
    answer: 'duygudaşlık',
    options: ['duygudaşlık', 'saygınlık', 'çözümleme', 'uzlaşı'],
  },
  {
    id: 2,
    foreign: 'kriter',
    answer: 'ölçüt',
    options: ['etken', 'ölçüt', 'kuşak', 'işlev'],
  },
  {
    id: 3,
    foreign: 'koordinasyon',
    answer: 'eş güdüm',
    options: ['geri bildirim', 'bakış açısı', 'eş güdüm', 'izlenme oranı'],
  },
  {
    id: 4,
    foreign: 'spontane',
    answer: 'kendiliğinden',
    options: ['çağdaş', 'kendiliğinden', 'özgün', 'yaygın'],
  },
  {
    id: 5,
    foreign: 'jenerasyon',
    answer: 'kuşak',
    options: ['simge', 'konum', 'belge', 'kuşak'],
  },
  {
    id: 6,
    foreign: 'analiz',
    answer: 'çözümleme',
    options: ['çözümleme', 'güncelleme', 'tasarım', 'tanıtım'],
  },
  {
    id: 7,
    foreign: 'selfie',
    answer: 'özçekim',
    options: ['özgün', 'özçekim', 'önizleme', 'bağlantı'],
  },
  {
    id: 8,
    foreign: 'konsensüs',
    answer: 'uzlaşı',
    options: ['tepki', 'rahatlık', 'uzlaşı', 'seçenek'],
  },
  {
    id: 9,
    foreign: 'orijinal',
    answer: 'özgün',
    options: ['ayrıntı', 'özgün', 'nesne', 'sonuç'],
  },
  {
    id: 10,
    foreign: 'trend',
    answer: 'eğilim',
    options: ['etken', 'destekçi', 'gösteri', 'eğilim'],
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
    stem: 'Aşağıdaki yabancı sözcük — Türkçe karşılık eşleştirmelerinden hangisi YANLIŞTIR?',
    options: [
      'kriter → ölçüt',
      'empati → duygudaşlık',
      'jenerasyon → ayrıntı',
      'analiz → çözümleme',
    ],
    correctIndex: 2,
    explanation:
      '“Jenerasyon” sözcüğünün Türkçe karşılığı “kuşak”tır. “Ayrıntı” ise “detay” sözcüğünün karşılığıdır.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki cümlelerin hangisinde yabancı bir sözcük YER ALMAMAKTADIR?',
    options: [
      'Bu projenin dizaynını çok beğendim.',
      'Öğretmenimiz dersin bağlantısını sınıf arkadaşlarıyla paylaştı.',
      'Sunumun kriterleri bugün duyuruldu.',
      'Yeni uygulamanın son update’ini indirdim.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde “link” yerine “bağlantı” kullanılmıştır. Diğerlerinde “dizayn, kriter, update” yabancı sözcükleri vardır.',
  },
  {
    id: 3,
    stem: 'Türk Dil Kurumuna göre “online” ve “offline” sözcüklerinin Türkçe karşılıklarının doğru yazımı aşağıdakilerden hangisidir?',
    options: [
      'çevrimiçi / çevrimdışı',
      'çevrim içi / çevrim dışı',
      'çevrim-içi / çevrim-dışı',
      'çevrim iç / çevrim dış',
    ],
    correctIndex: 1,
    explanation:
      'TDK’ye göre “çevrim içi” ve “çevrim dışı” söz grupları daima ayrı yazılır.',
  },
  {
    id: 4,
    stem: '“Takım içindeki güçlü koordinasyon sayesinde görevler zamanında tamamlandı.” cümlesindeki altı çizili sözcüğün Türkçe karşılığı nedir?',
    options: ['saygınlık', 'eş güdüm', 'destekçi', 'geri bildirim'],
    correctIndex: 1,
    explanation:
      '“Koordinasyon” sözcüğünün Türkçe karşılığı “eş güdüm”dür.',
  },
  {
    id: 5,
    stem: '“Spontane” sözcüğünün Türkçe karşılığı aşağıdakilerin hangisinde doğru kullanılmıştır?',
    options: [
      'Buluşmamız planlanmadan, kendiliğinden gerçekleşti.',
      'Ödevlerini büyük bir ayrıntıyla hazırladı.',
      'Toplantıda tüm üyeler uzlaşı sağladı.',
      'Yazarın özgün anlatımı okurları etkiledi.',
    ],
    correctIndex: 0,
    explanation:
      '“Spontane”, plansız ve “kendiliğinden” yapılan anlamına gelir.',
  },
  {
    id: 6,
    stem: 'Aşağıdakilerden hangisi “feedback” sözcüğünün Türkçe karşılığıdır?',
    options: ['güncelleme', 'özçekim', 'geri bildirim', 'bağlantı'],
    correctIndex: 2,
    explanation:
      '“Feedback” sözcüğünün TDK tarafından önerilen Türkçe karşılığı “geri bildirim”dir.',
  },
  {
    id: 7,
    stem: '“Bu filmdeki tarihî objeler ve orijinal kostümler çok beğenildi.” cümlesindeki altı çizili sözcüklerin Türkçe karşılıkları sırasıyla hangileridir?',
    options: [
      'nesneler — özgün',
      'ayrıntılar — yaygın',
      'etkenler — çağdaş',
      'belgeler — kendiliğinden',
    ],
    correctIndex: 0,
    explanation:
      '“Obje” → “nesne”, “orijinal” → “özgün” karşılığıyla kullanılır.',
  },
  {
    id: 8,
    stem: 'Aşağıdaki cümlelerin hangisinde “konsensüs” yerine kullanılabilecek Türkçe sözcük vardır?',
    options: [
      'Öğretmen bu konuyu ayrıntılı biçimde anlattı.',
      'İki grup arasında gezi tarihi konusunda uzlaşı sağlandı.',
      'Yeni kütüphanenin tasarımı herkesi etkiledi.',
      'Öğrenciler dersin tanıtımını ilgiyle izledi.',
    ],
    correctIndex: 1,
    explanation:
      '“Konsensüs” sözcüğünün Türkçe karşılığı “uzlaşı / fikir birliği”dir.',
  },
  {
    id: 9,
    stem: '“Reyting” ve “fragman” sözcüklerinin Türkçe karşılıkları aşağıdakilerin hangisinde doğru verilmiştir?',
    options: [
      'sunucu — gösteri',
      'izlenme oranı — tanıtım',
      'başarım — seçenek',
      'tepki — konum',
    ],
    correctIndex: 1,
    explanation:
      '“Reyting” → “izlenme oranı”, “fragman” → “tanıtım” olarak Türkçeleştirilir.',
  },
  {
    id: 10,
    stem: 'Aşağıdakilerden hangisi Türkçeyi doğru ve özenli kullanmanın bir göstergesi değildir?',
    options: [
      'Türkçe karşılığı olan yabancı sözcükler yerine Türkçesini tercih etmek',
      '“Çevrim içi, özçekim, geri bildirim” gibi yerleşen karşılıkları kullanmak',
      'Anlamı herkesçe bilinen Türkçe sözcükler dururken yabancılarını kullanmak',
      'TDK Yazım Kılavuzu’ndaki doğru yazımlara dikkat etmek',
    ],
    correctIndex: 2,
    explanation:
      'Türkçe karşılığı bulunan sözcükler yerine gereksiz yere yabancı sözcük kullanmak dil bilincine aykırıdır.',
  },
];

const CATEGORIES: EqCategory[] = [
  'Tümü',
  'Teknoloji',
  'Günlük Yaşam',
  'Eğitim & İş',
  'Medya & Spor',
];

const TABS: { id: EqTab; label: string }[] = [
  { id: 'sozluk', label: 'Karşılıklar Sözlüğü' },
  { id: 'donustur', label: 'Cümle Türkçeleştirme' },
  { id: 'eslestir', label: 'Eşleştirme Alıştırması' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function TurkishEquivalentsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TurkishEquivalentsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-1');

  const [activeTab, setActiveTab] = useState<EqTab>('sozluk');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EqCategory>('Tümü');
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [drillAnswers, setDrillAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return EQUIVALENT_LIST.filter((entry) => {
      const catOk = selectedCategory === 'Tümü' || entry.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        entry.foreign.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.turkish.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.example.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const drillScore = useMemo(
    () =>
      MATCH_DRILL.reduce(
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
      {/* Top Bar */}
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
          Yabancı Sözcüklerin Türkçe Karşılıkları
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Günlük yaşamda, teknolojide, eğitimde ve medyada sıkça karşılaşılan yabancı
          kökenli sözcüklerin TDK tarafından önerilen Türkçe karşılıklarını öğren; cümle
          dönüştürme etkinliği ve çözümlü mini testle dil bilincini güçlendir.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: `${EQUIVALENT_LIST.length} Sözcük`, sub: 'TDK karşılıkları sözlüğü' },
            { title: '4 Kategori', sub: 'Teknoloji, yaşam, iş, medya' },
            { title: 'Önce / Sonra', sub: 'Cümle Türkçeleştirme' },
            { title: 'Mini Test', sub: '10 çözümlü LGS sorusu' },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{item.sub}</p>
            </div>
          ))}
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
        {activeTab === 'sozluk' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                    Aranabilir Türkçe Karşılıklar Sözlüğü
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Yabancı sözcüğü ya da Türkçe karşılığını yazarak anında filtrele.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ara (ör. online, ölçüt)..."
                    className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectedCategory === cat
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEntries.map((entry) => (
                  <div
                    key={entry.foreign}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-500 line-through dark:text-slate-400">
                        {entry.foreign}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {entry.category}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-bold text-[#0F2D59] dark:text-amber-400">
                      {entry.turkish}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      “{entry.example}”
                    </p>
                  </div>
                ))}
                {filteredEntries.length === 0 && (
                  <p className="col-span-full rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    Aramanızla eşleşen sözcük bulunamadı.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  Yazım Uyarısı (Sık Sorulanlar)
                </h3>
              </div>
              <ul className="mt-2 space-y-1.5 text-sm text-amber-950 dark:text-amber-100">
                <li>
                  • <strong>çevrim içi</strong>, <strong>çevrim dışı</strong>,{' '}
                  <strong>eş güdüm</strong>, <strong>geri bildirim</strong>,{' '}
                  <strong>izlenme oranı</strong> ve <strong>bakış açısı</strong> ayrı yazılır.
                </li>
                <li>
                  • <strong>özçekim</strong>, <strong>duygudaşlık</strong> ve{' '}
                  <strong>çözümleme</strong> bitişik yazılır.
                </li>
              </ul>
            </section>
          </>
        )}

        {activeTab === 'donustur' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Cümle Türkçeleştirme Laboratuvarı
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Yabancı sözcük içeren cümleyi önce kendin Türkçeleştirmeye çalış, sonra
                  düğmeye tıklayarak TDK uyumlu hâlini gör.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const allShown = TRANSFORM_SENTENCES.every((s) => revealedIds[s.id]);
                  if (allShown) {
                    setRevealedIds({});
                  } else {
                    const next: Record<number, boolean> = {};
                    TRANSFORM_SENTENCES.forEach((s) => {
                      next[s.id] = true;
                    });
                    setRevealedIds(next);
                  }
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Tümünü {TRANSFORM_SENTENCES.every((s) => revealedIds[s.id]) ? 'Gizle' : 'Göster'}
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {TRANSFORM_SENTENCES.map((item) => {
                const isOpen = Boolean(revealedIds[item.id]);
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                      {item.id}. Yabancı Sözcüklü Cümle
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                      “{item.before}”
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                    >
                      {isOpen ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isOpen ? 'Gizle' : 'Türkçeleştirilmiş Hâlini Gör'}
                    </button>

                    {isOpen && (
                      <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                        <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                          Önerilen Türkçe Cümle:
                        </p>
                        <p className="mt-1 text-sm font-semibold text-emerald-950 dark:text-emerald-100">
                          “{item.after}”
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.changes.map((c) => (
                            <span
                              key={c}
                              className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-[11px] font-medium text-emerald-900 dark:border-emerald-800/70 dark:bg-slate-900 dark:text-emerald-200"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'eslestir' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Hızlı Eşleştirme Alıştırması
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Verilen yabancı sözcüğün doğru Türkçe karşılığını seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {drillScore} / {MATCH_DRILL.length}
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

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {MATCH_DRILL.map((item) => {
                const picked = drillAnswers[item.id];
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                      {item.id}. “{item.foreign}” sözcüğünün Türkçe karşılığı:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.options.map((opt) => {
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
                        className={`mt-2.5 flex items-center gap-1.5 text-xs font-semibold ${
                          isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        {isCorrect
                          ? 'Doğru!'
                          : `Doğru karşılık: ${item.answer}`}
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
                  Yabancı sözcüklerin Türkçe karşılıklarından 10 soru çöz, anında çözüm
                  açıklamalarını gör.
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
                    ? 'Harika! Yabancı sözcüklerin Türkçe karşılıklarına tamamen hâkimsin.'
                    : testScore >= 6
                      ? 'Çok iyi bir sonuç! Yanlışlarını inceleyip sözlüğe göz atabilirsin.'
                      : 'Karşılıklar sözlüğünü ve cümle dönüştürme etkinliğini tekrar incele.'}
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
