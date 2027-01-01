import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  ScrollText,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface MilliUyanisPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/milli_uyanis_hero_1797759967722.jpg';

type WarTab = 'nedenler' | 'taarruz' | 'savunma' | 'yardim';

const WAR_DATA: Record<
  WarTab,
  { label: string; desc: string; tip: string; cards: { title: string; meta: string; text: string }[] }
> = {
  nedenler: {
    label: 'Savaşın Nedenleri',
    desc: 'I. Dünya Savaşı’nı (1914–1918) çıkaran genel ve bloklaşmaya yol açan nedenler.',
    tip: 'Osmanlı Devleti savaşta kaybedilen toprakları geri almak ve siyasi yalnızlıktan kurtulmak için İttifak Devletleri yanında savaşa girdi.',
    cards: [
      { title: 'Ham Madde ve Pazar Yarışı', meta: 'Ekonomik · Sanayi İnkılabı', text: 'Sanayileşen devletlerin sömürgecilik rekabeti bloklaşmayı hızlandırdı.' },
      { title: 'Milliyetçilik Akımı', meta: 'Siyasi · Fransız İhtilali', text: 'Çok uluslu imparatorluklarda bağımsızlık mücadelelerini alevlendirdi.' },
      { title: 'Bloklaşma', meta: 'İtilaf vs İttifak', text: 'İtilaf (İngiltere, Fransa, Rusya) ile İttifak (Almanya, Avusturya-Macaristan, Osmanlı) blokları karşı karşıya geldi.' },
      { title: 'Özel Nedenler', meta: 'Kıvılcım: 1914', text: 'Alsace-Loren sorunu ve Avusturya-Macaristan veliahtının Saraybosna’da öldürülmesi savaşı başlattı.' },
    ],
  },
  taarruz: {
    label: 'Taarruz Cepheleri',
    desc: 'Osmanlı ordusunun saldırı başlattığı iki cephe (“K” harfi ile başlar: Kafkas ve Kanal).',
    tip: 'Çarlık Rusya’da ihtilal çıkınca Brest-Litovsk Antlaşması imzalandı; Kars, Ardahan ve Batum Osmanlı’ya geri verildi.',
    cards: [
      { title: 'Kafkas Cephesi', meta: 'Rusya’ya Karşı', text: 'Elviye-i Selase’yi (Kars, Ardahan, Batum) geri almak ve Orta Asya Türkleriyle birleşmek amaçlandı. Sarıkamış Harekâtı ağır kayıplarla sonuçlandı; Mustafa Kemal Muş ve Bitlis’i kurtardı.' },
      { title: 'Kanal Cephesi', meta: 'İngiltere’ye Karşı', text: 'Mısır’ı geri almak ve İngiltere’nin sömürgelerine (Hindistan) giden Süveyş Kanalı yolunu kesmek hedeflendi; ancak iklim ve lojistik güçlükler nedeniyle başarı sağlanamadı.' },
    ],
  },
  savunma: {
    label: 'Savunma Cepheleri',
    desc: 'Topraklarımızı korumak için açılan cepheler.',
    tip: 'Osmanlı’nın I. Dünya Savaşı’nda kazandığı tek cephe Çanakkale’dir; savaşın uzamasına ve Rusya’da ihtilalin hızlanmasına yol açtı.',
    cards: [
      { title: 'Çanakkale Cephesi', meta: 'Zafer · 1915', text: 'İtilaf Devletleri’nin İstanbul’u alıp Rusya’ya yardım ulaştırma planı bozuldu. Mustafa Kemal’in Anafartalar, Conkbayırı ve Arıburnu başarısı onu ulusal bir lider hâline getirdi.' },
      { title: 'Irak Cephesi', meta: 'Kut’ül Amare Zaferi', text: 'İngiltere’nin Musul petrollerini ele geçirmesini önlemek için açıldı. Halil Paşa komutasındaki Türk ordusu Kut’ül Amare’de İngilizleri kuşatarak esir aldı.' },
      { title: 'Hicaz–Yemen Cephesi', meta: 'Kutsal Topraklar', text: 'Fahrettin Paşa’nın “Medine Müdafaası” öne çıktı; ancak bazı Arap kabilelerinin İngilizlerle iş birliği yapması İslamcılık akımını zayıflattı.' },
      { title: 'Suriye–Filistin Cephesi', meta: 'Yıldırım Orduları', text: 'Mustafa Kemal’in Halep’in kuzeyinde kurduğu savunma hattı sayesinde Anadolu’nun işgali geciktirildi.' },
    ],
  },
  yardim: {
    label: 'Yardım Cepheleri',
    desc: 'Müttefiklere destek amacıyla sınırlarımız dışında savaşılan cepheler (“-ya” ile biter).',
    tip: 'Galiçya, Romanya ve Makedonya cepheleri doğrudan Osmanlı toprağı değildir; ittifak dayanışması gereği asker gönderildi.',
    cards: [
      { title: 'Galiçya Cephesi', meta: 'Sınır Dışı', text: 'Avusturya-Macaristan’a destek olarak Rus ordularına karşı savaşıldı.' },
      { title: 'Romanya Cephesi', meta: 'Sınır Dışı', text: 'Balkanlar’da müttefik kuvvetlere takviye olarak görev alındı.' },
      { title: 'Makedonya Cephesi', meta: 'Sınır Dışı', text: 'Bulgaristan ve Avusturya-Macaristan hatlarını korumak amacıyla asker gönderildi.' },
    ],
  },
};

type SocietyTab = 'milli' | 'azinlik' | 'dusman';

const SOCIETIES: Record<
  SocietyTab,
  { label: string; desc: string; items: { name: string; goal: string }[] }
> = {
  milli: {
    label: 'Millî (Yararlı) Cemiyetler',
    desc: 'İşgallere karşı halkın kendi bölgesini basın, yayın ve direnişle savunmak için kurduğu dernekler.',
    items: [
      { name: 'Trakya-Paşaeli Cemiyeti', goal: 'Doğu Trakya’nın Yunan işgaline uğramasını önlemek.' },
      { name: 'İzmir Müdafaa-i Hukuk', goal: 'Batı Anadolu’nun Türk yurdu olduğunu kanıtlamak ve işgali engellemek.' },
      { name: 'Kilikyalılar Cemiyeti', goal: 'Çukurova (Adana) bölgesini Fransız ve Ermeni işgaline karşı savunmak.' },
      { name: 'Doğu Anadolu Müdafaa-i Hukuk', goal: 'Doğu illerinde bir Ermeni devleti kurulmasını önlemek (Erzurum Kongresi’ni topladı).' },
      { name: 'Millî Kongre Cemiyeti', goal: 'Silahsız, basın-yayın yoluyla haklı davamızı dünyaya duyurmak (ulusal ölçekte).' },
    ],
  },
  azinlik: {
    label: 'Azınlıkların Zararlı Cemiyetleri',
    desc: 'Mondros’tan sonra İtilaf Devletleri’nin desteğiyle Anadolu’yu parçalamayı amaçlayan cemiyetler.',
    items: [
      { name: 'Mavri Mira & Etnik-i Eterya', goal: 'Bizans’ı canlandırmak (Megali İdea) ve Batı Anadolu’yu Yunanistan’a katmak.' },
      { name: 'Pontus Rum Cemiyeti', goal: 'Doğu Karadeniz’de bir Pontus Rum devleti kurmak.' },
      { name: 'Hınçak ve Taşnak Cemiyetleri', goal: 'Doğu Anadolu ve Çukurova’da bağımsız Ermeni devleti kurmak.' },
    ],
  },
  dusman: {
    label: 'Millî Varlığa Düşman Cemiyetler',
    desc: 'Kurtuluşu bağımsız mücadele yerine manda, himaye veya teslimiyette arayan kuruluşlar.',
    items: [
      { name: 'İngiliz Muhipleri Cemiyeti', goal: 'İngiliz mandası altına girerek kurtuluş sağlanacağını savunmak.' },
      { name: 'Wilson Prensipleri Cemiyeti', goal: 'ABD mandasını kabul etmeyi çözüm olarak görmek.' },
      { name: 'Sulh ve Selamet-i Osmaniye', goal: 'Kurtuluşu sadece padişah ve halifenin emirlerine bağlılıkta aramak.' },
    ],
  },
};

interface PrepStep {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  decisions: string[];
  significance: string;
}

const PREP_TIMELINE: PrepStep[] = [
  {
    id: 'havza',
    date: '28 Mayıs 1919',
    title: 'Samsun’a Çıkış ve Havza Genelgesi',
    subtitle: 'Millî bilincin ilk uyandırılması',
    decisions: [
      'İşgallere karşı mitingler ve protesto telgrafları düzenlenecektir.',
      'Gösteriler sırasında Hristiyan azınlıklara kesinlikle kötü davranılmayacaktır (Mondros 7. maddeyi önlemek için).',
    ],
    significance:
      'İzmir’in işgaline karşı ilk ulusal tepki örgütlendi; Mustafa Kemal bu genelge sonrası İstanbul’a geri çağrıldı.',
  },
  {
    id: 'amasya',
    date: '22 Haziran 1919',
    title: 'Amasya Genelgesi',
    subtitle: 'Millî Mücadele’nin yol haritası',
    decisions: [
      '“Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.” (Gerekçe)',
      '“İstanbul Hükûmeti üzerine düşen sorumluluğu yerine getirmemektedir.” (Gerekçe)',
      '“Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.” (Amaç ve Yöntem)',
      'Sivas’ta ulusal bir kongre toplanacaktır.',
    ],
    significance:
      'Millî Mücadele’nin amacı, gerekçesi ve yöntemi ilk kez belirlendi; üstü kapalı da olsa millî egemenliğe (ulus iradesine) ilk kez vurgu yapıldı.',
  },
  {
    id: 'erzurum',
    date: '23 Temmuz 1919',
    title: 'Erzurum Kongresi',
    subtitle: 'Toplanışı bölgesel, kararları ulusal',
    decisions: [
      '“Millî sınırlar içinde vatan bir bütündür, parçalanamaz.”',
      '“Kuvâ-yı Millîye’yi etkin, millî iradeyi hâkim kılmak esastır.”',
      '“Manda ve himaye kabul edilemez.” (İlk kez reddedildi)',
      '9 kişilik Temsil Heyeti (bölgesel yetkili) oluşturuldu.',
    ],
    significance:
      'Misak-ı Millî’nin temelleri atıldı; Mustafa Kemal bu kongre öncesinde askerlik görevinden istifa ederek “sine-i millete” döndü.',
  },
  {
    id: 'sivas',
    date: '4 Eylül 1919',
    title: 'Sivas Kongresi',
    subtitle: 'Hem toplanışı hem kararları ulusal',
    decisions: [
      'Erzurum Kongresi kararları tüm yurdu kapsayacak şekilde onaylandı.',
      'Manda ve himaye KESİN olarak reddedildi.',
      'Tüm millî cemiyetler “Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti” altında birleştirildi.',
      'Temsil Heyeti yürütme yetkisi kullanır gibi Ali Fuat Paşa’yı Batı Cephesi’ne atadı.',
    ],
    significance:
      'Kurtuluş mücadelesi tek merkezden yönetilmeye başlandı; halkı doğru bilgilendirmek için “İrade-i Millîye” gazetesi çıkarıldı.',
  },
  {
    id: 'gorusme',
    date: '20–22 Ekim 1919',
    title: 'Amasya Görüşmeleri',
    subtitle: 'Resmî tanınma adımı',
    decisions: [
      'İstanbul Hükûmeti (Salih Paşa) ile Temsil Heyeti (Mustafa Kemal) bir araya geldi.',
      'Osmanlı Mebusan Meclisi’nin açılması kararı alındı.',
    ],
    significance:
      'İstanbul Hükûmeti, Temsil Heyeti’nin varlığını hukuken ve resmen ilk kez kabul etti.',
  },
  {
    id: 'misak',
    date: '28 Ocak 1920',
    title: 'Misak-ı Millî Kararları',
    subtitle: 'Bağımsızlık yemini',
    decisions: [
      'Mondros imzalandığı gün işgal edilmemiş Türk yurdu bir bütündür.',
      'Kapitülasyonlar kaldırılmalıdır (ekonomik bağımsızlık).',
      'Azınlıklara tanınacak haklar, komşu ülkelerdeki Müslümanlara tanınan haklarla eşit olacaktır.',
    ],
    significance:
      'Millî sınırlarımız kesinleşti. Bunun üzerine İtilaf Devletleri 16 Mart 1920’de İstanbul’u resmen işgal etti ve Mebusan Meclisi’ni dağıttı.',
  },
  {
    id: 'tbmm',
    date: '23 Nisan 1920',
    title: 'TBMM’nin Açılışı ve Sevr Antlaşması',
    subtitle: 'Yeni Türk Devleti’nin temeli',
    decisions: [
      '“TBMM’nin üstünde hiçbir güç yoktur.”',
      'Yasama ve yürütme yetkisi meclise aittir (Güçler Birliği ilkesi — olağanüstü dönem nedeniyle hızlı karar için).',
      'Meclis başkanı aynı zamanda hükûmetin de başkanıdır (Meclis Hükûmeti Sistemi).',
    ],
    significance:
      'İtilaf Devletleri’nin 10 Ağustos 1920’de imzalattığı Sevr Antlaşması, Mebusan Meclisi onayından geçmediği için hukuken geçersiz (“ölü doğmuş antlaşma”) sayıldı.',
  },
];

interface DrillItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 'mu-d1',
    clue: '“Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.” maddesi hangi belgede yer alır?',
    options: ['Havza Genelgesi', 'Amasya Genelgesi', 'Sevr Antlaşması'],
    correctIndex: 1,
    explanation: 'Millî Mücadele’nin amaç ve yöntemi ilk kez Amasya Genelgesi’nde açıklandı.',
  },
  {
    id: 'mu-d2',
    clue: 'Manda ve himayenin KESİN olarak reddedildiği kongre hangisidir?',
    options: ['Erzurum Kongresi', 'Sivas Kongresi', 'Amasya Görüşmeleri'],
    correctIndex: 1,
    explanation: 'İlk kez Erzurum’da, kesin olarak ise Sivas Kongresi’nde reddedildi.',
  },
  {
    id: 'mu-d3',
    clue: 'Tüm millî cemiyetler hangi kongrede tek çatı altında birleştirildi?',
    options: ['Erzurum Kongresi', 'Sivas Kongresi', 'Balıkesir Kongresi'],
    correctIndex: 1,
    explanation: 'Sivas’ta Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti çatısı oluşturuldu.',
  },
  {
    id: 'mu-d4',
    clue: 'İtilaf Devletleri’nin işgallerine hukuki zemin hazırlayan Mondros maddesi hangisidir?',
    options: ['7. Madde', '24. Madde', 'Wilson İlkeleri'],
    correctIndex: 0,
    explanation: '7. madde güvenlik gerekçesiyle stratejik herhangi bir noktanın işgaline izin veriyordu.',
  },
  {
    id: 'mu-d5',
    clue: 'İstanbul Hükûmeti’nin Temsil Heyeti’ni resmen tanıdığı gelişme hangisidir?',
    options: ['Havza Genelgesi', 'Amasya Görüşmeleri', 'Mondros Ateşkesi'],
    correctIndex: 1,
    explanation: 'Amasya Görüşmeleri (Ekim 1919) Temsil Heyeti’nin ilk siyasi tanınmasıdır.',
  },
  {
    id: 'mu-d6',
    clue: '1. TBMM’nin hızlı karar alabilmek için yasama ve yürütme yetkilerini kendinde toplamasına ne denir?',
    options: ['Güçler Birliği', 'Manda Yönetimi', 'Saltanat'],
    correctIndex: 0,
    explanation: 'Savaş döneminin olağanüstü şartları nedeniyle güçler birliği ilkesi benimsendi.',
  },
];

interface TopicQuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: TopicQuizItem[] = [
  {
    id: 'mu-q1',
    stem: 'Osmanlı Devleti’nin I. Dünya Savaşı’nda kazandığı ve Çarlık Rusya’ya yardım ulaşmasını engelleyerek savaşın uzamasına yol açan cephe hangisidir?',
    options: ['Kanal', 'Çanakkale', 'Irak', 'Suriye–Filistin'],
    correctIndex: 1,
    explanation: 'Çanakkale Zaferi, İtilaf Devletleri’nin boğazları geçip Rusya’ya yardım götürmesini önledi.',
  },
  {
    id: 'mu-q2',
    stem: 'Mondros Ateşkes Antlaşması’nın 24. maddesinde Doğu Anadolu’daki altı ilde (Vilayet-i Sitte) karışıklık çıkarsa işgal edileceğinin belirtilmesinin asıl amacı nedir?',
    options: [
      'Ulaşım ağını yenilemek',
      'Doğu’da bir Ermeni devleti kurmak',
      'Kapitülasyonları kaldırmak',
      'Osmanlı ekonomisini güçlendirmek',
    ],
    correctIndex: 1,
    explanation: '24. madde Doğu Anadolu’da bağımsız bir Ermeni devleti kurma hedefinin parçasıdır.',
  },
  {
    id: 'mu-q3',
    stem: 'Havza Genelgesi’nde mitingler düzenlenirken Hristiyan azınlıklara zarar verilmemesinin istenmesinin temel nedeni nedir?',
    options: [
      'Mondros’un 7. maddesine dayanarak işgallerin yayılmasını önlemek',
      'Sivas’ta kongre toplanmasını ertelemek',
      'İstanbul Hükûmeti’nden maaş almak',
      'Manda yönetimini kabul etmek',
    ],
    correctIndex: 0,
    explanation: 'Azınlıkların zarar görmesi “güvenlik tehlikesi” bahanesiyle 7. maddenin işletilmesine yol açabilirdi.',
  },
  {
    id: 'mu-q4',
    stem: '“Millî sınırlar içinde vatan bir bütündür, parçalanamaz.” kararı ilk kez nerede alınmıştır?',
    options: [
      'Havza Genelgesi',
      'Erzurum Kongresi',
      'Amasya Görüşmeleri',
      'TBMM’nin Açılışı',
    ],
    correctIndex: 1,
    explanation: 'Millî sınırlardan ve vatan bütünlüğünden ilk kez Erzurum Kongresi’nde söz edildi.',
  },
  {
    id: 'mu-q5',
    stem: 'Aşağıdaki cemiyetlerden hangisi bölgesel değil ULUSAL düzeyde ve basın-yayın yoluyla haklı davamızı duyurmaya çalışmıştır?',
    options: [
      'Trakya-Paşaeli',
      'Kilikyalılar',
      'Millî Kongre Cemiyeti',
      'Mavri Mira',
    ],
    correctIndex: 2,
    explanation: 'Millî Kongre Cemiyeti bölgesel değil tüm yurdu kapsar ve “Kuvâ-yı Millîye” kavramını ilk kullanan cemiyetlerdendir.',
  },
  {
    id: 'mu-q6',
    stem: 'Temsil Heyeti’nin Sivas Kongresi sonrasında Ali Fuat Paşa’yı Batı Cephesi Kuvâ-yı Millîye Komutanlığı’na ataması hangi yetkiyi kullandığını gösterir?',
    options: ['Yargı', 'Yürütme', 'Ekonomik denetim', 'Dış borçlanma'],
    correctIndex: 1,
    explanation: 'Atama yapmak bir hükûmet (yürütme) görevidir; bu karar Temsil Heyeti’nin hükûmet gibi çalıştığını gösterir.',
  },
  {
    id: 'mu-q7',
    stem: 'Misak-ı Millî’de “siyasi, adli ve mali gelişmemize engel olan sınırlamalar kaldırılmalıdır” kararıyla aşağıdakilerden hangisine karşı çıkılmıştır?',
    options: ['Kapitülasyonlara', 'Millî egemenliğe', 'Eğitim birliğine', 'Temsil Heyeti’ne'],
    correctIndex: 0,
    explanation: 'Siyasi, adli ve mali ayrıcalık olan kapitülasyonlara ekonomik bağımsızlık adına kesin olarak karşı çıkılmıştır.',
  },
  {
    id: 'mu-q8',
    stem: 'Sevr Antlaşması’nın Türk milleti tarafından “hukuken geçersiz (ölü doğmuş antlaşma)” sayılmasının temel nedeni nedir?',
    options: [
      'İngiltere’nin imzalamaması',
      'Osmanlı Mebusan Meclisi’nin onayından geçmemesi',
      'Lozan’dan sonra imzalanması',
      'Saltanat Şûrası’nın reddetmesi',
    ],
    correctIndex: 1,
    explanation: 'Kanun-i Esasi’ye göre antlaşmaların geçerli olması için Mebusan Meclisi onayı şarttır; meclis kapalı olduğu için Sevr hukuken geçersizdir.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function MilliUyanisPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: MilliUyanisPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [warTab, setWarTab] = useState<WarTab>('nedenler');
  const [socTab, setSocTab] = useState<SocietyTab>('milli');
  const [activePrepId, setActivePrepId] = useState(PREP_TIMELINE[0].id);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('ink-2');
  const activeWar = WAR_DATA[warTab];
  const activeSoc = SOCIETIES[socTab];
  const activePrep =
    PREP_TIMELINE.find((p) => p.id === activePrepId) ?? PREP_TIMELINE[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = DRILL_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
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
          onNavigate({ name: 'subject-detail', slug: 'inkilap-tarihi', unitId: 'ink-2' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İnkılap Tarihi · 2. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>T.C. İnkılap Tarihi ve Atatürkçülük</span>
                <span aria-hidden="true">·</span>
                <span>2. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 45 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                I. Dünya Savaşı ve cephelerden Mondros Ateşkesi’ne, cemiyetlerden Havza,
                Amasya, Erzurum ve Sivas süreçlerine, Misak-ı Millî’den TBMM’nin açılışına
                uzanan bağımsızlık yürüyüşünü etkileşimli olarak keşfet.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Cepheler · Cemiyetler · 7 Hazırlık Adımı · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('ink-2')}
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

          <div className="h-56 border-t border-slate-200 bg-amber-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-amber-950/35">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-amber-50/70 p-8 text-center">
                <ScrollText className="h-8 w-8 text-[#B45309]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Millî Uyanış
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Amasya · Erzurum · Sivas · TBMM
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Gün doğan Anadolu tepelerine bakan taş kongre salonu penceresi, telgraf anahtarı ve mühürlü belgeler illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: World War I & Fronts */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">01. Büyük Savaş (1914–1918)</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            I. Dünya Savaşı ve Osmanlı’nın Cepheleri
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['nedenler', 'taarruz', 'savunma', 'yardim'] as const).map((key) => {
            const active = warTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setWarTab(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {WAR_DATA[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">{activeWar.desc}</p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {activeWar.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{card.meta}</p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{card.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-amber-200/80 bg-amber-50/60 px-4 py-3 text-sm text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-100">
            <strong className="font-semibold">LGS İpucu: </strong>
            {activeWar.tip}
          </div>
        </div>
      </section>

      {/* Section 2: Mondros & Societies */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">02. İşgaller ve Tepkiler</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Mondros Ateşkesi (30 Ekim 1918) ve Cemiyetler
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs text-[#B45309] tabular-nums">7. Madde</p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              İşgallere Hukuki Zemin
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              İtilaf Devletleri, güvenliklerini tehdit eden bir durum ortaya çıkarsa
              herhangi bir stratejik noktayı işgal edebilecekti. Bu madde Anadolu’yu
              işgallere tamamen açık hâle getirdi.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs text-[#0F2D59] tabular-nums dark:text-amber-400">24. Madde</p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Vilayet-i Sitte (Altı Doğu İli)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Erzurum, Van, Bitlis, Diyarbakır, Sivas ve Harput’ta karışıklık çıkarsa bu
              iller işgal edilecekti. Temel amaç Doğu Anadolu’da bir Ermeni devleti
              kurmaktı.
            </p>
          </div>
        </div>

        {/* Societies Explorer */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Cemiyetler Karşılaştırması
            </h3>
            <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(['milli', 'azinlik', 'dusman'] as const).map((key) => {
                const active = socTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSocTab(key)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {key === 'milli' ? 'Yararlı (Millî)' : key === 'azinlik' ? 'Azınlıkların' : 'Millî Varlığa Düşman'}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{activeSoc.desc}</p>
          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {activeSoc.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-display text-sm font-bold text-slate-900 shrink-0 dark:text-slate-100">
                  {item.name}
                </span>
                <span className="text-sm text-slate-600 sm:text-right dark:text-slate-400">{item.goal}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Preparation Timeline */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">03. Kongreler ve Meclis</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Millî Mücadele Hazırlık Süreci (1919–1920)
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-2 lg:col-span-5">
            {PREP_TIMELINE.map((step, index) => {
              const active = step.id === activePrepId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActivePrepId(step.id)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')} · {step.date}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">{step.title}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {activePrep.date} · {activePrep.subtitle}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              {activePrep.title}
            </h3>

            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Temel Kararlar</p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activePrep.decisions.map((dec, idx) => (
                  <li key={dec} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{dec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-lg border border-amber-200/80 bg-amber-50/60 px-4 py-3.5 text-sm text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-100">
              <strong className="font-semibold">Tarihî Önemi: </strong>
              {activePrep.significance}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#B45309]">04. Hızlı Alıştırma</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Belge ve Karar Eşleştirme
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Doğru: <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong> /{' '}
              {DRILL_ITEMS.length}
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
          {DRILL_ITEMS.map((item, idx) => {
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
                    Soru {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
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
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-3 flex items-start gap-1.5 text-xs leading-relaxed ${
                      correct ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </p>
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
            <p className="text-xs font-medium text-[#B45309]">05. Değerlendirme</p>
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
          onClick={() => onNavigate({ name: 'a-hero-is-born' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Bir Kahraman Doğuyor
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'inkilap-tarihi' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'national-epic' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            3. Ünite: Millî Bir Destan
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
