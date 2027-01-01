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

interface SentenceExpressionTraitsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type TraitTab = 'kavramlar' | 'ikililer' | 'alistirma' | 'test';
type TraitGroup = 'Tümü' | 'Duygu & Tutum' | 'Akıl & Değerlendirme' | 'Olasılık & Süreç';

interface TraitCard {
  name: string;
  group: Exclude<TraitGroup, 'Tümü'>;
  definition: string;
  example: string;
  cue: string;
}

const TRAIT_CARDS: TraitCard[] = [
  {
    name: 'Sitem',
    group: 'Duygu & Tutum',
    definition: 'Bir kimseye kırgınlığını, darıldığını öfkelenmeden doğrudan yüzüne söyleme.',
    example: 'Şehre kadar gelmişsin ama bana bir kez bile uğramamışsın.',
    cue: 'Muhatap genellikle “sen/siz”dir.',
  },
  {
    name: 'Yakınma (Şikâyet)',
    group: 'Duygu & Tutum',
    definition: 'Bir durumdan veya kişiden duyulan rahatsızlığı başkasına anlatma.',
    example: 'Eski arkadaşıma çok kırıldım, son günlerde hiç aramıyor.',
    cue: 'Söz doğrudan ilgili kişiye değil, üçüncü kişiye söylenir.',
  },
  {
    name: 'Pişmanlık',
    group: 'Duygu & Tutum',
    definition: 'Yapılan bir hata veya yanlış davranıştan duyulan üzüntü.',
    example: 'Keşke ona o sert sözleri hiç söylemeseydim.',
    cue: 'Eylem gerçekleşmiştir; “yapmasaydım” anlamı taşır.',
  },
  {
    name: 'Hayıflanma',
    group: 'Duygu & Tutum',
    definition: 'Yapılmayan bir iş, kaçırılan bir fırsat için duyulan üzüntü.',
    example: 'Gençliğimde daha çok kitap okumadığıma çok yanıyorum.',
    cue: 'Eylem gerçekleşmemiştir; “yapsaydım” anlamı taşır.',
  },
  {
    name: 'Küçümseme',
    group: 'Duygu & Tutum',
    definition: 'Bir kişiye veya olaya değer vermeme, yetersiz ve önemsiz görme.',
    example: 'Sen mi bu zorlu satranç turnuvasını kazanacaksın?',
    cue: 'Nitelik ve yetenek açısından aşağılama vardır.',
  },
  {
    name: 'Azımsama',
    group: 'Akıl & Değerlendirme',
    definition: 'Bir şeyin miktarını, sayısını veya süresini beklenenden az bulma.',
    example: 'Bu kadar uzun bir yol için bir şişe su mu aldın?',
    cue: 'Sayısal / ölçülebilir miktar vurgulanır.',
  },
  {
    name: 'Ön Yargı (Peşin Hüküm)',
    group: 'Akıl & Değerlendirme',
    definition: 'Bir kişi veya durum hakkında önceden (olumlu ya da olumsuz) kesin yargıya varma.',
    example: 'Bu kitap kesinlikle çok sıkıcı olacak, hiç başlamayayım.',
    cue: 'Denemeden/görmeden verilen hükümdür (olumlu da olabilir).',
  },
  {
    name: 'Öz Eleştiri',
    group: 'Akıl & Değerlendirme',
    definition: 'Kişinin kendi davranışındaki eksik veya yanlışı açıkça değerlendirmesi.',
    example: 'Sunuma yeterince hazırlanmadığım için heyecanlandım.',
    cue: 'Eleştiri kişinin kendisinedir.',
  },
  {
    name: 'Yadsıma (İnkâr)',
    group: 'Akıl & Değerlendirme',
    definition: 'Yapılan bir işi veya bilinen bir gerçeği kabul etmeme, reddetme.',
    example: 'Ben öyle bir şey söylediğimi hiç hatırlamıyorum, demedim!',
    cue: 'Gerçeği reddetme anlamı taşır.',
  },
  {
    name: 'Kanıksama',
    group: 'Olasılık & Süreç',
    definition: 'Olumsuz veya rahatsız edici bir duruma sık tekrarlandığı için alışıp tepkisiz kalma.',
    example: 'Büyük şehrin yoğun trafiğine artık kimse şaşırmıyor.',
    cue: '“Alışma, olağan karşılama” anlamı vardır.',
  },
  {
    name: 'Varsayım',
    group: 'Olasılık & Süreç',
    definition: 'Gerçekleşmemiş bir durumu geçici olarak gerçekleşmiş kabul etme.',
    example: 'Diyelim ki bu yarışmada birinci oldun, ödülle ne yaparsın?',
    cue: '“diyelim ki, tut ki, farz et ki, kabul edelim ki” kalıpları.',
  },
  {
    name: 'Olasılık (İhtimal)',
    group: 'Olasılık & Süreç',
    definition: 'Bir olayın gerçekleşip gerçekleşmeyeceğinin kesin olmaması.',
    example: 'Hava çok bulutlu, öğleden sonra yağmur yağabilir.',
    cue: '“-abilir/-ebilir, belki, galiba” ifadeleri.',
  },
  {
    name: 'Aşamalı Durum',
    group: 'Olasılık & Süreç',
    definition: 'Bir olayın veya durumun zamanla artarak ya da azalarak sürmesi.',
    example: 'Sonbahar geldikçe havalar günden güne serinliyor.',
    cue: '“giderek, gitgide, günden güne, zamanla, yavaş yavaş”.',
  },
  {
    name: 'Öneri (Tavsiye)',
    group: 'Akıl & Değerlendirme',
    definition: 'Bir sorunu çözmek veya daha iyi sonuç almak için yol gösterme.',
    example: 'Okuduğun her kitabın kısa bir özetini çıkarırsan unutmazsın.',
    cue: '“yapmalısın, çıkarırsan iyi olur” gibi yönlendirmeler.',
  },
  {
    name: 'Uyarı (İkaz)',
    group: 'Akıl & Değerlendirme',
    definition: 'Olumsuz bir durum yaşanmaması için önceden dikkat çekme.',
    example: 'Islak zeminde koşarsan kayıp düşebilirsin.',
    cue: 'Olası zarar veya tehlikeye karşı ikaz eder.',
  },
  {
    name: 'Beklenti',
    group: 'Olasılık & Süreç',
    definition: 'Gelecekte gerçekleşmesi umulan veya beklenen durum.',
    example: 'Bu yılki deneme sonuçlarının çok daha yüksek olmasını umuyorum.',
    cue: 'İleriye dönük umut veya beklenti içerir.',
  },
];

const CONFUSED_PAIRS: {
  title: string;
  left: { name: string; diff: string; example: string };
  right: { name: string; diff: string; example: string };
}[] = [
  {
    title: 'Sitem ↔ Yakınma',
    left: {
      name: 'Sitem',
      diff: 'Kırgınlık doğrudan ilgili kişinin yüzüne söylenir.',
      example: '“Doğum günüme beni çağırmamışsın, çok üzüldüm.”',
    },
    right: {
      name: 'Yakınma (Şikâyet)',
      diff: 'Rahatsızlık başka bir kişiye (3. kişiye) aktarılır.',
      example: '“Arkadaşım beni çağırmamış, ona çok kırıldım.”',
    },
  },
  {
    title: 'Pişmanlık ↔ Hayıflanma',
    left: {
      name: 'Pişmanlık',
      diff: 'Yapılan yanlış bir işten duyulan üzüntü.',
      example: '“Keşke dün gece o kadar geç yatmasaydım.”',
    },
    right: {
      name: 'Hayıflanma',
      diff: 'Yapılmayan, kaçırılan bir fırsattan duyulan üzüntü.',
      example: '“Keşke o ücretsiz resim kursuna katılsaydım.”',
    },
  },
  {
    title: 'Küçümseme ↔ Azımsama',
    left: {
      name: 'Küçümseme',
      diff: 'Birini nitelik ve değer yönünden hor görme.',
      example: '“O daha bir cümle bile doğru yazamaz.”',
    },
    right: {
      name: 'Azımsama',
      diff: 'Bir şeyin sayısal miktarını yetersiz bulma.',
      example: '“Bu kadar misafire iki tabak kurabiye mi yetecek?”',
    },
  },
  {
    title: 'Tahmin ↔ Varsayım',
    left: {
      name: 'Tahmin',
      diff: 'Gözlem ve ipuçlarına dayanarak olası sonucu kestirme.',
      example: '“Gökyüzü kapandı, birazdan yağmur başlar.”',
    },
    right: {
      name: 'Varsayım',
      diff: 'Olmamış bir şeyi bir anlığına olmuş gibi kabul etme.',
      example: '“Tut ki otobüsü kaçırdın, okula nasıl gidersin?”',
    },
  },
  {
    title: 'Kanıksama ↔ Yadsıma',
    left: {
      name: 'Kanıksama',
      diff: 'Olumsuz bir şeye tekrarlar sonucu alışma.',
      example: '“Sokaktaki gürültüye artık kimse aldırış etmiyor.”',
    },
    right: {
      name: 'Yadsıma (İnkâr)',
      diff: 'Yapılmış bir işi veya gerçeği kabul etmeme.',
      example: '“O vazoyu ben kırmadım, odaya hiç girmedim!”',
    },
  },
];

interface DrillItem {
  id: number;
  sentence: string;
  answer: string;
  options: string[];
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 1,
    sentence: '“O kadar yakın oturuyoruz ama bir gün olsun halimi sormadın.”',
    answer: 'Sitem',
    options: ['Sitem', 'Yakınma', 'Küçümseme', 'Kanıksama'],
    explanation: 'Kırgınlık doğrudan ilgili kişinin yüzüne söylendiği için sitemdir.',
  },
  {
    id: 2,
    sentence: '“Tatile çıkmadan önce bavulu fazla doldurduğuma pişman oldum.”',
    answer: 'Pişmanlık',
    options: ['Hayıflanma', 'Pişmanlık', 'Ön Yargı', 'Varsayım'],
    explanation: 'Yapılmış bir eylemden (bavulu doldurmak) duyulan üzüntüdür.',
  },
  {
    id: 3,
    sentence: '“Diyelim ki yarınki geziye gidemedik, hafta sonu ne yaparız?”',
    answer: 'Varsayım',
    options: ['Olasılık', 'Tahmin', 'Varsayım', 'Beklenti'],
    explanation: '“Diyelim ki” kalıbı gerçekleşmemiş durumu geçici olarak olmuş sayar.',
  },
  {
    id: 4,
    sentence: '“Bu kadar çalışkan bir ekibe bu kadarcık zaman mı verdiler?”',
    answer: 'Azımsama',
    options: ['Küçümseme', 'Azımsama', 'Sitem', 'Yadsıma'],
    explanation: 'Zamanın miktarı (ölçülebilir) yetersiz bulunduğu için azımsamadır.',
  },
  {
    id: 5,
    sentence: '“Düzenli spor yaptıkça kendimi günden güne daha dinç hissediyorum.”',
    answer: 'Aşamalı Durum',
    options: ['Aşamalı Durum', 'Kanıksama', 'Öneri', 'Uyarı'],
    explanation: '“Günden güne” ifadesi değişimin zamanla sürdüğünü gösterir.',
  },
  {
    id: 6,
    sentence: '“Keşke geçen yaz fotoğrafçılık kulübüne yazılsaydım.”',
    answer: 'Hayıflanma',
    options: ['Pişmanlık', 'Hayıflanma', 'Beklenti', 'Öz Eleştiri'],
    explanation: 'Yapılmayan bir iş (kulübe yazılmamak) için üzüntü vardır.',
  },
  {
    id: 7,
    sentence: '“Sen daha kendi odanı toplayamıyorsun, bir de proje mi yöneteceksin?”',
    answer: 'Küçümseme',
    options: ['Azımsama', 'Küçümseme', 'Uyarı', 'Ön Yargı'],
    explanation: 'Kişinin yeteneği ve değeri aşağılandığı için küçümsemedir.',
  },
  {
    id: 8,
    sentence: '“Aslında hata bendeydi; soruyu hızlı okuyunca detayı kaçırdım.”',
    answer: 'Öz Eleştiri',
    options: ['Yakınma', 'Sitem', 'Öz Eleştiri', 'Yadsıma'],
    explanation: 'Kişi kendi davranışındaki eksikliği kabul edip eleştirmektedir.',
  },
  {
    id: 9,
    sentence: '“Buralarda elektrik kesintilerine artık kimse tepki vermiyor.”',
    answer: 'Kanıksama',
    options: ['Kanıksama', 'Yadsıma', 'Aşamalı Durum', 'Tahmin'],
    explanation: 'Olumsuz duruma tekrarlar sonucu alışılıp tepkisiz kalınmıştır.',
  },
  {
    id: 10,
    sentence: '“Bu film kesinlikle ödül alacak, daha fragmanından belli.”',
    answer: 'Ön Yargı',
    options: ['Varsayım', 'Ön Yargı', 'Öz Eleştiri', 'Öneri'],
    explanation: 'Film izlenmeden önce kesin (olumlu) bir hüküm verilmiştir.',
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
    stem: 'Aşağıdaki cümlelerin hangisinde “sitem” anlamı vardır?',
    options: [
      'Mahallemizdeki gürültüden artık çok bunaldım.',
      'İnsanlar verdiği sözleri hiç tutmuyor.',
      'Doğum günümde bir mesaj bile atmadın, beklemezdim.',
      'Okulumuzun kütüphanesi her geçen gün büyüyor.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğinde kırgınlık doğrudan muhatabın yüzüne (“atmadın”) söylenmektedir; A ve B yakınmadır.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki cümlelerin hangisinde “hayıflanma” söz konusudur?',
    options: [
      'Keşke ona o kadar sert davranmasaydım.',
      'Keşke vaktim varken yüzme öğrenseydim.',
      'Yine aynı hatayı yaptığım için kendime kızıyorum.',
      'Tut ki yarışma ertelendi, ne yapacağız?',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde yapılmamış bir eylem (yüzme öğrenmemek) için üzüntü vardır. A ve C pişmanlıktır.',
  },
  {
    id: 3,
    stem: 'Aşağıdaki cümlelerin hangisinde “azımsama” anlamı vardır?',
    options: [
      'Senin gibi biri bu denklemi nasıl çözsün ki?',
      'Bu proje için yalnızca üç sayfa mı araştırma yaptın?',
      'Onun konuşması hiç inandırıcı gelmiyor.',
      'Bu kitabı okumadan beğenmeyeceğime eminim.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde araştırmanın sayfa sayısı (miktarı) yetersiz görüldüğü için azımsama vardır. A küçümsemedir.',
  },
  {
    id: 4,
    stem: '“Farz et ki telefonunun şarjı yolda bitti ve yanında harita yok.” cümlesinin ifade ettiği anlam özelliği hangisidir?',
    options: ['Olasılık', 'Tahmin', 'Varsayım', 'Beklenti'],
    correctIndex: 2,
    explanation:
      '“Farz et ki” kalıbı gerçekleşmemiş bir olayı geçici olarak olmuş kabul ettiği için varsayım bildirir.',
  },
  {
    id: 5,
    stem: 'Aşağıdaki cümlelerin hangisinde “aşamalı durum” söz konusudur?',
    options: [
      'Dün akşam yağan yağmur sabaha karşı dindi.',
      'Kitap okuma alışkanlığım zamanla giderek güçlendi.',
      'Çantasını toplayıp hızla sınıftan çıktı.',
      'Sınav sonuçlarının yarın açıklanmasını bekliyoruz.',
    ],
    correctIndex: 1,
    explanation:
      '“Zamanla giderek” ifadesi değişimin kademeli biçimde sürdüğünü anlatır.',
  },
  {
    id: 6,
    stem: 'Aşağıdaki cümlelerin hangisinde “kanıksama” anlamı vardır?',
    options: [
      'Sınıfta konuşmadığımı herkes biliyor, ben yapmadım.',
      'Sabahki metro kalabalığına artık hepimiz alıştık, umursamıyoruz.',
      'Keşke daha erken yola çıksaydık.',
      'Hava çok sıcak, öğlen yürüyüşe çıkmamalısın.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde olumsuz bir duruma (kalabalık) zamanla alışıp tepkisiz kalma anlatılmıştır.',
  },
  {
    id: 7,
    stem: '“Yeni açılan sergiyi hiç görmeden ‘kesin çok sıradandır’ dedi.” cümlesinde hangi anlam özelliği vardır?',
    options: ['Ön yargı', 'Öz eleştiri', 'Uyarı', 'Öneri'],
    correctIndex: 0,
    explanation:
      'Sergiyi görmeden önceden olumsuz kesin hüküm verildiği için ön yargıdır.',
  },
  {
    id: 8,
    stem: 'Aşağıdaki cümlelerin hangisinde “öz eleştiri” yapılmıştır?',
    options: [
      'Arkadaşım planlı çalışmadığı için süreyi yetiştiremedi.',
      'Zaman yönetimini iyi yapamadığım için son soruları boş bıraktım.',
      'Eğer düzenli tekrar yaparsan başarıya ulaşırsın.',
      'Bu soğukta atkısız dışarı çıkarsan hasta olabilirsin.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde konuşan kişi kendi eksikliğini (“yapamadığım için”) açıkça dile getirmiştir.',
  },
  {
    id: 9,
    stem: 'Aşağıdaki cümlelerin hangisinde “yadsıma (inkâr)” vardır?',
    options: [
      'Ben kimseye o sırrı söylemedim, beni yanlış anlamışsınız.',
      'Çocuklar oyun oynamaya dalınca zamanı unutmuş.',
      'Keşke bu kitabı daha önce keşfetseydim.',
      'Bu kadar küçük bir hediyeyle kim sevinir?',
    ],
    correctIndex: 0,
    explanation:
      'A seçeneğinde yapılmış bir eylem/gerçek reddedildiği için yadsıma (inkâr) vardır.',
  },
  {
    id: 10,
    stem: '“Islak merdivenlerden inerken korkuluklara tutunmazsan dengeni kaybedebilirsin.” cümlesi aşağıdakilerden hangisine örnektir?',
    options: ['Uyarı (İkaz)', 'Sitem', 'Küçümseme', 'Hayıflanma'],
    correctIndex: 0,
    explanation:
      'Olası bir kazayı önlemek amacıyla önceden dikkat çekildiği için uyarı (ikaz) cümlesidir.',
  },
];

const GROUPS: TraitGroup[] = [
  'Tümü',
  'Duygu & Tutum',
  'Akıl & Değerlendirme',
  'Olasılık & Süreç',
];

const TABS: { id: TraitTab; label: string }[] = [
  { id: 'kavramlar', label: 'Anlatım Özellikleri (16)' },
  { id: 'ikililer', label: 'Karıştırılan İkililer' },
  { id: 'alistirma', label: 'Ayrım Alıştırması (10)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function SentenceExpressionTraitsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SentenceExpressionTraitsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-2');

  const [activeTab, setActiveTab] = useState<TraitTab>('kavramlar');
  const [selectedGroup, setSelectedGroup] = useState<TraitGroup>('Tümü');
  const [drillAnswers, setDrillAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const visibleTraits = useMemo(() => {
    if (selectedGroup === 'Tümü') return TRAIT_CARDS;
    return TRAIT_CARDS.filter((t) => t.group === selectedGroup);
  }, [selectedGroup]);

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
            onClick={() => onNavigate({ name: 'direct-indirect-speech' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Doğrudan & Dolaylı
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
          Cümlenin İfade Ettiği Anlatım Özellikleri
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Sitem, yakınma, pişmanlık, hayıflanma, küçümseme, azımsama, ön yargı, varsayım,
          kanıksama, yadsıma ve aşamalı durum gibi LGS’de sıkça sorulan anlatım
          özelliklerini örnek cümleler ve ikili karşılaştırmalarla kavra.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: '16 Kavram', sub: 'Tanım, örnek ve ipucu' },
            { title: '5 Karşıt İkili', sub: 'Sitem–Yakınma, Pişmanlık–Hayıflanma' },
            { title: '10 Alıştırma', sub: 'Anında geri bildirimli' },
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
        aria-label="Anlatım özellikleri bölümleri"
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
        {activeTab === 'kavramlar' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Kavram ve İpucu Rehberi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Bir kategori seçerek ilgili anlatım özelliklerini filtrele.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {GROUPS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSelectedGroup(g)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectedGroup === g
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {visibleTraits.map((trait) => (
                <article
                  key={trait.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F2D59] dark:text-amber-400">{trait.name}</h3>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {trait.group}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {trait.definition}
                  </p>
                  <p className="mt-2.5 rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                    “{trait.example}”
                  </p>
                  <p className="mt-2 text-xs text-blue-800 dark:text-blue-300">
                    <strong>İpucu:</strong> {trait.cue}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'ikililer' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                LGS’de En Çok Karıştırılan 5 İkili
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              İkili kavramları yan yana inceleyerek ince anlam farkını kalıcı biçimde öğren.
            </p>

            <div className="mt-5 space-y-4">
              {CONFUSED_PAIRS.map((pair) => (
                <div
                  key={pair.title}
                  className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-800/70 dark:bg-amber-950/30"
                >
                  <h3 className="text-sm font-bold text-amber-950 dark:text-amber-100">{pair.title}</h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="rounded-lg border border-blue-200 bg-white p-3.5 dark:border-blue-800/70 dark:bg-slate-900">
                      <p className="text-xs font-bold text-blue-800 dark:text-blue-300">{pair.left.name}</p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{pair.left.diff}</p>
                      <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                        {pair.left.example}
                      </p>
                    </div>
                    <div className="rounded-lg border border-emerald-200 bg-white p-3.5 dark:border-emerald-800/70 dark:bg-slate-900">
                      <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        {pair.right.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{pair.right.diff}</p>
                      <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                        {pair.right.example}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'alistirma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Etkileşimli Ayrım Alıştırması
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her cümleye hâkim olan anlatım özelliğini seçerek anında kontrol et.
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
                  Cümlenin ifade ettiği anlatım özelliklerinden 10 soru çöz, açıklamaları
                  anında incele.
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
                    ? 'Harika! Anlatım özelliklerini eksiksiz ayırt edebiliyorsun.'
                    : testScore >= 6
                      ? 'Güzel sonuç! Karıştırılan ikililere tekrar göz atarak pekiştirebilirsin.'
                      : 'Kavram rehberi ve karşılaştırma tablosunu inceleyip testi yeniden çöz.'}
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
