import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface BirKahramanDoguyorPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/bir_kahraman_doguyor_hero_1797758384432.jpg';

interface EuropeDevelopment {
  id: string;
  label: string;
  period: string;
  europe: string;
  ottoman: string;
  lgsTip: string;
}

const EUROPE_DEVELOPMENTS: EuropeDevelopment[] = [
  {
    id: 'kesif-ronesans',
    label: 'Coğrafi Keşifler & Rönesans',
    period: '15–16. yüzyıl',
    europe:
      'Yeni ticaret yollarının bulunmasıyla Avrupa zenginleşti; Rönesans ile bilim, sanat ve edebiyatta özgür düşünce gelişti.',
    ottoman:
      'İpek ve Baharat Yolu eski önemini yitirdi; Osmanlı gümrük gelirleri azaldı ve ekonomik yapı zayıflamaya başladı.',
    lgsTip:
      'Soru kökünde ticaret yollarının yön değiştirmesi ve ekonomik kayıp geçiyorsa Coğrafi Keşifler’i işaretle.',
  },
  {
    id: 'reform-aydinlanma',
    label: 'Reform & Aydınlanma',
    period: '16–18. yüzyıl',
    europe:
      'Kilisenin bilim ve toplum üzerindeki baskısı kırıldı (skolastik düşünce yıkıldı); akıl ve deneye dayalı pozitif düşünce öne çıktı.',
    ottoman:
      'Bilim ve teknolojide Avrupa’nın gerisinde kalan Osmanlı, askerî ve teknik alanda Avrupa’yı örnek alan ıslahatlara yöneldi.',
    lgsTip:
      '“Akıl, deney ve gözlem” kavramları Aydınlanma Çağı’nı; “din alanında yenilik ve kilisenin gücünün kırılması” Reform’u anlatır.',
  },
  {
    id: 'sanayi',
    label: 'Sanayi İnkılabı',
    period: '18. yüzyıl sonu',
    europe:
      'Buhar gücüyle fabrikalar kuruldu; seri üretim başladı. Ham madde ve pazar arayışı sömürgecilik (emperyalizm) yarışını büyüttü.',
    ottoman:
      'Küçük el tezgâhları ucuz fabrika ürünleriyle rekabet edemedi. Kapitülasyonların etkisiyle Osmanlı açık pazar hâline geldi.',
    lgsTip:
      'Ekonomik bağımsızlığın zedelenmesi, dış borçlanma ve Düyunu Umumiye (Genel Borçlar İdaresi) doğrudan bu sürecin sonucudur.',
  },
  {
    id: 'fransiz',
    label: 'Fransız İhtilali',
    period: '1789',
    europe:
      'Eşitlik, özgürlük, adalet, insan hakları ve milliyetçilik fikirleri tüm dünyaya yayıldı; mutlak krallıklar sarsıldı.',
    ottoman:
      'Çok uluslu yapı nedeniyle milliyetçilik akımı Balkanlar’da isyanlara yol açtı. Olumlu yönü ise demokratikleşme çabalarını başlatmasıdır.',
    lgsTip:
      'Fransız İhtilali’nin Osmanlı’ya olumsuz etkisi milliyetçilik isyanları; olumlu etkisi ise anayasal düzene geçiş adımlarıdır.',
  },
  {
    id: 'cozumler',
    label: 'Osmanlı’nın Çözüm Arayışları',
    period: '1839–1908',
    europe:
      'Avrupalı devletler azınlık haklarını bahane ederek Osmanlı’nın iç işlerine karışmaya başladı.',
    ottoman:
      'Devletin dağılmasını önlemek için Tanzimat Fermanı (1839), Islahat Fermanı (1856), I. Meşrutiyet (1876) ve II. Meşrutiyet (1908) ilan edildi.',
    lgsTip:
      'Kanun-i Esasi ilk anayasadır; Mebusan Meclisi’nin açılmasıyla halk ilk kez padişahın yanında yönetime katılmıştır.',
  },
];

interface ThoughtCurrent {
  id: string;
  name: string;
  goal: string;
  advocates: string;
  outcome: string;
  example: string;
}

const THOUGHT_CURRENTS: ThoughtCurrent[] = [
  {
    id: 'osmanlicilik',
    name: 'Osmanlıcılık',
    goal:
      'Din, dil ve ırk ayrımı gözetmeden tüm vatandaşları “Osmanlı” kimliği altında eşit haklarla bir arada tutmak.',
    advocates: 'Namık Kemal, Ziya Paşa, Mithat Paşa (Genç Osmanlılar)',
    outcome:
      'Balkan Savaşları’nda Osmanlı’dan ayrılmak isteyen milletlerin isyan etmesiyle geçerliliğini kaybetti.',
    example: 'Tanzimat, Islahat fermanları ve Meşrutiyet’in ilanı bu akımın etkisiyledir.',
  },
  {
    id: 'islamcilik',
    name: 'İslamcılık (Ümmetçilik)',
    goal:
      'Tüm Müslümanları Osmanlı Halifesi etrafında toplayarak devletin bütünlüğünü korumak.',
    advocates: 'II. Abdülhamit, Mehmet Akif Ersoy, Sait Halim Paşa',
    outcome:
      'I. Dünya Savaşı’nda bazı Arap kabilelerinin İngilizlerle iş birliği yapmasıyla etkisini yitirdi.',
    example: 'Hicaz Demiryolu projesi İslamcılık düşüncesinin somut örneklerindendir.',
  },
  {
    id: 'turkculuk',
    name: 'Türkçülük',
    goal:
      'Türkleri dil, tarih ve kültür birliği etrafında birleştirerek millî bilinci güçlendirmek.',
    advocates: 'Ziya Gökalp, Mehmet Emin Yurdakul, Yusuf Akçura',
    outcome:
      'Millî Mücadele’nin kazanılmasında ve Türkiye Cumhuriyeti’nin kuruluş felsefesinde belirleyici rol oynadı.',
    example: 'Atatürk’ün milliyetçilik ilkesi bu akımın çağdaş ve birleştirici yorumudur.',
  },
  {
    id: 'baticilik',
    name: 'Batıcılık',
    goal:
      'Avrupa’nın bilim, teknik, hukuk ve eğitim anlayışını benimseyerek devleti çağdaşlaştırmak.',
    advocates: 'Tevfik Fikret, Abdullah Cevdet, Celal Nuri',
    outcome:
      'Cumhuriyet döneminde yapılan köklü inkılaplara ve modernleşme hamlelerine ilham verdi.',
    example: '“Aklı ve bilimi rehber edinme” yaklaşımı Batıcılık düşüncesinden beslenmiştir.',
  },
];

interface EducationStep {
  id: string;
  year: string;
  school: string;
  city: string;
  event: string;
  impact: string;
}

const EDUCATION_STEPS: EducationStep[] = [
  {
    id: 'mahalle-semsi',
    year: '1887–1893',
    school: 'Mahalle Mektebi → Şemsi Efendi Okulu',
    city: 'Selanik',
    event:
      'Annesi Zübeyde Hanım’ın isteğiyle geleneksel Mahalle Mektebi’nde başladı, babası Ali Rıza Bey’in isteğiyle modern eğitim veren Şemsi Efendi Okulu’na geçti.',
    impact:
      'Osmanlı’da hem geleneksel hem çağdaş okulların aynı anda bulunduğunu (eğitimde birlik olmadığını) ilk kez burada deneyimledi.',
  },
  {
    id: 'mulkiye-rus',
    year: '1893',
    school: 'Selanik Mülkiye Rüştiyesi',
    city: 'Selanik',
    event:
      'Babasının vefatı sonrası kısa süreli köy yaşamının ardından sivil ortaokula başladı; ancak askerlik mesleğine duyduğu ilgi nedeniyle okuldan ayrıldı.',
    impact:
      'Çevresindeki üniformalı subaylardan etkilenerek kendi geleceği adına kararlı bir yön çizmeye başladı.',
  },
  {
    id: 'askeri-rus',
    year: '1893–1895',
    school: 'Selanik Askerî Rüştiyesi',
    city: 'Selanik',
    event:
      'Ailesinden gizlice sınavına girerek kazandı. Matematik öğretmeni Yüzbaşı Mustafa Bey, yeteneği ve olgunluğu nedeniyle ona “Kemal” adını verdi.',
    impact:
      'Sayısal zekâsı, özgüveni ve liderlik eğilimi burada belirginleşti.',
  },
  {
    id: 'idadi',
    year: '1896–1899',
    school: 'Manastır Askerî İdadisi',
    city: 'Manastır',
    event:
      'Ömer Naci aracılığıyla edebiyat ve hitabete, Kolağası Mehmet Tevfik Bey ile tarihe ilgi duydu. 1897 Türk–Yunan Savaşı’na katılmak için okuldan ayrılmayı düşündü.',
    impact:
      'Namık Kemal, Tevfik Fikret ve Fransız düşünürlerle tanıştı; vatanseverlik ve fikir dünyasının temelleri bu lisede atıldı.',
  },
  {
    id: 'harp-okulu',
    year: '1899–1902',
    school: 'İstanbul Harp Okulu',
    city: 'İstanbul',
    event:
      'İmparatorluğun başkentinde siyaset ve ülke meseleleriyle yakından ilgilendi; arkadaşlarıyla el yazması gazete çıkardı ve 1902’de Teğmen rütbesiyle mezun oldu.',
    impact:
      'Ülkenin yönetim sorunlarını yerinde gördü; iletişim, örgütlenme ve yazma becerilerini geliştirdi.',
  },
  {
    id: 'harp-akademisi',
    year: '1902–1905',
    school: 'İstanbul Harp Akademisi',
    city: 'İstanbul',
    event:
      '11 Ocak 1905’te Kurmay Yüzbaşı olarak mezun oldu. Eğitim süresince strateji, tarih ve dünya siyaseti üzerine derin okumalar yaptı.',
    impact:
      'Askerî deha ve devlet adamlığı birikimi tamamlandı; ilk görev yeri Şam’a (5. Ordu) atandı.',
  },
];

interface CityInfo {
  id: string;
  name: string;
  role: string;
  structure: string;
  contribution: string;
}

const CITIES: CityInfo[] = [
  {
    id: 'selanik',
    name: 'Selanik',
    role: 'Doğum ve Çocukluk',
    structure:
      'Liman ve demiryolu bağlantısıyla Avrupa’yla ticari ve kültürel alışverişin yoğun olduğu çok uluslu, gazete ve dergilerin bolca okunduğu bir şehirdi.',
    contribution:
      'Farklı kültürlere saygı duymayı, özgür düşünceyi ve Batı’daki gelişmeleri erken yaşta takip etmeyi öğretti.',
  },
  {
    id: 'manastir',
    name: 'Manastır',
    role: 'Lise Yılları',
    structure:
      'Balkan milliyetçilik hareketlerinin ve konsoloslukların yoğun bulunduğu stratejik bir askerî ve kültür merkeziydi.',
    contribution:
      'Milliyetçilik ve tarih bilinci güçlendi; hitabet, edebiyat ve Fransızca ilgisi bu şehirde filizlendi.',
  },
  {
    id: 'istanbul',
    name: 'İstanbul',
    role: 'Yükseköğrenim',
    structure:
      'Osmanlı Devleti’nin yönetim başkenti, yabancı devletlerin diplomatik ve ekonomik etkilerinin doğrudan hissedildiği merkezdi.',
    contribution:
      'Devlet işleyişini ve ülkenin içinden geçtiği siyasi bunalımı yakından gözlemleyerek çözüm arayışlarına yöneldi.',
  },
  {
    id: 'sofya',
    name: 'Sofya',
    role: 'Askerî Ataşelik',
    structure:
      'Bulgaristan’ın başkenti; düzenli parlamento, opera, basın ve canlı bir diplomatik ortam barındırıyordu.',
    contribution:
      'Diplomasi deneyimi kazandı, parlamento işleyişini ve Batılı yaşam kültürünü yerinde inceledi; bölgedeki Türklerin sorunlarıyla ilgilendi.',
  },
];

const THINKERS = [
  {
    name: 'Namık Kemal',
    origin: 'Osmanlı',
    influence: 'Vatan ve hürriyet sevgisi',
  },
  {
    name: 'Tevfik Fikret',
    origin: 'Osmanlı',
    influence: 'İnkılapçılık, çağdaşlaşma ve Batıcılık',
  },
  {
    name: 'Ziya Gökalp',
    origin: 'Osmanlı',
    influence: 'Milliyetçilik ve Türk kültür birliği',
  },
  {
    name: 'Mehmet Emin Yurdakul',
    origin: 'Osmanlı',
    influence: 'Millî edebiyat ve Türkçe bilinci',
  },
  {
    name: 'Jean-Jacques Rousseau',
    origin: 'Fransa',
    influence: 'Millî egemenlik (egemenliğin halka ait olması)',
  },
  {
    name: 'Montesquieu',
    origin: 'Fransa',
    influence: 'Kuvvetler ayrılığı ve hukuk devleti',
  },
  {
    name: 'Voltaire',
    origin: 'Fransa',
    influence: 'Akılcılık, bilimsellik ve düşünce özgürlüğü',
  },
];

interface MilitaryDuty {
  id: string;
  year: string;
  title: string;
  place: string;
  detail: string;
  significance: string;
  trait: string;
}

const MILITARY_DUTIES: MilitaryDuty[] = [
  {
    id: 'sam',
    year: '1905–1907',
    title: 'Şam — 5. Ordu',
    place: 'Suriye',
    detail:
      'Kurmay Yüzbaşı olarak atandığı ilk görev yeridir. Bölgedeki yönetim aksaklıklarını görerek arkadaşlarıyla Vatan ve Hürriyet Cemiyeti’ni kurdu.',
    significance:
      'Ülke sorunlarına duyarsız kalmadığını ve örgütlenme yeteneğini gösteren ilk somut adımdır.',
    trait: 'Teşkilatçılık · Vatanseverlik',
  },
  {
    id: '31mart',
    year: '1909',
    title: '31 Mart Vakası',
    place: 'İstanbul',
    detail:
      'Meşrutiyet rejimine karşı İstanbul’da çıkan ayaklanmayı bastırmak için Selanik’ten gelen Hareket Ordusu’nun kurmay başkanı olarak görev aldı.',
    significance:
      'Tarih sahnesine ilk kez çıktığı olaydır. Yenilikçi ve demokrasi yanlısı tutumunu ortaya koydu.',
    trait: 'Demokrasiye Bağlılık · Yenilikçilik',
  },
  {
    id: 'picardie',
    year: '1910',
    title: 'Picardie Manevraları',
    place: 'Fransa',
    detail:
      'Osmanlı ordusunu temsilen Fransa’daki askerî tatbikata katıldı; uçakların gelecekteki savaşlarda belirleyici rol oynayacağını önceden öngördü.',
    significance:
      'Avrupa ordularını yakından tanımasını sağladı ve stratejik öngörüsünü kanıtladı.',
    trait: 'İleri Görüşlülük',
  },
  {
    id: 'trablusgarp',
    year: '1911–1912',
    title: 'Trablusgarp Savaşı',
    place: 'Libya (Kuzey Afrika)',
    detail:
      'İtalya’nın işgaline karşı gönüllü olarak “Gazeteci Şerif” takma adıyla bölgeye gitti. Derne ve Tobruk’ta yerel halkı örgütleyerek başarılı savunma yaptı.',
    significance:
      'Emperyalizme karşı ilk askerî mücadelesi ve ilk büyük askerî başarısıdır. Savaş sonunda Binbaşılığa terfi etti.',
    trait: 'Teşkilatçılık · Vatanseverlik · Askerî Deha',
  },
  {
    id: 'balkan',
    year: '1912–1913',
    title: 'Balkan Savaşları',
    place: 'Gelibolu / Edirne',
    detail:
      'I. Balkan Savaşı’nda Bolayır Kolordusu’nda görev alarak Gelibolu Yarımadası’nın arazi yapısını öğrendi; II. Balkan Savaşı’nda Edirne’nin kurtarılmasında yer aldı.',
    significance:
      'Gelibolu’yu tanıması, daha sonra I. Dünya Savaşı’ndaki Çanakkale Zaferi’nde büyük avantaj sağladı.',
    trait: 'Stratejik Zekâ',
  },
  {
    id: 'sofya',
    year: '1913–1914',
    title: 'Sofya Ataşemiliterliği',
    place: 'Bulgaristan',
    detail:
      'Bulgaristan’da askerî elçi olarak görev yaptı; Bulgar parlamentosunu izledi, yabancı diplomatlarla görüştü ve I. Dünya Savaşı öncesi gelişmeleri merkeze raporladı.',
    significance:
      'Diplomatik tecrübe kazandı ve çok partili parlamenter sistemin işleyişini yakından gözlemledi.',
    trait: 'Diplomasi · Çok Yönlülük',
  },
];

interface TraitDrill {
  id: string;
  statement: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const TRAIT_DRILLS: TraitDrill[] = [
  {
    id: 'td-1',
    statement:
      'Fransa’daki Picardie tatbikatında, gelecekte savaşların hava gücüyle kazanılacağını yıllar öncesinden öngörmesi.',
    options: ['İleri Görüşlülük', 'Açık Sözlülük', 'Sanatseverlik'],
    correctIndex: 0,
    explanation:
      'Gelecekteki askerî gelişmeleri önceden doğru tahmin etmesi ileri görüşlülüğüne örnektir.',
  },
  {
    id: 'td-2',
    statement:
      'Trablusgarp’ta dağınık hâldeki yerli halkı tek çatı altında toplayarak İtalyanlara karşı düzenli savunma hattı kurması.',
    options: ['Teşkilatçılık', 'Evrensellik', 'Edebiyat Merakı'],
    correctIndex: 0,
    explanation:
      'İnsanları ortak bir amaç etrafında örgütleyip harekete geçirebilmesi teşkilatçılık özelliğidir.',
  },
  {
    id: 'td-3',
    statement:
      'Hem askerî strateji kitapları yazması hem de tarih, edebiyat, matematik ve diplomasi alanlarında kendini geliştirmesi.',
    options: ['Çok Yönlülük', 'Karamsarlık', 'Gelenekçilik'],
    correctIndex: 0,
    explanation:
      'Birden fazla alanda derin ilgi ve yetkinliğe sahip olması çok yönlülüğünü gösterir.',
  },
  {
    id: 'td-4',
    statement:
      'Şam’da iken ülke sorunlarını çözmek amacıyla yakın arkadaşlarıyla gizlice Vatan ve Hürriyet Cemiyeti’ni kurması.',
    options: ['Vatanseverlik ve Liderlik', 'İnkılapçılık', 'İzolasyonizm'],
    correctIndex: 0,
    explanation:
      'Zor koşullarda sorumluluk alıp vatan için örgüt kurması vatanseverlik ve liderliğinin kanıtıdır.',
  },
  {
    id: 'td-5',
    statement:
      'Gelişmeleri değerlendirirken duygularla değil kanıtlara, bilime ve mantığa dayalı kararlar alması.',
    options: ['Akılcılık ve Bilimsellik', 'Durağanlık', 'Teslimiyetçilik'],
    correctIndex: 0,
    explanation:
      'Önyargıdan uzak, akıl ve bilim temelli yaklaşım onun akılcılık ve bilimsellik yönüdür.',
  },
  {
    id: 'td-6',
    statement:
      'Ordunun siyasetten ayrılması gerektiğini İttihat ve Terakki yöneticilerine çekinmeden doğrudan söylemesi.',
    options: ['Açık Sözlülük', 'Çekingenlik', 'Kör Bağlılık'],
    correctIndex: 0,
    explanation:
      'Doğru bildiği gerçeği koşullardan çekinmeden net biçimde dile getirmesi açık sözlülüğüdür.',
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
    id: 'bkd-q1',
    stem:
      'Fransız İhtilali’nin yaydığı hangi fikir akımı çok uluslu Osmanlı Devleti’nde özellikle Balkanlar’da ayrılıkçı isyanlara yol açmıştır?',
    options: ['Aydınlanma', 'Milliyetçilik', 'Merkantilizm', 'Hümanizm'],
    correctIndex: 1,
    explanation:
      '“Her milletin kendi devletini kurma hakkı” anlayışı olan milliyetçilik, çok uluslu imparatorluklarda bağımsızlık isyanlarını tetiklemiştir.',
  },
  {
    id: 'bkd-q2',
    stem:
      'Sanayi İnkılabı sonrasında küçük el tezgâhlarının kapanması ve Osmanlı’nın Avrupa malları için açık pazar hâline gelmesinin temel nedeni nedir?',
    options: [
      'Tarım ürünlerinin tamamen yasaklanması',
      'Avrupa’nın seri üretimi ve kapitülasyonların yarattığı rekabet eşitsizliği',
      'Eğitimde birlik sağlanması',
      'Balkan Savaşları’nın kaybedilmesi',
    ],
    correctIndex: 1,
    explanation:
      'Buhar gücüyle ucuza seri üretim yapan Avrupa ürünleri, kapitülasyonların sağladığı vergi kolaylığıyla Osmanlı pazarını ele geçirmiştir.',
  },
  {
    id: 'bkd-q3',
    stem:
      'Din, dil ve ırk ayrımı gözetmeden tüm vatandaşları eşit haklarla tek kimlik altında toplamayı savunan fikir akımı hangisidir?',
    options: ['İslamcılık', 'Türkçülük', 'Osmanlıcılık', 'Batıcılık'],
    correctIndex: 2,
    explanation:
      'Osmanlıcılık, tüm tebaayı ortak vatandaşlık çatısında tutarak dağılmayı önlemeyi amaçlamıştır.',
  },
  {
    id: 'bkd-q4',
    stem:
      'Mustafa Kemal’in “farklı kültürleri tanımasına, basın yoluyla dünyadaki gelişmeleri erken yaşta takip etmesine” en fazla ortam sağlayan şehir hangisidir?',
    options: ['Şam', 'Sofya', 'Selanik', 'Erzurum'],
    correctIndex: 2,
    explanation:
      'Selanik; limanı, demiryolu, çok uluslu yapısı ve zengin basın hayatıyla Mustafa Kemal’in açık fikirli yetişmesinde belirleyici olmuştur.',
  },
  {
    id: 'bkd-q5',
    stem:
      'Mustafa Kemal’e “millî egemenlik” (egemenliğin kayıtsız şartsız millete ait olması) fikrini aşılamada öne çıkan Fransız düşünür kimdir?',
    options: ['Jean-Jacques Rousseau', 'Namık Kemal', 'Ziya Gökalp', 'Ömer Naci'],
    correctIndex: 0,
    explanation:
      'Jean-Jacques Rousseau’nun “Toplum Sözleşmesi” ve halk egemenliği düşüncesi Mustafa Kemal’in yönetim anlayışını derinden etkilemiştir.',
  },
  {
    id: 'bkd-q6',
    stem:
      'Mustafa Kemal’in “Tarih sahnesine ilk kez çıktığı” ve Meşrutiyet rejimini korumak için görev aldığı olay aşağıdakilerden hangisidir?',
    options: [
      'Trablusgarp Savaşı',
      '31 Mart Vakası',
      'Picardie Manevraları',
      'II. Balkan Savaşı',
    ],
    correctIndex: 1,
    explanation:
      '1909’daki 31 Mart Vakası’nı bastıran Hareket Ordusu’nda Kurmay Başkanı olarak görev alması tarih sahnesine ilk çıkışıdır.',
  },
  {
    id: 'bkd-q7',
    stem:
      'Mustafa Kemal’in Trablusgarp’a hangi takma adla giderek Derne ve Tobruk’ta halkı örgütlediği bilinmektedir?',
    options: ['Yüzbaşı Kemal', 'Gazeteci Şerif', 'Albay Mustafa', 'Binbaşı Nuri'],
    correctIndex: 1,
    explanation:
      'Kara ve deniz bağlantısı olmadığı için gizlice Mısır üzerinden “Gazeteci Şerif” kimliğiyle Trablusgarp’a geçmiştir.',
  },
  {
    id: 'bkd-q8',
    stem:
      'Balkan Savaşları sırasında Gelibolu Yarımadası’nın coğrafi yapısını yakından tanıması Mustafa Kemal’e hangi savaşta büyük avantaj sağlamıştır?',
    options: [
      'Trablusgarp Savaşı',
      'Sakarya Meydan Muharebesi',
      'Çanakkale Savaşı',
      'Büyük Taarruz',
    ],
    correctIndex: 2,
    explanation:
      'Balkan Savaşları’nda Bolayır Kolordusu’nda görev alarak araziyi tanıması Çanakkale Cephesi’nde düşman çıkarma noktalarını doğru tahmin etmesini sağlamıştır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function BirKahramanDoguyorPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: BirKahramanDoguyorPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [activeEuropeId, setActiveEuropeId] = useState(EUROPE_DEVELOPMENTS[0].id);
  const [activeCurrentId, setActiveCurrentId] = useState(THOUGHT_CURRENTS[0].id);
  const [activeEduId, setActiveEduId] = useState(EDUCATION_STEPS[0].id);
  const [activeCityId, setActiveCityId] = useState(CITIES[0].id);
  const [activeDutyId, setActiveDutyId] = useState(MILITARY_DUTIES[0].id);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('ink-1');
  const activeEurope =
    EUROPE_DEVELOPMENTS.find((d) => d.id === activeEuropeId) ?? EUROPE_DEVELOPMENTS[0];
  const activeCurrent =
    THOUGHT_CURRENTS.find((c) => c.id === activeCurrentId) ?? THOUGHT_CURRENTS[0];
  const activeEdu =
    EDUCATION_STEPS.find((s) => s.id === activeEduId) ?? EDUCATION_STEPS[0];
  const activeCity = CITIES.find((c) => c.id === activeCityId) ?? CITIES[0];
  const activeDuty =
    MILITARY_DUTIES.find((d) => d.id === activeDutyId) ?? MILITARY_DUTIES[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = TRAIT_DRILLS.filter(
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
          onNavigate({ name: 'subject-detail', slug: 'inkilap-tarihi', unitId: 'ink-1' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İnkılap Tarihi · 1. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>T.C. İnkılap Tarihi ve Atatürkçülük</span>
                <span aria-hidden="true">·</span>
                <span>1. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 35 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Bir Kahraman Doğuyor
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Avrupa’daki büyük dönüşümlerin Osmanlı Devleti’ne etkilerini, Mustafa
                Kemal’in öğrenim gördüğü şehirleri, fikir dünyasını besleyen düşünürleri
                ve 1905–1914 arasındaki askerî görevlerini etkileşimli olarak keşfet.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                4 Bölüm · 6 Görev Yeri · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('ink-1')}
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
                <Compass className="h-8 w-8 text-[#B45309]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Bir Kahraman Doğuyor
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Selanik · Manastır · İstanbul · Sofya
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="19. yüzyıl sonu Osmanlı liman şehri manzarası ve pusula illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover object-[50%_22%]"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Awakening Europe & Shaken Ottoman Empire */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">01. Tarihsel Arka Plan</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Uyanan Avrupa ve Sarsılan Osmanlı
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Bir başlık seçerek Avrupa’daki dönüşümün Osmanlı Devleti’ne doğrudan etkisini
            ve LGS sorularında dikkat etmen gereken ipucunu incele.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {EUROPE_DEVELOPMENTS.map((item) => {
            const active = item.id === activeEuropeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveEuropeId(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeEurope.label}
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {activeEurope.period}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Avrupa’daki Gelişme</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 sm:text-[15px] dark:text-slate-200">
                {activeEurope.europe}
              </p>
            </div>
            <div className="md:border-l md:border-slate-100 md:pl-6">
              <p className="text-xs font-semibold text-[#B45309]">
                Osmanlı Devleti’ne Etkisi
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 sm:text-[15px] dark:text-slate-200">
                {activeEurope.ottoman}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-amber-200/80 bg-amber-50/60 px-4 py-3.5 text-sm text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-100">
            <strong className="font-semibold">LGS İpucu: </strong>
            {activeEurope.lgsTip}
          </div>
        </div>

        {/* Cause-Effect Chain Diagram */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
          {[
            { step: '01', title: 'Sanayi İnkılabı', text: 'Fabrikalar ve seri üretim' },
            { step: '02', title: 'Sömürgecilik', text: 'Ham madde ve pazar yarışı' },
            { step: '03', title: 'Dış Borçlanma', text: 'Kapitülasyonlar ve açık pazar' },
            { step: '04', title: 'Düyunu Umumiye', text: 'Ekonomik bağımsızlık kaybı' },
          ].map((node, index) => (
            <div
              key={node.step}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono font-semibold tabular-nums">{node.step}</span>
                {index < 3 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 md:block" aria-hidden="true" />
                )}
              </div>
              <p className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {node.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{node.text}</p>
            </div>
          ))}
        </div>

        {/* Thought Currents */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Devleti Kurtarma Çabası: Fikir Akımları
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Osmanlı aydınları dağılmayı önlemek için dört temel görüş geliştirdi.
              </p>
            </div>
            <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {THOUGHT_CURRENTS.map((cur) => {
                const active = cur.id === activeCurrentId;
                return (
                  <button
                    key={cur.id}
                    type="button"
                    onClick={() => setActiveCurrentId(cur.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {cur.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Temel Amaç</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeCurrent.goal}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Başlıca Temsilciler</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeCurrent.advocates}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Tarihî Sonuç</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeCurrent.outcome}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#B45309]">Somut Bağlantı</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeCurrent.example}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Education Timeline, Cities & Thinkers */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">02. Eğitim ve Fikir Dünyası</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Öğrenim Hayatı, Şehirler ve Etkilendiği Düşünürler
          </h2>
        </div>

        {/* Two-zone education timeline */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-2 lg:col-span-5">
            {EDUCATION_STEPS.map((step, index) => {
              const active = step.id === activeEduId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveEduId(step.id)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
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
                      {String(index + 1).padStart(2, '0')} · {step.year}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">{step.school}</p>
                  </div>
                  <span
                    className={`shrink-0 text-xs ${
                      active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {step.city}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {activeEdu.year} · {activeEdu.city}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeEdu.school}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
              {activeEdu.event}
            </p>
            <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
              <p className="text-xs font-semibold text-[#B45309]">
                Kişilik Gelişimine Katkısı
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeEdu.impact}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Cities */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {CITIES.map((city) => {
              const active = city.id === activeCityId;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setActiveCityId(city.id)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#B45309] bg-amber-50/70 text-slate-900 dark:text-slate-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{city.role}</p>
                  <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {city.name}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {activeCity.name}’in Etkisi
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">{activeCity.role}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeCity.structure}
            </p>
            <p className="mt-3 border-t border-slate-100 pt-3 text-sm font-medium text-slate-900 dark:border-slate-800 dark:text-slate-100">
              Kazanım: <span className="font-normal text-slate-700 dark:text-slate-300">{activeCity.contribution}</span>
            </p>
          </div>
        </div>

        {/* Thinkers table */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Yazar / Düşünür</th>
                <th className="px-5 py-3">Dönem / Köken</th>
                <th className="px-5 py-3">Mustafa Kemal’e Etkisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {THINKERS.map((t) => (
                <tr key={t.name} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-semibold text-slate-900 dark:text-slate-100">{t.name}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{t.origin}</td>
                  <td className="px-5 py-3 text-slate-700 dark:text-slate-300">{t.influence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Military Career (1905-1914) */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">03. Askerlik Hayatı</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            İlk Görevden Sofya’ya (1905–1914)
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {MILITARY_DUTIES.map((duty) => {
            const active = duty.id === activeDutyId;
            return (
              <button
                key={duty.id}
                type="button"
                onClick={() => setActiveDutyId(duty.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {duty.year} · {duty.title.split('—')[0].trim()}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {activeDuty.year} · {activeDuty.place}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {activeDuty.title}
              </h3>
            </div>
            <span className="text-xs font-semibold text-[#B45309]">
              {activeDuty.trait}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px] md:col-span-7 dark:text-slate-300">
              {activeDuty.detail}
            </p>
            <div className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-4 md:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tarihî Önemi</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {activeDuty.significance}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Personality Trait Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#B45309]">04. Hızlı Alıştırma</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Kişilik Özelliği Eşleştirme
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Doğru: <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong> /{' '}
              {TRAIT_DRILLS.length}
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
          {TRAIT_DRILLS.map((item, idx) => {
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
                    Olay {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.statement}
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
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'inkilap-tarihi', unitId: 'ink-1' })
          }
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          İnkılap Tarihi Ünitelerine Dön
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
            onClick={() => onNavigate({ name: 'national-awakening' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            2. Ünite: Millî Uyanış
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
