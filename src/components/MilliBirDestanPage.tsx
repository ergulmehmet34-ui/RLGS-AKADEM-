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

interface MilliBirDestanPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/milli_bir_destan_hero_1797760163272.jpg';

type FrontKey = 'dogu' | 'guney' | 'bati';

const FRONTS_DATA: Record<
  FrontKey,
  {
    label: string;
    subtitle: string;
    tip: string;
    cards: { title: string; meta: string; text: string }[];
  }
> = {
  dogu: {
    label: 'Doğu Cephesi',
    subtitle: 'Osmanlı’dan kalan 15. Kolordu ile Ermenistan’a karşı verilen ilk askerî mücadele.',
    tip: 'Gümrü Antlaşması, TBMM’nin uluslararası alanda kazandığı ilk askerî ve siyasi başarıdır; ayrıca “Türkiye” adının geçtiği ilk antlaşmadır.',
    cards: [
      {
        title: 'Askerî Güç ve Komutan',
        meta: '15. Kolordu · Kâzım Karabekir Paşa',
        text: 'Mondros sonrasında dağıtılmayan düzenli Osmanlı birliği olan 15. Kolordu, Doğu Anadolu’yu Ermeni işgaline karşı savunarak kısa sürede başarı kazandı.',
      },
      {
        title: 'Gümrü Antlaşması',
        meta: '3 Aralık 1920 · İlk Siyasi Zafer',
        text: 'Ermenistan, Sevr Antlaşması’ndaki toprak taleplerinden vazgeçerek TBMM’yi tanıyan ilk devlet oldu. Kars, Sarıkamış ve Iğdır Türk yurduna katıldı.',
      },
      {
        title: 'Stratejik Sonuç',
        meta: 'Batı Cephesi’ne Destek',
        text: 'Doğu sınırı büyük ölçüde güvence altına alındıktan sonra buradaki askerî birliklerin ve cephanenin önemli bölümü Batı Cephesi’ne kaydırıldı.',
      },
    ],
  },
  guney: {
    label: 'Güney Cephesi',
    subtitle: 'Düzenli ordu yerine halkın kendi kurduğu Kuvâ-yı Millîye birlikleriyle yürütülen direniş.',
    tip: 'Maraş “Kahraman”, Urfa “Şanlı”, Antep “Gazi” unvanlarını bu cephedeki destansı halk direnişiyle kazanmıştır.',
    cards: [
      {
        title: 'Maraş Savunması',
        meta: 'Sütçü İmam · 1920',
        text: 'Sütçü İmam’ın ilk kurşunu ve Rıdvan Hoca’nın çağrısıyla örgütlenen halk, Fransız ve Ermeni kuvvetlerini kentten çıkardı. 1973’te “Kahraman” unvanı verildi.',
      },
      {
        title: 'Urfa Savunması',
        meta: 'Ali Saip Bey · 1920',
        text: 'Kuvâ-yı Millîye birliklerinin kararlı kuşatması sonunda Fransız kuvvetleri kenti terk etti. Urfa’ya 1984’te “Şanlı” unvanı verildi.',
      },
      {
        title: 'Antep Savunması',
        meta: 'Şahin Bey · 1920–1921',
        text: 'Yaklaşık on bir ay süren açlık ve yokluk içindeki savunmada Şahin Bey simgeleşti. TBMM, 1921’de Antep’e “Gazi” unvanını verdi.',
      },
      {
        title: 'Ankara Antlaşması (1921)',
        meta: '20 Ekim 1921 · Fransa',
        text: 'Sakarya Zaferi sonrasında Fransa ile imzalandı. Hatay ve İskenderun hariç güney sınırı çizildi; Fransa, TBMM’yi tanıyan ilk İtilaf Devleti oldu.',
      },
    ],
  },
  bati: {
    label: 'Batı Cephesi',
    subtitle: 'Kurtuluş Savaşı’nın kaderini belirleyen ve düzenli orduyla Yunan işgaline karşı verilen cephe.',
    tip: 'Gediz Muharebesi’ndeki başarısızlık sonrasında Kuvâ-yı Millîye’nin tek başına yeterli olmadığı görülerek düzenli orduya geçildi.',
    cards: [
      {
        title: 'Düzenli Orduya Geçiş',
        meta: 'Kasım 1920 · Disiplin ve Emir-Komuta',
        text: 'Kuvâ-yı Millîye birliklerinin düzensiz hareket etmesi ve kesin sonuç alınamaması üzerine Batı Cephesi güney ve batı kollarında düzenli ordu kuruldu.',
      },
      {
        title: 'Beş Büyük Muharebe',
        meta: '1921–1922 · Savunmadan Taarruza',
        text: 'I. İnönü, II. İnönü, Kütahya–Eskişehir, Sakarya Meydan Muharebesi ve Büyük Taarruz olmak üzere beş temel aşamada zafere ulaşıldı.',
      },
      {
        title: 'Tam Bağımsızlık Yolu',
        meta: 'Mudanya ve Lozan',
        text: 'Batı’daki askerî zaferler önce Mudanya Ateşkes Antlaşması’nı, ardından tam bağımsızlığın tescili olan Lozan Barış Antlaşması’nı getirdi.',
      },
    ],
  },
};

interface BattleStep {
  id: string;
  date: string;
  name: string;
  phase: string;
  result: string;
  summary: string;
  outcomes: string[];
  note: string;
}

const WESTERN_BATTLES: BattleStep[] = [
  {
    id: 'inonu-1',
    date: '6–10 Ocak 1921',
    name: 'I. İnönü Muharebesi',
    phase: 'Savunma · Düzenli Ordunun İlk Zaferi',
    result: 'Türk Zaferi',
    summary:
      'İsmet Bey komutasındaki düzenli ordu, Yunan ilerleyişini durdurdu ve Çerkez Ethem isyanını bastırarak iç otoriteyi güçlendirdi.',
    outcomes: [
      'M — Moskova Antlaşması (16 Mart 1921): Sovyet Rusya ile imzalandı; Batum Gürcistan’a bırakıldı (Misak-ı Millî’den ilk taviz).',
      'İ — İstiklal Marşı’nın Kabulü (12 Mart 1921): Millî birlik ve moral güçlendirildi.',
      'L — Londra Konferansı (21 Şubat–12 Mart 1921): İtilaf Devletleri TBMM’yi ilk kez resmen davet etti.',
      'A — Afganistan ile Dostluk Antlaşması (1 Mart 1921): TBMM’yi tanıyan ilk Müslüman devlet oldu.',
      'T — Teşkilat-ı Esasiye Kanunu (20 Ocak 1921): Yeni Türk devletinin ilk anayasası kabul edildi.',
    ],
    note: 'Bu beş gelişme sınavlarda kolay hatırlanması için “MİLAT” kısaltmasıyla öğrenilir.',
  },
  {
    id: 'inonu-2',
    date: '23 Mart–1 Nisan 1921',
    name: 'II. İnönü Muharebesi',
    phase: 'Savunma · Güvenin Pekiştirilmesi',
    result: 'Türk Zaferi',
    summary:
      'Londra Konferansı’ndan sonuç alamayan Yunan ordusunun yeni saldırısı İsmet Paşa tarafından ikinci kez geri püskürtüldü.',
    outcomes: [
      'Halkın TBMM’ye ve düzenli orduya olan güveni arttı.',
      'İtalya, Anadolu’dan çekilme hazırlıklarına başladı; Fransa TBMM ile görüşme zemini aradı.',
      'Mustafa Kemal, İsmet Paşa’ya “Siz orada yalnız düşmanı değil, milletin makûs talihini de yendiniz.” telgrafını gönderdi.',
    ],
    note: 'Askerî başarıların dış politikada İtilaf bloğu içinde çatlak oluşturduğunu gösterir.',
  },
  {
    id: 'kutahya',
    date: '10–24 Temmuz 1921',
    name: 'Kütahya–Eskişehir Savaşları',
    phase: 'Geri Çekilme · Tek Yenilgi',
    result: 'Taktiksel Çekilme',
    summary:
      'Sayıca üstün Yunan saldırısı karşısında ordu daha fazla kayıp vermemek için Sakarya Nehri’nin doğusuna çekildi.',
    outcomes: [
      'Maarif Kongresi (15–21 Temmuz 1921): Savaş sürerken Ankara’da toplanarak eğitime verilen önem gösterildi.',
      'Başkomutanlık Yasası (5 Ağustos 1921): Meclis yetkileri üç aylığına Mustafa Kemal’e devredildi.',
      'Tekâlif-i Millîye Emirleri (7–8 Ağustos 1921): Ordunun ihtiyaçlarını karşılamak için topyekûn seferberlik ilan edildi.',
    ],
    note: 'Eskişehir, Kütahya ve Afyon kaybedilmiş; ancak ordu zaman kazanarak Sakarya zaferine hazırlanmıştır.',
  },
  {
    id: 'sakarya',
    date: '23 Ağustos–13 Eylül 1921',
    name: 'Sakarya Meydan Muharebesi',
    phase: 'Son Savunma · Dönüm Noktası',
    result: 'Kesin Türk Zaferi',
    summary:
      '22 gün 22 gece süren savaşta Mustafa Kemal, “Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.” emriyle savunma anlayışını değiştirdi.',
    outcomes: [
      '1683 II. Viyana Kuşatması’ndan beri süren Türk geri çekilişi sona erdi; taarruza geçiş eşiği yakalandı.',
      'TBMM, Mustafa Kemal’e “Gazilik” unvanı ve “Mareşal” rütbesi verdi.',
      'Kars Antlaşması (13 Ekim 1921) ile Doğu sınırı kesinleşti.',
      'Ankara Antlaşması (20 Ekim 1921) ile Güney Cephesi kapandı; İtalya Anadolu’yu tamamen terk etti.',
    ],
    note: '“Subaylar Savaşı” ve “Melhame-i Kübra” adlarıyla da anılan büyük direniştir.',
  },
  {
    id: 'buyuk-taarruz',
    date: '26 Ağustos–9 Eylül 1922',
    name: 'Büyük Taarruz ve Başkomutanlık',
    phase: 'Taarruz · Kesin Kurtuluş',
    result: 'Nihai Zafer',
    summary:
      'Yaklaşık bir yıllık hazırlık ve Tekâlif-i Millîye desteğiyle 26 Ağustos’ta başlayan taarruz, 30 Ağustos’ta Dumlupınar’da kesin zaferle taçlandı.',
    outcomes: [
      'Mustafa Kemal, “Ordular, ilk hedefiniz Akdeniz’dir, ileri!” emrini verdi.',
      '9 Eylül 1922’de İzmir kurtarıldı; 18 Eylül’e kadar Batı Anadolu’daki Yunan işgali tamamen sona erdi.',
      'Kurtuluş Savaşı’nın sıcak çatışma dönemi biterek diplomatik masa (Mudanya ve Lozan) başladı.',
    ],
    note: '30 Ağustos Başkomutanlık Meydan Muharebesi, her yıl Zafer Bayramı olarak kutlanır.',
  },
];

type PeaceTab = 'mudanya' | 'lozan' | 'seferberlik';

const PEACE_DATA: Record<
  PeaceTab,
  {
    label: string;
    date: string;
    desc: string;
    rows: { topic: string; detail: string }[];
    summary: string;
  }
> = {
  mudanya: {
    label: 'Mudanya Ateşkesi',
    date: '11 Ekim 1922',
    desc: 'Türk–Yunan sıcak çatışmasını bitiren ve İtilaf Devletleri’nin yeni Türk yönetimini resmen kabul ettiği ateşkes antlaşması.',
    rows: [
      { topic: 'Türk Temsilcisi', detail: 'İsmet Paşa (Batı Cephesi Komutanı olarak başarılı diplomasisi Lozan’a kapı açtı).' },
      { topic: 'Savaşsız Kurtarılan Yerler', detail: 'Doğu Trakya, İstanbul ve Boğazlar tek kurşun atılmadan TBMM yönetimine bırakıldı.' },
      { topic: 'Tarihi Önemi', detail: 'İstanbul’un TBMM’ye devriyle Osmanlı Devleti hukuken sona erdi.' },
      { topic: 'Ateşkesin Etkisi', detail: 'İngiltere’de Lloyd George hükûmeti istifa etti ve Lozan Barış görüşmelerine zemin hazırlandı.' },
    ],
    summary: 'Askerî zaferlerin masadaki ilk büyük diplomatik karşılığıdır.',
  },
  lozan: {
    label: 'Lozan Barış Antlaşması',
    date: '24 Temmuz 1923',
    desc: 'İsmet İnönü başkanlığındaki Türk heyetinin tam bağımsızlık ve eşit devlet ilkesiyle imzaladığı kurucu barış antlaşması.',
    rows: [
      { topic: 'Kapitülasyonlar', detail: 'Kesin olarak kaldırıldı; ekonomik bağımsızlık tam anlamıyla sağlandı.' },
      { topic: 'Sınırlar', detail: 'Doğu ve güney sınırları korundu; Batı sınırı Meriç Nehri olarak belirlendi. Irak (Musul) sınırı ise çözülemeyen tek konu oldu.' },
      { topic: 'Azınlıklar', detail: 'Ülkedeki tüm azınlıklar Türk vatandaşı kabul edildi; yabancıların iç işlerimize müdahale gerekçesi ortadan kalktı.' },
      { topic: 'Boğazlar', detail: 'Başkanlığını Türk temsilcinin yaptığı uluslararası komisyon yönetimine bırakıldı (tam egemenlik 1936 Montrö ile sağlandı).' },
      { topic: 'Dış Borçlar', detail: 'Osmanlı’dan kalan borçlar, imparatorluktan ayrılan devletler arasında paylaştırıldı; Düyun-ı Umumiye kaldırıldı.' },
    ],
    summary: 'Sevr Antlaşması tamamen yırtılıp atılmış, yeni Türk devletinin bağımsızlığı tüm dünyaya kabul ettirilmiştir.',
  },
  seferberlik: {
    label: 'Tekâlif-i Millîye & Sanat',
    date: '1921–1922',
    desc: 'Ordunun ve halkın el ele verdiği topyekûn mücadele ruhu ile Millî Mücadele’yi ölümsüzleştiren kültür-sanat eserleri.',
    rows: [
      { topic: 'Tekâlif-i Millîye Emirleri', detail: 'Her haneden birer kat çamaşır, çorap ve çarık; eldeki yiyecek, giyecek ve akaryakıtın %40’ının bedeli sonradan ödenmek üzere teslimi istendi.' },
      { topic: 'İstiklal Yolu ve Kadınlar', detail: 'İnebolu’dan Ankara’ya kağnılarla cephane taşınırken Şerife Bacı, Kara Fatma ve Halime Çavuş gibi kahramanlar destan yazdı.' },
      { topic: 'Edebiyat ve Sanat', detail: 'Halide Edib Adıvar (Ateşten Gömlek), Yakup Kadri (Yaban), Tarık Buğra (Küçük Ağa) ve Nâzım Hikmet (Kuvâyi Milliye) mücadeleyi anlattı.' },
      { topic: 'Resim ve Anıtlar', detail: 'İbrahim Çallı ve Hikmet Onat gibi ressamlar cephe gerisindeki emeği tuvale taşıdı; Ankara’da İstiklal ruhu yaşatıldı.' },
    ],
    summary: 'Kurtuluş Savaşı yalnızca askerlerin değil, tüm Türk milletinin birlik ve dayanışma zaferidir.',
  },
};

interface MatchItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MATCH_DRILL: MatchItem[] = [
  {
    id: 'md-d1',
    clue: 'TBMM’nin uluslararası alanda kazandığı ilk askerî ve siyasi başarıyı belgeleyen antlaşma hangisidir?',
    options: ['Gümrü Antlaşması', 'Moskova Antlaşması', 'Ankara Antlaşması'],
    correctIndex: 0,
    explanation: 'Doğu Cephesi’nde Kâzım Karabekir’in başarısı sonrası Ermenistan ile Gümrü Antlaşması (3 Aralık 1920) imzalandı.',
  },
  {
    id: 'md-d2',
    clue: 'Savaş sürerken Ankara’da toplanıp eğitimin önemini vurgulayan gelişme hangisidir?',
    options: ['Londra Konferansı', 'Maarif Kongresi', 'Mudanya Görüşmeleri'],
    correctIndex: 1,
    explanation: 'Maarif Kongresi, Kütahya–Eskişehir Savaşları sürerken Temmuz 1921’de toplanmıştır.',
  },
  {
    id: 'md-d3',
    clue: 'Mustafa Kemal’e “Mareşal” rütbesi ve “Gazi” unvanı hangi zaferden sonra verilmiştir?',
    options: ['I. İnönü', 'II. İnönü', 'Sakarya Meydan Muharebesi'],
    correctIndex: 2,
    explanation: 'Sakarya Zaferi’nin ardından TBMM, 19 Eylül 1921’de Mustafa Kemal’e Gazilik unvanı ve Mareşal rütbesi verdi.',
  },
  {
    id: 'md-d4',
    clue: 'TBMM’yi tanıyan ilk İtilaf Devleti olan Fransa ile hangi antlaşma imzalanmıştır?',
    options: ['Ankara Antlaşması (1921)', 'Kars Antlaşması', 'Brest-Litovsk'],
    correctIndex: 0,
    explanation: '20 Ekim 1921 Ankara Antlaşması ile Güney Cephesi kapandı ve Fransa, TBMM’yi tanıyan ilk İtilaf Devleti oldu.',
  },
  {
    id: 'md-d5',
    clue: 'Doğu Trakya, İstanbul ve Boğazların savaşsız kurtarıldığı antlaşma hangisidir?',
    options: ['Gümrü Antlaşması', 'Mudanya Ateşkesi', 'Sevr Antlaşması'],
    correctIndex: 1,
    explanation: 'Mudanya Ateşkes Antlaşması (11 Ekim 1922) ile Doğu Trakya, İstanbul ve Boğazlar çatışmasız devralındı.',
  },
  {
    id: 'md-d6',
    clue: 'Lozan Barış Antlaşması’nda çözüme kavuşturulamayan ve sonraya bırakılan tek sınır sorunu hangisidir?',
    options: ['Batı Sınırı (Meriç)', 'Doğu Sınırı (Kars)', 'Irak Sınırı (Musul)'],
    correctIndex: 2,
    explanation: 'Musul (Irak sınırı) Lozan’da çözülemedi; daha sonra İngiltere ile 1926 Ankara Antlaşması’yla karara bağlandı.',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: QuizItem[] = [
  {
    id: 'md-q1',
    stem: 'Gümrü Antlaşması’nın imzalanmasıyla Ermenistan’ın Sevr Antlaşması’ndaki hak iddialarından vazgeçmesi aşağıdakilerden hangisini doğrudan kanıtlar?',
    options: [
      'Batı Cephesi’ndeki savaşların tamamen bittiğini',
      'TBMM’nin diplomatik alanda güçlenerek Sevr’e ilk darbeyi vurduğunu',
      'Güney Cephesi’nde düzenli ordunun savaştığını',
      'Boğazlar sorununun kesin olarak çözüldüğünü',
    ],
    correctIndex: 1,
    explanation:
      'Gümrü Antlaşması’nda Ermenistan Sevr’i geçersiz sayarak TBMM’yi tanıyan ilk devlet olmuştur.',
  },
  {
    id: 'md-q2',
    stem: 'Güney Cephesi’nin Doğu ve Batı cephelerinden en temel farkı aşağıdakilerden hangisidir?',
    options: [
      'Düzenli ordu yerine yerel Kuvâ-yı Millîye birlikleriyle mücadele edilmesi',
      'Yalnızca İngiltere ile savaşılması',
      'Osmanlı’dan kalan 15. Kolordu’nun görev alması',
      'Savaşın Mudanya Ateşkesi ile sona ermesi',
    ],
    correctIndex: 0,
    explanation:
      'Güney Cephesi’nde Maraş, Urfa ve Antep halkı düzenli ordu olmadan Kuvâ-yı Millîye direnişiyle başarı sağlamıştır.',
  },
  {
    id: 'md-q3',
    stem: 'I. İnönü Zaferi’nin ardından gerçekleşen gelişmelerden hangisi “ulusal birlik ve bağımsızlık duygusunu pekiştiren kültürel adım” olarak öne çıkar?',
    options: [
      'Londra Konferansı’nın toplanması',
      'Moskova Antlaşması’nın imzalanması',
      'İstiklal Marşı’nın kabul edilmesi',
      'Afganistan Dostluk Antlaşması',
    ],
    correctIndex: 2,
    explanation:
      '12 Mart 1921’de kabul edilen İstiklal Marşı, millî birlik ve bağımsızlık heyecanını güçlendiren temel metindir.',
  },
  {
    id: 'md-q4',
    stem: 'Moskova Antlaşması ile Batum’un Gürcistan’a bırakılması aşağıdaki belgelerden hangisinden verilen ilk taviz olarak kabul edilir?',
    options: [
      'Amasya Genelgesi',
      'Misak-ı Millî',
      'Teşkilat-ı Esasiye',
      'Tekâlif-i Millîye Emirleri',
    ],
    correctIndex: 1,
    explanation:
      'Batum’un bırakılması, Misak-ı Millî sınırlarından verilen ilk tavizdir.',
  },
  {
    id: 'md-q5',
    stem: 'Mustafa Kemal’in Kütahya–Eskişehir Savaşları sürerken Ankara’da Maarif Kongresi’ni toplaması onun hangi yönünü açıkça gösterir?',
    options: [
      'Savaş döneminde dahi eğitime ve çağdaşlaşmaya büyük önem verdiğini',
      'Sadece askerî konularla ilgilendiğini',
      'Düzenli orduyu dağıtma kararı aldığını',
      'İstanbul Hükûmeti ile ittifak kurduğunu',
    ],
    correctIndex: 0,
    explanation:
      'En ağır savaş koşullarında öğretmenlerle buluşması, eğitim ve cehaletle mücadelenin cephe kadar önemli görüldüğünü gösterir.',
  },
  {
    id: 'md-q6',
    stem: 'Tekâlif-i Millîye Emirleri’nin yayımlanması ve halkın bu çağrıya büyük fedakârlıkla uyması aşağıdaki ilkelerden en çok hangisini yansıtır?',
    options: [
      'Manda ve himaye anlayışını',
      'Topyekûn mücadele ve millî dayanışmayı',
      'Bölgesel ayrılıkçılığı',
      'Saltanat sisteminin güçlenmesini',
    ],
    correctIndex: 1,
    explanation:
      'Ordu ile milletin tüm imkânlarını seferber etmesi topyekûn mücadele ve millî dayanışmanın somut örneğidir.',
  },
  {
    id: 'md-q7',
    stem: 'Sakarya Meydan Muharebesi’nin kazanılmasıyla 1683 II. Viyana Kuşatması’ndan beri süren geri çekiliş sona ermiştir. Bu bilgi aşağıdakilerden hangisinin doğrudan göstergesidir?',
    options: [
      'Türk ordusunun savunmadan taarruza geçiş eşiğine ulaştığının',
      'Lozan Barış Antlaşması’nın hemen imzalandığının',
      'Osmanlı Devleti’nin yeniden kurulduğunun',
      'Doğu Cephesi’nde savaşın yeni başladığının',
    ],
    correctIndex: 0,
    explanation:
      'Sakarya son savunma savaşıdır; bu zaferden sonra Türk ordusu Büyük Taarruz için hazırlıklara başlamıştır.',
  },
  {
    id: 'md-q8',
    stem: 'Lozan Barış Antlaşması’nda “kapitülasyonların kesin olarak kaldırılması” kararı yeni Türk devletinin öncelikle hangi alandaki tam bağımsızlığını güvence altına almıştır?',
    options: ['Askerî', 'Ekonomik', 'Coğrafi', 'Eğitim'],
    correctIndex: 1,
    explanation:
      'Kapitülasyonların kaldırılması ekonomik ve hukuki bağımsızlığın önündeki en büyük engeli ortadan kaldırmıştır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function MilliBirDestanPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: MilliBirDestanPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [frontTab, setFrontTab] = useState<FrontKey>('dogu');
  const [activeBattleId, setActiveBattleId] = useState(WESTERN_BATTLES[0].id);
  const [peaceTab, setPeaceTab] = useState<PeaceTab>('mudanya');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('ink-3');
  const activeFront = FRONTS_DATA[frontTab];
  const activeBattle =
    WESTERN_BATTLES.find((b) => b.id === activeBattleId) ?? WESTERN_BATTLES[0];
  const activePeace = PEACE_DATA[peaceTab];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MATCH_DRILL.filter(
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
          onNavigate({ name: 'subject-detail', slug: 'inkilap-tarihi', unitId: 'ink-3' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İnkılap Tarihi · 3. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>T.C. İnkılap Tarihi ve Atatürkçülük</span>
                <span aria-hidden="true">·</span>
                <span>3. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 45 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Millî Bir Destan: Ya İstiklal Ya Ölüm
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Doğu, Güney ve Batı cephelerinden Tekâlif-i Millîye seferberliğine,
                Sakarya ve Büyük Taarruz zaferlerinden Mudanya ve Lozan Barış
                Antlaşması’na uzanan kurtuluş destanını etkileşimli olarak incele.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                3 Cephe · 5 Batı Muharebesi · Mudanya ve Lozan · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('ink-3')}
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
                  Millî Bir Destan
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Sakarya · Büyük Taarruz · Lozan
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Gün doğumunda Sakarya vadisine bakan taş balkon, ahşap çalışma masası, pirinç pusula, gaz lambası, dürülü haritalar ve buğday başakları illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Three Fronts */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">01. Kurtuluş Cepheleri</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Doğu, Güney ve Batı Cepheleri
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['dogu', 'guney', 'bati'] as const).map((key) => {
            const active = frontTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFrontTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {FRONTS_DATA[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{activeFront.subtitle}</p>

          <div
            className={`mt-5 grid grid-cols-1 gap-4 ${
              activeFront.cards.length === 4 ? 'sm:grid-cols-2' : 'md:grid-cols-3'
            }`}
          >
            {activeFront.cards.map((card, i) => (
              <div
                key={card.title}
                className="flex flex-col border-t border-slate-200 pt-4 dark:border-slate-800"
              >
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {String(i + 1).padStart(2, '0')} · {card.meta}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-amber-950 sm:text-sm dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
            <strong className="font-semibold text-amber-900 dark:text-amber-200">Sınav İpucu:</strong>{' '}
            {activeFront.tip}
          </div>
        </div>
      </section>

      {/* Section 2: Western Front Interactive Timeline */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">02. 1921–1922 Zaman Çizelgesi</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Batı Cephesi Muharebeleri ve Diplomasi
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {WESTERN_BATTLES.map((battle, index) => {
              const selected = battle.id === activeBattle.id;
              return (
                <button
                  key={battle.id}
                  type="button"
                  onClick={() => setActiveBattleId(battle.id)}
                  className={`flex w-full items-start gap-3 px-5 py-4 text-left transition-colors ${
                    selected ? 'bg-amber-50/70' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-[#B45309] tabular-nums">
                      {battle.date}
                    </p>
                    <p
                      className={`mt-0.5 text-sm font-semibold ${
                        selected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {battle.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{battle.result}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-medium text-[#B45309] tabular-nums">
                  {activeBattle.date}
                </span>
                <span>{activeBattle.phase}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeBattle.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {activeBattle.summary}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Temel Sonuçlar ve Gelişmeler
                </p>
                <ol className="mt-3 space-y-2.5">
                  {activeBattle.outcomes.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">Not:</strong>{' '}
              {activeBattle.note}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Mudanya, Lausanne & Mobilization */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">03. Barış ve Dayanışma</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Mudanya, Lozan ve Topyekûn Seferberlik
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['mudanya', 'lozan', 'seferberlik'] as const).map((key) => {
            const active = peaceTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPeaceTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {PEACE_DATA[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activePeace.label}
            </h3>
            <span className="font-mono text-xs font-medium text-[#B45309] tabular-nums">
              {activePeace.date}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {activePeace.desc}
          </p>

          <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {activePeace.rows.map((row) => (
              <div
                key={row.topic}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="text-sm font-semibold text-slate-900 sm:col-span-4 dark:text-slate-100">
                  {row.topic}
                </dt>
                <dd className="text-sm leading-relaxed text-slate-600 sm:col-span-8 dark:text-slate-400">
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-amber-950 sm:text-sm dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
            <strong className="font-semibold text-amber-900 dark:text-amber-200">Özet Değerlendirme:</strong>{' '}
            {activePeace.summary}
          </div>
        </div>
      </section>

      {/* Section 4: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#B45309]">04. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Savaş ve Antlaşma Eşleştirme
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {drillAnswered}/{MATCH_DRILL.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong>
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
          {MATCH_DRILL.map((item, idx) => {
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
                    {String(idx + 1).padStart(2, '0')} / {String(MATCH_DRILL.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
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
                        className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </div>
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
          onClick={() => onNavigate({ name: 'national-awakening' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          2. Ünite: Millî Uyanış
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
            onClick={() => onNavigate({ name: 'ataturkism' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            4. Ünite: Atatürkçülük
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
