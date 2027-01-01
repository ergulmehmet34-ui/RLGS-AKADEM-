import { QuizQuestion } from '../types/lgs';

/**
 * 1–3. Ünite Karma Deneme — Sayısal Bölüm (40 Soru)
 * Matematik: 20 (7 mat-1 + 7 mat-2 + 6 mat-3)
 * Fen Bilimleri: 20 (7 fen-1 + 7 fen-2 + 6 fen-3)
 */
export const KARMA_SAYISAL_QUESTIONS: QuizQuestion[] = [
  // ===================== MATEMATİK (20 Soru: 7 mat-1 + 7 mat-2 + 6 mat-3) =====================
  {
    id: 'km-mat-1',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: '54 sayısının kaç tane farklı asal çarpanı vardır?',
    options: ['2', '3', '4', '5'],
    correctIndex: 0,
    explanation:
      '54 = 2¹ · 3³ olduğundan farklı asal çarpanları yalnızca 2 ve 3’tür (2 tane).',
  },
  {
    id: 'km-mat-2',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: 'EBOB(24, 40) kaçtır?',
    options: ['4', '6', '8', '12'],
    correctIndex: 2,
    explanation:
      '24 = 2³ · 3 ve 40 = 2³ · 5 → Ortak bölenlerin en büyüğü 2³ = 8.',
  },
  {
    id: 'km-mat-3',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: 'EKOK(9, 12) kaçtır?',
    options: ['24', '36', '48', '72'],
    correctIndex: 1,
    explanation:
      '9 = 3², 12 = 2² · 3 → EKOK = 2² · 3² = 36.',
  },
  {
    id: 'km-mat-4',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: 'İki farklı tren 15 ve 25 dakikada bir hareket etmektedir. İlk kez 08.00’de birlikte hareket ettiklerine göre ikinci kez saat kaçta birlikte hareket ederler?',
    options: ['09.00', '09.15', '09.30', '09.45'],
    correctIndex: 1,
    explanation:
      'EKOK(15, 25) = 75 dakika = 1 saat 15 dakika → 08.00 + 1:15 = 09.15.',
  },
  {
    id: 'km-mat-5',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: '28 kg elma ve 42 kg armut birbirine karıştırılmadan eşit kütleli en büyük kasalara konacaktır. En az kaç kasa gerekir?',
    options: ['4', '5', '6', '7'],
    correctIndex: 1,
    explanation:
      'EBOB(28, 42) = 14 kg. Kasa sayısı = (28 ÷ 14) + (42 ÷ 14) = 2 + 3 = 5.',
  },
  {
    id: 'km-mat-6',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: 'Aralarında asal iki doğal sayının EKOK’u 35’tir. Bu sayıların toplamı en az kaçtır?',
    options: ['12', '14', '36', '18'],
    correctIndex: 0,
    explanation:
      '35 = 5 × 7 (aralarında asal) → 5 + 7 = 12 (1 ve 35 toplamı 36 olur).',
  },
  {
    id: 'km-mat-7',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    stem: 'İki sayının EBOB’u 4, EKOK’u 48’dir. Sayılardan biri 12 olduğuna göre diğeri kaçtır?',
    options: ['16', '20', '24', '32'],
    correctIndex: 0,
    explanation:
      '12 · b = 4 · 48 = 192 → b = 192 ÷ 12 = 16.',
  },
  // mat-2 (7 soru)
  {
    id: 'km-mat-8',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    stem: '(−2)⁴ − (−3)² işleminin sonucu kaçtır?',
    options: ['−25', '−7', '7', '25'],
    correctIndex: 2,
    explanation:
      '(−2)⁴ = 16, (−3)² = 9. Fark: 16 − 9 = 7.',
  },
  {
    id: 'km-mat-9',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    stem: '4⁻² ifadesinin değeri kaçtır?',
    options: ['−16', '−1/16', '1/8', '1/16'],
    correctIndex: 3,
    explanation:
      '4⁻² = 1 / 4² = 1/16.',
  },
  {
    id: 'km-mat-10',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    stem: '5³ × 5⁴ ÷ 5⁵ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['5¹', '5²', '5³', '5⁴'],
    correctIndex: 1,
    explanation:
      'Pay: 5³⁺⁴ = 5⁷. Bölüm: 5⁷⁻⁵ = 5².',
  },
  {
    id: 'km-mat-11',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '(8² · 4³) ÷ 2⁹ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['2²', '2³', '2⁴', '2⁵'],
    correctIndex: 1,
    explanation:
      '8² = 2⁶, 4³ = 2⁶. Pay: 2¹². Bölüm: 2¹² ÷ 2⁹ = 2³.',
  },
  {
    id: 'km-mat-12',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '0,000072 sayısının bilimsel gösterimi hangisidir?',
    options: ['7,2 × 10⁻⁵', '72 × 10⁻⁶', '0,72 × 10⁻⁴', '7,2 × 10⁵'],
    correctIndex: 0,
    explanation:
      'Virgül 5 basamak sağa kaydırıldığında 7,2 elde edilir → 7,2 × 10⁻⁵.',
  },
  {
    id: 'km-mat-13',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '4 · 10² + 6 · 10¹ + 9 · 10⁻² çözümlemesine karşılık gelen sayı aşağıdakilerden hangisidir?',
    options: ['46,09', '460,09', '406,9', '460,9'],
    correctIndex: 1,
    explanation:
      '400 + 60 + 0,09 = 460,09.',
  },
  {
    id: 'km-mat-14',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    stem: '2⁷ × 5⁵ çarpımı kaç basamaklı bir doğal sayıdır?',
    options: ['5', '6', '7', '8'],
    correctIndex: 1,
    explanation:
      '2⁷ × 5⁵ = 2² × (2 × 5)⁵ = 4 × 10⁵ → 4’ün yanında 5 sıfır → 6 basamaklıdır.',
  },
  // mat-3 (6 soru: Kareköklü İfadeler)
  {
    id: 'km-mat-15',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Temel',
    stem: '√108 sayısının en sade a√b biçimi aşağıdakilerden hangisidir?',
    options: ['3√12', '4√6', '6√3', '9√2'],
    correctIndex: 2,
    explanation:
      '√108 = √(36 × 3) = 6√3.',
  },
  {
    id: 'km-mat-16',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Temel',
    stem: '√60 sayısı aşağıdaki hangi iki ardışık tam sayı arasındadır?',
    options: ['6 ile 7', '7 ile 8', '8 ile 9', '9 ile 10'],
    correctIndex: 1,
    explanation:
      '√49 < √60 < √64 → 7 < √60 < 8.',
  },
  {
    id: 'km-mat-17',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    stem: '√20 + √45 − √5 işleminin sonucu kaçtır?',
    options: ['3√5', '4√5', '5√5', '6√5'],
    correctIndex: 1,
    explanation:
      '√20 = 2√5, √45 = 3√5. İşlem: 2√5 + 3√5 − √5 = 4√5.',
  },
  {
    id: 'km-mat-18',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Orta',
    stem: 'Kısa kenarı √8 cm, uzun kenarı √18 cm olan dikdörtgenin alanı kaç cm²’dir?',
    options: ['6', '8', '12', '18'],
    correctIndex: 2,
    explanation:
      '√8 = 2√2, √18 = 3√2. Alan = 2√2 × 3√2 = 6 × 2 = 12 cm².',
  },
  {
    id: 'km-mat-19',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Zor',
    stem: 'Aşağıdaki sayılardan hangisi İRRASYONEL bir sayıdır?',
    options: ['√64', '0,75', '√24', '√(9/16)'],
    correctIndex: 2,
    explanation:
      '√24 kök dışına tam çıkamadığı için (2√6) rasyonel (a/b) yazılamaz, irrasyoneldir.',
  },
  {
    id: 'km-mat-20',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Zor',
    stem: 'Alanı 72 cm² olan karenin bir kenarı kaç cm’dir?',
    options: ['4√3', '6√2', '8√2', '9√2'],
    correctIndex: 1,
    explanation:
      'Kenar = √72 = √(36 × 2) = 6√2 cm.',
  },

  // ===================== FEN BİLİMLERİ (20 Soru: 7 fen-1 + 7 fen-2 + 6 fen-3) =====================
  {
    id: 'km-fen-1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: '21 Haziran tarihinde öğle vakti Güneş ışınları aşağıdaki enlemlerden hangisine dik açıyla düşer?',
    options: ['Ekvator', 'Yengeç Dönencesi', 'Oğlak Dönencesi', 'Güney Kutup Dairesi'],
    correctIndex: 1,
    explanation:
      '21 Haziran’da Güneş ışınları Kuzey Yarım Küre’deki Yengeç Dönencesi’ne dik gelir.',
  },
  {
    id: 'km-fen-2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: 'Kuzey Yarım Küre’de en uzun gecenin yaşandığı tarih hangisidir?',
    options: ['21 Mart', '21 Haziran', '23 Eylül', '21 Aralık'],
    correctIndex: 3,
    explanation:
      '21 Aralık kış gündönümünde Kuzey Yarım Küre’de en uzun gece, en kısa gündüz yaşanır.',
  },
  {
    id: 'km-fen-3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: 'Bir bölgede uzun yıllar boyunca gözlemlenen ortalama hava olaylarını inceleyen bilim dalı hangisidir?',
    options: ['Meteoroloji', 'Klimatoloji', 'Ekoloji', 'Astronomi'],
    correctIndex: 1,
    explanation:
      'İklim bilimine klimatoloji denir ve uzmanları klimatologdur.',
  },
  {
    id: 'km-fen-4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: 'Yüksek basınç alanıyla ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Alçalıcı hava hareketi görülür ve hava genellikle açıktır.',
      'Yükselici hava hareketi görülür.',
      'Her zaman sağanak yağış vardır.',
      'Çevresindeki alçak basınç alanından rüzgâr alır.',
    ],
    correctIndex: 0,
    explanation:
      'Yüksek basınç alanında soğuyan hava alçalır; bu yüzden bulutlanma az ve hava açıktır.',
  },
  {
    id: 'km-fen-5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: 'Su buharının yeryüzüne yakın soğuk nesneler üzerinde sıvı damlacıklara dönüşmesi olayına ne denir?',
    options: ['Kırağı', 'Çiy', 'Dolu', 'Kar'],
    correctIndex: 1,
    explanation:
      'Sıvı damlacık oluşumu çiy, doğrudan buz kristali oluşumu ise kırağıdır.',
  },
  {
    id: 'km-fen-6',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    stem: 'Güneş ışınlarının bir bölgeye eğik açıyla düştüğü mevsimde aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Birim yüzeye düşen enerji miktarı artar.',
      'Aydınlanan alan genişler, sıcaklık düşer.',
      'Öğle vakti gölge boyu sıfır olur.',
      'Sadece gece sıcaklıkları yükselir.',
    ],
    correctIndex: 1,
    explanation:
      'Eğik açı daha geniş bir yüzeyi aydınlatır; birim alana düşen enerji azaldığı için sıcaklık daha düşüktür.',
  },
  {
    id: 'km-fen-7',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    stem: 'Ekinoks tarihlerinde (21 Mart ve 23 Eylül) aşağıdakilerden hangisi tüm dünyada ortaktır?',
    options: [
      'Her yerde aynı mevsim yaşanır.',
      'Gece ve gündüz süreleri 12’şer saat olup eşittir.',
      'Yengeç Dönencesi’nde gölge oluşmaz.',
      'Oğlak Dönencesi’nde yaz başlar.',
    ],
    correctIndex: 1,
    explanation:
      'Ekinoksta Güneş ışınları ekvatora dik düşer ve tüm dünyada gece-gündüz eşitliği sağlanır.',
  },
  // fen-2 (7 soru)
  {
    id: 'km-fen-8',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    stem: 'DNA’da yer alan Adenin (A) bazının karşısına daima hangi organik baz bağlanır?',
    options: ['Guanin (G)', 'Sitozin (C)', 'Timin (T)', 'Fosfat'],
    correctIndex: 2,
    explanation:
      'Çift zincirli DNA sarmalında A ile T, G ile C eşleşir.',
  },
  {
    id: 'km-fen-9',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    stem: 'Toplam 1000 nükleotidi olan bir DNA molekülünde 200 Adenin varsa kaç tane Sitozin (C) vardır?',
    options: ['200', '300', '400', '600'],
    correctIndex: 1,
    explanation:
      'A = T = 200 → A + T = 400. G + C = 1000 − 400 = 600 → C = 600 ÷ 2 = 300.',
  },
  {
    id: 'km-fen-10',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Bezelyelerde mor çiçek geni (M) beyaz çiçek genine (m) baskındır. Mm × mm çaprazlamasında beyaz çiçekli bezelye oluşma olasılığı nedir?',
    options: ['%25', '%50', '%75', '%100'],
    correctIndex: 1,
    explanation:
      'Mm × mm → Mm, Mm, mm, mm. Beyaz çiçek (mm) olasılığı 2/4 = %50.',
  },
  {
    id: 'km-fen-11',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Çuha çiçeğinin 15–20 °C’de kırmızı, 30–35 °C’de beyaz çiçek açması neye örnektir?',
    options: ['Mutasyon', 'Modifikasyon', 'Adaptasyon', 'Yapay seçilim'],
    correctIndex: 1,
    explanation:
      'Sıcaklık değişimine bağlı kalıtsal olmayan gen işleyişi değişimi modifikasyondur.',
  },
  {
    id: 'km-fen-12',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Develerin hörgüçlerinde yağ depolaması ve kirpiklerinin uzun olması canlıya ne sağlar?',
    options: [
      'Çöl ortamına uyum (adaptasyon)',
      'Geçici modifikasyon',
      'Kromozom sayısı artışı',
      'Biyoteknolojik klonlama',
    ],
    correctIndex: 0,
    explanation:
      'Bu özellikler kalıtsaldır ve çöl koşullarında hayatta kalma şansını artıran adaptasyonlardır.',
  },
  {
    id: 'km-fen-13',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Zor',
    stem: 'Doğada ortama iyi uyum sağlayan bireylerin hayatta kalıp üremesi, uyum sağlayamayanların elenmesine ne denir?',
    options: ['Doğal seçilim', 'Modifikasyon', 'Gen tedavisi', 'Varyasyon'],
    correctIndex: 0,
    explanation:
      'Çevreye uyumlu bireylerin yaşamını sürdürmesi süreci doğal seçilim olarak tanımlanır.',
  },
  {
    id: 'km-fen-14',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Zor',
    stem: 'Bir DNA molekülünün kendini eşlemesi sonucunda oluşan iki yeni DNA molekülü için hangisi doğrudur?',
    options: [
      'Biri diğerinden tamamen farklıdır.',
      'Her iki yeni DNA hem birbirleriyle hem ana DNA ile özdeştir.',
      'Nükleotid sayıları yarıya iner.',
      'Sadece eski zincirler birbirine bağlanır.',
    ],
    correctIndex: 1,
    explanation:
      'DNA’nın yarı korunumlu eşlenmesi sonucunda aynı kalıtsal bilgiyi taşıyan iki özdeş DNA oluşur.',
  },
  // fen-3 (6 soru: Basınç)
  {
    id: 'km-fen-15',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Temel',
    stem: 'Ağırlığı 120 N olan bir cismin taban alanı 4 m² olduğuna göre zemine uyguladığı katı basıncı kaç Pa’dır?',
    options: ['20 Pa', '30 Pa', '40 Pa', '480 Pa'],
    correctIndex: 1,
    explanation:
      'P = G / S = 120 / 4 = 30 Pa.',
  },
  {
    id: 'km-fen-16',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Temel',
    stem: 'Kar ayakkabılarının tabanının geniş yapılmasının temel amacı nedir?',
    options: [
      'Ağırlığı artırmak',
      'Yüzey alanını büyüterek basıncı azaltmak ve kara batmayı önlemek',
      'Sürtünmeyi tamamen yok etmek',
      'Katı basıncını artırmak',
    ],
    correctIndex: 1,
    explanation:
      'Yüzey alanı büyüdükçe ağırlık sabitken katı basıncı azalır.',
  },
  {
    id: 'km-fen-17',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Orta',
    stem: 'Aynı cins sıvı dolu bir kabın farklı derinliklerindeki üç delikten en uzağa fışkıran su hangi delikten çıkar?',
    options: ['En üstteki delikten', 'Ortadaki delikten', 'En alttaki delikten', 'Hepsi eşit fışkırır'],
    correctIndex: 2,
    explanation:
      'Sıvı basıncı derinlik arttıkça artar; en derin noktadaki basınç en büyük olduğundan su en uzağa fışkırır.',
  },
  {
    id: 'km-fen-18',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Orta',
    stem: 'Otomobil hidrolik fren sistemleri ve berber koltukları hangi bilimsel ilkeye göre çalışır?',
    options: ['Arşimet İlkesi', 'Pascal İlkesi', 'Ohm Yasası', 'Kütlenin Korunumu'],
    correctIndex: 1,
    explanation:
      'Kapalı kaptaki sıvıya uygulanan basıncın her yöne aynen iletilmesi Pascal İlkesi’dir.',
  },
  {
    id: 'km-fen-19',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Zor',
    stem: 'Deniz seviyesinden dağın zirvesine doğru çıkıldıkça açık hava basıncı nasıl değişir?',
    options: ['Artar', 'Azalır', 'Önce artar sonra sabit kalır', 'Hiç değişmez'],
    correctIndex: 1,
    explanation:
      'Yükseklere çıkıldıkça atmosferdeki hava tabakasının kalınlığı ve yoğunluğu azaldığı için açık hava basıncı düşer.',
  },
  {
    id: 'km-fen-20',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Zor',
    stem: 'Kapalı bir kapta bulunan gazın sıcaklığı sabitken kabın hacmi küçültülürse gaz basıncı nasıl değişir?',
    options: ['Artar', 'Azalır', 'Sıfır olur', 'Değişmez'],
    correctIndex: 0,
    explanation:
      'Hacim azalınca gaz taneciklerinin kabın çeperlerine çarpma sıklığı artar; dolayısıyla basınç artar.',
  },
];
