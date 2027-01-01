import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TextBuildingPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'olusturma' | 'tamamlama' | 'test';

interface OrderingExercise {
  id: number;
  title: string;
  tag: string;
  sentences: { key: string; text: string }[];
  correctOrder: string[];
  explanation: string;
}

interface CompletionExercise {
  id: number;
  positionLabel: 'Giriş (Baş)' | 'Gelişme (Orta)' | 'Sonuç (Son)';
  beforeText: string;
  afterText: string;
  options: { label: string; text: string; correct: boolean; note: string }[];
}

interface QuizItem {
  id: number;
  tag: string;
  stem: string;
  passage: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const ORDERING_EXERCISES: OrderingExercise[] = [
  {
    id: 1,
    title: 'Sabah Okuma Alışkanlığı',
    tag: 'Bilgilendirici · 4 Cümle',
    sentences: [
      { key: 'I', text: 'Bu alışkanlık, gün boyu dikkati toplamayı ve kelime dağarcığını zenginleştirmeyi sağlar.' },
      { key: 'II', text: 'Güne yalnızca on dakikalık sakin bir okuma ile başlamak zihni tazeler.' },
      { key: 'III', text: 'Böylece öğrenci hem derslerde daha odaklı olur hem de okuduğunu daha hızlı anlar.' },
      { key: 'IV', text: 'Ekran yerine bir kitap sayfasıyla uyanmak stres düzeyini de belirgin şekilde azaltır.' },
    ],
    correctOrder: ['II', 'I', 'IV', 'III'],
    explanation:
      'II cümlesi bağlaçsız genel giriştir. “Bu alışkanlık” ifadesiyle I doğrudan II’ye bağlanır. IV ek bir yarar sunar (“stres düzeyini de”). III ise “Böylece” diyerek sonucu toplar.',
  },
  {
    id: 2,
    title: 'Eski Çınar Ağacı',
    tag: 'Olay Metni · 4 Cümle',
    sentences: [
      { key: 'I', text: 'Sonunda mahalleli birleşerek bu asırlık ağacı koruma altına almaya karar verdi.' },
      { key: 'II', text: 'Meydanın ortasındaki yaşlı çınar, yıllardır yazın gölgesiyle herkesi ağırlıyordu.' },
      { key: 'III', text: 'Fakat fırtınalı bir gecede en kalın dalı kırılınca herkes çok üzüldü.' },
      { key: 'IV', text: 'Ertesi sabah çocuklar kırılan dalın çevresinde toplanıp çözüm aramaya başladı.' },
    ],
    correctOrder: ['II', 'III', 'IV', 'I'],
    explanation:
      'Olay akışı tanıtım cümlesiyle (II) başlar. “Fakat” ile kırılma olayı gelir (III). “Ertesi sabah” zaman bağlacıyla IV onu izler. “Sonunda” ifadesiyle I düğümü çözer.',
  },
  {
    id: 3,
    title: 'Kâğıdın Yolculuğu',
    tag: 'Süreç Sıralama · 4 Cümle',
    sentences: [
      { key: 'I', text: 'Ardından bu hamur ince tabakalar hâlinde preslenip kurutularak bobinlere sarılır.' },
      { key: 'II', text: 'Geri dönüşüm kutularına atılan atık kâğıtlar önce türlerine göre ayrıştırılır.' },
      { key: 'III', text: 'Ayrıştırılan kâğıtlar su ve özel karışımlarla karıştırılarak hamur hâline getirilir.' },
      { key: 'IV', text: 'Elde edilen temiz kâğıt ruloları yeniden defter ve kitap üretiminde kullanılır.' },
    ],
    correctOrder: ['II', 'III', 'I', 'IV'],
    explanation:
      '“Önce” sözcüğü II’yi başa taşır. “Ayrıştırılan kâğıtlar” ifadesi III’ü II’ye bağlar. “Ardından bu hamur” I’i III’e, “Elde edilen temiz kâğıt” ise IV’ü I’e bağlar.',
  },
  {
    id: 4,
    title: 'Zamanı Yönetmek',
    tag: 'Düşünce Metni · 4 Cümle',
    sentences: [
      { key: 'I', text: 'Oysa küçük ve ulaşılabilir hedefler koymak çalışma düzenini kalıcı kılar.' },
      { key: 'II', text: 'Pek çok öğrenci sınav öncesinde gerçekçi olmayan ağır programlar hazırlar.' },
      { key: 'III', text: 'Kısacası başarı, çok saat çalışmaktan değil doğru planlama yapmaktan geçer.' },
      { key: 'IV', text: 'Bu tür katı programlar birkaç gün içinde yorgunluk ve motivasyon kaybı yaratır.' },
    ],
    correctOrder: ['II', 'IV', 'I', 'III'],
    explanation:
      'II sorunu ortaya koyar. “Bu tür katı programlar” IV’ü II’ye bağlar. “Oysa” düşüncenin yönünü değiştirerek çözümü sunar (I). “Kısacası” ile III sonuç cümlesi olur.',
  },
  {
    id: 5,
    title: 'Ses Kirliliğine Dikkat',
    tag: 'Açıklayıcı · 5 Cümle',
    sentences: [
      { key: 'I', text: 'Örneğin korna sesleri ve yüksek sesli makineler uyku kalitesini bozar.' },
      { key: 'II', text: 'Şehir yaşamının en az fark edilen sorunlarından biri ses kirliliğidir.' },
      { key: 'III', text: 'Bu nedenle sessiz saatler ve yeşil alanlar kent sağlığı için büyük önem taşır.' },
      { key: 'IV', text: 'Çoğu insan onu yalnızca geçici bir rahatsızlık olarak görse de etkileri kalıcıdır.' },
      { key: 'V', text: 'Hatta uzun süreli gürültüye maruz kalmak öğrenme hızını bile düşürebilir.' },
    ],
    correctOrder: ['II', 'IV', 'I', 'V', 'III'],
    explanation:
      'II genel giriştir. IV (“onu”) ses kirliliğine gönderme yapar. I örnek verir, V (“Hatta”) örneği pekiştirir. III (“Bu nedenle”) sonuç ve öneri cümlesidir.',
  },
];

const COMPLETION_EXERCISES: CompletionExercise[] = [
  {
    id: 1,
    positionLabel: 'Giriş (Baş)',
    beforeText: '',
    afterText:
      'Çünkü doğada yürümek hem bedeni dinlendirir hem de zihindeki karmaşayı sadeleştirir. Haftada iki kez parkta veya korulukta vakit geçirmek bile yaratıcılığı belirgin biçimde artırır.',
    options: [
      {
        label: 'A',
        text: 'Yoğun okul temposu herkesi bazen yorabilir.',
        correct: false,
        note: 'Sonraki cümle “Çünkü doğada yürümek…” diyerek doğaya çıkmanın nedenini açıklıyor; A bu bağlantıyı kurmaz.',
      },
      {
        label: 'B',
        text: 'Zihnini tazelemek isteyenler için en etkili yollardan biri açık havaya çıkmaktır.',
        correct: true,
        note: 'Doğru! Sonraki “Çünkü doğada yürümek…” cümlesine birebir gerekçe köprüsü kurar.',
      },
      {
        label: 'C',
        text: 'Kış aylarında yağışlar nedeniyle evde kalmak zorunda kalıyoruz.',
        correct: false,
        note: 'Konu evde kalmak değil, açık havanın zihne olumlu etkisidir.',
      },
      {
        label: 'D',
        text: 'Spor salonları düzenli antrenman için oldukça elverişlidir.',
        correct: false,
        note: 'Sonraki cümle doğadan söz ettiği için spor salonu yargısı kopuk kalır.',
      },
    ],
  },
  {
    id: 2,
    positionLabel: 'Gelişme (Orta)',
    beforeText:
      'Çocuklar okudukları masallarda sadece eğlenmezler; aynı zamanda empati kurmayı ve farklı bakış açılarını anlamayı da öğrenirler.',
    afterText:
      'Örneğin bir kahramanın hatasından ders çıkarmak, gerçek yaşamda benzer bir durumla karşılaştığında doğru karar vermesini kolaylaştırır.',
    options: [
      {
        label: 'A',
        text: 'Kısacası masallar yalnızca küçük yaşlara hitap eden kısa öykülerdir.',
        correct: false,
        note: 'Önceki cümleyle çelişir ve “Örneğin” ile verilen örneği desteklemez.',
      },
      {
        label: 'B',
        text: 'Ancak bazı masal kitaplarının baskı kalitesi yeterince iyi değildir.',
        correct: false,
        note: 'Baskı kalitesi, kahramanın hatasından ders çıkarma örneğine bağlanmaz.',
      },
      {
        label: 'C',
        text: 'Üstelik olayları karakterlerin gözünden takip etmek problem çözme becerilerini de geliştirir.',
        correct: true,
        note: 'Doğru! Hem önceki olumlu yargıyı “Üstelik” ile sürdürür hem de sonraki “hata → doğru karar” örneğine zemin hazırlar.',
      },
      {
        label: 'D',
        text: 'Bu yüzden kütüphanelerde yeni raflara ihtiyaç duyulmaktadır.',
        correct: false,
        note: 'Konuyu birdenbire kütüphane raflarına kaydırır; metin akışını bozar.',
      },
    ],
  },
  {
    id: 3,
    positionLabel: 'Sonuç (Son)',
    beforeText:
      'İyi bir dinleyici olmak sadece sessiz kalıp karşındakini beklemek değildir. Konuşanın sözünü kesmemek, göz teması kurmak ve önemli ayrıntıları fark etmek de bu becerinin bir parçasıdır. Empatik yaklaşım iletişimi güçlendirir ve yanlış anlaşılmaları önler.',
    afterText: '',
    options: [
      {
        label: 'A',
        text: 'Ancak konuşma hızımız zaman zaman dinleyiciyi yorabilir.',
        correct: false,
        note: 'Sonuç cümlesi paragrafı toparlar; yeni bir yan konuya geçmez.',
      },
      {
        label: 'B',
        text: 'Bazı derslerde not tutmak sınav başarısını artırır.',
        correct: false,
        note: 'Paragrafın ana odağı iletişimde iyi dinleyici olmaktır.',
      },
      {
        label: 'C',
        text: 'Kısacası etkili dinleme, sağlıklı bir iletişimin en sağlam temelidir.',
        correct: true,
        note: 'Doğru! “Kısacası” bağlacıyla tüm paragrafın ana düşüncesini tek yargıda toplar.',
      },
      {
        label: 'D',
        text: 'Örneğin geçen hafta arkadaşımla uzun süre telefonlaştık.',
        correct: false,
        note: 'Örnek cümlesi gelişme bölümüne aittir; sonuç yargısı yerine geçmez.',
      },
    ],
  },
  {
    id: 4,
    positionLabel: 'Gelişme (Orta)',
    beforeText:
      'Bilimsel araştırmalar, hata yapmanın öğrenme sürecinde doğal ve gerekli bir aşama olduğunu gösteriyor. Pek çok öğrenci yanlış yapmaktan korktuğu için soru sormaktan çekiniyor.',
    afterText:
      'Bu bakış açısıyla hareket eden öğrenciler zamanla eksiklerini daha hızlı kapatıyor ve özgüven kazanıyor.',
    options: [
      {
        label: 'A',
        text: 'Oysa her yanlış, henüz tam oturmamış bir konuyu fark etmemizi sağlayan değerli bir ipucudur.',
        correct: true,
        note: 'Doğru! “Oysa” düşüncenin yönünü korkudan fırsata çevirir; sonraki “Bu bakış açısıyla” doğrudan buna gönderme yapar.',
      },
      {
        label: 'B',
        text: 'Bunun sonucunda sınıftaki herkes tamamen aynı notu alır.',
        correct: false,
        note: 'Anlamca mantıksız ve “Bu bakış açısıyla” ifadesine bağlanmıyor.',
      },
      {
        label: 'C',
        text: 'Sınav takvimleri ise genellikle dönem başında duyurulur.',
        correct: false,
        note: 'Konu dışı bir bilgi ekleyerek düşünce zincirini kırar.',
      },
      {
        label: 'D',
        text: 'Yani öğrencilerin ders çalışmayı tamamen bırakması gerekir.',
        correct: false,
        note: 'Metnin olumlu amacına tamamen ters bir sonuçtur.',
      },
    ],
  },
  {
    id: 5,
    positionLabel: 'Giriş (Baş)',
    beforeText: '',
    afterText:
      'Eski çağlarda insanlar yönlerini yıldızlara ve Güneş’in konumuna bakarak belirliyordu. Pusulanın icadı ise deniz yolculuklarını çok daha güvenli hâle getirdi.',
    options: [
      {
        label: 'A',
        text: 'Haritalar yalnızca coğrafya derslerinde kullanılan araçlardır.',
        correct: false,
        note: 'Hatalı bir genelleme olup metnin tarihî yön bulma akışına uymaz.',
      },
      {
        label: 'B',
        text: 'İnsanlık tarihi boyunca yön bulma ihtiyacı farklı yöntemlerin gelişmesine yol açmıştır.',
        correct: true,
        note: 'Doğru! Hem yıldız/Güneş gözlemini hem de pusulanın icadını kapsayan güçlü bir giriş cümlesidir.',
      },
      {
        label: 'C',
        text: 'Oysa modern uydular birkaç metre yanılmayla konum bildirir.',
        correct: false,
        note: 'Bağlaçla (“Oysa”) başlayan cümle bir paragrafın ilk cümlesi olamaz.',
      },
      {
        label: 'D',
        text: 'Astronomi bilimi son yüzyılda önemli keşifler yaptı.',
        correct: false,
        note: 'Metnin asıl ekseni “yön bulma araçlarının gelişimi”dir.',
      },
    ],
  },
  {
    id: 6,
    positionLabel: 'Sonuç (Son)',
    beforeText:
      'Atık pilleri normal çöpe atmak yerine toplama kutularına bırakmak toprağı ve suyu ağır metallerden korur. Plastik ve kâğıtları ayrı biriktirmek de ham madde tüketimini azaltır. Evde atacağımız bu küçük adımlar doğaya büyük nefes aldırır.',
    afterText: '',
    options: [
      {
        label: 'A',
        text: 'Ne yazık ki piller oyuncaklarda sıkça kullanılmaktadır.',
        correct: false,
        note: 'Konuyu geri götürür ve çağrı/sonuç etkisi taşımaz.',
      },
      {
        label: 'B',
        text: 'Bu yüzden herkes kendi çevresinde dönüşüm bilincini bir yaşam alışkanlığına dönüştürmelidir.',
        correct: true,
        note: 'Doğru! Önceki tüm örnek ve yargıları anlamlı bir sonuç ve öneriye bağlar.',
      },
      {
        label: 'C',
        text: 'Ama bazı şehirlerde park alanlarının sayısı hızla artıyor.',
        correct: false,
        note: 'Metinle ilgisi olmayan yeni bir konuya sıçrama yapar.',
      },
      {
        label: 'D',
        text: 'Örneğin cam şişelerin erime sıcaklığı oldukça yüksektir.',
        correct: false,
        note: 'Paragrafı özetlemek yerine teknik bir ayrıntı verir.',
      },
    ],
  },
];

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    tag: 'Metin Oluşturma',
    stem: 'Numaralanmış cümlelerle anlamlı bir metin oluşturulduğunda hangisi baştan ikinci olur?',
    passage:
      'I. Bu nedenle her akşam çantayı önceden hazırlamak sabah telaşını azaltır.\nII. Plansız bir sabah, günün geri kalanında da verimi düşürür.\nIII. Böylece öğrenci okula hem daha sakin hem de daha hazır gelir.\nIV. Çünkü kayıp bir defteri veya kalemi aramak gereksiz stres yaratır.',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 3,
    explanation:
      'Doğru sıralama: II → IV (“Çünkü…”) → I (“Bu nedenle…”) → III (“Böylece…”). Baştan ikinci cümle IV’tür.',
  },
  {
    id: 2,
    tag: 'Metin Tamamlama · Baş',
    stem: 'Boş bırakılan yere anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
    passage:
      '………. Çünkü kelimelerin yalnızca sözlük anlamını bilmek yeterli değildir; onları cümle içinde doğru yerde kullanmak gerekir. Bu da ancak bol örnek okuyarak ve yazarak kazanılır.',
    options: [
      'Sözcük dağarcığını etkili kullanmak düzenli pratik gerektirir.',
      'Kütüphanelerde pek çok sözlük türü bulunur.',
      'Ancak yabancı dillerden alınan sözcükler hızla çoğalıyor.',
      'Oysa bazı deyimler günlük dilde sık kullanılmaz.',
    ],
    correctIndex: 0,
    explanation:
      'Bağlaçsız giriş cümlesi olmalıdır ve sonraki “Çünkü kelimelerin…” açıklamasıyla doğrudan örtüşmelidir.',
  },
  {
    id: 3,
    tag: 'Akışı Bozan Cümle',
    stem: 'Aşağıdaki parçada numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
    passage:
      '(I) Düzenli uyku, hafızayı güçlendiren en önemli etkenlerden biridir. (II) Gün içinde öğrenilen bilgiler özellikle gece uykusu sırasında kalıcı hâle gelir. (III) Bazı defterler kareli, bazıları çizgili olarak üretilir. (IV) Bu yüzden sınav öncesinde sabahlamak yerine yeterince uyumak daha verimlidir.',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'I, II ve IV uykunun hafıza ve öğrenme üzerindeki etkisini anlatır; III ise defter türlerinden söz ederek akışı bozar.',
  },
  {
    id: 4,
    tag: 'Metin Tamamlama · Orta',
    stem: 'Bu parçada boş bırakılan yere aşağıdakilerden hangisi getirilirse anlam bütünlüğü sağlanır?',
    passage:
      'Teknoloji günlük işlerimizi büyük ölçüde kolaylaştırdı. ………. Bu nedenle ekran süresini dengelemek ve gerçek dünyadaki iletişimi korumak çok önemlidir.',
    options: [
      'İlk bilgisayarlar neredeyse bir oda büyüklüğündeydi.',
      'Ancak bilinçsiz kullanım dikkat dağınıklığına ve hareketsizliğe yol açabiliyor.',
      'Kısacası tüm okullar akıllı tahtalara geçiş yaptı.',
      'Ayrıca yeni uygulamalar her ay güncelleniyor.',
    ],
    correctIndex: 1,
    explanation:
      'Önce olumlu durum veriliyor, sonra “Bu nedenle ekran süresini dengelemek…” uyarısı geliyor. Arada zıt/olumsuz etkiyi bildiren köprü (B) gerekir.',
  },
  {
    id: 5,
    tag: 'İkiye Bölme',
    stem: 'Bu metin iki paragrafa ayrılmak istense ikinci paragraf hangi cümleyle başlar?',
    passage:
      '(I) Kış sporları soğuk bölgelerde oldukça yaygın olarak yapılır. (II) Kayak ve buz pateni, denge ile dayanıklılık gerektiren başlıca dallardır. (III) Ancak yaz aylarında yüzme ve yelken sporları daha fazla ilgi görür. (IV) Deniz kenarındaki şehirlerde su sporlarına katılan gençlerin sayısı her yıl artar.',
    options: ['II', 'III', 'IV', 'Ayrılamaz'],
    correctIndex: 1,
    explanation:
      'I ve II kış sporlarını, III ve IV ise yaz/su sporlarını ele alır. Konu geçişi III. cümlede başlar.',
  },
  {
    id: 6,
    tag: 'Yer Değiştirme',
    stem: 'Numaralanmış cümlelerin anlamlı bir bütün oluşturması için hangi ikisi yer değiştirmelidir?',
    passage:
      '(I) Güneş doğmadan yola çıkan ekip zirveye doğru tırmanmaya başladı. (II) Sonunda kamp alanına sağ salim ulaşıp çadırlarını kurdular. (III) Öğlene doğru hava birden kapatınca kısa bir mola verdiler. (IV) Yağmur dinince tempolarını artırıp kalan yolu tamamladılar.',
    options: ['I ve II', 'II ve IV', 'II ve III', 'III ve IV'],
    correctIndex: 1,
    explanation:
      'Kronolojik sıraya göre: yola çıkma (I) → öğlene doğru mola (III) → yağmur dinince devam (IV) → sonunda kamp (II). Yani II ve IV yer değiştirmelidir.',
  },
  {
    id: 7,
    tag: 'Metin Tamamlama · Son',
    stem: 'Parçanın sonuna düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
    passage:
      'Bir yazarın dili ne kadar sade ve açıksa okuyucu metne o kadar kolay bağlanır. Gereksiz süslü ifadeler cümlenin anlaşılmasını zorlaştırır ve anlatılmak istenen düşünceyi gölgeler.',
    options: [
      'Örneğin geçen yüzyılda pek çok dergi yayımlanmıştır.',
      'Bu yüzden yalınlık, güçlü bir anlatımın en belirgin ölçütüdür.',
      'Fakat kitap kapaklarının tasarımı da satışları etkiler.',
      'Önce karakterlerin fiziksel özellikleri tanıtılmalıdır.',
    ],
    correctIndex: 1,
    explanation:
      'Önceki iki cümlenin ana fikrini “Bu yüzden yalınlık…” şeklinde özetleyen en uygun sonuç yargısı B’dir.',
  },
  {
    id: 8,
    tag: 'Metin Oluşturma',
    stem: 'Numaralanmış cümlelerle anlamlı bir paragraf oluşturulduğunda son cümle hangisi olur?',
    passage:
      'I. Özellikle görsel hafızası güçlü olanlar renkli şemalarla daha hızlı öğrenir.\nII. Özetle kendi öğrenme tarzını keşfeden öğrenci daha az çabayla daha kalıcı başarı elde eder.\nIII. Her öğrencinin bilgiyi kalıcı hâle getirme yöntemi birbirinden farklıdır.\nIV. Bazıları ise konuyu yüksek sesle tekrar ederek daha iyi kavrar.',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 1,
    explanation:
      'III genel giriştir, I ve IV farklı öğrenme tarzlarını sıralar, “Özetle” ile başlayan II ise son cümledir.',
  },
];

const GUIDE_PILLARS = [
  {
    step: '01',
    title: 'Giriş Cümlesini Bul',
    desc: 'Paragrafın ilk cümlesi genel bir yargı taşır. “Bu nedenle, oysa, çünkü, ayrıca, kısacası” gibi bağlayıcı ifadelerle başlamaz.',
  },
  {
    step: '02',
    title: 'Anahtar Kelime Zincirini İzle',
    desc: 'Bir cümlede tanıtılan kavram, hemen ardından “bu durum, söz konusu, oysa, örneğin” gibi köprülerle sonraki cümleye aktarılır.',
  },
  {
    step: '03',
    title: 'Boşluğun Yerine Göre Düşün',
    desc: 'Boşluk baştaysa sonrakine, ortadaysa hem önceki hem sonrakine, sondaysa tüm paragrafı toplayan ana düşünceye uygun olmalıdır.',
  },
  {
    step: '04',
    title: 'Tamamını Tek Parça Oku',
    desc: 'Sıralama ya da tamamlama yaptıktan sonra metni baştan sona oku; anlam kopukluğu veya zaman çelişkisi varsa hemen fark edersin.',
  },
];

export default function TextBuildingPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TextBuildingPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');

  // Tab 2: Ordering Workshop
  const [orderIdx, setOrderIdx] = useState(0);
  const [pickedKeys, setPickedKeys] = useState<string[]>([]);
  const [orderChecked, setOrderChecked] = useState(false);

  // Tab 3: Completion Lab
  const [compIdx, setCompIdx] = useState(0);
  const [compChoice, setCompChoice] = useState<string | null>(null);

  // Tab 4: Mini Test
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-3');
  const currentOrder = ORDERING_EXERCISES[orderIdx];
  const currentComp = COMPLETION_EXERCISES[compIdx];

  const isOrderCorrect = useMemo(() => {
    if (pickedKeys.length !== currentOrder.correctOrder.length) return false;
    return currentOrder.correctOrder.every((k, i) => pickedKeys[i] === k);
  }, [pickedKeys, currentOrder]);

  const quizScore = useMemo(() => {
    return QUIZ_ITEMS.reduce(
      (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
  }, [quizAnswers]);

  const handleSelectOrderExercise = (nextIdx: number) => {
    setOrderIdx(nextIdx);
    setPickedKeys([]);
    setOrderChecked(false);
  };

  const handlePickSentence = (key: string) => {
    if (pickedKeys.includes(key)) {
      setPickedKeys((prev) => prev.filter((k) => k !== key));
    } else {
      setPickedKeys((prev) => [...prev, key]);
    }
    setOrderChecked(false);
  };

  const handleMoveKey = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= pickedKeys.length) return;
    setPickedKeys((prev) => {
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
    setOrderChecked(false);
  };

  const selectedCompOption = currentComp.options.find(
    (opt) => opt.label === compChoice
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb & Header */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-3' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 3. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 3. Ünite · Paragraf ve Metinde Anlam
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Metin Oluşturma ve Metin Tamamlama
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Karışık cümlelerden tutarlı paragraf kurmayı, giriş–gelişme–sonuç
            boşluklarını doğru tamamlamayı ve akışı bozan ifadeleri ayırt etmeyi
            uygulamalı olarak çalış.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              3. Ünite Tamamlandı
            </>
          ) : (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Üniteyi Tamamlandı İşaretle
            </>
          )}
        </button>
      </div>

      {/* Studio Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma bölümleri"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            { id: 'rehber', label: 'Konu Rehberi', icon: BookOpen },
            { id: 'olusturma', label: 'Metin Oluşturma (5)', icon: Sparkles },
            { id: 'tamamlama', label: 'Metin Tamamlama (6)', icon: ArrowRight },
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
                  : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Rehberi */}
      {activeTab === 'rehber' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {GUIDE_PILLARS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-xs font-bold text-[#BE123C] dark:text-rose-400">
                  {item.step}
                </span>
                <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Paragrafın 3 Bölümü ve Görevleri
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-lg border border-rose-100 bg-rose-50/50 p-4 dark:border-rose-900/40 dark:bg-rose-950/20">
                  <p className="font-bold text-[#BE123C] dark:text-rose-400">
                    1. Giriş Bölümü
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    Konuyu genel bir cümleyle tanıtır. Kendinden önceki bir
                    yargıya gönderme yapmaz; bağlaçla başlamaz.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    2. Gelişme Bölümü
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    Giriş yargısını örnekler, karşılaştırmalar, neden–sonuç ve
                    tanımlamalarla açıklar ve genişletir.
                  </p>
                </div>
                <div className="rounded-lg border border-amber-100 bg-amber-50/50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
                  <p className="font-bold text-amber-800 dark:text-amber-400">
                    3. Sonuç Bölümü
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    “Kısacası, özetle, sonuç olarak, bu nedenle” gibi ifadelerle
                    ana düşünceyi tek yargıda toparlar.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                LGS’de En Sık Çıkan 4 Tuzak
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <li className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Bağlaçla başlayan cümleyi başa koymak:
                  </strong>{' '}
                  “Ancak, çünkü, bu yüzden, üstelik” gibi ifadeler ilk cümlede
                  yer almaz.
                </li>
                <li className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Tek tarafa bakarak boşluk doldurmak:
                  </strong>{' '}
                  Orta boşluklarda sadece önceki cümleye değil, mutlaka
                  sonraki cümleye de uyum kontrolü yap.
                </li>
                <li className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Konu değişimini kaçırmak:
                  </strong>{' '}
                  Aynı sözcüğü içerse bile farklı bir alt konuya geçen cümle
                  akışı bozar ya da ikinci paragrafı başlatır.
                </li>
                <li className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Kronolojiyi ters kurmak:
                  </strong>{' '}
                  Olay ve süreç paragraflarında “önce → sonra → ardından →
                  sonunda” zincirini kontrol et.
                </li>
              </ul>
            </section>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('olusturma')}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#BE123C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9F1239]"
            >
              Metin Oluşturma Atölyesine Geç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tamamlama')}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Metin Tamamlama Laboratuvarı
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Metin Oluşturma Atölyesi */}
      {activeTab === 'olusturma' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {ORDERING_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectOrderExercise(idx)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === orderIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {ex.id}. {ex.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Pool */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-[#BE123C] dark:text-rose-400">
                {currentOrder.tag}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Karışık Cümleler (Sırayla Tıkla)
              </h2>
              <div className="mt-4 space-y-2.5">
                {currentOrder.sentences.map((s) => {
                  const pos = pickedKeys.indexOf(s.key);
                  const chosen = pos !== -1;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => handlePickSentence(s.key)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left text-sm leading-relaxed transition-colors ${
                        chosen
                          ? 'border-rose-300 bg-rose-50/70 text-slate-900 dark:border-rose-800 dark:bg-rose-950/30 dark:text-slate-100'
                          : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                          chosen
                            ? 'bg-[#BE123C] text-white'
                            : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {chosen ? pos + 1 : s.key}
                      </span>
                      <span>
                        <strong className="mr-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {s.key}.
                        </strong>
                        {s.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Assembled Output */}
            <section className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Oluşturduğun Metin
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setPickedKeys([]);
                    setOrderChecked(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-2">
                {pickedKeys.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    Sol taraftaki cümlelere doğru sırayla tıklayarak paragrafını
                    oluştur.
                  </p>
                ) : (
                  pickedKeys.map((key, idx) => {
                    const item = currentOrder.sentences.find((s) => s.key === key)!;
                    const rightHere =
                      orderChecked && currentOrder.correctOrder[idx] === key;
                    const wrongHere =
                      orderChecked && currentOrder.correctOrder[idx] !== key;
                    return (
                      <div
                        key={key}
                        className={`flex items-start justify-between gap-2 rounded-lg border p-3 text-sm ${
                          rightHere
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                            : wrongHere
                              ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/30'
                              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50'
                        }`}
                      >
                        <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                          <strong className="mr-1.5 font-mono text-xs text-[#BE123C] dark:text-rose-400">
                            {idx + 1}. ({key})
                          </strong>
                          {item.text}
                        </p>
                        <div className="flex shrink-0 flex-col gap-0.5">
                          <button
                            type="button"
                            onClick={() => handleMoveKey(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Yukarı taşı"
                            className="rounded p-0.5 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-slate-700"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveKey(idx, 1)}
                            disabled={idx === pickedKeys.length - 1}
                            aria-label="Aşağı taşı"
                            className="rounded p-0.5 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-slate-700"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={pickedKeys.length !== currentOrder.sentences.length}
                  onClick={() => setOrderChecked(true)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#BE123C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] disabled:opacity-40"
                >
                  Sıralamayı Kontrol Et
                </button>
                {orderIdx < ORDERING_EXERCISES.length - 1 && (
                  <button
                    type="button"
                    onClick={() => handleSelectOrderExercise(orderIdx + 1)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Sonraki Paragraf
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {orderChecked && (
                <div
                  className={`mt-4 rounded-lg border p-3.5 text-xs leading-relaxed ${
                    isOrderCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  <p className="font-bold">
                    {isOrderCorrect
                      ? 'Harika! Doğru sıralamayı kurdun.'
                      : `Doğru sıra: ${currentOrder.correctOrder.join(' → ')}`}
                  </p>
                  <p className="mt-1">{currentOrder.explanation}</p>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* TAB 3: Metin Tamamlama Laboratuvarı */}
      {activeTab === 'tamamlama' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {COMPLETION_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setCompIdx(idx);
                  setCompChoice(null);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === compIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {ex.id}. {ex.positionLabel}
              </button>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
              Boşluk Konumu: {currentComp.positionLabel}
            </p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-[#F9F8F6] p-5 text-[15px] leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
              {currentComp.beforeText && <span>{currentComp.beforeText} </span>}
              <span
                className={`rounded-md px-2 py-0.5 font-medium ${
                  selectedCompOption
                    ? selectedCompOption.correct
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                      : 'bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-red-200'
                    : 'border border-dashed border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                }`}
              >
                {selectedCompOption ? selectedCompOption.text : ' ……… [Uygun cümleyi seç] ……… '}
              </span>
              {currentComp.afterText && <span> {currentComp.afterText}</span>}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {currentComp.options.map((opt) => {
                const picked = compChoice === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setCompChoice(opt.label)}
                    className={`flex items-start gap-3 rounded-lg border p-4 text-left text-sm leading-relaxed transition-colors ${
                      picked
                        ? opt.correct
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                          : 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 font-mono text-xs font-bold dark:border-slate-600">
                      {opt.label}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {selectedCompOption && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-lg border p-3.5 text-xs leading-relaxed ${
                  selectedCompOption.correct
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200'
                }`}
              >
                {selectedCompOption.correct ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <p>{selectedCompOption.note}</p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Cevaplanan:{' '}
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
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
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
                    Soru {q.id} · {q.tag}
                  </p>
                  <p className="mt-2 whitespace-pre-line rounded-lg bg-[#F9F8F6] p-3.5 text-sm leading-relaxed text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                    {q.passage}
                  </p>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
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
                          className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${
                            showRight
                              ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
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
