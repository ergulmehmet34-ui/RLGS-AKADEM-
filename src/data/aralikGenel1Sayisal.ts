import { QuizQuestion } from '../types/lgs';

/**
 * 8. Sınıf LGS Hazırlık — Genel Deneme 1 (10 Aralık'a Kadar İşlenen Konular)
 * Sayısal Bölüm (40 Soru: 20 Matematik + 20 Fen Bilimleri)
 *
 * Not: Orijinal PDF'teki Matematik Soru 6'da sarı kartların dördü de irrasyonel olduğu için
 * (√12, π, √1000, √2,5 → toplam 20, şıklarda yok) çevrimiçi çözümde √2,5 yerine √2,25
 * kullanılarak doğru seçenek D (17) ile tutarlı hâle getirilmiştir.
 */
export const ARALIK_GENEL_1_SAYISAL: QuizQuestion[] = [
  // ===================== MATEMATİK (20 Soru) =====================
  {
    id: 'ag1-mat-1',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Dijital bir kasanın dört haneli şifresi iki parçadan oluşmaktadır. Şifre belirlenirken şu kurallar uygulanmıştır: 1. parça × 2. parça = 1800 ve 1. parça küçük, 2. parça büyük sayıdır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-01.png',
      alt: 'Dijital kasa tuş takımı ve şifre kuralları',
    },
    stem: 'İki parçadaki sayılar iki basamaklı ve aralarında asal olduğuna göre kasanın şifresi kaçtır?',
    options: ['2572', '3060', '3650', '4045'],
    correctIndex: 0,
    explanation:
      '1800 = 2³ · 3² · 5² = 8 · 9 · 25’tir. İki basamaklı ve aralarında asal tek çarpan çifti 25 ve 72’dir (EBOB(25, 72) = 1). Küçük olan başa yazıldığı için şifre 2572’dir.',
  },
  {
    id: 'ag1-mat-2',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    context:
      'Alanları 12 cm², 27 cm² ve 48 cm² olan üç kare kart, dikdörtgen bir çerçevenin tabanına yan yana dizilmiştir. Kartlar çerçevenin sağ ve sol kenarlarına, en büyük kart üst kenara değmektedir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-02.png',
      alt: 'Dikdörtgen çerçeve içinde 12 cm², 27 cm² ve 48 cm² kare kartlar',
    },
    stem: 'Buna göre çerçevenin içinde kartlarla kaplanmayan bölgenin alanı kaç santimetrekaredir?',
    options: ['21', '24', '27', '33'],
    correctIndex: 0,
    explanation:
      'Karelerin kenar uzunlukları √12 = 2√3 cm, √27 = 3√3 cm ve √48 = 4√3 cm’dir. Çerçevenin genişliği 2√3 + 3√3 + 4√3 = 9√3 cm, yüksekliği 4√3 cm’dir. Çerçeve alanı = 9√3 · 4√3 = 108 cm². Kartların toplam alanı = 12 + 27 + 48 = 87 cm². Boş alan = 108 − 87 = 21 cm².',
  },
  {
    id: 'ag1-mat-3',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Ela’nın telefonunda 2⁵ GB boş alan vardır. Ela, boş alanın yarısını yalnız videolarla, kalan yarısını yalnız fotoğraflarla tamamen dolduruyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-03.png',
      alt: 'Telefon boş alan (%50 video, %50 fotoğraf) ve boyut bilgileri',
    },
    stem: 'Buna göre fotoğraf sayısı, video sayısının kaç katıdır?',
    options: ['2³', '2⁴', '2⁵', '2⁶'],
    correctIndex: 2,
    explanation:
      'Toplam boş alan = 2⁵ · 2¹⁰ = 2¹⁵ MB. Her bir bölüm 2¹⁴ MB’tır. Video sayısı = 2¹⁴ / 2⁸ = 2⁶, fotoğraf sayısı = 2¹⁴ / 2³ = 2¹¹. Oran = 2¹¹ / 2⁶ = 2⁵ katıdır.',
  },
  {
    id: 'ag1-mat-4',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Marangoz Yusuf Usta, uzunlukları verilen üç çıtayı hiç parça artmayacak biçimde, eşit ve santimetre cinsinden tam sayı uzunluğunda parçalara ayıracaktır. Çıtalar tek tek kesilmekte ve her kesim 15 saniye sürmektedir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-04.png',
      alt: '84 cm, 126 cm ve 210 cm uzunluğunda üç çıta',
    },
    stem: 'Buna göre kesim işi en az kaç saniye sürer?',
    options: ['90', '105', '120', '150'],
    correctIndex: 1,
    explanation:
      'En az kesim için parça uzunluğu en büyük olmalıdır: EBOB(84, 126, 210) = 42 cm. 84/42 = 2 parça (1 kesim), 126/42 = 3 parça (2 kesim), 210/42 = 5 parça (4 kesim). Toplam 7 kesim × 15 sn = 105 saniye.',
  },
  {
    id: 'ag1-mat-5',
    subjectSlug: 'matematik',
    unitId: 'mat-4',
    difficulty: 'Orta',
    context:
      'Bir okul kütüphanesinden ocak ayında ödünç alınan 240 kitabın türlerine göre dağılımı daire grafiğinde gösterilmiştir. Şubat ayında ödünç alınan kitap sayısı değişmemiş; roman sayısı 20 azalmış, şiir kitabı sayısı 20 artmış, diğer türlerin sayısı aynı kalmıştır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-05.png',
      alt: 'Ocak ayı 240 kitabın türlere göre daire grafiği',
    },
    stem: 'Şubat ayının verileriyle yeni bir daire grafiği çizilirse şiir kitaplarına ait merkez açı kaç derece olur?',
    options: ['68', '72', '78', '84'],
    correctIndex: 2,
    explanation:
      'Ocak ayında şiir kitabı sayısı = 240 · (48 / 360) = 32’dir. Şubat ayında 20 artınca 32 + 20 = 52 kitap olur. Toplam değişmediğinden (240) yeni merkez açı = (52 / 240) · 360 = 78° bulunur.',
  },
  {
    id: 'ag1-mat-6',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    context:
      'Bir kart oyununda üzerinde rasyonel sayı yazan her kart 2 puan, irrasyonel sayı yazan her kart 5 puan kazandırmaktadır. Kuzey, sarı renkli dört kartı seçmiştir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-06.png',
      alt: 'Sarı ve beyaz oyun kartları: √0,81, √12, 0,333..., π, √(49/4), √1000, −√36, √2,25',
    },
    stem: 'Buna göre Kuzey toplam kaç puan kazanmıştır?',
    options: ['8', '11', '14', '17'],
    correctIndex: 3,
    explanation:
      'Sarı kartlardan √12, π ve √1000 irrasyonel sayı (3 × 5 = 15 puan), √2,25 = 1,5 ise rasyonel sayıdır (1 × 2 = 2 puan). Toplam = 15 + 2 = 17 puan.',
  },
  {
    id: 'ag1-mat-7',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    context:
      '“Çarpım Karesi” oyununda her satırdaki, her sütundaki ve iki köşegendeki sayıların çarpımı birbirine eşit ve 2³ olmalıdır. Oyunun bazı kutuları doldurulmuştur.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-07.png',
      alt: '3x3 Çarpım Karesi tablosu ve satır-sütun-köşegen kuralı',
    },
    stem: 'Buna göre ★ · ▲ çarpımının değeri kaçtır?',
    options: ['1/16', '1/8', '1/4', '4'],
    correctIndex: 0,
    explanation:
      '1. satırda 2⁴ · ★ · 2² = 2³ ⇒ ★ = 2⁻³. Sağ üstten sol alta köşegende 2² · 2¹ · (sol alt) = 2³ ⇒ sol alt = 2⁰ = 1. 1. sütunda 2⁴ · ▲ · 1 = 2³ ⇒ ▲ = 2⁻¹. İstenen çarpım: ★ · ▲ = 2⁻³ · 2⁻¹ = 2⁻⁴ = 1/16.',
  },
  {
    id: 'ag1-mat-8',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    context:
      'Bir tasarımcı, kare biçimli bir akıllı saat ekranının bir sırasına dört eş kare simge yerleştiriyor. Ekranın alanı 46,24 cm², her bir simgenin alanı 1,44 cm²dir. Simgelerin birbiriyle ve ekranın sağ–sol kenarlarıyla arasındaki boşlukların hepsi eşittir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-08.png',
      alt: '46,24 cm² kare akıllı saat ekranında 4 eş simge',
      size: 'compact',
    },
    stem: 'Buna göre bir boşluğun genişliği kaç santimetredir?',
    options: ['0,3', '0,4', '0,5', '0,6'],
    correctIndex: 1,
    explanation:
      'Ekranın kenarı √46,24 = 6,8 cm’dir. Bir simgenin kenarı √1,44 = 1,2 cm’dir. 4 simge = 4,8 cm yer kaplar. Kalan 6,8 − 4,8 = 2,0 cm, 5 eşit boşluğa bölündüğünde 2,0 / 5 = 0,4 cm olur.',
  },
  {
    id: 'ag1-mat-9',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Kısa kenarı 24 cm, uzun kenarı 36 cm olan eş posterler, hepsi aynı yönde olacak ve aralarında boşluk kalmayacak biçimde bir panoya yan yana ve alt alta asılıyor. Posterlerin her köşesine raptiye takılıyor; birden fazla posterin ortak köşesinde tek raptiye kullanılıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-09.png',
      alt: '24 cm × 36 cm yan yana iki poster ve raptiye yerleşimi',
    },
    stem: 'Posterler birlikte kare biçiminde bir bölge oluşturduğuna göre en az kaç raptiye kullanılmıştır?',
    options: ['12', '18', '20', '24'],
    correctIndex: 0,
    explanation:
      'En küçük kare için kenar = EKOK(24, 36) = 72 cm’dir. Yatayda 72 / 24 = 3 poster, dikeyde 72 / 36 = 2 poster yerleşir. Toplam köşe (raptiye) sayısı = (3 + 1) · (2 + 1) = 4 · 3 = 12’dir.',
  },
  {
    id: 'ag1-mat-10',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Bir bilim merkezindeki üç ışık küresi sırasıyla 12, 18 ve 20 saniyede bir yanıp sönmektedir. Küreler saat 14.00.00’da birlikte yanmıştır. Doğa, salona 14.10.00’da girmiş ve 14.31.00’da çıkmıştır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-10.png',
      alt: '12, 18 ve 20 saniyelik üç ışık küresi ve giriş-çıkış saatleri',
    },
    stem: 'Buna göre Doğa, salonda bulunduğu sürede üç kürenin birlikte yandığını kaç kez görmüştür?',
    options: ['6', '7', '8', '10'],
    correctIndex: 1,
    explanation:
      'EKOK(12, 18, 20) = 180 sn = 3 dakikadır. 14.00’dan sonra birlikte yanma anları 3’er dakika arayla gerçekleşir. 14.10–14.31 aralığındakiler: 14.12, 14.15, 14.18, 14.21, 14.24, 14.27 ve 14.30 olmak üzere 7 kezdir.',
  },
  {
    id: 'ag1-mat-11',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    context:
      'Beş eş basamaktan oluşan bir merdivende basamakların yüksekliği √12 dm, derinliği √27 dm’dir. Merdivenin yatay ve dikey yüzeylerinin tamamı, genişliği √48 dm olan tek parça dikdörtgen halıyla kaplanacaktır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-11.png',
      alt: '5 basamaklı merdiven ve halı kesiti (√12 dm yükseklik, √27 dm derinlik)',
    },
    stem: 'Buna göre kullanılacak halının alanı kaç desimetrekaredir?',
    options: ['180', '240', '270', '300'],
    correctIndex: 3,
    explanation:
      'Bir basamağın kaplanan uzunluğu 2√3 + 3√3 = 5√3 dm’dir. 5 basamak için toplam uzunluk 5 · 5√3 = 25√3 dm olur. Alan = 25√3 · 4√3 = 100 · 3 = 300 dm².',
  },
  {
    id: 'ag1-mat-12',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    context:
      'Bir kenarının uzunluğu 8² cm olan kare biçimindeki kâğıt, her seferinde alanı yarıya inecek biçimde art arda 5 kez katlanıyor. Katlanmış kâğıdın köşesinden, bütün katları kesecek biçimde alanı 2³ cm² olan bir parça kesilip atılıyor ve kâğıt açılıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-12.png',
      alt: '8² cm kare kâğıdın 5 kez katlanma şeması',
      size: 'wide',
    },
    stem: 'Buna göre açılan kâğıdın alanı kaç santimetrekaredir?',
    options: ['7 · 2⁹', '15 · 2⁸', '31 · 2⁷', '2¹² − 2³'],
    correctIndex: 1,
    explanation:
      'İlk alan = (2⁶)² = 2¹² cm². 5 katlama sonunda 2⁵ kat oluşur. Kesilen toplam alan = 2⁵ · 2³ = 2⁸ cm². Kalan alan = 2¹² − 2⁸ = 2⁸ · (2⁴ − 1) = 15 · 2⁸ cm².',
  },
  {
    id: 'ag1-mat-13',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    context:
      'Bir oyun salonunun tavanına, kenar uzunlukları √75 m ve √27 m olan dört eş dikdörtgen panel köşelerden döndürülerek ortası boş, kare biçiminde bir süs oluşturacak şekilde yerleştiriliyor. Süsün hem dış hem de iç çevresine LED şerit döşenecektir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-13.png',
      alt: 'Dört eş dikdörtgen panelden oluşan ortası boş kare süs ve LED şerit',
    },
    stem: 'Buna göre en az kaç metre LED şerit gereklidir?',
    options: ['24√3', '32√3', '36√3', '40√3'],
    correctIndex: 3,
    explanation:
      'Dış karenin kenarı 5√3 + 3√3 = 8√3 m → dış çevre = 32√3 m. İç boş karenin kenarı 5√3 − 3√3 = 2√3 m → iç çevre = 8√3 m. Toplam = 32√3 + 8√3 = 40√3 m.',
  },
  {
    id: 'ag1-mat-14',
    subjectSlug: 'matematik',
    unitId: 'mat-4',
    difficulty: 'Orta',
    context:
      'Çizgi grafiğinde bir okulun bilim şenliğindeki A ve B sergilerinin ilk beş saatteki ziyaretçi sayıları verilmiştir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-14.png',
      alt: 'A ve B sergilerinin ilk beş saatteki ziyaretçi sayısı çizgi grafiği',
      size: 'wide',
    },
    stem: 'Buna göre aşağıdakilerden hangisi yanlıştır?',
    options: [
      'İki sergideki toplam ziyaretçi sayısı en çok 4. saattedir.',
      'B sergisini beş saatte toplam 25 kişi daha fazla ziyaret etmiştir.',
      'Sergilerin ziyaretçi sayıları arasındaki fark en çok 5. saattedir.',
      'A sergisinde art arda iki saat arasındaki en büyük artış, B sergisindekinden fazladır.',
    ],
    correctIndex: 3,
    explanation:
      'A toplam = 170, B toplam = 195 (fark 25). Toplam ziyaretçi 4. saatte 95’tir. 5. saatte fark |25 − 45| = 20 ile en büyüktür. Ancak A’daki en büyük artış 15 (20→35 ve 35→50), B’deki en büyük artış da 15’tir (25→40 ve 40→55). Dolayısıyla D yanlıştır.',
  },
  {
    id: 'ag1-mat-15',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Temel',
    context:
      'Bir oyunda ortadaki √18 kartı, alttaki altı karttan biriyle çarpılmaktadır. Çarpımın sonucu doğal sayı olursa oyuncu bir yıldız kazanmaktadır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-15.png',
      alt: '√18 kartı ve alttaki √2, √8, √12, √50, √27, √32 kartları',
    },
    stem: 'Alttaki her kart birer kez denendiğinde toplam kaç yıldız kazanılır?',
    options: ['2', '3', '4', '5'],
    correctIndex: 2,
    explanation:
      '√18 = 3√2’dir. Çarpımın doğal sayı olması için diğer kart k√2 biçiminde olmalıdır: √2, √8 (2√2), √50 (5√2) ve √32 (4√2) uygundur. Toplam 4 yıldız kazanılır.',
  },
  {
    id: 'ag1-mat-16',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Bir gözlemevi, K ve L gök cisimlerinin Dünya’ya uzaklıklarını ölçmüştür. Işığın hızı yaklaşık 3 · 10⁵ km/sn’dir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-16.png',
      alt: 'Dünya ile K ve L gök cisimlerinin uzaklık şeması',
    },
    stem: 'Buna göre iki gök cisminden aynı anda Dünya’ya doğru yola çıkan ışıklardan L’ninki, K’ninkinden kaç dakika sonra Dünya’ya ulaşır?',
    options: ['10', '18', '21', '25'],
    correctIndex: 0,
    explanation:
      'K için süre = (45 · 10⁷) / (3 · 10⁵) = 1500 sn = 25 dk. L uzaklığı = 63 · 10⁷ km; süre = (63 · 10⁷) / (3 · 10⁵) = 2100 sn = 35 dk. Fark = 35 − 25 = 10 dakikadır.',
  },
  {
    id: 'ag1-mat-17',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Temel',
    context:
      'Uzunluğu 12 km olan bir bisiklet yolunun 9. kilometresinde tamirhane vardır. Yolun başlangıç noktasına uzaklıkları verilen dört durak kurulacaktır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-17.png',
      alt: '12 km bisiklet yolu, 9. km tamirhane ve K, L, M, N durak kartları',
    },
    stem: 'Buna göre tamirhaneye en yakın durak hangisidir?',
    options: ['K', 'L', 'M', 'N'],
    correctIndex: 2,
    explanation:
      '9 = √81’dir. Kareler: K = 45 (≈ 6,7 km), L = 96 (≈ 9,8 km), M = 75 (≈ 8,7 km), N = 120 (≈ 11,0 km). √81’e en yakın olan M durağıdır (≈ 0,34 km fark).',
  },
  {
    id: 'ag1-mat-18',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    context:
      'Abaküste her çubuk, altında yazan 10’un kuvvetinin basamağını göstermektedir. Çubuklardaki boncuk sayısı o basamaktaki rakama eşittir. Mert, 10² çubuğundan iki boncuk alıp 10⁻¹ çubuğuna takıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-18.png',
      alt: '10² ile 10⁻³ arası çubuklu renkli boncuklu abaküs',
    },
    stem: 'Buna göre abaküste oluşan yeni sayı kaçtır?',
    options: ['107,065', '107,45', '127,045', '107,245'],
    correctIndex: 3,
    explanation:
      'Başlangıçtaki sayı 307,045’tir. 10² basamağından 2 boncuk eksilince 1, 10⁻¹ basamağına 2 boncuk eklenince 2 olur. Yeni sayı 107,245’tir.',
  },
  {
    id: 'ag1-mat-19',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    context:
      'Alanı 320 m² olan kare biçimindeki bahçenin çevresine, köşeler dâhil √20 m aralıklarla direk dikilecektir. Bir kenarda iki direk aralığı uzunluğunda kapı boşluğu bırakılacak, burada direk ve tel olmayacaktır. Kapı boşluğu dışındaki kısımlara 3 sıra tel çekilecektir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-19.png',
      alt: '320 m² kare bahçe, √20 m aralıklı direkler ve kapı boşluğu',
      size: 'compact',
    },
    stem: 'Buna göre en az kaç metre tel gerekir?',
    options: ['72√5', '84√5', '90√5', '96√5'],
    correctIndex: 1,
    explanation:
      'Kare bahçenin bir kenarı √320 = 8√5 m, çevresi = 32√5 m. Kapı boşluğu = 2 · √20 = 4√5 m. Tel çekilecek tek sıra uzunluk = 32√5 − 4√5 = 28√5 m. 3 sıra = 84√5 m.',
  },
  {
    id: 'ag1-mat-20',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Bir belediye, 130 çam ve 175 ladin fidanını okullara gönderecektir. Fidanlar türleri karıştırılmadan ve her kasada eşit sayıda fidan olacak biçimde kasalara yerleştirildiğinde 10 çam ve 7 ladin fidanı artmaktadır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/mat-20.png',
      alt: '130 çam (10 artan) ve 175 ladin (7 artan) fidan kartları',
    },
    stem: 'Buna göre en az kaç kasa kullanılmıştır?',
    options: ['8', '10', '12', '14'],
    correctIndex: 2,
    explanation:
      'Kasalara giren fidanlar: 130 − 10 = 120 çam ve 175 − 7 = 168 ladin. En az kasa için EBOB(120, 168) = 24 fidan/kasa (artan 10 ve 7’den büyük). Toplam kasa = 120/24 + 168/24 = 5 + 7 = 12.',
  },

  // ===================== FEN BİLİMLERİ (20 Soru) =====================
  {
    id: 'ag1-fen-1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    context: 'Ece, DNA ile ilgili kavramları açıklamak için bir yemek kitabı benzetmesi yapıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-01.png',
      alt: 'Yemek kitabı – DNA benzetme tablosu',
    },
    stem: 'Bu benzetmeden yararlanılarak yapılan yorumlardan hangisi yanlıştır?',
    options: [
      'Alfabede 29 harf bulunması, DNA’nın 29 çeşit nükleotitten oluştuğunu gösterir.',
      'Bir kitapta çok sayıda tarif bulunması, bir DNA’da çok sayıda gen bulunmasına benzer.',
      'Bir tarifteki harflerin sırasının bozulması, gendeki nükleotid diziliminin değişmesine benzer.',
      'Tariflerin birbirinden farklı olması, genlerdeki nükleotid sayısı ve diziliminin farklı olmasına benzer.',
    ],
    correctIndex: 0,
    explanation:
      'DNA’da 29 değil, yalnızca 4 çeşit nükleotid bulunur (Adenin, Timin, Guanin, Sitozin). Bu nedenle A ifadesi yanlıştır.',
  },
  {
    id: 'ag1-fen-2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Kerem, K şehrinde yatay zemine dik yerleştirdiği 1 m uzunluğundaki çubuğun gölge boyunu, dört farklı tarihte öğle vakti ölçüp grafiği oluşturuyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-02.png',
      alt: 'K şehrinde dört tarihte öğle vakti gölge boyu sütun grafiği',
    },
    stem: 'I. K şehri Kuzey Yarım Küre’dedir.\nII. K şehrinde birim yüzeye düşen Güneş enerjisi 21 Haziran’da, 21 Aralık’takinden fazladır.\nIII. K şehri Ekvator üzerindedir.\nBuna göre hangileri doğrudur?',
    options: ['Yalnız I', 'I ve II', 'II ve III', 'I, II ve III'],
    correctIndex: 1,
    explanation:
      '21 Haziran’da gölge en kısa, 21 Aralık’ta en uzundur; K Kuzey Yarım Küre’dedir (I doğru) ve yazın birim yüzeye düşen enerji daha fazladır (II doğru). Ekinokslarda gölge 0 değil 100 cm olduğundan Ekvator’da değildir (III yanlış).',
  },
  {
    id: 'ag1-fen-3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Orta',
    context:
      'Bir kayak merkezinde kar tabakası, üzerine uygulanan basınç 0,5 N/cm²yi aşınca çökmektedir. Dört arkadaşın iki ayağının üzerinde durduğu andaki bilgileri tablodadır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-03.png',
      alt: 'Bot, kar ayakkabısı ve dört arkadaşın ağırlık-alan tablosu',
    },
    stem: 'Buna göre kim karın üzerinde çökmeden durabilir?',
    options: ['Asya', 'Can', 'Defne', 'Burak'],
    correctIndex: 3,
    explanation:
      'İki ayak üzerinde toplam alan 2 katıdır: Asya = 500/500 = 1,0; Can = 400/600 ≈ 0,67; Defne = 600/1000 = 0,6; Burak = 900/2000 = 0,45 N/cm². Yalnız Burak 0,5 N/cm² sınırını aşmaz.',
  },
  {
    id: 'ag1-fen-4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Bir öğrenci grubu, kutudaki parçalarla bütün nükleotidleri karşılıklı eşleşmiş, çift zincirli tek bir DNA modeli yapacaktır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-04.png',
      alt: 'DNA modeli parçaları: Fosfat 28, Şeker 30, Adenin 9, Timin 7, Guanin 8, Sitozin 10',
    },
    stem: 'Buna göre modelde en fazla kaç nükleotid bulunabilir?',
    options: ['14', '15', '28', '30'],
    correctIndex: 2,
    explanation:
      'Baz eşleşmesinden en fazla 7 (A–T) + 8 (G–S) = 15 çift yani 30 nükleotid kurulabilir. Ancak her nükleotid 1 fosfat istediği ve kutuda 28 fosfat bulunduğu için en fazla 14 çift = 28 nükleotid yapılabilir.',
  },
  {
    id: 'ag1-fen-5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Orta',
    context:
      'Hidrolik liftte büyük pistonda 12 000 N ağırlığında araç vardır. Küçük piston alanı 20 cm², büyük piston alanı 400 cm²dir. Görevli küçük pistona en fazla 500 N kuvvet uygulayabilmektedir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-05.png',
      alt: '20 cm² ve 400 cm² pistonlu hidrolik lift ve 12 000 N araç',
    },
    stem: 'Görevlinin aracı kaldırabilmesi için hangi değişiklik tek başına yeterlidir?',
    options: [
      'Küçük pistonun alanını 25 cm² yapmak',
      'Büyük pistonun alanını 300 cm² yapmak',
      'Büyük pistonun alanını 480 cm² yapmak',
      'İki pistonun da alanını 2 katına çıkarmak',
    ],
    correctIndex: 2,
    explanation:
      'Pascal prensibine göre F = G · (S₁ / S₂). Büyük piston 480 cm² yapılırsa F = 12 000 · (20 / 480) = 500 N olur ve görevlinin gücü aracı kaldırmaya yeter.',
  },
  {
    id: 'ag1-fen-6',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    context:
      'Bezelyelerde mor çiçek aleli, beyaz çiçek aleline baskındır. 1. çaprazlamada mor × beyaz → %50 mor, %50 beyaz; 2. çaprazlamada mor × mor → %75 mor, %25 beyaz beklenmektedir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-06.png',
      alt: 'Bezelyelerde 1. ve 2. çaprazlama şeması',
    },
    stem: 'Buna göre hangisi yanlıştır?',
    options: [
      '1. çaprazlamadaki mor çiçekli bezelye melez döldür.',
      '2. çaprazlamadaki mor çiçekli bezelyelerin ikisi de melez döldür.',
      'Oluşan beyaz çiçekli bezelyelerin tamamı saf döldür.',
      '2. çaprazlamada oluşan mor çiçekli bezelyelerin tamamı saf döldür.',
    ],
    correctIndex: 3,
    explanation:
      '2. çaprazlama Mm × Mm olduğundan oluşan mor çiçekli bezelyelerin 1/3’ü saf (MM), 2/3’ü melez (Mm) döldür. Tamamı saf değildir.',
  },
  {
    id: 'ag1-fen-7',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    context:
      'Selin, bir lambanın çevresinde eşit uzaklıkta dolandırdığı iki özdeş küre modelinin aynı noktasına ışık ölçer yerleştirip dört konumda ölçüm yapıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-07.png',
      alt: 'Eksen eğik ve eksen dik modeller ile ışık şiddeti tablosu',
    },
    stem: 'I. Deneyin bağımsız değişkeni eksen eğikliğidir.\nII. Mevsimlerin oluşmasında eksen eğikliği etkilidir.\nIII. Mevsimler, Dünya’nın Güneş’e uzaklığı değiştiği için oluşur.\nBuna göre deneyden hangi yargılara ulaşılır?',
    options: ['Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
    correctIndex: 1,
    explanation:
      'Eşit uzaklıkta yalnız eksen eğikliği değiştirildiğinden I ve II’ye ulaşılır. Uzaklık sabit tutulduğu için III yanlıştır.',
  },
  {
    id: 'ag1-fen-8',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    context:
      'Bir adada aynı türden ince ve kalın gagalı kuşlar yaşamaktadır. Uzun süren kuraklıkta küçük tohumlar tükenmiş, geriye yalnız sert kabuklu iri tohumlar kalmıştır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-08.png',
      alt: 'Kuraklıktan önce ve sonra ince/kalın gagalı kuş sayıları grafiği',
    },
    stem: 'Buna göre hangisi söylenebilir?',
    options: [
      'İnce gagalı kuşların gagaları, sert tohumları kıra kıra kalınlaşmıştır.',
      'Kuraklık, bütün kuşları eşit oranda etkilemiştir.',
      'Kalın gaga, kuraklık koşullarında kuşların hayatta kalma şansını artırmıştır.',
      'Gaga kalınlığı modifikasyondur, yavrulara aktarılamaz.',
    ],
    correctIndex: 2,
    explanation:
      'Bu olay doğal seçilimdir. Sert tohumları kırabilen kalın gagalı kuşların hayatta kalma şansı daha yüksek olmuştur.',
  },
  {
    id: 'ag1-fen-9',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Orta',
    context:
      'Tuna; ucu ince zarla kaplı bir huniyi hortumla U borusuna bağlayıp sıvılara daldırıyor ve U borusunun kolları arasındaki seviye farkını ölçüyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-09.png',
      alt: 'U borusu sıvı basıncı deney tablosu',
    },
    stem: 'Buna göre hangisi yanlıştır?',
    options: [
      '1 ve 3. deneylerle sıvı yoğunluğunun basınca etkisi gösterilebilir.',
      '1 ve 2. deneylerle sıvı derinliğinin basınca etkisi gösterilebilir.',
      '2 ve 4. deneylerle sıvı yoğunluğunun basınca etkisi gösterilebilir.',
      'Huni, tuzlu suda 10 cm derinliğe daldırılırsa seviye farkı 9 cm’den az olur.',
    ],
    correctIndex: 0,
    explanation:
      '1 ve 3. deneylerde hem sıvının cinsi (yoğunluk) hem de derinlik (10 cm ve 20 cm) farklıdır. Tek değişken kontrollü deney için uygun değildir.',
  },
  {
    id: 'ag1-fen-10',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Bir araştırmacı, iki zinciri de kırmızı boyayla işaretlenmiş bir DNA molekülünü, yalnız mavi işaretli nükleotidlerin bulunduğu ortama koyuyor. DNA bu ortamda art arda eşlenmektedir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-10.png',
      alt: 'Kırmızı ve mavi zincirli DNA eşlenme şeması',
    },
    stem: 'Buna göre 3. eşlenme tamamlandığında yalnız mavi zincirlerden oluşan kaç DNA molekülü bulunur?',
    options: ['2', '4', '6', '8'],
    correctIndex: 2,
    explanation:
      '3. eşlenme sonunda 2³ = 8 DNA molekülü oluşur. Yarı korunumlu eşlenme gereği ilk iki kırmızı zincir her zaman 2 farklı melez DNA’da bulunur. Kalan 8 − 2 = 6 DNA yalnız mavi zincirlerden oluşur.',
  },
  {
    id: 'ag1-fen-11',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context: 'Bir sahil kasabasında aynı gün iki farklı saatte kara ve denizin üzerindeki hava sıcaklıkları ölçülüyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-11.png',
      alt: '14.00 ve 02.00 saatlerinde kara ve deniz sıcaklık görselleri',
    },
    stem: 'Sıcaklık farkının oluşturduğu basınç farkı dikkate alındığında hangisi doğrudur?',
    options: [
      '14.00’te rüzgâr karadan denize doğru eser.',
      '02.00’de kara üzerinde alçak basınç alanı oluşur.',
      'İki ölçümde de rüzgârın yönü aynıdır.',
      '14.00’te deniz üzerindeki açık hava basıncı, karadakinden yüksektir.',
    ],
    correctIndex: 3,
    explanation:
      'Soğuk olan hava alçalır ve yüksek basınç alanı oluşturur. 14.00’te deniz (24 °C) karadan (31 °C) soğuk olduğu için deniz üzerindeki basınç daha yüksektir; rüzgâr denizden karaya eser.',
  },
  {
    id: 'ag1-fen-12',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Temel',
    context:
      'Mert, ucu kapatılmış şırıngaya hava ve bir marşmelov (içinde hava boşlukları olan yumuşak şeker) koyuyor. Pistonu dışarı doğru çekip bu konumda tutuyor. Hava giriş çıkışı olmuyor ve sıcaklık değişmiyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-12.png',
      alt: 'Başlangıçta ve piston çekildiğinde şırınga ve marşmelov',
    },
    stem: 'Buna göre şırıngadaki hava basıncı ve marşmelovun hacmi nasıl değişir?',
    options: [
      'Basınç azalır, marşmelovun hacmi artar.',
      'İkisi de artar.',
      'İkisi de azalır.',
      'Basınç artar, marşmelovun hacmi azalır.',
    ],
    correctIndex: 0,
    explanation:
      'Piston dışarı çekilince gazın hacmi artar ve şırıngadaki hava basıncı azalır. Üzerindeki dış basınç azalan marşmelovun içindeki hava boşlukları genleşerek hacminin artmasını sağlar.',
  },
  {
    id: 'ag1-fen-13',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    context:
      'Bir seracı, aynı ortanca bitkisinden alınan dalları farklı topraklarda yetiştiriyor: asidik toprakta mavi, bazik toprakta pembe çiçek açıyor. Bazik toprakta pembe açan bitki yeniden asidik toprağa alındığında mavi çiçek açıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-13.png',
      alt: 'Asitli, bazik ve yeniden asitli toprakta ortanca bitkileri ve not',
    },
    stem: 'Buna göre ortancadaki renk değişimiyle ilgili hangisi doğrudur?',
    options: [
      'Genlerin yapısı değişmiştir, mutasyondur.',
      'Genlerin işleyişi değişmiştir, modifikasyondur.',
      'Değişim, bitkinin tohumlarıyla yavrularına aktarılır.',
      'Bitkinin nesiller boyunca kazandığı bir adaptasyondur.',
    ],
    correctIndex: 1,
    explanation:
      'Çevre koşulu (toprak pH’ı) değişince özellik geri döndüğüne göre genin yapısı değil işleyişi değişmiştir; bu bir modifikasyondur.',
  },
  {
    id: 'ag1-fen-14',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Zor',
    context:
      'Ayrıtları 4a, 2a ve a olan özdeş tuğlalar kum havuzuna şu biçimlerde konuluyor:\n• K: 1 tuğla, 4a ve 2a ayrıtlı yüzeyi üzerine\n• L: 1 tuğla, 4a ve a ayrıtlı yüzeyi üzerine\n• M: 2 tuğla üst üste, 4a ve 2a ayrıtlı yüzeyi üzerine\n• N: 1 tuğla, 2a ve a ayrıtlı yüzeyi üzerine',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-14.png',
      alt: 'K, L, M ve N özdeş tuğla dizilimleri',
      secondarySrc: '/assets/aistudio/deneme1/fen-14-opt.png',
      secondaryAlt: 'A, B, C ve D seçeneklerindeki iz derinliği sütun grafikleri',
      size: 'wide',
    },
    stem: 'İzlerin derinliği basınçla doğru orantılı olduğuna göre K, L, M ve N’nin iz derinlikleri (h, 2h, 3h, 4h) hangi seçenekte doğru eşleştirilmiştir?',
    options: [
      'K: h · L: 2h · M: 2h · N: 4h',
      'K: 2h · L: 2h · M: h · N: 4h',
      'K: h · L: 2h · M: 2h · N: h',
      'K: 2h · L: 4h · M: h · N: 4h',
    ],
    correctIndex: 0,
    explanation:
      'P_K = G/(8a²) = h, P_L = G/(4a²) = 2h, P_M = 2G/(8a²) = G/(4a²) = 2h, P_N = G/(2a²) = 4h olur.',
  },
  {
    id: 'ag1-fen-15',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Bir soyağacında çekinik alelle taşınan ve vücut kromozomlarıyla aktarılan bir hastalık inceleniyor. Sağlıklı K ve L ebeveynlerinin (akraba evliliği) çocuklarından M sağlıklı kız, N hasta erkektir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-15.png',
      alt: 'K, L, M ve N bireylerinden oluşan soyağacı',
      size: 'compact',
    },
    stem: 'I. K ve L bireyleri taşıyıcıdır.\nII. Bu ailenin doğacak yeni çocuğunun hasta olma olasılığı %25’tir.\nIII. M bireyi kesinlikle taşıyıcıdır.\nBuna göre hangileri doğrudur?',
    options: ['Yalnız I', 'I ve II', 'I ve III', 'I, II ve III'],
    correctIndex: 1,
    explanation:
      'Hasta çocuk N (aa) olduğuna göre sağlıklı K ve L kesinlikle Aa (taşıyıcı) olmalıdır (I doğru). Aa × Aa çaprazlamasında aa olasılığı %25’tir (II doğru). Sağlıklı M bireyi AA veya Aa olabilir; kesinlik yoktur (III yanlış).',
  },
  {
    id: 'ag1-fen-16',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context: 'Grafikte K, L ve M şehirlerinin dört farklı tarihteki yaklaşık gündüz süreleri verilmiştir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-16.png',
      alt: 'K, L ve M şehirlerinin dört tarihteki gündüz süresi çizgi grafiği',
    },
    stem: 'Buna göre hangisi yanlıştır?',
    options: [
      '21 Haziran’da K şehrinde yaz mevsimi başlar.',
      '21 Aralık’ta L şehrinde yılın en kısa gecesi yaşanır.',
      '23 Eylül’den sonra K şehrinde geceler gündüzlerden uzun olmaya başlar.',
      'M şehrine Güneş ışınları yıl boyunca öğle vakti dik açıyla gelir.',
    ],
    correctIndex: 3,
    explanation:
      'M şehri Ekvator’dadır. Ekvator’a Güneş ışınları yıl boyunca değil, yalnızca 21 Mart ve 23 Eylül ekinoks tarihlerinde öğle vakti dik açıyla gelir.',
  },
  {
    id: 'ag1-fen-17',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Temel',
    context:
      'Bir dağcı, deniz seviyesinden aldığı ağzı kapalı cips paketini zirveye kadar taşıyor ve her durakta barometredeki cıva yüksekliğini ölçüyor (K: 76 cm, L: 66 cm, M: 57 cm).',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-17.png',
      alt: 'Dağ üzerinde K, L, M noktaları ve barometre yükseklikleri ile cips paketi şekilleri',
    },
    stem: 'Buna göre hangisi yanlıştır?',
    options: [
      'Paketin şişmesinin nedeni, içindeki gaz miktarının artmasıdır.',
      'Yükseğe çıkıldıkça açık hava basıncı azalmıştır.',
      'Paketin içindeki gaz basıncı M’de, K’dekinden azdır.',
      'Dağcı K’ye dönerse paket başlangıçtaki hâline yaklaşır.',
    ],
    correctIndex: 0,
    explanation:
      'Ağzı kapalı paketin içindeki gaz miktarı sabit kalır; dış basınç azaldıkça paket genleşir (hacim artar, iç basınç düşerek dış basınca dengelenir).',
  },
  {
    id: 'ag1-fen-18',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'İnsülin hormonunun bakteriler yardımıyla üretilmesinin aşamaları:\nI. İnsülin geni eklenen plazmit bakteriye aktarılır.\nII. İnsan DNA’sından insülin üretiminden sorumlu gen kesilerek alınır.\nIII. Bakteriler çoğaltılır, ürettikleri insülin saflaştırılır.\nIV. Kesilen gen, bakteriden çıkarılan plazmide eklenir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-18.png',
      alt: 'İnsülin üretimi aşama kartları (I, II, III, IV)',
    },
    stem: 'Kartların doğru sıralanışı ve bu uygulamanın adı hangi seçenekte verilmiştir?',
    options: [
      'II – I – IV – III / klonlama',
      'II – IV – I – III / klonlama',
      'IV – II – I – III / gen aktarımı',
      'II – IV – I – III / gen aktarımı',
    ],
    correctIndex: 3,
    explanation:
      'Sıralama II (genin kesilmesi) → IV (plazmide eklenmesi) → I (bakteriye aktarılması) → III (çoğaltma ve saflaştırma) şeklindedir. Uygulama gen aktarımıdır.',
  },
  {
    id: 'ag1-fen-19',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    context:
      'Bir haber sitesinde şu başlıklar yayımlanmıştır:\n1. Rize’de yarın öğleden sonra sağanak bekleniyor.\n2. Son 40 yılın verilerine göre Konya’da yazlar sıcak ve kurak geçiyor.\n3. Hafta sonu Marmara’da lodos etkili olacak.\n4. Akdeniz kıyılarında kışlar ılık ve yağışlıdır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-19.png',
      alt: 'Hava olayı ve iklim haber başlıkları (1–4)',
    },
    stem: 'Buna göre hangisi doğrudur?',
    options: [
      '1 ve 2. başlıklar meteorologların çalışma alanıyla ilgilidir.',
      '2 ve 4. başlıklar geniş bir bölgede uzun yıllar değişmeyen ortalama durumu anlatır.',
      '3 ve 4. başlıklar kısa süreli hava olaylarını anlatır.',
      '1 ve 4. başlıklar kesinlik taşır, 2 ve 3. başlıklar tahmindir.',
    ],
    correctIndex: 1,
    explanation:
      '2 ve 4. başlıklar iklimi (geniş bölge, uzun yıllar, ortalama), 1 ve 3. başlıklar hava olaylarını (dar bölge, kısa süreli, tahmin) anlatır.',
  },
  {
    id: 'ag1-fen-20',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Temel',
    context: 'Ada, günlük hayattaki uygulamaları basınç türüne göre gruplayıp bir şema hazırlıyor.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/fen-20.png',
      alt: 'Katı, sıvı ve gaz basıncı gruplama şeması',
    },
    stem: 'Şemanın tamamen doğru olması için hangi işlem yapılmalıdır?',
    options: [
      'Krampon dişleri “Gaz basıncı” grubuna alınmalıdır.',
      'Baraj duvarı “Katı basıncı” grubuna alınmalıdır.',
      'İtfaiye merdiveni “Sıvı basıncı” grubuna alınmalıdır.',
      'Vantuz “Katı basıncı” grubuna alınmalıdır.',
    ],
    correctIndex: 2,
    explanation:
      'İtfaiye aracının hidrolik merdiveni sıvıların basıncı iletme ilkesiyle (Pascal prensibi) çalışır; “Sıvı basıncı” grubuna alınmalıdır.',
  },
];
