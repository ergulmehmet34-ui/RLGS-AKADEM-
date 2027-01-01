import { QuizQuestion } from '../types/lgs';

/**
 * 7. Sınıf 2. Yazılıya Kadar Yeni Nesil Genel Deneme — Sayısal Bölüm (40 Soru)
 * 2026–2027 Türkiye Yüzyılı Maarif Modeli (TYMM)
 * - Matematik: 20 soru (MAT.7.1 Sayılar ve Nicelikler + MAT.7.2 Cebirsel Düşünme ve Değişimler)
 * - Fen Bilimleri: 20 soru (FB.7.1 Uzay Çağı + FB.7.2 Kuvvet ve Enerjiyi Keşfedelim + FB.7.3 Vücudumuzdaki Sistemler)
 */
export const YENI_NESIL_7_SAYISAL: QuizQuestion[] = [
  // ===================== MATEMATİK — MAT.7.1 (12 soru) =====================
  {
    id: 'yn7-mat-1',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Bir araştırma merkezinin soğuk hava deposunda sıcaklık gün içinde beş kez ölçülmüş ve aşağıdaki tabloya kaydedilmiştir.',
    visual: {
      kind: 'table',
      title: 'Soğuk Hava Deposu Günlük Sıcaklık Kaydı',
      headers: ['Ölçüm Saati', '06.00', '10.00', '14.00', '18.00', '22.00'],
      rows: [['Sıcaklık (°C)', '−14', '−6', '+3', '−2', '−11']],
    },
    stem: 'Depoda gün içinde ölçülen en yüksek sıcaklık ile en düşük sıcaklık arasındaki fark kaç °C’dir?',
    options: ['11', '14', '17', '19'],
    correctIndex: 2,
    explanation:
      'En yüksek sıcaklık +3 °C, en düşük sıcaklık −14 °C’dir. Fark: (+3) − (−14) = 3 + 14 = 17 °C bulunur.',
  },
  {
    id: 'yn7-mat-2',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Bir denizaltı ve bir insansız hava aracı (İHA) aynı anda deniz seviyesine göre aşağıdaki dikey konumlarda bulunmaktadır.',
    visual: {
      kind: 'number-line',
      title: 'Deniz Seviyesine Göre Konumlar (metre)',
      min: -400,
      max: 600,
      ticks: [
        { val: -320, label: 'Denizaltı (−320)', color: '#1D4ED8' },
        { val: 0, label: 'Deniz (0)', color: '#0F172A' },
        { val: 480, label: 'İHA (+480)', color: '#047857' },
      ],
      highlight: { from: -320, to: 480, label: 'Toplam Dikey Mesafe' },
    },
    stem: 'Denizaltı 120 m yukarı yükselip İHA 150 m alçalırsa aralarındaki dikey mesafe kaç metre olur?',
    options: ['430', '490', '530', '590'],
    correctIndex: 2,
    explanation:
      'Yeni konumlar: Denizaltı = −320 + 120 = −200 m, İHA = 480 − 150 = +330 m. Aralarındaki dikey mesafe: 330 − (−200) = 530 m’dir.',
  },
  {
    id: 'yn7-mat-3',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Zor',
    context:
      'Bir bilgi yarışmasında her doğru cevap +10 puan, her yanlış cevap −6 puan, boş bırakılan her soru ise −2 puan olarak değerlendirilmektedir.',
    visual: {
      kind: 'card-row',
      title: '20 Soruluk Yarışma Sonuç Kartı (Kerem)',
      cards: [
        { label: 'Doğru', value: '12 soru', sub: 'Her biri +10 puan', highlight: true },
        { label: 'Yanlış', value: '5 soru', sub: 'Her biri −6 puan' },
        { label: 'Boş', value: '3 soru', sub: 'Her biri −2 puan' },
        { label: 'Toplam', value: '20 soru', sub: 'Eksiksiz kayıt' },
      ],
    },
    stem: 'Buna göre Kerem yarışmayı kaç puanla tamamlamıştır?',
    options: ['84', '88', '90', '96'],
    correctIndex: 0,
    explanation:
      'Puan = 12·(+10) + 5·(−6) + 3·(−2) = 120 − 30 − 6 = 84 puan.',
  },
  {
    id: 'yn7-mat-4',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda dört öğrencinin rasyonel sayıları ondalık gösterime çevirme çalışmaları verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Rasyonel Sayı – Ondalık Gösterim Tablosu',
      headers: ['Öğrenci', 'Rasyonel Sayı', 'Yazdığı Ondalık Gösterim'],
      rows: [
        ['Ada', '−3/8', '−0,375'],
        ['Efe', '7/9', '0,7̄'],
        ['Lina', '−11/6', '−1,83̄'],
        ['Mert', '5/12', '0,415̄'],
      ],
    },
    stem: 'Hangi öğrencinin yaptığı ondalık dönüşüm yanlıştır?',
    options: ['Ada', 'Efe', 'Lina', 'Mert'],
    correctIndex: 3,
    explanation:
      '5 ÷ 12 = 0,41666... yani 0,416̄ olur; Mert 0,415̄ yazarak hata yapmıştır. Diğer üç dönüşüm doğrudur (−3/8 = −0,375; 7/9 = 0,7̄; −11/6 = −1,83̄).',
  },
  {
    id: 'yn7-mat-5',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Bir dağcılık ekibinde dört kamp noktasının deniz seviyesine göre yükseklikleri rasyonel sayılarla aşağıdaki kartlarda gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Dağ Kamp Noktaları (km)',
      cards: [
        { label: 'K Kampı', value: '−7/4', sub: 'km' },
        { label: 'L Kampı', value: '−5/3', sub: 'km' },
        { label: 'M Kampı', value: '−11/6', sub: 'km' },
        { label: 'N Kampı', value: '−3/2', sub: 'km' },
      ],
    },
    stem: 'Bu kamp noktaları en alçaktan en yükseğe doğru sıralandığında baştan ikinci kamp hangisi olur?',
    options: ['K Kampı', 'L Kampı', 'M Kampı', 'N Kampı'],
    correctIndex: 0,
    explanation:
      'Paydaları 12’de eşitleyelim: K = −21/12, L = −20/12, M = −22/12, N = −18/12. En alçaktan en yükseğe: M (−22/12) < K (−21/12) < L (−20/12) < N (−18/12). Baştan ikinci K Kampı’dır.',
  },
  {
    id: 'yn7-mat-6',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki grafikte bir öğrencinin 4 günlük deneme çözümünde yaptığı matematik net değişimleri (bir önceki hedefe göre) verilmiştir.',
    visual: {
      kind: 'bar-chart',
      title: 'Günlük Kalan Çalışma Süresine Göre Tamamlanan Kısım (%)',
      unit: '%',
      labels: ['1. Gün', '2. Gün', '3. Gün', '4. Gün'],
      series: [{ name: 'Tamamlanan', color: '#0F2D59', values: [25, 40, 20, 15] }],
      note: 'Toplam çalışma hedefi 240 dakikadır.',
    },
    stem: 'Öğrencinin 1. ve 4. günlerde toplam kaç dakika çalıştığı söylenebilir?',
    options: ['84', '90', '96', '108'],
    correctIndex: 2,
    explanation:
      '1. gün (%25) ve 4. gün (%15) toplamı %40’tır. 240 × (40/100) = 96 dakika bulunur.',
  },
  {
    id: 'yn7-mat-7',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Zor',
    context:
      'Bir marangoz elindeki uzunluğu 48 cm olan ahşap çıtanın önce 1/3’ünü kesip ayırıyor. Daha sonra kalan parçanın 3/8’ini çerçeve yapımı için kullanıyor.',
    visual: {
      kind: 'rect-grid',
      title: 'Ahşap Çıta Kesim Modeli',
      viewW: 440,
      viewH: 110,
      rects: [
        { x: 30, y: 30, w: 126, h: 46, label: '1. Kesim', sub: '1/3', fill: '#DBEAFE' },
        { x: 156, y: 30, w: 95, h: 46, label: '2. Kesim', sub: 'Kalanın 3/8’i', fill: '#FEF3C7' },
        { x: 251, y: 30, w: 159, h: 46, label: 'Son Kalan', sub: '? cm', fill: '#DCFCE7' },
      ],
      dimensions: [{ x1: 30, y1: 16, x2: 410, y2: 16, text: '48 cm', tx: 220, ty: 12 }],
    },
    stem: 'Son durumda marangozun elinde kaç cm ahşap çıta kalmıştır?',
    options: ['18', '20', '22', '24'],
    correctIndex: 1,
    explanation:
      '1. kesim: 48 × 1/3 = 16 cm. Kalan: 48 − 16 = 32 cm. 2. kesim: 32 × 3/8 = 12 cm. Son kalan: 32 − 12 = 20 cm.',
  },
  {
    id: 'yn7-mat-8',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Bir fırında hazırlanan bir tepsi börek için un ve süt miktarları aşağıdaki oran kartında gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Börek Hamuru Tarifi (1 Tepsi)',
      cards: [
        { label: 'Un', value: '3/4 kg', sub: 'Bir tepsi' },
        { label: 'Süt', value: '2/5 L', sub: 'Bir tepsi' },
        { label: 'Tuz', value: '10 g', sub: 'Bir tepsi' },
        { label: 'Üretim', value: '10 Tepsi', sub: 'Sipariş adedi', highlight: true },
      ],
    },
    stem: 'Bu fırıncı 10 tepsi börek hazırladığında kullanacağı un (kg) ve süt (L) miktarları toplam sayısal değer olarak kaçtır?',
    options: ['10,5', '11,2', '11,5', '12,0'],
    correctIndex: 2,
    explanation:
      'Un: 10 × 3/4 = 30/4 = 7,5. Süt: 10 × 2/5 = 20/5 = 4. Toplam sayısal değer: 7,5 + 4 = 11,5.',
  },
  {
    id: 'yn7-mat-9',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Dört farklı kargo aracının sabit hızlarla aldıkları yollar ve geçen süreler aşağıdaki tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Kargo Araçları Yol – Süre Tablosu',
      headers: ['Araç', 'Alınan Yol', 'Süre'],
      rows: [
        ['A Aracı', '180 km', '2 saat'],
        ['B Aracı', '240 km', '3 saat'],
        ['C Aracı', '255 km', '3 saat'],
        ['D Aracı', '300 km', '4 saat'],
      ],
    },
    stem: 'Buna göre birim zamanda en fazla yol alan (hızı en büyük) araç hangisidir?',
    options: ['A Aracı', 'B Aracı', 'C Aracı', 'D Aracı'],
    correctIndex: 0,
    explanation:
      'Birimli oranlar (hız): A = 180/2 = 90 km/sa, B = 240/3 = 80 km/sa, C = 255/3 = 85 km/sa, D = 300/4 = 75 km/sa. En hızlı A Aracı’dır.',
  },
  {
    id: 'yn7-mat-10',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Zor',
    context:
      'Bir tarla aynı kapasitedeki işçiler tarafından biçilecektir. İşçi sayısı ile işin bitme süresi ters orantılıdır.',
    visual: {
      kind: 'table',
      title: 'İşçi Sayısı – Süre Planı',
      headers: ['Plan', 'İşçi Sayısı', 'Bitiş Süresi (saat)'],
      rows: [
        ['Plan 1', '6 işçi', '12 saat'],
        ['Plan 2', '9 işçi', 'x saat'],
        ['Plan 3', '18 işçi', 'y saat'],
      ],
    },
    stem: 'Buna göre x + y toplamı kaçtır?',
    options: ['10', '12', '14', '16'],
    correctIndex: 1,
    explanation:
      'Ters orantı sabiti: 6 × 12 = 72. x = 72 ÷ 9 = 8 saat; y = 72 ÷ 18 = 4 saat. Toplam x + y = 8 + 4 = 12 saat.',
  },
  {
    id: 'yn7-mat-11',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Bir şehir planlamacısı, gerçek uzunluğu 15 km olan düz bir bisiklet yolunu ölçeği 1 / 250.000 olan bir haritaya çizmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Harita Ölçek Kartı',
      cards: [
        { label: 'Ölçek', value: '1 : 250.000', sub: 'Harita / Gerçek' },
        { label: 'Gerçek Yol', value: '15 km', sub: '1 km = 100.000 cm', highlight: true },
        { label: 'Dönüşüm', value: '1.500.000 cm', sub: 'Gerçek uzunluk' },
        { label: 'Harita', value: '? cm', sub: 'İstenen değer' },
      ],
    },
    stem: 'Bu bisiklet yolu haritada kaç cm uzunluğunda çizilmiştir?',
    options: ['4', '5', '6', '8'],
    correctIndex: 2,
    explanation:
      '15 km = 15 × 100.000 = 1.500.000 cm. Harita uzunluğu = 1.500.000 ÷ 250.000 = 6 cm.',
  },
  {
    id: 'yn7-mat-12',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.1',
    difficulty: 'Orta',
    context:
      'Bir meyve suyu karışımında portakal suyu ve su miktarları 3 : 5 oranında (birimsiz oran) karıştırılmaktadır.',
    visual: {
      kind: 'pie-chart',
      title: 'Karışım Oranı (Portakal Suyu : Su = 3 : 5)',
      slices: [
        { label: 'Portakal Suyu', value: 3, color: '#F59E0B', display: '3 kat' },
        { label: 'Su', value: 5, color: '#3B82F6', display: '5 kat' },
      ],
      note: 'Toplam karışım miktarı 2,4 litredir.',
    },
    stem: '2,4 litrelik bu karışımda kullanılan su miktarı portakal suyu miktarından kaç mililitre fazladır? (1 L = 1000 mL)',
    options: ['450', '500', '600', '750'],
    correctIndex: 2,
    explanation:
      'Toplam 3k + 5k = 8k = 2400 mL ⇒ k = 300 mL. Fark = 5k − 3k = 2k = 2 × 300 = 600 mL.',
  },

  // ===================== MATEMATİK — MAT.7.2 (8 soru) =====================
  {
    id: 'yn7-mat-13',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Orta',
    context:
      'Bir parkta yürüyüş yolu etrafındaki dikdörtgen çiçek bahçesinin kenar uzunlukları cebirsel ifadelerle aşağıda verilmiştir.',
    visual: {
      kind: 'rect-grid',
      title: 'Dikdörtgen Çiçek Bahçesi (metre)',
      viewW: 420,
      viewH: 130,
      rects: [
        { x: 60, y: 26, w: 300, h: 78, label: 'ÇİÇEK BAHÇESİ', sub: 'Çevre = ?', fill: '#ECFDF5' },
      ],
      dimensions: [
        { x1: 60, y1: 14, x2: 360, y2: 14, text: '(3x + 5) m', tx: 210, ty: 10 },
        { x1: 378, y1: 26, x2: 378, y2: 104, text: '(2x − 1) m', tx: 396, ty: 68 },
      ],
    },
    stem: 'Bu bahçenin çevresini metre cinsinden veren cebirsel ifade aşağıdakilerden hangisidir?',
    options: ['5x + 4', '10x + 4', '10x + 8', '10x − 8'],
    correctIndex: 2,
    explanation:
      'Çevre = 2 · [(3x + 5) + (2x − 1)] = 2 · (5x + 4) = 10x + 8 m.',
  },
  {
    id: 'yn7-mat-14',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Zor',
    context:
      'Rasyonel katsayılı cebirsel ifadelerle işlem yapan bir öğrenci, aşağıdaki ifadeyi en sade hâle getirmek istiyor.',
    visual: {
      kind: 'quote-box',
      title: 'Cebirsel İfade Kartı',
      text: 'A = (3/2)x − 4 − [(1/2)x − 7]',
    },
    stem: 'Buna göre A ifadesinin en sade hâli aşağıdakilerden hangisidir?',
    options: ['x − 11', 'x + 3', '2x + 3', 'x − 3'],
    correctIndex: 1,
    explanation:
      'Parantezi dağıtalım: A = (3/2)x − 4 − (1/2)x + 7 = (2/2)x + 3 = x + 3.',
  },
  {
    id: 'yn7-mat-15',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Orta',
    context:
      'Bir robotik kodlama atölyesinde iki farklı malzeme sepetinin toplam kütleleri terazi kartında dengede gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Eşit Kollu Terazi Dengesi',
      cards: [
        { label: 'Sol Kefe', value: '3x + 4 kg', sub: '3 özdeş pil + 4 kg' },
        { label: 'Durum', value: 'DENGEDE (=)', sub: 'Eşitlik', highlight: true },
        { label: 'Sağ Kefe', value: 'x + 18 kg', sub: '1 özdeş pil + 18 kg' },
        { label: 'Bilinmeyen', value: 'x = ?', sub: '1 pilin kütlesi' },
      ],
    },
    stem: 'Terazi dengede olduğuna göre bir pilin kütlesi (x) kaç kilogramdır?',
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
    explanation:
      '3x + 4 = x + 18 ⇒ 2x = 14 ⇒ x = 7 kg.',
  },
  {
    id: 'yn7-mat-16',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Orta',
    context:
      'Bir okul gezisinde öğrenciler her masaya 4’er kişi oturduğunda 6 öğrenci ayakta kalıyor. Masalara 5’er kişi oturduğunda ise 2 masa tamamen boş kalıyor.',
    visual: {
      kind: 'table',
      title: 'Yemekhane Oturma Düzeni Denemeleri',
      headers: ['Düzen', 'Masa Başı Öğrenci', 'Sonuç'],
      rows: [
        ['1. Düzen', '4 kişi', '6 öğrenci ayakta'],
        ['2. Düzen', '5 kişi', '2 masa boş'],
      ],
    },
    stem: 'Buna göre bu yemekhanede kaç masa vardır?',
    options: ['12', '14', '16', '18'],
    correctIndex: 2,
    explanation:
      'Masa sayısı m olsun. Öğrenci sayısı eşittir: 4m + 6 = 5(m − 2) ⇒ 4m + 6 = 5m − 10 ⇒ m = 16 masa.',
  },
  {
    id: 'yn7-mat-17',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Orta',
    context:
      'Bir asansörün taşıma kapasitesi en fazla 480 kg’dır. Asansörde her biri 70 kg olan 3 yetişkin ve her biri x kg olan 5 eşit ağırlıklı koli bulunmaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Asansör Güvenlik Sınırı',
      cards: [
        { label: 'Maks. Kapasite', value: '480 kg', sub: 'En fazla (≤)', highlight: true },
        { label: 'Yetişkinler', value: '3 × 70 kg', sub: '210 kg' },
        { label: 'Koliler', value: '5 × x kg', sub: 'Özdeş koliler' },
        { label: 'Kısıt', value: 'Güvenli', sub: 'Kapasite aşılmaz' },
      ],
    },
    stem: 'Bu durumu temsil eden eşitsizlik ve bir kolinin alabileceği en büyük tam sayı değeri aşağıdakilerden hangisidir?',
    options: [
      '210 + 5x < 480 → en çok 53 kg',
      '210 + 5x ≤ 480 → en çok 54 kg',
      '210 + 5x ≥ 480 → en çok 54 kg',
      '70 + 5x ≤ 480 → en çok 82 kg',
    ],
    correctIndex: 1,
    explanation:
      '“En fazla 480 kg” ifadesi ≤ anlamına gelir: 210 + 5x ≤ 480 ⇒ 5x ≤ 270 ⇒ x ≤ 54. En büyük tam sayı değeri 54 kg’dır.',
  },
  {
    id: 'yn7-mat-18',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Zor',
    context:
      'Bir öğrencinin çözdüğü matematik eşitsizliğinin çözüm kümesi aşağıdaki sayı doğrusunda gösterilmiştir.',
    visual: {
      kind: 'number-line',
      title: 'Eşitsizlik Çözüm Kümesi (x ∈ ℤ)',
      min: -4,
      max: 8,
      ticks: [
        { val: -2, label: '−2 (boş ○)', color: '#B45309' },
        { val: 0, label: '0', color: '#0F172A' },
        { val: 4, label: '4 (dolu ●)', color: '#047857' },
      ],
      highlight: { from: -2, to: 4, label: '−2 < x ≤ 4' },
    },
    stem: 'Bu aralıkta bulunan x tam sayılarının toplamı kaçtır?',
    options: ['6', '7', '9', '10'],
    correctIndex: 2,
    explanation:
      '−2 < x ≤ 4 koşulunu sağlayan tam sayılar: −1, 0, 1, 2, 3, 4. Toplam: (−1 + 1) + 0 + 2 + 3 + 4 = 9.',
  },
  {
    id: 'yn7-mat-19',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Orta',
    context:
      'Bir tiyatro salonu aylık 120 TL üyelik ücreti ve izlenen her oyun için 25 TL bilet ücreti almaktadır. Selim’in bu ay için ayırdığı bütçe 300 TL’den azdır.',
    visual: {
      kind: 'chat',
      title: 'Tiyatro Bütçe Mesajlaşması',
      messages: [
        { sender: 'Selim', text: 'Üyeliğimi yaptırdım, 120 TL ödedim.', time: '14:10', align: 'left' },
        { sender: 'Ece', text: 'Her oyun 25 TL imiş. Toplam harcaman 300 TL’yi bulmasın demiştin.', time: '14:11', align: 'right' },
      ],
    },
    stem: 'Buna göre Selim bu ay en fazla kaç tiyatro oyununa gidebilir?',
    options: ['6', '7', '8', '9'],
    correctIndex: 1,
    explanation:
      '120 + 25x < 300 ⇒ 25x < 180 ⇒ x < 7,2. Tam sayı olarak x en fazla 7 olabilir.',
  },
  {
    id: 'yn7-mat-20',
    subjectSlug: 'matematik',
    unitId: 'MAT.7.2',
    difficulty: 'Zor',
    context:
      'Bir şekil örüntüsünün ilk dört adımındaki kare sayıları aşağıdaki tabloya kaydedilmiştir.',
    visual: {
      kind: 'table',
      title: 'Kare Örüntüsü Adım Tablosu',
      headers: ['Adım (n)', '1', '2', '3', '4'],
      rows: [['Kare Sayısı', '5', '9', '13', '17']],
    },
    stem: 'Bu örüntünün genel kuralı (k) ve 15. adımındaki kare sayısı aşağıdakilerden hangisidir?',
    options: ['4n + 1 → 61', '4n − 1 → 59', '5n → 75', '3n + 2 → 47'],
    correctIndex: 0,
    explanation:
      'Kare sayısı her adımda 4 arttığından 4n ile başlar. n=1 için 4(1)+1 = 5 olduğundan genel kural 4n + 1’dir. 15. adımda 4(15) + 1 = 61 kare vardır.',
  },

  // ===================== FEN BİLİMLERİ — FB.7.1 Uzay Çağı (7 soru) =====================
  {
    id: 'yn7-fen-1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Orta',
    context:
      'Bir astronomi öğrencisi Türkiye’nin uzay çalışmalarıyla ilgili bazı uyduların görev kartlarını incelemektedir.',
    visual: {
      kind: 'table',
      title: 'Türkiye’nin Uzay Uyduları Görev Kartları',
      headers: ['Uydu Adı', 'Görev Türü', 'Durum'],
      rows: [
        ['TÜRKSAT 5A / 6A', 'Haberleşme', 'Aktif'],
        ['GÖKTÜRK-1 / İMECE', 'Gözlem ve Keşif', 'Aktif'],
        ['TÜRKSAT 3A / 4A', 'Haberleşme', 'Aktif'],
        ['BİLSAT / RASAT', 'Gözlem', 'Görevini tamamladı'],
      ],
    },
    stem: 'Buna göre aşağıdakilerden hangisi gözlem uydularının sağladığı verilerden doğrudan yararlanılan bir alan değildir?',
    options: [
      'Tarım arazilerinin ve orman yangınlarının izlenmesi',
      'Şehir planlaması ve afet sonrası hasar tespiti',
      'Televizyon ve internet sinyallerinin kıtalar arası iletimi',
      'Denizlerdeki kirlilik ve kıyı değişimlerinin takibi',
    ],
    correctIndex: 2,
    explanation:
      'Televizyon ve internet sinyallerinin iletimi haberleşme uydularının (TÜRKSAT serisi) görevidir; gözlem uydularının görevi görüntü ve harita verisi toplamaktır.',
  },
  {
    id: 'yn7-fen-2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Orta',
    context:
      'Bir okul kulübü gözlemevi kurmak için dört farklı bölgeyi ışık kirliliği, bulutlu gün sayısı ve rakım ölçütlerine göre karşılaştırmıştır.',
    visual: {
      kind: 'table',
      title: 'Gözlemevi Yeri Seçim Matrisi',
      headers: ['Bölge', 'Işık Kirliliği', 'Yıllık Açık Gece', 'Rakım (m)'],
      rows: [
        ['K Bölgesi', 'Yüksek', '180 gece', '450'],
        ['L Bölgesi', 'Düşük', '275 gece', '2100'],
        ['M Bölgesi', 'Orta', '210 gece', '900'],
        ['N Bölgesi', 'Düşük', '140 gece', '600'],
      ],
    },
    stem: 'En net gökyüzü gözlemi için hangi bölgenin seçilmesi en uygundur?',
    options: ['K Bölgesi', 'L Bölgesi', 'M Bölgesi', 'N Bölgesi'],
    correctIndex: 1,
    explanation:
      'Gözlemevleri için ışık kirliliğinin en az, açık gece sayısının en fazla ve atmosfer tabakasının incelmesi için rakımın yüksek olduğu bölgeler tercih edilir. Tüm ölçütlerde L Bölgesi en uygundur.',
  },
  {
    id: 'yn7-fen-3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Zor',
    context:
      'Bilim insanları 2000–2025 yılları arasında Dünya yörüngesinde takip edilen işlevini yitirmiş uydu ve roket parçalarının sayısını grafikte paylaşmıştır.',
    visual: {
      kind: 'line-chart',
      title: 'Yörüngedeki Uzay Enkazı Parça Sayısı (Bin Adet)',
      unit: 'bin',
      labels: ['2000', '2005', '2010', '2015', '2020', '2025'],
      series: [{ name: 'Parça Sayısı', color: '#B45309', values: [9, 11, 16, 20, 26, 35] }],
    },
    stem: 'Bu grafiğe göre aşağıdakilerden hangisi uzay kirliliğini azaltmaya yönelik doğrudan bir çözüm önerisidir?',
    options: [
      'Gözlemevlerinin şehir merkezlerinden uzaklaştırılması',
      'Görevini tamamlayan uyduların kontrollü olarak atmosfere sokulup yakılması',
      'Yörüngeye daha fazla tek kullanımlık roket yakıt tankı bırakılması',
      'Dünya üzerindeki radyo teleskoplarının sayısının azaltılması',
    ],
    correctIndex: 1,
    explanation:
      'Uzay kirliliğini azaltmak için ömrünü tamamlayan uyduların güvenli biçimde atmosfere düşürülmesi veya mezarlık yörüngeye çekilmesi gerekir. Diğer seçenekler kirliliği önlemez.',
  },
  {
    id: 'yn7-fen-4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Orta',
    context:
      'Bir astronomi posterinde yıldızların oluşumu ve kütlesine bağlı yaşam döngüsü akış kartlarıyla gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Yıldızların Yaşam Döngüsü',
      cards: [
        { label: 'Başlangıç', value: 'Bulutsu', sub: 'Gaz ve toz bulutu' },
        { label: 'Küçük Kütleli', value: 'Kızıl Dev → ?', sub: 'Beyaz cüce ile son' },
        { label: 'Büyük Kütleli', value: 'Süperdev → ?', sub: 'Süpernova patlaması', highlight: true },
        { label: 'Sonuç (Büyük)', value: 'Nötron / Kara Delik', sub: 'Kütleye bağlı' },
      ],
    },
    stem: 'Güneş’in yaşam döngüsü ile ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Büyük kütleli bir yıldız olduğu için sonunda kara deliğe dönüşecektir.',
      'Küçük kütleli yıldız sınıfındadır; yaşamının sonunda beyaz cüceye dönüşecektir.',
      'Süpernova patlamasıyla oluşacak gezegenimsi bulutsu evrenin merkezidir.',
      'Yüzey sıcaklığı en yüksek yıldız rengi kırmızıdır.',
    ],
    correctIndex: 1,
    explanation:
      'Güneş küçük/orta kütleli bir yıldızdır; kızıl dev ve gezegenimsi bulutsu aşamalarından sonra beyaz cüceye dönüşür. En sıcak yıldızlar mavi-beyaz renklidir.',
  },
  {
    id: 'yn7-fen-5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Temel',
    context:
      'Bir öğretmen öğrencilerinden gök cisimlerini kapsayıcılık açısından (en büyükten en küçüğe) sıralamalarını istemiştir.',
    visual: {
      kind: 'card-row',
      title: 'Gök Cismi Kartları',
      cards: [
        { label: '1', value: 'Samanyolu', sub: 'Sarmal galaksi' },
        { label: '2', value: 'Evren', sub: 'Tüm madde ve uzay' },
        { label: '3', value: 'Güneş Sistemi', sub: 'Yıldız sistemi' },
        { label: '4', value: 'Dünya', sub: 'Gezegen' },
      ],
    },
    stem: 'En büyükten en küçüğe doğru doğru sıralama aşağıdakilerden hangisidir?',
    options: ['2 > 1 > 3 > 4', '1 > 2 > 3 > 4', '2 > 3 > 1 > 4', '4 > 3 > 1 > 2'],
    correctIndex: 0,
    explanation:
      'Evren (2) tüm galaksileri kapsar → Samanyolu Galaksisi (1) milyarlarca yıldız sistemi içerir → Güneş Sistemi (3) → Dünya (4).',
  },
  {
    id: 'yn7-fen-6',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Orta',
    context:
      'İki öğrenci gece gökyüzünde gözlemledikleri takımyıldızlar hakkında sohbet etmektedir.',
    visual: {
      kind: 'chat',
      title: 'Gökyüzü Gözlem Grubu',
      messages: [
        { sender: 'Yusuf', text: 'Büyük Ayı takımyıldızının yıldızları birbirine gerçekten çok yakın mı?', time: '22:10', align: 'left' },
        { sender: 'Deniz', text: 'Hayır, sadece Dünya’dan aynı doğrultuda göründükleri için şekil oluşturuyorlar.', time: '22:12', align: 'right' },
      ],
    },
    stem: 'Deniz’in açıklaması ve takımyıldızlarla ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Takımyıldızlar uzayda aynı kütle çekimiyle tek bir galaksi gibi hareket eder.',
      'Işık yılı bir zaman birimi olup bir yıldızın kaç yıl yaşadığını ölçer.',
      'Takımyıldızdaki yıldızların Dünya’ya uzaklıkları birbirinden çok farklı olabilir.',
      'Kutup Yıldızı (Polaris) Büyük Ayı takımyıldızının tam ortasındadır.',
    ],
    correctIndex: 2,
    explanation:
      'Takımyıldızlar Dünya’dan bakıldığında bir arada görünen yıldız gruplarıdır; ancak aralarındaki gerçek uzaklıklar çok farklı olabilir. Işık yılı mesafe birimidir; Kutup Yıldızı Küçük Ayı’dadır.',
  },
  {
    id: 'yn7-fen-7',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.1',
    difficulty: 'Orta',
    context:
      'Bir uzay ajansı Hubble ve James Webb gibi uzay teleskoplarını yörüngeye yerleştirmeyi tercih etmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Astronomi Bülteni',
      text: '“Yeryüzündeki dev teleskoplar güçlü aynalara sahip olsa da bazı dalga boylarındaki ışınlar ve görüntü netliği atmosferden olumsuz etkilenir.”',
    },
    stem: 'Uzay teleskoplarının yeryüzündeki teleskoplara göre en temel üstünlüğü aşağıdakilerden hangisidir?',
    options: [
      'Güneş’e çok daha yakın oldukları için sadece gündüz gözlem yapmaları',
      'Atmosferin dışında bulundukları için hava olayları ve ışık kirliliğinden etkilenmemeleri',
      'Üretim ve bakım maliyetlerinin yer teleskoplarından daha ucuz olması',
      'Tüm gök cisimlerini fiziksel olarak Dünya’ya getirebilmeleri',
    ],
    correctIndex: 1,
    explanation:
      'Uzay teleskopları atmosfer dışında çalıştığı için bulutluluk, atmosferik bozulma ve ışık kirliliği olmadan çok daha net görüntüler elde eder.',
  },

  // ===================== FEN BİLİMLERİ — FB.7.2 Kuvvet ve Enerji (7 soru) =====================
  {
    id: 'yn7-fen-8',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Orta',
    context:
      'Bir spor salonunda ve evde yapılan dört farklı günlük olay aşağıdaki kartlarda özetlenmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Günlük Hayatta Kuvvet ve Hareket',
      cards: [
        { label: '1. Olay', value: 'Sırt çantasıyla', sub: 'Düz yolda sabit hızla yürümek' },
        { label: '2. Olay', value: 'Duvardan destek', sub: 'Duvarı tüm gücüyle itip kıpırdatamamak' },
        { label: '3. Olay', value: 'Koli kaldırmak', sub: 'Yerdeki koliyi yukarı rafa koymak', highlight: true },
        { label: '4. Olay', value: 'Kitap tutmak', sub: 'Kitabı hareketsiz elinde tutmak' },
      ],
    },
    stem: 'Numaralanmış olayların hangisinde fiziksel anlamda iş yapılmıştır?',
    options: ['1. Olay', '2. Olay', '3. Olay', '4. Olay'],
    correctIndex: 2,
    explanation:
      'Fiziksel anlamda iş için cisim kuvvet yönünde yer değiştirmelidir. 3. olayda yukarı doğru kuvvet uygulanır ve koli yukarı doğru yer değiştirir; diğerlerinde yer değiştirme yoktur veya kuvvetle diktir.',
  },
  {
    id: 'yn7-fen-9',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Orta',
    context:
      'Özdeş olmayan üç cisim yatay sürtünmesiz düzlemde sabit kuvvetlerle itilmiş ve aşağıdaki tablo oluşturulmuştur.',
    visual: {
      kind: 'table',
      title: 'Uygulanan Kuvvet – Alınan Yol Deneyi',
      headers: ['Cisim', 'Kuvvet (N)', 'Kuvvet Yönünde Yol (m)'],
      rows: [
        ['X', '12', '4'],
        ['Y', '15', '3'],
        ['Z', '10', '6'],
      ],
    },
    stem: 'Yapılan işler (Wx, Wy, Wz) arasındaki doğru ilişki aşağıdakilerden hangisidir?',
    options: ['Wz > Wx > Wy', 'Wx > Wz > Wy', 'Wy > Wx > Wz', 'Wx = Wy = Wz'],
    correctIndex: 0,
    explanation:
      'W = F · x: Wx = 12 × 4 = 48 J, Wy = 15 × 3 = 45 J, Wz = 10 × 6 = 60 J. Sıralama Wz > Wx > Wy.',
  },
  {
    id: 'yn7-fen-10',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda kütleleri ve süratleri verilen dört oyuncak araba yatay pistte ilerlemektedir.',
    visual: {
      kind: 'table',
      title: 'Oyuncak Arabaların Kütle ve Sürat Verileri',
      headers: ['Araba', 'Kütle (kg)', 'Sürat (m/s)'],
      rows: [
        ['K', '2', '4'],
        ['L', '2', '6'],
        ['M', '4', '4'],
        ['N', '4', '6'],
      ],
    },
    stem: 'Bir öğrenci “Kinetik enerji sürate bağlı mıdır?” sorusunu test etmek için hangi iki arabayı karşılaştırmalıdır?',
    options: ['K ve M', 'K ve L', 'L ve M', 'K ve N'],
    correctIndex: 1,
    explanation:
      'Süratin etkisini ölçmek için kütle sabit tutulup sürat değiştirilmelidir. K ve L (veya M ve N) aynı kütleye ve farklı süratlere sahiptir; seçeneklerde K ve L verilmiştir.',
  },
  {
    id: 'yn7-fen-11',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Zor',
    context:
      'Bir kayakçı sürtünmesiz olduğu varsayılan bir pistte A noktasından ilk hızsız kaymaya başlayıp B ve C noktalarından geçerek D noktasına ulaşmaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Kayak Pisti Nokta Yükseklikleri',
      cards: [
        { label: 'A Noktası', value: '20 m', sub: 'İlk hız = 0', highlight: true },
        { label: 'B Noktası', value: '8 m', sub: 'Ara yokuş' },
        { label: 'C Noktası', value: '0 m', sub: 'En alt nokta' },
        { label: 'D Noktası', value: '12 m', sub: 'Çıkış tepesi' },
      ],
    },
    stem: 'Sürtünme önemsiz olduğuna göre kayakçının enerjisiyle ilgili aşağıdaki yorumlardan hangisi doğrudur?',
    options: [
      'A noktasındaki kinetik enerji en büyüktür.',
      'C noktasında çekim potansiyel enerjisinin tamamı kinetik enerjiye dönüşmüştür.',
      'B noktasındaki toplam mekanik enerji D noktasındakinden büyüktür.',
      'D noktasında sürat sıfırdır.',
    ],
    correctIndex: 1,
    explanation:
      'Sürtünmesiz ortamda mekanik enerji korunur. En alt nokta olan C’de (h = 0) çekim potansiyel enerjinin tamamı kinetik enerjiye dönüşmüştür. D (12 m < 20 m) noktasında kayakçının hâlâ sürati vardır.',
  },
  {
    id: 'yn7-fen-12',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Orta',
    context:
      'Bir öğrenci özdeş iki yayı farklı miktarlarda sıkıştırıp önlerine aynı bilyeyi koyarak bilyelerin aldığı yolları ölçüyor.',
    visual: {
      kind: 'bar-chart',
      title: 'Yay Sıkışma Miktarına Göre Bilyenin Aldığı Yol',
      unit: 'cm',
      labels: ['2 cm sıkışma', '4 cm sıkışma', '6 cm sıkışma'],
      series: [{ name: 'Alınan Yol', color: '#047857', values: [18, 52, 95] }],
    },
    stem: 'Bu deneyden çıkarılabilecek en doğru sonuç aşağıdakilerden hangisidir?',
    options: [
      'Yaydaki esneklik potansiyel enerjisi yalnızca cismin rengine bağlıdır.',
      'Yay daha fazla sıkıştırıldığında bilyeye aktarılan kinetik enerji artar.',
      'Bilyenin aldığı yol yay sıkıştıkça azalır.',
      'Enerji yoktan var edilebilir.',
    ],
    correctIndex: 1,
    explanation:
      'Sıkışma miktarı arttıkça yayda depolanan esneklik potansiyel enerjisi ve dolayısıyla bilyeye aktarılan kinetik enerji artar; bilye daha uzağa gider.',
  },
  {
    id: 'yn7-fen-13',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Orta',
    context:
      'Sürtünmeli yatay bir zeminde 100 J kinetik enerjiyle fırlatılan bir taş, bir süre sonra tamamen duruyor.',
    visual: {
      kind: 'pie-chart',
      title: 'Taş Durana Kadar Enerji Dönüşümü',
      slices: [
        { label: 'Isı Enerjisi', value: 85, color: '#DC2626', display: '85 J' },
        { label: 'Ses ve Diğer', value: 15, color: '#F59E0B', display: '15 J' },
      ],
    },
    stem: 'Bu olayla ilgili aşağıdakilerden hangisi enerji korunumu yasasını en doğru biçimde ifade eder?',
    options: [
      'Taş durduğunda 100 J enerjinin tamamı evrende kaybolmuştur.',
      'Kinetik enerji sürtünme etkisiyle ısı ve ses gibi başka enerji türlerine dönüşmüş, toplam enerji korunmuştur.',
      'Sürtünme kuvveti taş üzerinde her zaman kinetik enerjiyi artıran bir etki yapmıştır.',
      'Enerji dönüşümleri yalnızca uzay ortamında gerçekleşir.',
    ],
    correctIndex: 1,
    explanation:
      'Enerji yok olmaz, dönüşür. Başlangıçtaki 100 J kinetik enerji, sürtünme nedeniyle 85 J ısı + 15 J ses/diğer enerji türlerine dönüşmüştür.',
  },
  {
    id: 'yn7-fen-14',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.2',
    difficulty: 'Temel',
    context:
      'Bir barajdaki suyun yüksekten türbinlere akıtılarak elektrik üretimi aşamaları kartlarda gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Hidroelektrik Santral Enerji Akışı',
      cards: [
        { label: '1. Baraj Üstü', value: 'Potansiyel', sub: 'Yüksekte biriken su' },
        { label: '2. Düşüş', value: 'Kinetik', sub: 'Hızlanan su' },
        { label: '3. Türbin', value: 'Hareket', sub: 'Dönen çarklar' },
        { label: '4. Jeneratör', value: 'Elektrik', sub: 'Evlere iletim', highlight: true },
      ],
    },
    stem: 'Baraj suyunun yüksekliğini artırmak türbinlere ulaşan suyun enerjisini nasıl etkiler?',
    options: [
      'Çekim potansiyel enerjisi artacağı için elde edilecek maksimum kinetik enerji de artar.',
      'Çekim potansiyel enerjisi yalnızca kütleye bağlı olduğu için değişiklik olmaz.',
      'Suyun kinetik enerjisi azalır.',
      'Elektrik enerjisi oluşumu durur.',
    ],
    correctIndex: 0,
    explanation:
      'Çekim potansiyel enerjisi yükseklik (h) ve kütle (m) ile doğru orantılıdır. Su yüksekliği arttıkça başlangıç enerjisi ve dönüşen kinetik enerji artar.',
  },

  // ===================== FEN BİLİMLERİ — FB.7.3 Vücudumuzdaki Sistemler (6 soru) =====================
  {
    id: 'yn7-fen-15',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.3',
    difficulty: 'Orta',
    context:
      'Bir besin laboratuvarı tablosunda karbonhidrat, protein ve yağların kimyasal sindiriminin başladığı ve tamamlandığı organlar gösterilmiştir.',
    visual: {
      kind: 'table',
      title: 'Besin İçeriklerinin Kimyasal Sindirimi',
      headers: ['Besin Türü', 'Başladığı Organ', 'Tamamlandığı Organ'],
      rows: [
        ['Karbonhidrat', 'Ağız', 'İnce bağırsak'],
        ['Protein', 'Mide', 'İnce bağırsak'],
        ['Yağ', '?', 'İnce bağırsak'],
      ],
    },
    stem: 'Tablodaki “?” işareti ile gösterilen organ ve yağların fiziksel sindirimine yardımcı olan salgı aşağıdakilerden hangisinde doğru verilmiştir?',
    options: [
      'Mide — Mide öz suyu',
      'İnce bağırsak — Safra sıvısı',
      'Ağız — Tükürük',
      'Kalın bağırsak — Pankreas öz suyu',
    ],
    correctIndex: 1,
    explanation:
      'Yağların kimyasal sindirimi ince bağırsakta başlar ve tamamlanır. Karaciğerin ürettiği safra sıvısı ise yağların fiziksel (mekanik) sindirimini gerçekleştirir.',
  },
  {
    id: 'yn7-fen-16',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.3',
    difficulty: 'Orta',
    context:
      'Bir doktor sindirim sistemi sağlığı için beslenme önerilerini aşağıdaki bilgilendirme notunda paylaşmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'Sindirim Sistemi Sağlığı Notu',
      author: 'Beslenme Uzmanı',
      text: '“Besinlerin yapı taşları olan glikoz, amino asit gibi küçük moleküllerin kana geçmesi villus adı verilen çıkıntılardan gerçekleşir. Su, vitamin ve mineraller ise sindirilmeden doğrudan emilir.”',
    },
    stem: 'Buna göre villuslar ve su emiliminin en yoğun gerçekleştiği organ çifti sırasıyla aşağıdakilerden hangisidir?',
    options: [
      'Yemek borusu — Mide',
      'İnce bağırsak — Kalın bağırsak',
      'Mide — İnce bağırsak',
      'Ağız — Kalın bağırsak',
    ],
    correctIndex: 1,
    explanation:
      'Besinlerin emilimini artıran villuslar ince bağırsakta bulunur; kalan su, vitamin ve minerallerin emilimi ise kalın bağırsakta tamamlanır.',
  },
  {
    id: 'yn7-fen-17',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.3',
    difficulty: 'Zor',
    context:
      'Bir kan tahlili raporunda kan hücrelerinin görevleri aşağıdaki kartlara özetlenmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Kan Hücreleri Analiz Kartı',
      cards: [
        { label: 'Alyuvar', value: 'O₂ ve CO₂', sub: 'Gaz taşınması' },
        { label: 'Akyuvar', value: 'Savunma', sub: 'Mikroplarla savaş', highlight: true },
        { label: 'Kan Pulcuğu', value: 'Pıhtılaşma', sub: 'Kanamayı durdurma' },
        { label: 'Plazma', value: 'Sıvı Kısım', sub: 'Besin/atık taşır' },
      ],
    },
    stem: 'Vücuduna bakteriyel bir enfeksiyon bulaşan hastanın kan tahlilinde hangi hücre sayısının belirgin biçimde artması beklenir?',
    options: ['Alyuvar', 'Akyuvar', 'Kan pulcuğu', 'Kalp kası hücresi'],
    correctIndex: 1,
    explanation:
      'Akyuvarlar bağışıklık sisteminin savunma hücreleridir; enfeksiyon durumlarında mikroplarla savaşmak için sayıları hızla artar.',
  },
  {
    id: 'yn7-fen-18',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.3',
    difficulty: 'Orta',
    context:
      'Aşağıdaki şematik tabloda dolaşım sistemindeki üç damar türünün özellikleri karşılaştırılmıştır.',
    visual: {
      kind: 'table',
      title: 'Kan Damarlarının Özellikleri',
      headers: ['Damar', 'Kan Akış Hızı', 'Duvar Kalınlığı', 'Görev'],
      rows: [
        ['1. Damar', 'En hızlı', 'En kalın', 'Kanı kalpten taşır'],
        ['2. Damar', 'En yavaş', 'Tek sıralı ince', 'Madde alışverişi'],
        ['3. Damar', 'Orta', 'Daha ince', 'Kanı kalbe getirir'],
      ],
    },
    stem: '1, 2 ve 3 numaralı damarlar aşağıdakilerin hangisinde doğru adlandırılmıştır?',
    options: [
      '1: Toplardamar, 2: Atardamar, 3: Kılcal damar',
      '1: Atardamar, 2: Kılcal damar, 3: Toplardamar',
      '1: Kılcal damar, 2: Toplardamar, 3: Atardamar',
      '1: Atardamar, 2: Toplardamar, 3: Kılcal damar',
    ],
    correctIndex: 1,
    explanation:
      'Atardamar (1) kanı kalpten yüksek basınçla uzaklaştırır ve en kalın çeperlidir. Kılcal damar (2) tek sıralı olup hücrelerle madde alışverişi yapar. Toplardamar (3) kanı kalbe geri taşır.',
  },
  {
    id: 'yn7-fen-19',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.3',
    difficulty: 'Zor',
    context:
      'Büyük ve küçük kan dolaşımının amaçlarını karşılaştıran bir öğrenci aşağıdaki posteri hazırlamıştır.',
    visual: {
      kind: 'card-row',
      title: 'Kan Dolaşımı Yol Haritası',
      cards: [
        { label: 'Küçük Dolaşım', value: 'Sağ karıncık', sub: '→ Akciğer → Sol kulakçık' },
        { label: 'Amacı (Küçük)', value: 'O₂ zenginleştirme', sub: 'CO₂ dışarı atılır' },
        { label: 'Büyük Dolaşım', value: 'Sol karıncık', sub: '→ Aort → Vücut → Sağ kulakçık', highlight: true },
        { label: 'Amacı (Büyük)', value: 'Besin ve O₂', sub: 'Tüm organlara dağıtım' },
      ],
    },
    stem: 'Buna göre küçük kan dolaşımıyla ilgili aşağıdakilerden hangisi yanlıştır?',
    options: [
      'Kalp ile akciğerler arasında gerçekleşir.',
      'Kanın karbondioksitten arındırılıp oksijenle zenginleşmesini sağlar.',
      'Aort atardamarıyla tüm vücut organlarına temiz kan gönderir.',
      'Sol kulakçığa oksijence zengin kanın dönmesiyle tamamlanır.',
    ],
    correctIndex: 2,
    explanation:
      'Aort ile tüm vücuda temiz kan gönderen süreç küçük değil, büyük kan dolaşımıdır. Küçük dolaşım yalnızca kalp ile akciğerler arasındadır.',
  },
  {
    id: 'yn7-fen-20',
    subjectSlug: 'fen-bilimleri',
    unitId: 'FB.7.3',
    difficulty: 'Orta',
    context:
      'Kalbin bölümleri ile kanın oksijen durumunu inceleyen bir öğrenci aşağıdaki tabloyu doldurmuştur.',
    visual: {
      kind: 'table',
      title: 'Kalp Odacıkları Kan Türü Tablosu',
      headers: ['Odacık', 'Kanın Oksijen Durumu'],
      rows: [
        ['Sağ kulakçık', 'Oksijence fakir (kirli)'],
        ['Sağ karıncık', 'Oksijence fakir (kirli)'],
        ['Sol kulakçık', 'Oksijence zengin (temiz)'],
        ['Sol karıncık', 'Oksijence zengin (temiz)'],
      ],
    },
    stem: 'Buna göre kanı tüm vücuda pompaladığı için kas yapısı en kalın olan kalp odacığı aşağıdakilerden hangisidir?',
    options: ['Sağ kulakçık', 'Sağ karıncık', 'Sol kulakçık', 'Sol karıncık'],
    correctIndex: 3,
    explanation:
      'Sol karıncık oksijence zengin kanı aort aracılığıyla tüm vücuda pompaladığı için en kalın kas duvarına sahip kalp odacığıdır.',
  },
];
