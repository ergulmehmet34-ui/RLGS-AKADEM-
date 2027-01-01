import { QuizQuestion } from '../types/lgs';

/**
 * 1. ve 2. Ünite Yeni Nesil Genel Deneme — Sayısal Bölüm (40 Soru)
 * Matematik: 20 soru (10 mat-1 + 10 mat-2)
 * Fen Bilimleri: 20 soru (10 fen-1 + 10 fen-2)
 */
export const YENI_NESIL_12_SAYISAL: QuizQuestion[] = [
  // ===================== MATEMATİK (mat-1: 10 soru) =====================
  {
    id: 'yn-mat-1',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    context:
      'Aşağıda kenar uzunlukları metre cinsinden birer tam sayı olan ve birer kenarları ortak bulunan Salon ile Mutfak bölümlerinin krokisi verilmiştir. Ortak kenar uzunluğunun 2 metreden büyük olduğu bilinmektedir.',
    visual: {
      kind: 'rect-grid',
      title: 'Dikdörtgen Ev Planı (Ortak Kenarlı Bölümler)',
      viewW: 440,
      viewH: 150,
      rects: [
        { x: 40, y: 30, w: 220, h: 90, label: 'SALON', sub: '42 m²', fill: '#EFF6FF' },
        { x: 260, y: 30, w: 140, h: 90, label: 'MUTFAK', sub: '28 m²', fill: '#ECFDF5' },
      ],
      dimensions: [
        { x1: 22, y1: 30, x2: 22, y2: 120, text: 'x m', tx: 16, ty: 78 },
      ],
      note: 'Şekil ölçekli çizilmemiştir.',
    },
    stem: 'Buna göre bu iki bölümün birlikte oluşturduğu dikdörtgen bölgenin çevresi en az kaç metredir?',
    options: ['34', '38', '42', '48'],
    correctIndex: 0,
    explanation:
      'Ortak kenar (x), hem 42’nin hem de 28’in ortak böleni olmalıdır. EBOB(42, 28) = 14 olduğundan x ∈ {7, 14} (x > 2). x = 14 m olursa uzun kenar 3 + 2 = 5 m, çevre = 2(14 + 5) = 38 m olur. x = 7 m olursa uzun kenar 6 + 4 = 10 m, çevre = 2(7 + 10) = 34 m olur. En küçük çevre 34 m’dir.',
  },
  {
    id: 'yn-mat-2',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Bir kırtasiye deposunda ayrıt uzunlukları 12 cm ve 18 cm olan küp biçimindeki iki farklı kutu türü, tabandan tavana hiç boşluk kalmayacak biçimde ayrı ayrı üst üste dizilebilmektedir.',
    visual: {
      kind: 'card-row',
      title: 'Depo Rafı ve Kutu Ölçüleri',
      cards: [
        { label: 'A Tipi Kutu', value: '12 cm', sub: 'Küp yükseklik' },
        { label: 'B Tipi Kutu', value: '18 cm', sub: 'Küp yükseklik' },
        { label: 'Raf Yüksekliği', value: '200–250 cm', sub: 'Aralık şartı', highlight: true },
        { label: 'Yerleşim', value: 'Boşluksuz', sub: 'İki tür de tam sığar' },
      ],
    },
    stem: 'Buna göre bu raf yüksekliğinde A ve B tipi kutulardan birer sütun oluşturulduğunda toplam kaç kutu kullanılır?',
    options: ['24', '27', '30', '35'],
    correctIndex: 2,
    explanation:
      'Raf yüksekliği 12 ve 18’in ortak katıdır: EKOK(12, 18) = 36 cm. 200 ile 250 cm arasındaki tek kat 36 × 6 = 216 cm’dir. A sütunu: 216 ÷ 12 = 18 kutu, B sütunu: 216 ÷ 18 = 12 kutu. Toplam = 18 + 12 = 30 kutu.',
  },
  {
    id: 'yn-mat-3',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Kenar uzunlukları 48 m ve 72 m olan dikdörtgen şeklindeki bir okul bahçesinin çevresine, köşelere de birer tane gelecek şekilde eşit aralıklarla güneş enerjili aydınlatma direkleri dikilecektir. Bir direğin maliyeti 250 TL’dir.',
    visual: {
      kind: 'rect-grid',
      title: 'Okul Bahçesi Çevre Aydınlatma Planı',
      viewW: 440,
      viewH: 150,
      rects: [
        { x: 60, y: 28, w: 320, h: 92, label: 'OKUL BAHÇESİ', sub: '1 Direk = 250 TL', fill: '#F0FDF4' },
      ],
      dimensions: [
        { x1: 60, y1: 16, x2: 380, y2: 16, text: '72 m', tx: 220, ty: 12 },
        { x1: 398, y1: 28, x2: 398, y2: 120, text: '48 m', tx: 418, ty: 78 },
      ],
    },
    stem: 'Bu iş için en az sayıda direk kullanıldığında toplam maliyet kaç TL olur?',
    options: ['2.000', '2.500', '3.000', '3.500'],
    correctIndex: 1,
    explanation:
      'En az direk için aralık en büyük olmalı: EBOB(48, 72) = 24 m. Çevre = 2 × (48 + 72) = 240 m. Direk sayısı = 240 ÷ 24 = 10 direk. Toplam maliyet = 10 × 250 = 2.500 TL.',
  },
  {
    id: 'yn-mat-4',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    context:
      'Bir hastanenin acil servisinde çalışan üç hemşirenin nöbet tutma aralıkları aşağıdaki tabloda verilmiştir. Üç hemşire ilk kez bir Pazartesi günü birlikte nöbet tutmuşlardır.',
    visual: {
      kind: 'table',
      title: 'Hemşire Nöbet Periyotları',
      headers: ['Hemşire', 'Nöbet Aralığı', 'İlk Ortak Nöbet'],
      rows: [
        ['Deniz', 'Her 4 günde bir', 'Pazartesi'],
        ['Ebru', 'Her 6 günde bir', 'Pazartesi'],
        ['Selin', 'Her 8 günde bir', 'Pazartesi'],
      ],
    },
    stem: 'Buna göre bu üç hemşire 3. kez birlikte hangi gün nöbet tutarlar?',
    options: ['Cuma', 'Cumartesi', 'Pazar', 'Salı'],
    correctIndex: 2,
    explanation:
      'Birlikte nöbet periyodu EKOK(4, 6, 8) = 24 gündür. 1. ortak nöbet 0. gün (Pazartesi), 2. ortak nöbet 24. gün, 3. ortak nöbet 48. gündedir. 48 ÷ 7 = 6 kalan 6 olduğundan Pazartesi’den 6 gün sonrası Pazar günüdür.',
  },
  {
    id: 'yn-mat-5',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Bir market yöneticisi dört farklı ürün grubuna stok numarası verirken pozitif tam sayı çarpan sayısı en fazla olan numarayı “öncelikli raf” olarak seçecektir.',
    visual: {
      kind: 'card-row',
      title: 'Ürün Stok Kodları',
      cards: [
        { label: '1. Ürün', value: '36', sub: 'Kuru gıda' },
        { label: '2. Ürün', value: '45', sub: 'İçecek' },
        { label: '3. Ürün', value: '48', sub: 'Temizlik' },
        { label: '4. Ürün', value: '72', sub: 'Kırtasiye' },
      ],
    },
    stem: 'Öncelikli raf olarak seçilen ürün kodu ve bu kodun pozitif çarpan sayısı aşağıdakilerden hangisidir?',
    options: ['48 — 10 çarpan', '36 — 9 çarpan', '72 — 12 çarpan', '45 — 8 çarpan'],
    correctIndex: 2,
    explanation:
      '36 = 2²·3² → (2+1)(2+1) = 9 çarpan; 45 = 3²·5¹ → 6 çarpan; 48 = 2⁴·3¹ → 10 çarpan; 72 = 2³·3² → (3+1)(2+1) = 12 çarpan. En fazla çarpan sayısı 72’dedir (12 çarpan).',
  },
  {
    id: 'yn-mat-6',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Bir marangoz alanı 60 cm² olan dikdörtgen şeklinde ahşap bir plaka kesecektir. Plakanın kenar uzunlukları santimetre cinsinden aralarında asal doğal sayılardan seçilecektir.',
    visual: {
      kind: 'rect-grid',
      title: 'Ahşap Plaka Şartı',
      viewW: 400,
      viewH: 130,
      rects: [
        { x: 90, y: 24, w: 220, h: 82, label: 'Alan = 60 cm²', sub: 'EBOB(a, b) = 1', fill: '#FEF3C7', stroke: '#B45309' },
      ],
      dimensions: [
        { x1: 90, y1: 14, x2: 310, y2: 14, text: 'a cm', tx: 200, ty: 10 },
        { x1: 325, y1: 24, x2: 325, y2: 106, text: 'b cm', tx: 348, ty: 68 },
      ],
    },
    stem: 'Buna göre kesilen ahşap plakanın çevre uzunluğu en az kaç santimetredir?',
    options: ['32', '34', '38', '46'],
    correctIndex: 1,
    explanation:
      'Çarpımı 60 olan ve aralarında asal çiftler: (1, 60) → çevre 122; (3, 20) → çevre 46; (4, 15) → çevre 38; (5, 12) → çevre 34. En az çevre 2(5 + 12) = 34 cm’dir.',
  },
  {
    id: 'yn-mat-7',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    context:
      'Bir okul kütüphanesindeki hikâye kitapları 8’erli veya 12’şerli paketlendiğinde her iki durumda da 5 kitap artmaktadır. Kütüphanedeki kitap sayısının 150’den fazla ve 200’den az olduğu biliniyor.',
    visual: {
      kind: 'table',
      title: 'Paketleme Deneme Sonuçları',
      headers: ['Paket Türü', 'Paket İçi Adet', 'Artan Kitap'],
      rows: [
        ['Küçük Paket', '8 kitap', '5 kitap'],
        ['Büyük Paket', '12 kitap', '5 kitap'],
      ],
      footnote: 'Toplam kitap sayısı: 150 < N < 200',
    },
    stem: 'Buna göre bu kütüphanede en fazla kaç hikâye kitabı vardır?',
    options: ['173', '185', '192', '197'],
    correctIndex: 3,
    explanation:
      '5 çıkarıldığında sayı hem 8’e hem 12’ye tam bölünür. EKOK(8, 12) = 24. 150 ile 200 arasında 24k + 5 biçimindeki sayılar: 24×7 + 5 = 173 ve 24×8 + 5 = 197. En fazla 197 kitap vardır.',
  },
  {
    id: 'yn-mat-8',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda bir A doğal sayısının asal çarpan algoritması uygulanmış hâli gösterilmiştir. Her harf farklı bir doğal sayıyı temsil etmektedir.',
    visual: {
      kind: 'table',
      title: 'Asal Çarpan Algoritması',
      headers: ['Sayı', 'Asal Bölen'],
      rows: [
        ['A', '2'],
        ['B', '2'],
        ['C', '3'],
        ['D', '5'],
        ['E', '7'],
        ['1', '—'],
      ],
    },
    stem: 'Buna göre A − (B + C) işleminin sonucu kaçtır?',
    options: ['70', '105', '140', '210'],
    correctIndex: 1,
    explanation:
      'Aşağıdan yukarıya çarpılarak bulunur: E = 1×7 = 7, D = 7×5 = 35, C = 35×3 = 105, B = 105×2 = 210, A = 210×2 = 420. Sonuç: 420 − (210 + 105) = 105.',
  },
  {
    id: 'yn-mat-9',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    context:
      'Kenar uzunlukları 80 cm ve 120 cm olan dikdörtgen şeklindeki bir mantar pano, hiç boşluk kalmayacak biçimde eş kare parçalara ayrılacaktır. Oluşacak karelerin bir kenar uzunluğu 15 cm’den büyük olmak zorundadır.',
    visual: {
      kind: 'rect-grid',
      title: 'Mantar Pano Bölme Şeması',
      viewW: 440,
      viewH: 150,
      rects: [
        { x: 70, y: 26, w: 300, h: 96, label: '80 cm × 120 cm', sub: 'Kare kenarı > 15 cm', fill: '#F8FAFC' },
      ],
    },
    stem: 'Bu koşula uygun olarak pano en fazla kaç eş kare parçaya ayrılabilir?',
    options: ['6', '12', '24', '36'],
    correctIndex: 2,
    explanation:
      'EBOB(80, 120) = 40. 40’ın 15’ten büyük pozitif bölenleri 20 cm ve 40 cm’dir. En fazla parça sayısı için küçük kenar (20 cm) seçilir: (80 ÷ 20) × (120 ÷ 20) = 4 × 6 = 24 kare.',
  },
  {
    id: 'yn-mat-10',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Zor',
    context:
      'Bir okulda 1’den 30’a kadar numaralandırılmış 30 spor dolabı vardır. Öğrenciler yalnızca pozitif tam sayı çarpan sayısı tam olarak 3 tane olan dolaplara madalya yerleştirecektir.',
    visual: {
      kind: 'number-line',
      title: 'Spor Dolabı Numara Aralığı',
      min: 1,
      max: 30,
      ticks: [
        { val: 1, label: '1' },
        { val: 10, label: '10' },
        { val: 20, label: '20' },
        { val: 30, label: '30' },
      ],
      highlight: { from: 1, to: 30, label: 'Tam olarak 3 çarpanı olan sayılar' },
    },
    stem: 'Buna göre toplam kaç dolaba madalya yerleştirilir?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation:
      'Bir sayının tam olarak 3 pozitif çarpanı olması için bir asal sayının karesi (p²) olması gerekir. 1–30 arasındaki asal kareler: 2² = 4, 3² = 9 ve 5² = 25’tir. Toplam 3 dolap vardır.',
  },

  // ===================== MATEMATİK (mat-2: 10 soru) =====================
  {
    id: 'yn-mat-11',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Bir biyoloji laboratuvarında incelenen bakteri kültürünün başlangıç sayısı ve çoğalma hızı aşağıdaki grafik notunda gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Bakteri Çoğalma Deneyi',
      cards: [
        { label: 'Başlangıç', value: '2⁴', sub: '16 bakteri' },
        { label: 'Süre Adımı', value: 'Her 20 dk', sub: 'İkiye katlanır' },
        { label: 'Toplam Süre', value: '2 saat', sub: '120 dakika', highlight: true },
        { label: 'İstenen', value: 'Son Sayı', sub: 'Üslü biçimde' },
      ],
    },
    stem: '2 saatin sonunda kaptaki toplam bakteri sayısı aşağıdakilerden hangisidir?',
    options: ['2⁸', '2⁹', '2¹⁰', '2¹²'],
    correctIndex: 2,
    explanation:
      '2 saat = 120 dakika olduğundan 120 ÷ 20 = 6 kez ikiye katlanma gerçekleşir. Son bakteri sayısı = 2⁴ × 2⁶ = 2¹⁰ olur.',
  },
  {
    id: 'yn-mat-12',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    context:
      'Bir öğrencinin 2⁵ GB kapasiteli taşınabilir belleğinde sakladığı dosyaların boyutları aşağıda verilmiştir. (1 GB = 2¹⁰ MB kabul edilecektir.)',
    visual: {
      kind: 'table',
      title: 'Bellek Kullanım Raporu',
      headers: ['Kategori', 'Boyut'],
      rows: [
        ['Toplam Kapasite', '2⁵ GB'],
        ['Fotoğraflar', '2¹² MB'],
        ['Ders Videoları', '2¹³ MB'],
      ],
    },
    stem: 'Buna göre bellekte geriye kalan boş alan kaç MB’dir?',
    options: ['3 · 2¹²', '4 · 2¹²', '5 · 2¹²', '6 · 2¹²'],
    correctIndex: 2,
    explanation:
      'Toplam kapasite = 2⁵ × 2¹⁰ = 2¹⁵ = 8 · 2¹² MB. Kullanılan = 2¹² + 2¹³ = 2¹² + 2 · 2¹² = 3 · 2¹² MB. Kalan boş alan = 8 · 2¹² − 3 · 2¹² = 5 · 2¹² MB.',
  },
  {
    id: 'yn-mat-13',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Bir belediyenin Sıfır Atık raporuna göre yılda 4,5 × 10⁴ kg kâğıt geri dönüştürülmektedir. 1 kg kâğıdın geri dönüşümü yaklaşık 2 × 10³ litre su tasarrufu sağlamaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Sıfır Atık Tasarruf Verileri',
      cards: [
        { label: 'Yıllık Kâğıt', value: '4,5 × 10⁴ kg', sub: 'Geri dönüşüm' },
        { label: 'Su Tasarrufu', value: '2 × 10³ L', sub: 'Her 1 kg için' },
      ],
    },
    stem: 'Bu belediyenin bir yılda sağladığı toplam su tasarrufunun litre cinsinden bilimsel gösterimi hangisidir?',
    options: ['9 × 10⁶', '9 × 10⁷', '0,9 × 10⁸', '90 × 10⁶'],
    correctIndex: 1,
    explanation:
      '(4,5 × 10⁴) × (2 × 10³) = (4,5 × 2) × 10⁴⁺³ = 9 × 10⁷ litre. 1 ≤ 9 < 10 olduğundan bilimsel gösterimdir.',
  },
  {
    id: 'yn-mat-14',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Dört öğrencinin 100 m koşusunu tamamlama sürelerinin 10’un tam sayı kuvvetleriyle çözümlenmiş biçimleri tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: '100 Metre Koşu Dereceleri (saniye)',
      headers: ['Öğrenci', 'Çözümlenmiş Süre'],
      rows: [
        ['Ali', '1·10¹ + 2·10⁰ + 4·10⁻¹ + 5·10⁻²'],
        ['Batu', '1·10¹ + 2·10⁰ + 5·10⁻²'],
        ['Cem', '1·10¹ + 2·10⁰ + 4·10⁻² + 9·10⁻³'],
        ['Demir', '1·10¹ + 2·10⁰ + 3·10⁻¹'],
      ],
    },
    stem: 'Koşuyu en kısa sürede tamamlayarak birinci olan öğrenci kimdir?',
    options: ['Ali', 'Batu', 'Cem', 'Demir'],
    correctIndex: 2,
    explanation:
      'Süreler ondalık olarak: Ali = 12,45 sn; Batu = 12,05 sn; Cem = 12,049 sn; Demir = 12,30 sn. En küçük süre 12,049 sn ile Cem’e aittir.',
  },
  {
    id: 'yn-mat-15',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Dört laboratuvar ölçüm kartında aynı büyüklükteki mikroskobik kütleler 10’un farklı kuvvetleri kullanılarak yazılmıştır.',
    visual: {
      kind: 'card-row',
      title: 'Ölçüm Kartları',
      cards: [
        { label: 'K Kartı', value: '0,045 × 10⁵' },
        { label: 'L Kartı', value: '450 × 10²' },
        { label: 'M Kartı', value: '0,00045 × 10⁹' },
        { label: 'N Kartı', value: '4,5 × 10²' },
      ],
    },
    stem: 'Kartlardaki değerlerin küçükten büyüğe doğru sıralanışı aşağıdakilerden hangisidir?',
    options: ['N < K < L < M', 'K < N < L < M', 'N < L < K < M', 'N < K < M < L'],
    correctIndex: 0,
    explanation:
      'Değerleri hesaplayalım: K = 4 500, L = 45 000, M = 450 000, N = 450. Küçükten büyüğe sıralama: N < K < L < M.',
  },
  {
    id: 'yn-mat-16',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    context:
      'Bir veri merkezi üç farklı sunucunun yıllık işlem kapasitesini aşağıdaki gibi üslü ifade biçiminde kaydetmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Sunucu Kapasite Kartları',
      cards: [
        { label: 'a Sunucusu', value: '2⁴⁰', sub: 'işlem/yıl' },
        { label: 'b Sunucusu', value: '3³⁰', sub: 'işlem/yıl' },
        { label: 'c Sunucusu', value: '5²⁰', sub: 'işlem/yıl' },
      ],
    },
    stem: 'Bu kapasitelerin büyükten küçüğe doğru sıralanışı hangisidir?',
    options: ['a > b > c', 'b > c > a', 'c > b > a', 'b > a > c'],
    correctIndex: 1,
    explanation:
      'Üsleri EBOB(40, 30, 20) = 10’da eşitleyelim: a = (2⁴)¹⁰ = 16¹⁰, b = (3³)¹⁰ = 27¹⁰, c = (5²)¹⁰ = 25¹⁰. 27 > 25 > 16 olduğundan b > c > a.',
  },
  {
    id: 'yn-mat-17',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    context:
      'Dikdörtgen şeklindeki bir yürüyüş parkurunun kısa kenarı 3⁸ cm, uzun kenarı ise 27³ cm olarak ölçülmüştür.',
    visual: {
      kind: 'rect-grid',
      title: 'Yürüyüş Parkuru Ölçüleri',
      viewW: 420,
      viewH: 136,
      rects: [
        { x: 65, y: 26, w: 290, h: 84, label: 'PARKUR', fill: '#EFF6FF' },
      ],
      dimensions: [
        { x1: 65, y1: 14, x2: 355, y2: 14, text: '27³ cm', tx: 210, ty: 10 },
        { x1: 374, y1: 26, x2: 374, y2: 110, text: '3⁸ cm', tx: 396, ty: 72 },
      ],
    },
    stem: 'Bu parkurun çevresi kaç santimetredir?',
    options: ['4 · 3⁸', '6 · 3⁸', '8 · 3⁸', '9 · 3⁸'],
    correctIndex: 2,
    explanation:
      '27³ = (3³)³ = 3⁹ = 3 · 3⁸. Çevre = 2 × (3⁸ + 3 · 3⁸) = 2 × (4 · 3⁸) = 8 · 3⁸ cm.',
  },
  {
    id: 'yn-mat-18',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Bir sınıf etkinliğinde tahtaya aşağıdaki dört üslü ifade kartı asılmıştır. Öğrencilerden en büyük negatif değer ile en küçük pozitif değeri çarpmaları istenmektedir.',
    visual: {
      kind: 'card-row',
      title: 'İşaret ve Negatif Üs Kartları',
      cards: [
        { label: 'A Kartı', value: '−2⁴' },
        { label: 'B Kartı', value: '(−2)³' },
        { label: 'C Kartı', value: '(1/2)⁻³' },
        { label: 'D Kartı', value: '(−1/3)⁻²' },
      ],
    },
    stem: 'Öğrencilerin bulması gereken doğru sonuç kaçtır?',
    options: ['−144', '−128', '−72', '−64'],
    correctIndex: 3,
    explanation:
      'A = −16, B = −8, C = 2³ = 8, D = (−3)² = 9. En büyük negatif değer −8’dir (−8 > −16). En küçük pozitif değer 8’dir. Çarpım = (−8) × 8 = −64.',
  },
  {
    id: 'yn-mat-19',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    context:
      'Bir yüzünün alanı 2¹² cm² olan kare şeklindeki bir kâğıt, her adımda tam ortasından ikiye katlanmaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Katlama Adımları',
      cards: [
        { label: 'Başlangıç', value: '2¹² cm²', sub: 'Tek kat' },
        { label: '1. Katlama', value: '2¹¹ cm²', sub: '2 kat' },
        { label: '2. Katlama', value: '2¹⁰ cm²', sub: '4 kat' },
        { label: '5. Katlama', value: '? cm²', sub: 'İstenen', highlight: true },
      ],
    },
    stem: '5. katlamanın sonunda oluşan katmanlı kâğıdın üst yüzey alanı kaç cm²’dir?',
    options: ['64', '128', '256', '512'],
    correctIndex: 1,
    explanation:
      'Her katlamada üst yüzey alanı yarıya iner (÷ 2). 5. katlama sonunda alan = 2¹² ÷ 2⁵ = 2⁷ = 128 cm².',
  },
  {
    id: 'yn-mat-20',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Zor',
    context:
      'Mikrobiyoloji dersinde bir damla suda 2,5 × 10⁶ adet mikroorganizma bulunduğu ölçülmüştür. Bir yemek kaşığı yaklaşık 4 × 10² damla su almaktadır.',
    visual: {
      kind: 'table',
      title: 'Su Örneği Ölçüm Tablosu',
      headers: ['Ölçüm Birimi', 'Değer'],
      rows: [
        ['1 damladaki mikroorganizma', '2,5 × 10⁶'],
        ['1 kaşıktaki damla sayısı', '4 × 10²'],
        ['İncelenen kaşık sayısı', '10'],
      ],
    },
    stem: 'Buna göre 10 yemek kaşığı sudaki toplam mikroorganizma sayısının bilimsel gösterimi hangisidir?',
    options: ['1 × 10⁹', '1 × 10¹⁰', '10 × 10⁹', '2,5 × 10⁹'],
    correctIndex: 1,
    explanation:
      'Toplam = (2,5 × 10⁶) × (4 × 10²) × 10¹ = (2,5 × 4) × 10⁶⁺²⁺¹ = 10 × 10⁹ = 1 × 10¹⁰. 1 ≤ 1 < 10 şartını sağlayan bilimsel gösterim 1 × 10¹⁰’dur.',
  },

  // ===================== FEN BİLİMLERİ (fen-1: 10 soru) =====================
  {
    id: 'yn-fen-1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Aşağıda Dünya’nın eksen eğikliği (23°27’) korunarak Güneş etrafındaki dolanma hareketine ait dört konum gösterilmiştir.',
    visual: {
      kind: 'earth-orbit',
      title: 'Dünya’nın Güneş Etrafındaki Dolanım Konumları',
      activePositions: ['jun', 'dec'],
      note: 'Konum I: 21 Haziran · Konum III: 21 Aralık',
    },
    stem: 'Dünya Konum I’den Konum III’e ilerlerken Güney Yarım Küre’de yaşayan bir öğrenci hangi değişimleri gözlemler?',
    options: [
      'Gündüz süreleri sürekli kısalır, yaz mevsiminden kışa geçilir.',
      'Gündüz süreleri uzar, kış mevsiminden yaza doğru geçiş yaşanır.',
      'Gece ve gündüz süreleri hiç değişmez, hep 12 saat kalır.',
      'Öğle vakti güneş ışınlarının geliş açısı sürekli küçülür.',
    ],
    correctIndex: 1,
    explanation:
      '21 Haziran’da (Konum I) Güney Yarım Küre’de kış başlar ve en uzun gece yaşanır. 21 Aralık’a (Konum III) gidildikçe GYK’de gündüz süreleri uzar ve yaz mevsimine geçilir.',
  },
  {
    id: 'yn-fen-2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki sütun grafiğinde 21 Haziran tarihinde X, Y ve Z şehirlerinde ölçülen gündüz süreleri gösterilmiştir.',
    visual: {
      kind: 'bar-chart',
      title: '21 Haziran Gündüz Süreleri',
      unit: 'saat',
      labels: ['X Şehri', 'Y Şehri', 'Z Şehri'],
      series: [{ name: 'Gündüz Süresi', color: '#047857', values: [15, 12, 9] }],
    },
    stem: 'Grafiğe göre X, Y ve Z şehirlerinin yarım küre / konum eşleştirmesi hangisidir?',
    options: [
      'X: GYK · Y: Ekvator · Z: KYK',
      'X: KYK · Y: Ekvator · Z: GYK',
      'X: Ekvator · Y: KYK · Z: GYK',
      'X: KYK · Y: GYK · Z: Ekvator',
    ],
    correctIndex: 1,
    explanation:
      '21 Haziran’da gündüz süresi 12 saatten uzunsa KYK (X), tam 12 saatse Ekvator (Y), 12 saatten kısaysa GYK’dedir (Z).',
  },
  {
    id: 'yn-fen-3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    context:
      'Bir şehirde yılın dört önemli tarihinde öğle vakti düz zemine dik olarak yerleştirilen 10 m’lik bir direğin gölge boyu ölçülerek çizgi grafiği çizilmiştir.',
    visual: {
      kind: 'line-chart',
      title: 'Öğle Vakti Gölge Boyu Değişimi',
      unit: 'm',
      labels: ['21 Mart', '21 Haz', '23 Eyl', '21 Ara'],
      series: [{ name: 'Gölge Boyu', color: '#0F2D59', values: [8, 3, 8, 16] }],
    },
    stem: 'Bu şehrin konumu ve en sıcak mevsimi ile ilgili aşağıdaki yorumlardan hangisi doğrudur?',
    options: [
      'Güney Yarım Küre’dedir; en sıcak ayı Aralık’tır.',
      'Ekvator üzerindedir; gölge boyu hiç sıfırdan farklı olmaz.',
      'Kuzey Yarım Küre’de Yengeç Dönencesi’nin kuzeyindedir.',
      'Oğlak Dönencesi üzerindedir; 21 Haziran’da kış başlar.',
    ],
    correctIndex: 2,
    explanation:
      'Gölge boyu 21 Haziran’da en kısa (3 m), 21 Aralık’ta en uzun (16 m) olduğundan şehir KYK’dedir. 21 Haziran’da gölge sıfır olmadığı için Yengeç Dönencesi’nin kuzeyinde yer alır.',
  },
  {
    id: 'yn-fen-4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Birbirine komşu K ve L bölgelerinde aynı anda ölçülen sıcaklık ve açık hava basıncı değerleri tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Bölgesel Basınç ve Sıcaklık Ölçümü',
      headers: ['Bölge', 'Sıcaklık', 'Hava Basıncı'],
      rows: [
        ['K Bölgesi', '10 °C', '1024 hPa'],
        ['L Bölgesi', '28 °C', '1004 hPa'],
      ],
    },
    stem: 'Bu verilere göre K ve L bölgeleri arasında aşağıdaki olaylardan hangisi gerçekleşir?',
    options: [
      'Rüzgâr L’den K’ye doğru eser; K’de bulutlanma fazladır.',
      'Rüzgâr K’den L’ye doğru eser; L’de yükselici hava hareketi görülür.',
      'K bölgesinde alçak basınç etkili olduğundan yağış ihtimali yüksektir.',
      'L bölgesinde alçalıcı hava hareketi olduğundan gökyüzü hep açıktır.',
    ],
    correctIndex: 1,
    explanation:
      'Rüzgâr daima yüksek basınçtan (K: soğuk, 1024 hPa) alçak basınca (L: sıcak, 1004 hPa) eser. Alçak basınç alanı olan L’de ısınan hava yükselir ve bulut/yağış ihtimali artar.',
  },
  {
    id: 'yn-fen-5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    context:
      'Aşağıdaki tabloda dört farklı haber/rapor ifadesi numaralandırılarak verilmiştir.',
    visual: {
      kind: 'table',
      title: 'İklim ve Hava Olayı İfadeleri',
      headers: ['No', 'İfade'],
      rows: [
        ['I', 'Antalya’da yaz mevsimi sıcak ve kurak geçer.'],
        ['II', 'Yarın akşam İstanbul’da sağanak yağış bekleniyor.'],
        ['III', 'Karadeniz kıyıları her mevsim yağışlıdır.'],
        ['IV', 'Sivas’ta bu gece zirai don uyarısı yapıldı.'],
      ],
    },
    stem: 'Hangi ifadeler doğrudan iklim özelliği bildirir?',
    options: ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'],
    correctIndex: 1,
    explanation:
      'Uzun yılların ortalaması ve genel özelliği olan I ve III iklimdir. Kısa süreli ve tahmine dayalı II ve IV hava olayıdır.',
  },
  {
    id: 'yn-fen-6',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Bir öğrenci özdeş iki el fenerini eşit süre ve eşit mesafeden aynı tür termometreli zeminlere farklı açılarla tutarak sıcaklık artışını ölçmüştür.',
    visual: {
      kind: 'card-row',
      title: 'Işın Açısı Deney Verileri',
      cards: [
        { label: 'Düzenek A (90°)', value: '+8 °C', sub: 'Aydınlanan alan: S' },
        { label: 'Düzenek B (35°)', value: '+3 °C', sub: 'Aydınlanan alan: 2,2S' },
      ],
      note: 'Her iki düzenekte özdeş fenerler 10 dakika çalıştırılmıştır.',
    },
    stem: 'Bu deneyde öğrencinin değiştirdiği bağımsız değişken ve ulaştığı temel sonuç hangisidir?',
    options: [
      'Bağımsız: Termometre · Sonuç: Eğik ışınlar daha dar alanı ısıtır.',
      'Bağımsız: Işık açısı · Sonuç: Dik gelen ışınlar birim alanı daha fazla ısıtır.',
      'Bağımsız: Süre · Sonuç: Aydınlanan alan arttıkça sıcaklık artar.',
      'Bağımsız: Fener gücü · Sonuç: Sıcaklık artışı açıya bağlı değildir.',
    ],
    correctIndex: 1,
    explanation:
      'Deneyde yalnızca fenerin tutulduğu açı (90° ve 35°) değiştirildiği için bağımsız değişken ışın açısıdır. Dik gelen ışınlar (A) daha dar alanda yoğunlaşıp daha fazla ısınma sağlar.',
  },
  {
    id: 'yn-fen-7',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      '21 Aralık tarihinde X ve Y şehirlerinde öğle vakti birim yüzeye düşen güneş enerjisi miktarları tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: '21 Aralık Birim Yüzey Enerjisi',
      headers: ['Şehir', 'Birim Yüzey Enerjisi'],
      rows: [
        ['X Şehri', '180 J/m²'],
        ['Y Şehri', '420 J/m²'],
      ],
    },
    stem: 'Bu ölçüme göre aşağıdaki çıkarımlardan hangisi kesinlikle doğrudur?',
    options: [
      'Y şehrinde 21 Aralık’ta en uzun gece yaşanır.',
      'X şehrinde yaz mevsimi başlamıştır.',
      'Y şehrinde yaz, X şehrinde kış mevsimi yaşanmaktadır.',
      'İki şehir de aynı yarım kürededir.',
    ],
    correctIndex: 2,
    explanation:
      '21 Aralık’ta Güneş ışınları GYK’ye dik (daha fazla enerji: Y = 420 J/m² → yaz), KYK’ye eğik (daha az enerji: X = 180 J/m² → kış) gelir.',
  },
  {
    id: 'yn-fen-8',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Bir astronomi kulübü panosunda aşağıdaki varsayım sorusu paylaşılmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'Bilim Kulübü Tartışma Kartı',
      text: '“Dünya’nın dönme eksenindeki 23°27’ eğiklik hiç olmasaydı ve eksen yörünge düzlemine tam dik (0°) olsaydı ne değişirdi?”',
    },
    stem: 'Bu durumda Dünya genelinde aşağıdakilerden hangisinin gerçekleşmesi beklenir?',
    options: [
      'Mevsim sıcaklık farkları bugünkünden çok daha keskin olurdu.',
      'Yılın her günü tüm dünyada gece ve gündüz süreleri eşit (12 sa) olurdu.',
      'Kutuplar yıl boyunca en sıcak bölgeler hâline gelirdi.',
      'Güneş ışınları yalnızca Yengeç Dönencesi’ne dik düşerdi.',
    ],
    correctIndex: 1,
    explanation:
      'Eksen eğikliği olmasaydı güneş ışınları her zaman Ekvator’a dik düşerdi; yıllık sıcaklık/mevsim değişimi oluşmaz ve yıl boyu 12 saat gece – 12 saat gündüz eşitliği yaşanırdı.',
  },
  {
    id: 'yn-fen-9',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    context:
      'Hava olayları sırasında oluşan yağış türleri, oluştukları yere ve hava sıcaklığına göre aşağıdaki tabloda sınıflandırılmıştır.',
    visual: {
      kind: 'table',
      title: 'Yağış ve Yoğuşma Türleri Matrisi',
      headers: ['Oluşum Yeri', '0 °C Üstü', '0 °C Altı'],
      rows: [
        ['Gökyüzünde', 'Yağmur', 'Kar / Dolu'],
        ['Yeryüzüne Yakın', 'Çiy / Sis', '★'],
      ],
    },
    stem: 'Tabloda ★ sembolüyle gösterilen kutucuğa hangi hava olayı yazılmalıdır?',
    options: ['Yağmur', 'Dolu', 'Kırağı', 'Çiy'],
    correctIndex: 2,
    explanation:
      'Yeryüzüne yakın bölgede ve 0 °C altında su buharının sıvılaşmadan doğrudan buz kristallerine dönüşmesiyle kırağı oluşur.',
  },
  {
    id: 'yn-fen-10',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Bir bölgenin 35 yıllık Temmuz ayı sıcaklık ortalaması 29 °C iken meteoroloji kurumu yarın için 21 °C ve fırtına tahmini yayımlamıştır.',
    visual: {
      kind: 'bar-chart',
      title: 'Temmuz Sıcaklık Karşılaştırması',
      unit: '°C',
      labels: ['35 Yıllık Ort.', 'Yarınki Tahmin'],
      series: [{ name: 'Sıcaklık', color: '#B45309', values: [29, 21] }],
    },
    stem: 'Bu iki veriyi inceleyen bir öğrencinin aşağıdaki çıkarımlarından hangisi yanlıştır?',
    options: [
      '35 yıllık ortalama iklim verisidir ve klimatologların çalışma alanına girer.',
      'Yarınki fırtına tahmini meteoroloji biliminin ilgi alanıdır.',
      'Yarın sıcaklığın 21 °C olması bölgenin ikliminin kalıcı olarak değiştiğini kanıtlar.',
      'Hava olayları kısa süreli olduğu için iklim ortalamasından sapabilir.',
    ],
    correctIndex: 2,
    explanation:
      'Tek bir günün hava olayı iklim değişikliğinin kanıtı değildir; iklim uzun yılların (en az 30–40 yıl) genel ortalamasıdır.',
  },

  // ===================== FEN BİLİMLERİ (fen-2: 10 soru) =====================
  {
    id: 'yn-fen-11',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    context:
      'Aşağıda sağlıklı bir DNA molekülünün kısa bir kesitinde bulunan organik bazların dizilimi gösterilmiştir.',
    visual: {
      kind: 'dna-strand',
      title: 'DNA Çift Zincir Kesiti',
      topStrand: ['A', 'G', 'T', 'C', 'A', 'G'],
      bottomStrand: ['T', 'C', '?', 'G', '?', 'C'],
      note: 'A: Adenin, T: Timin, G: Guanin, C: Sitozin',
    },
    stem: 'Bu DNA kesitinde soru işaretli (?) yerlere sırasıyla gelmesi gereken bazlar ve kesitteki toplam şeker sayısı hangisidir?',
    options: [
      'A ve T — 6 şeker',
      'A ve T — 12 şeker',
      'C ve G — 12 şeker',
      'T ve A — 6 şeker',
    ],
    correctIndex: 1,
    explanation:
      'A ile T, G ile C eşleşir: T’nin karşısına A, A’nın karşısına T gelir. İki zincirde toplam 12 nükleotid bulunduğundan 12 deoksiriboz şekeri vardır.',
  },
  {
    id: 'yn-fen-12',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Bir DNA molekülünün yapısında bulunan toplam nükleotid ve Adenin (A) bazı sayıları aşağıdaki tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'DNA Molekülü İçerik Tablosu',
      headers: ['Yapı Birimi', 'Adet'],
      rows: [
        ['Toplam Nükleotid', '1200'],
        ['Adenin (A) Bazı', '200'],
        ['Guanin (G) Bazı', '?'],
        ['Fosfat Molekülü', '?'],
      ],
    },
    stem: 'Buna göre DNA’daki Guanin (G) bazı ve Fosfat molekülü sayıları sırasıyla kaçtır?',
    options: ['200 ve 1200', '400 ve 1200', '400 ve 600', '600 ve 1200'],
    correctIndex: 1,
    explanation:
      'A = T = 200 → A + T = 400. Geriye G + C = 1200 − 400 = 800 kalır. G = C = 400. Her nükleotidde 1 fosfat bulunduğundan Fosfat = Toplam nükleotid = 1200.',
  },
  {
    id: 'yn-fen-13',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Temel',
    context:
      'Hücre çekirdeğinde yer alan kalıtsal yapılar dört kart hâlinde karışık olarak verilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Kalıtsal Yapı Kartları',
      cards: [
        { label: 'Kart 1', value: 'Nükleotid' },
        { label: 'Kart 2', value: 'Kromozom' },
        { label: 'Kart 3', value: 'Gen' },
        { label: 'Kart 4', value: 'DNA' },
      ],
    },
    stem: 'Bu yapıların küçükten büyüğe doğru sıralanışı hangisidir?',
    options: ['1 – 3 – 4 – 2', '2 – 4 – 3 – 1', '1 – 4 – 3 – 2', '3 – 1 – 4 – 2'],
    correctIndex: 0,
    explanation:
      'Büyükten küçüğe: Kromozom (2) > DNA (4) > Gen (3) > Nükleotid (1) (“KeDiGeNi”). Küçükten büyüğe sıralama 1 – 3 – 4 – 2’dir.',
  },
  {
    id: 'yn-fen-14',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Bezelyelerde sarı tohum rengi (S) yeşil tohum rengine (s) baskındır. Aşağıda melez sarı (Ss) iki bezelyenin çaprazlama tablosu verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Punnett Karesi (Ss × Ss)',
      headers: ['×', 'S', 's'],
      rows: [
        ['S', 'SS', 'Ss'],
        ['s', 'Ss', 'ss'],
      ],
    },
    stem: 'Bu çaprazlama sonucunda oluşacak bezelyelerle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Yeşil tohumlu olma olasılığı %50’dir.',
      'Saf döl (homozigot) genotip olasılığı %50’dir.',
      'Sarı tohumlu olma olasılığı %25’tir.',
      'Oluşan tüm bezelyeler melez döldür.',
    ],
    correctIndex: 1,
    explanation:
      'Genotipler: SS (%25), Ss (%50), ss (%25). Saf döl (SS + ss) = %50’dir. Fenotipler: %75 sarı, %25 yeşil.',
  },
  {
    id: 'yn-fen-15',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Zor',
    context:
      'Bezelyelerde uzun boy (U) kısa boya (u) baskındır. Yapılan bir çaprazlama sonucunda elde edilen F₁ dölünün fenotip oranları daire grafiğinde gösterilmiştir.',
    visual: {
      kind: 'pie-chart',
      title: 'F₁ Dölü Fenotip Dağılımı',
      slices: [
        { label: 'Uzun Boylu', value: 50, color: '#047857', display: '%50 (180°)' },
        { label: 'Kısa Boylu', value: 50, color: '#B45309', display: '%50 (180°)' },
      ],
    },
    stem: 'Bu sonucu veren ata bezelyelerin genotipleri aşağıdakilerden hangisidir?',
    options: ['UU × uu', 'Uu × Uu', 'Uu × uu', 'UU × Uu'],
    correctIndex: 2,
    explanation:
      '%50 uzun – %50 kısa fenotip oranı yalnızca melez (Uu) × saf çekinik (uu) çaprazlamasından elde edilir (Uu, Uu, uu, uu).',
  },
  {
    id: 'yn-fen-16',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Bir ailenin önceki doğumlarına ait cinsiyet tablosu aşağıda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Doğum Sırası ve Cinsiyet',
      headers: ['1. Çocuk', '2. Çocuk', '3. Çocuk', '4. Çocuk', '5. Çocuk'],
      rows: [['Kız', 'Kız', 'Kız', 'Kız', '?']],
    },
    stem: 'Bu ailenin 5. çocuklarının erkek olma olasılığı yüzde kaçtır ve bunun temel nedeni nedir?',
    options: [
      '%100 — İlk dört çocuk kız olduğu için sıra erkektedir.',
      '%20 — Dört kız olduğu için erkek ihtimali azalmıştır.',
      '%50 — Her doğumda babadan X veya Y gelme olasılığı bağımsız ve eşittir.',
      '%75 — Annede X kromozomu daha fazladır.',
    ],
    correctIndex: 2,
    explanation:
      'Her doğum birbirinden bağımsız bir olaydır. Anneden daima X, babadan %50 X veya %50 Y kromozomu gelir; bu nedenle 5. çocuğun erkek olma olasılığı yine %50’dir.',
  },
  {
    id: 'yn-fen-17',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda dört farklı biyolojik gözlem örneği sıralanmıştır.',
    visual: {
      kind: 'table',
      title: 'Mutasyon ve Modifikasyon Örnekleri',
      headers: ['No', 'Gözlem'],
      rows: [
        ['I', 'Çuha çiçeğinin 15 °C’de kırmızı, 35 °C’de beyaz açması'],
        ['II', 'Orak hücreli anemi hastalığının gen yapısındaki bozulmayla oluşması'],
        ['III', 'Düzenli spor yapan bir kişinin kaslarının gelişmesi'],
        ['IV', 'Van kedisinin gözlerinin farklı renkte olması'],
      ],
    },
    stem: 'Bu gözlemlerden hangileri gen işleyişinde meydana gelen ve kalıtsal olmayan modifikasyon örnekleridir?',
    options: ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'],
    correctIndex: 1,
    explanation:
      'I (çuha çiçeği sıcaklığa bağlı renk) ve III (kas gelişimi) çevre etkisiyle gen işleyişinin değişmesi sonucu oluşan kalıtsal olmayan modifikasyonlardır. II ve IV mutasyondur.',
  },
  {
    id: 'yn-fen-18',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Farklı ekosistemlerde yaşayan canlıların özelliklerini gösteren bilgi kartları hazırlanmıştır.',
    visual: {
      kind: 'card-row',
      title: 'Ekosistem ve Canlı Özellikleri',
      cards: [
        { label: 'Kutup Ayısı', value: 'Beyaz kürk', sub: 'Kalın yağ tabakası' },
        { label: 'Kutup Tilkisi', value: 'Küçük kulak', sub: 'Isı kaybını azaltır' },
        { label: 'Çöl Tilkisi', value: 'Geniş kulak', sub: 'Isı kaybını artırır' },
        { label: 'Kaktüs', value: 'Diken yaprak', sub: 'Su kaybını azaltır' },
      ],
    },
    stem: 'Bu kartlardan hareketle aşağıdaki adaptasyon çıkarımlarından hangisine ulaşılamaz?',
    options: [
      'Aynı yaşam alanındaki farklı türler benzer adaptasyonlar geliştirebilir.',
      'Farklı ortamlarda yaşayan benzer türler farklı adaptasyonlar gösterebilir.',
      'Adaptasyonlar canlıların yaşama ve üreme şansını artırır.',
      'Bu özellikler yalnızca çevresel değişimdir ve yavrulara aktarılmaz.',
    ],
    correctIndex: 3,
    explanation:
      'Adaptasyonlar kalıtsaldır ve yavrulara aktarılır. D seçeneği modifikasyon özelliği olduğundan yanlıştır.',
  },
  {
    id: 'yn-fen-19',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Zor',
    context:
      'Bir öğretmen DNA eşlenmesi sırasında oluşabilecek iki farklı hata modelini tahtaya yazmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'DNA Hata Modelleri',
      text: 'Model 1: DNA’nın yalnızca bir zincirindeki nükleotid kopmuş ve karşı zincir sağlamdır.\nModel 2: DNA’nın karşılıklı iki zincirindeki nükleotidler aynı bölgede birlikte kopmuştur.',
    },
    stem: 'Bu iki modelin onarılabilme durumu hakkında hangi yargı doğrudur?',
    options: [
      'Her iki model de enzimlerle eksiksiz onarılır.',
      'Hiçbir DNA hatası hücre tarafından onarılamaz.',
      'Model 1 karşı zincire bakılarak onarılabilir, Model 2 onarılamaz.',
      'Model 2 onarılabilir, Model 1 kalıcı mutasyona dönüşür.',
    ],
    correctIndex: 2,
    explanation:
      'Tek zincirdeki eksiklik karşı zincirdeki eş baz bilindiği için onarılabilir (Model 1). Karşılıklı iki nükleotid birden koparsa hangi bazın geleceği bilinemeyeceğinden onarılamaz (Model 2).',
  },
  {
    id: 'yn-fen-20',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda biyoteknoloji ve genetik mühendisliği alanındaki dört uygulama verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Biyoteknoloji Uygulamaları',
      headers: ['No', 'Uygulama'],
      rows: [
        ['1', 'Bakterilere insan insülin geni aktarılarak hormon üretilmesi'],
        ['2', 'Soğuğa ve hastalığa dayanıklı tarım bitkilerinin geliştirilmesi'],
        ['3', 'Bakterilerin sütü mayalayarak yoğurt oluşturması'],
        ['4', 'Zararlılara karşı aşırı antibiyotik direnci gelişen mikroorganizmalar'],
      ],
    },
    stem: 'Buna göre doğrudan modern genetik mühendisliği (gen aktarımı / ıslah) ile insan sağlığına ve tarıma olumlu katkı sağlayan uygulamalar hangileridir?',
    options: ['1 ve 2', '1 ve 3', '2 ve 4', '3 ve 4'],
    correctIndex: 0,
    explanation:
      '1 (gen aktarımı ile insülin üretimi) ve 2 (dayanıklı bitki üretimi) modern biyoteknolojinin olumlu uygulamalarıdır. 3 geleneksel fermantasyon, 4 ise olumsuz bir etkidir.',
  },
];
