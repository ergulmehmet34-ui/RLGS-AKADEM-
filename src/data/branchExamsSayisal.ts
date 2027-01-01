import { QuizQuestion } from '../types/lgs';

/**
 * Sayısal dersler branş denemeleri — her ders için ilk 2 üniteden
 * 10 + 10 = 20 özgün LGS tarzı soru (toplam 40 soru).
 */
export const BRANCH_SAYISAL_QUESTIONS: QuizQuestion[] = [
  // ===================== MATEMATİK (20 Soru: 10 mat-1 + 10 mat-2) =====================
  {
    id: 'br-mat-1',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: '48 sayısının kaç tane pozitif tam sayı böleni (çarpanı) vardır?',
    options: ['8', '9', '10', '12'],
    correctIndex: 2,
    explanation:
      '48 = 2⁴ · 3¹ olduğundan pozitif bölen sayısı (4 + 1)(1 + 1) = 5 × 2 = 10’dur.',
  },
  {
    id: 'br-mat-2',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: '84 sayısının farklı asal çarpanlarının toplamı kaçtır?',
    options: ['10', '12', '14', '15'],
    correctIndex: 1,
    explanation:
      '84 = 2² · 3 · 7 → Farklı asal çarpanlar: 2, 3, 7. Toplamı: 2 + 3 + 7 = 12.',
  },
  {
    id: 'br-mat-3',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: 'EBOB(36, 54) kaçtır?',
    options: ['6', '9', '12', '18'],
    correctIndex: 3,
    explanation:
      '36 = 2² · 3², 54 = 2 · 3³ → Ortak çarpanların en küçük üslüleri: 2 · 3² = 18.',
  },
  {
    id: 'br-mat-4',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: 'EKOK(14, 21) değeri aşağıdakilerden hangisidir?',
    options: ['28', '35', '42', '84'],
    correctIndex: 2,
    explanation:
      '14 = 2 · 7 ve 21 = 3 · 7 → EKOK(14, 21) = 2 · 3 · 7 = 42.',
  },
  {
    id: 'br-mat-5',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: 'Aşağıdaki sayı çiftlerinden hangisi aralarında asaldır?',
    options: ['12 ve 21', '14 ve 25', '15 ve 35', '18 ve 24'],
    correctIndex: 1,
    explanation:
      '14 = 2 · 7 ve 25 = 5² sayılarının 1’den başka ortak pozitif böleni yoktur.',
  },
  {
    id: 'br-mat-6',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: '30 m ve 42 m uzunluğundaki iki tel hiç parça artmadan eşit uzunlukta en büyük parçalara bölünecektir. Toplam en az kaç parça elde edilir?',
    options: ['6', '10', '12', '14'],
    correctIndex: 2,
    explanation:
      'EBOB(30, 42) = 6 m. Parça sayısı: (30 ÷ 6) + (42 ÷ 6) = 5 + 7 = 12.',
  },
  {
    id: 'br-mat-7',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: 'İki farklı otomatik lamba sırasıyla 16 dakikada bir ve 20 dakikada bir yanmaktadır. İlk kez 10.00’da birlikte yandıklarına göre ikinci kez kaçta birlikte yanarlar?',
    options: ['11.00', '11.20', '11.40', '12.00'],
    correctIndex: 1,
    explanation:
      'EKOK(16, 20) = 80 dakika = 1 saat 20 dakika. 10.00 + 1 saat 20 dakika = 11.20.',
  },
  {
    id: 'br-mat-8',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    stem: 'Aralarında asal iki doğal sayının çarpımı 40’tır. Bu iki sayının toplamı en az kaç olabilir?',
    options: ['13', '14', '22', '41'],
    correctIndex: 0,
    explanation:
      'Çarpımları 40 olan aralarında asal çiftler: (1, 40) → toplam 41; (5, 8) → toplam 13. En küçük toplam 13’tür.',
  },
  {
    id: 'br-mat-9',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    stem: 'İki sayının EBOB’u 5, EKOK’u 105’tir. Sayılardan biri 15 olduğuna göre diğeri kaçtır?',
    options: ['25', '30', '35', '45'],
    correctIndex: 2,
    explanation:
      'a · b = EBOB · EKOK → 15 · b = 5 · 105 = 525 → b = 525 ÷ 15 = 35.',
  },
  {
    id: 'br-mat-10',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    stem: 'Kenar uzunlukları tam sayı ve alanı 36 cm² olan bir dikdörtgenin kenarları aralarında asal olduğuna göre çevresi en az kaç cm’dir?',
    options: ['24', '26', '30', '74'],
    correctIndex: 1,
    explanation:
      '36’nın aralarında asal çarpan çiftleri: (1, 36) → çevre 2·(1+36) = 74 cm ve (4, 9) → çevre 2·(4+9) = 26 cm. En az çevre 26 cm’dir.',
  },
  // --- mat-2: Üslü İfadeler ve Bilimsel Gösterim (10 soru) ---
  {
    id: 'br-mat-11',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    stem: '(−3)² + (−2)³ işleminin sonucu kaçtır?',
    options: ['−17', '−1', '1', '17'],
    correctIndex: 2,
    explanation:
      '(−3)² = 9 ve (−2)³ = −8. Toplam: 9 + (−8) = 1.',
  },
  {
    id: 'br-mat-12',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    stem: '5⁻² ifadesinin değeri aşağıdakilerden hangisidir?',
    options: ['−25', '−1/25', '1/10', '1/25'],
    correctIndex: 3,
    explanation:
      'Negatif üs tabanın çarpma işlemine göre tersini alır: 5⁻² = 1 / 5² = 1/25.',
  },
  {
    id: 'br-mat-13',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Temel',
    stem: '3⁴ × 3⁻² × 3³ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['3⁴', '3⁵', '3⁶', '3⁹'],
    correctIndex: 1,
    explanation:
      'Tabanlar aynı olduğundan üsler toplanır: 4 + (−2) + 3 = 5 → 3⁵.',
  },
  {
    id: 'br-mat-14',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '(4³)² ÷ 2⁸ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['2²', '2⁴', '2⁶', '2⁸'],
    correctIndex: 1,
    explanation:
      '(4³)² = 4⁶ = (2²)⁶ = 2¹². Bölüm: 2¹² ÷ 2⁸ = 2⁴.',
  },
  {
    id: 'br-mat-15',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '0,00045 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?',
    options: ['45 × 10⁻⁵', '4,5 × 10⁻⁴', '0,45 × 10⁻³', '4,5 × 10⁴'],
    correctIndex: 1,
    explanation:
      'Bilimsel gösterimde katsayı 1 ≤ a < 10 aralığında olmalıdır: 0,00045 = 4,5 × 10⁻⁴.',
  },
  {
    id: 'br-mat-16',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '2 · 10² + 5 · 10⁰ + 3 · 10⁻¹ + 7 · 10⁻² çözümlemesine karşılık gelen ondalık gösterim hangisidir?',
    options: ['25,37', '205,37', '250,37', '205,037'],
    correctIndex: 1,
    explanation:
      '200 + 5 + 0,3 + 0,07 = 205,37.',
  },
  {
    id: 'br-mat-17',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '4⁵ × 5⁸ çarpımının sonucu kaç basamaklı bir doğal sayıdır?',
    options: ['8', '9', '10', '11'],
    correctIndex: 1,
    explanation:
      '4⁵ × 5⁸ = 2¹⁰ × 5⁸ = 2² × (2 × 5)⁸ = 4 × 10⁸ → 4’ün yanında 8 sıfır olduğu için toplam 9 basamaklıdır.',
  },
  {
    id: 'br-mat-18',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    stem: 'Bir kenarı 2⁴ cm olan karenin alanı kaç cm²’dir?',
    options: ['2⁶', '2⁸', '2¹⁶', '4⁸'],
    correctIndex: 1,
    explanation:
      'Karenin alanı = (kenar)² = (2⁴)² = 2⁸ cm².',
  },
  {
    id: 'br-mat-19',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    stem: '(27² · 9⁻¹) / 3³ işleminin sonucu kaçtır?',
    options: ['1', '3', '9', '27'],
    correctIndex: 1,
    explanation:
      '27² = 3⁶, 9⁻¹ = 3⁻². Pay: 3⁶ · 3⁻² = 3⁴. Bölüm: 3⁴ / 3³ = 3¹ = 3.',
  },
  {
    id: 'br-mat-20',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    stem: '0,032 × 10⁶ sayısının bilimsel gösterimi aşağıdakilerden hangisidir?',
    options: ['3,2 × 10⁴', '3,2 × 10⁸', '32 × 10³', '0,32 × 10⁵'],
    correctIndex: 0,
    explanation:
      '0,032 = 3,2 × 10⁻². Çarpım: 3,2 × 10⁻² × 10⁶ = 3,2 × 10⁴.',
  },

  // ===================== FEN BİLİMLERİ (20 Soru: 10 fen-1 + 10 fen-2) =====================
  {
    id: 'br-fen-1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: 'Dünya’da mevsimlerin oluşmasının iki temel nedeni aşağıdakilerden hangisinde birlikte verilmiştir?',
    options: [
      'Dünya’nın kendi ekseni etrafında dönmesi ve Güneş’e yaklaşması',
      'Eksen eğikliği ve Dünya’nın Güneş etrafında dolanma hareketi',
      'Ay’ın evreleri ve atmosfer basıncı',
      'Sadece okyanus akıntıları ve rüzgârlar',
    ],
    correctIndex: 1,
    explanation:
      'Mevsimlerin oluşumunun temel nedeni Dünya’nın 23° 27′ eksen eğikliği ile Güneş etrafındaki dolanma hareketidir.',
  },
  {
    id: 'br-fen-2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: '21 Aralık tarihinde Güneş ışınları öğle vakti hangi enleme dik açıyla düşer?',
    options: ['Ekvator', 'Yengeç Dönencesi', 'Oğlak Dönencesi', 'Kuzey Kutup Dairesi'],
    correctIndex: 2,
    explanation:
      '21 Aralık’ta Güneş ışınları Güney Yarım Küre’deki Oğlak Dönencesi’ne dik gelir; KYK’de kış, GYK’de yaz başlar.',
  },
  {
    id: 'br-fen-3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: 'Güneş ışınlarının birim yüzeye bıraktığı ısı enerjisinin en fazla olduğu durum aşağıdakilerden hangisidir?',
    options: [
      'Işınların çok eğik açıyla gelmesi',
      'Işınların dik veya dike yakın açıyla gelmesi',
      'Gölge boyunun en uzun olduğu an',
      'Kış gündönümünün yaşandığı yarım küre',
    ],
    correctIndex: 1,
    explanation:
      'Güneş ışınları dik açıyla düştüğünde daha dar bir alanı aydınlatır; birim yüzeye düşen enerji miktarı en fazla olur.',
  },
  {
    id: 'br-fen-4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: '21 Haziran tarihinden itibaren Kuzey Yarım Küre’de gündüz süreleri nasıl değişmeye başlar?',
    options: [
      'Sürekli uzamaya devam eder.',
      'En uzun gündüz yaşandığı için kısalmaya başlar.',
      'Hemen geceyle eşitlenir.',
      'Hiç değişmeden sabit kalır.',
    ],
    correctIndex: 1,
    explanation:
      '21 Haziran’da KYK’de en uzun gündüz yaşanır; bu tarihten sonra gündüzler kısalmaya, geceler uzamaya başlar.',
  },
  {
    id: 'br-fen-5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: 'Aşağıdaki ifadelerden hangisi “iklim” kavramına aittir?',
    options: [
      'Bugün öğleden sonra İstanbul’da sağanak yağmur bekleniyor.',
      'Yarın sabah Ankara’da yoğun sis görülecek.',
      'Karadeniz Bölgesi’nde yıl boyunca yağışlı ve ılıman koşullar hâkimdir.',
      'Bu akşam rüzgâr kuzeyden sert esecek.',
    ],
    correctIndex: 2,
    explanation:
      'Geniş bir bölgede uzun yıllar (30–40 yıl) gözlenen ortalama hava koşulları iklimdir.',
  },
  {
    id: 'br-fen-6',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: 'Rüzgârın yönü ve basınç alanları ile ilgili aşağıdaki ifadelerden hangisi doğrudur?',
    options: [
      'Alçak basınç alanından yüksek basınç alanına doğru eser.',
      'Yüksek basınç alanından alçak basınç alanına doğru yatay olarak eser.',
      'Sadece gece saatlerinde oluşur.',
      'Sıcaklık farkından tamamen bağımsızdır.',
    ],
    correctIndex: 1,
    explanation:
      'Rüzgâr daima soğuk/yüksek basınç alanından sıcak/alçak basınç alanına doğru yatay yönlü hava hareketidir.',
  },
  {
    id: 'br-fen-7',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    stem: 'Alçak basınç alanlarında hava hareketinin yönü ve bulutluluk durumu nasıldır?',
    options: [
      'Alçalıcı hava hareketi görülür, hava genellikle açıktır.',
      'Yükselici hava hareketi görülür, bulutlanma ve yağış ihtimali yüksektir.',
      'Hava tamamen hareketsizdir.',
      'Sadece kar yağışı görülür.',
    ],
    correctIndex: 1,
    explanation:
      'Isınan hava yükselir (yükselici hava hareketi), soğuyup yoğunlaşarak bulut ve yağış oluşturabilir.',
  },
  {
    id: 'br-fen-8',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    stem: 'Hava olaylarını inceleyen bilim dalı ve bu alanda çalışan uzman çifti aşağıdakilerden hangisidir?',
    options: [
      'Klimatoloji – Meteorolog',
      'Meteoroloji – Klimatolog',
      'Meteoroloji – Meteorolog',
      'Biyoloji – Klimatolog',
    ],
    correctIndex: 2,
    explanation:
      'Günlük/kısa süreli hava olaylarını meteoroloji bilimi inceler ve uzmanlarına meteorolog denir.',
  },
  {
    id: 'br-fen-9',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    stem: 'Soğuk kış sabahlarında havadaki su buharının yeryüzündeki yaprak ve arabaların üzerinde doğrudan buz kristallerine dönüşmesine ne ad verilir?',
    options: ['Çiy', 'Kırağı', 'Sis', 'Dolu'],
    correctIndex: 1,
    explanation:
      'Sıvı hâle geçmeden doğrudan katı buz kristallerine dönüşüm olayı kırağıdır; sıvı damlacıklara dönüşüm ise çiydir.',
  },
  {
    id: 'br-fen-10',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    stem: '21 Mart ve 23 Eylül tarihlerinde Dünya’nın her yerinde 12 saat gece ve 12 saat gündüz yaşanmasının temel nedeni nedir?',
    options: [
      'Güneş ışınlarının Ekvator’a dik gelmesi',
      'Dünya’nın kendi ekseni etrafında durması',
      'Ay’ın Güneş’i tamamen örtmesi',
      'Yörünge şeklinin kare olması',
    ],
    correctIndex: 0,
    explanation:
      'Ekinoks tarihlerinde eksen eğikliğinin etkisi ortadan kalkar ve Güneş ışınları öğle vakti Ekvator’a dik düşer.',
  },
  // --- fen-2: DNA ve Genetik Kod (10 soru) ---
  {
    id: 'br-fen-11',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    stem: 'Kalıtsal yapıların karmaşıktan basite (büyükten küçüğe) doğru sıralaması aşağıdakilerden hangisidir?',
    options: [
      'Nükleotid → Gen → DNA → Kromozom',
      'Kromozom → DNA → Gen → Nükleotid',
      'DNA → Kromozom → Nükleotid → Gen',
      'Gen → DNA → Kromozom → Nükleotid',
    ],
    correctIndex: 1,
    explanation:
      'KediGeni kodlaması: Kromozom > DNA > Gen > Nükleotid.',
  },
  {
    id: 'br-fen-12',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    stem: 'Bir DNA molekülünün tek zincirindeki baz dizilimi “A – C – T – G – A” ise tamamlayıcı (karşı) zincirin dizilimi nedir?',
    options: [
      'T – G – A – C – T',
      'A – C – T – G – A',
      'G – T – C – A – G',
      'T – C – A – G – T',
    ],
    correctIndex: 0,
    explanation:
      'DNA’da daima A karşısına T, G karşısına C gelir: T – G – A – C – T.',
  },
  {
    id: 'br-fen-13',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    stem: 'Bir nükleotidin yapısında aşağıdakilerden hangisi kesinlikle ortak olarak bulunur?',
    options: [
      'Yalnızca Adenin organik bazı',
      'Fosfat ve deoksiriboz şekeri',
      'Riboz şekeri',
      'Sadece Guanin bazı',
    ],
    correctIndex: 1,
    explanation:
      'Tüm DNA nükleotidlerinde 1 fosfat ve 1 deoksiriboz şekeri ortaktır; nükleotide adını organik baz verir.',
  },
  {
    id: 'br-fen-14',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Toplam 800 nükleotid bulunan bir DNA’da 150 adet Sitozin (C) varsa kaç adet Timin (T) bulunur?',
    options: ['150', '200', '250', '350'],
    correctIndex: 2,
    explanation:
      'G = C = 150 → G + C = 300. Kalan A + T = 800 − 300 = 500 → T = 500 ÷ 2 = 250.',
  },
  {
    id: 'br-fen-15',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Bezelyelerde uzun boy geni (U) kısa boy genine (u) baskındır. İki melez uzun boylu bezelyenin (Uu × Uu) çaprazlanması sonucu kısa boylu bezelye oluşma olasılığı yüzde kaçtır?',
    options: ['%0', '%25', '%50', '%75'],
    correctIndex: 1,
    explanation:
      'Uu × Uu → UU, Uu, Uu, uu. Kısa boy (uu) oranı 1/4 = %25’tir.',
  },
  {
    id: 'br-fen-16',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'İnsanlarda bebeğin cinsiyetinin belirlenmesiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?',
    options: [
      'Cinsiyeti yalnızca anneden gelen kromozom belirler.',
      'Babadan X kromozomu gelirse kız, Y kromozomu gelirse erkek bebek olur.',
      'Anneden Y kromozomu gelir.',
      'Bebeğin kız olma ihtimali erkek olma ihtimalinden büyüktür.',
    ],
    correctIndex: 1,
    explanation:
      'Anne her zaman X kromozomu verir; babadan X gelirse XX (kız), Y gelirse XY (erkek) olur. Her doğumda olasılık %50’dir.',
  },
  {
    id: 'br-fen-17',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Aşağıdakilerden hangisi bir MODİFİKASYON örneğidir?',
    options: [
      'Altı parmaklılık',
      'Van kedisinin gözlerinin farklı renkte olması',
      'Güneşte uzun süre kalan bir kişinin teninin bronzlaşması',
      'Down sendromu',
    ],
    correctIndex: 2,
    explanation:
      'Bronzlaşma çevre (güneş ışığı) etkisiyle genlerin işleyişindeki geçici değişimdir; kalıtsal değildir.',
  },
  {
    id: 'br-fen-18',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Mutasyon ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
    options: [
      'Genin veya kromozomun yapısındaki değişimlerdir.',
      'Vücut hücrelerindeki mutasyonlar sonraki nesillere aktarılır.',
      'Radyasyon ve kimyasal maddeler mutasyona neden olabilir.',
      'Üreme hücrelerindeki mutasyonlar kalıtsal olabilir.',
    ],
    correctIndex: 1,
    explanation:
      'Vücut (soma) hücrelerindeki mutasyonlar yalnızca o bireyi etkiler, yavru döllere aktarılmaz.',
  },
  {
    id: 'br-fen-19',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Zor',
    stem: 'Kaktüslerin yapraklarının diken şeklinde olması ve gövdelerinde su depolaması aşağıdaki kavramlardan hangisine örnektir?',
    options: ['Mutasyon', 'Modifikasyon', 'Adaptasyon', 'Klonlama'],
    correctIndex: 2,
    explanation:
      'Kaktüsün çöl yaşamına uyum sağlaması kalıtsal bir adaptasyondur ve yaşama/üreme şansını artırır.',
  },
  {
    id: 'br-fen-20',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Zor',
    stem: 'Şeker hastaları için insülin hormonu üreten bakterilerin geliştirilmesi hangi biyoteknoloji uygulamasına örnektir?',
    options: ['Gen aktarımı', 'Yapay seçilim', 'Doğal seçilim', 'Geleneksel ıslah'],
    correctIndex: 0,
    explanation:
      'İnsülin üreten insan geninin bakteriye aktarılması modern biyoteknolojide gen aktarımıdır.',
  },
];
