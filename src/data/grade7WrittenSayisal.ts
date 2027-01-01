import { WrittenExamConfig } from './writtenExams';

/**
 * 7. Sınıf 1. Dönem 2. Yazılı Örnekleri — Türkiye Yüzyılı Maarif Modeli (2026–2027)
 * Sayısal Dersler:
 * - Matematik: MAT.7.1 (Sayılar ve Nicelikler), MAT.7.2 (İşlemlerle Cebirsel Düşünme ve Değişimler)
 * - Fen Bilimleri: FB.7.1 (Uzay Çağı), FB.7.2 (Kuvvet ve Enerjiyi Keşfedelim), FB.7.3 (Vücudumuzdaki Sistemler)
 */
export const GRADE7_WRITTEN_SAYISAL: WrittenExamConfig[] = [
  // =========================================================================
  // 1. MATEMATİK (7. Sınıf — TYMM)
  // =========================================================================
  {
    id: 'g7-matematik-1-2',
    routeName: 'grade7-matematik-written-exam-1-2',
    hash: '#/7-sinif-matematik-1-donem-2-yazili',
    storageKey: 'rlgs_g7_matematik_tymm_1_2_v2',
    subjectSlug: 'matematik',
    subjectLabel: '7. Sınıf Matematik · TYMM · 1. Dönem 2. Yazılı',
    examTitle: '7. Sınıf Matematik 1. Dönem 2. Yazılı Örneği (Maarif Modeli)',
    shortFooterLabel: '7. Sınıf Matematik 1. Dönem 2. Yazılı',
    bannerMeta: 'Maarif Modeli (TYMM) · 3 Senaryo · 100 Puan',
    bannerDescription:
      'Sayılar ve Nicelikler (rasyonel sayılar, devirli gösterim, birimli/birimsiz oran ve orantı) ile İşlemlerle Cebirsel Düşünme (rasyonel katsayılı ifadeler, denklem ve eşitsizlik).',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Muhakeme ve işlem basamaklarını açıklayarak açık uçlu cevabını buraya yaz...',
    noteLine:
      '2026–2027 Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmıştır.',
    backRoute: { name: 'grade7-hub' },
    backLabel: '7. Sınıf Sınav Merkezine Dön',
    classPlaceholder: 'Örn: 7/A',
    theme: {
      bannerBg: 'bg-indigo-50/70',
      bannerBorder: 'border-indigo-200',
      bannerLabel: 'text-indigo-800',
      bannerButton: 'bg-[#3730A3] hover:bg-indigo-900',
      scenarioWrap: 'border-indigo-200 bg-indigo-50/60',
      scenarioLabel: 'text-indigo-800',
      scenarioText: 'text-indigo-950',
      scenarioSelectorBorder: 'border-indigo-200',
      scenarioActiveBtn: 'bg-[#3730A3] text-white',
      scenarioHoverBtn: 'hover:bg-indigo-50',
      headerEyebrow: 'text-[#3730A3]',
      outcomeText: 'text-indigo-800',
      revealBtn: 'border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100',
      sampleBox: 'border-indigo-200 bg-indigo-50/70 text-indigo-950',
      sampleTitle: 'text-indigo-900',
      sampleIcon: 'text-indigo-700',
      sampleDivider: 'border-indigo-200/80',
      sampleMeta: 'text-indigo-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '6 Soru · 100 Puan · Temel Kapsam',
        description:
          'Sayılar ve Nicelikler (MAT.7.1) ile İşlemlerle Cebirsel Düşünme ve Değişimler (MAT.7.2) öğrenme çıktılarına dayalı dengeli Maarif Modeli yazılısı.',
        questions: [
          {
            id: 'g7-mat-tymm-s1-q1',
            order: 1,
            outcomeCode: 'MAT.7.1.1',
            unitLabel: 'Sayılar ve Nicelikler · Mutlak Değer',
            points: 15,
            stem: 'Bir hava durumu raporunda dört ilin gece sıcaklığı −8 °C, −3 °C, +5 °C ve −14 °C olarak verilmiştir.\na) Bu sıcaklıklardan hangisi 0 °C’ye (sıfıra) en yakındır? Gerekçesini mutlak değerle açıklayınız.\nb) |−14| + |+6| − |−9| işleminin sonucunu bulunuz.',
            sampleAnswer:
              'a) Mutlak değerleri sırasıyla 8, 3, 5 ve 14’tür. 0’a uzaklığı en küçük olan |−3| = 3 olduğu için −3 °C sıfıra en yakındır.\nb) 14 + 6 − 9 = 11.',
            rubricKeywords: ['|−3| = 3', 'sıfıra uzaklık', '14 + 6 − 9 = 11'],
          },
          {
            id: 'g7-mat-tymm-s1-q2',
            order: 2,
            outcomeCode: 'MAT.7.1.2',
            unitLabel: 'Sayılar ve Nicelikler · Ondalık Gösterim',
            points: 15,
            stem: 'Aşağıdaki rasyonel sayıları ondalık gösterime veya rasyonel kesre dönüştürünüz:\na) 7/8 ve 5/6 rasyonel sayılarının ondalık gösterimlerini yazıp hangisinin devirli olduğunu belirtiniz.\nb) 0,4̄ devirli ondalık sayısını a/b biçiminde yazınız.',
            sampleAnswer:
              'a) 7/8 = 0,875 (sonlu ondalık), 5/6 = 0,83̄ (devirli ondalık; 3 rakamı devreder).\nb) 0,4̄ = 4/9.',
            rubricKeywords: ['0,875', '0,83̄ devirli', '4/9'],
          },
          {
            id: 'g7-mat-tymm-s1-q3',
            order: 3,
            outcomeCode: 'MAT.7.1.3 / 4',
            unitLabel: 'Rasyonel Sayı Sıralama ve İşlemler',
            points: 20,
            stem: 'a) −5/4, +3/5, −2/3 ve +7/4 rasyonel sayılarını küçükten büyüğe sıralayınız.\nb) (−3/4) ÷ (9/8) + 1/2 işleminin sonucunu işlem basamaklarını göstererek bulunuz.',
            sampleAnswer:
              'a) −5/4 = −1,25; −2/3 ≈ −0,66; 3/5 = 0,6; 7/4 = 1,75 → −5/4 < −2/3 < 3/5 < 7/4.\nb) (−3/4) × (8/9) = −2/3. Ardından −2/3 + 1/2 = −4/6 + 3/6 = −1/6.',
            rubricKeywords: ['−5/4 < −2/3 < 3/5 < 7/4', '−2/3', '−1/6'],
          },
          {
            id: 'g7-mat-tymm-s1-q4',
            order: 4,
            outcomeCode: 'MAT.7.1.5',
            unitLabel: 'Oran İlişkileri (Birimli Oran)',
            points: 15,
            stem: 'Sabit hızla giden bir tren 3 saatte 180 km yol almaktadır.\na) Trenin aldığı yolun geçen süreye oranını bulunuz ve bu oranın birimli mi birimsiz mi olduğunu yazınız.\nb) Aynı denk oranla tren 5 saatte kaç km yol alır?',
            sampleAnswer:
              'a) 180 km / 3 saat = 60 km/saat. Farklı birimler (km ve saat) karşılaştırıldığı için birimli orandır.\nb) 60 × 5 = 300 km.',
            rubricKeywords: ['60 km/saat', 'birimli oran', '300 km'],
          },
          {
            id: 'g7-mat-tymm-s1-q5',
            order: 5,
            outcomeCode: 'MAT.7.2.1',
            unitLabel: 'Cebirsel İfadeler (Rasyonel Katsayılı)',
            points: 15,
            stem: '1/2 · (4x − 6) + (3x + 5) cebirsel ifadesini en sade biçimde yazınız ve x = 4 için sayısal değerini hesaplayınız.',
            sampleAnswer:
              'Dağılma özelliği uygulanır: (2x − 3) + (3x + 5) = 5x + 2.\nx = 4 için: 5(4) + 2 = 22.',
            rubricKeywords: ['2x − 3', '5x + 2', '22'],
          },
          {
            id: 'g7-mat-tymm-s1-q6',
            order: 6,
            outcomeCode: 'MAT.7.2.2',
            unitLabel: 'Birinci Dereceden Denklem ve Eşitsizlik',
            points: 20,
            stem: 'Aşağıdaki denklem ve eşitsizliği ayrı ayrı çözünüz:\na) 3x − 7 = 2x + 5\nb) 2x + 3 ≤ 15 eşitsizliğini sağlayan doğal sayı değerlerini yazınız.',
            sampleAnswer:
              'a) 3x − 2x = 5 + 7 → x = 12.\nb) 2x ≤ 12 → x ≤ 6. Doğal sayı değerleri: {0, 1, 2, 3, 4, 5, 6}.',
            rubricKeywords: ['x = 12', 'x ≤ 6', '0, 1, 2, 3, 4, 5, 6'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · Orantı & Problem',
        description:
          'Gerçek yaşam rasyonel sayı problemleri, doğru-ters orantılı durumlar, cebirsel modelleme ve eşitsizlik problemleri.',
        questions: [
          {
            id: 'g7-mat-tymm-s2-q1',
            order: 1,
            outcomeCode: 'MAT.7.1.1',
            unitLabel: 'Tam ve Rasyonel Sayı Yorumu',
            points: 15,
            stem: 'Sıcaklığı −18 °C olan bir soğuk hava deposunun sıcaklığı elektrik kesintisi nedeniyle 3 saat boyunca saatte 4 °C artmış, elektrik gelince 5 °C düşürülmüştür. Son sıcaklığı bulunuz.',
            sampleAnswer:
              'Artış: 3 × 4 = 12 °C → −18 + 12 = −6 °C.\nDüşüş sonrası: −6 − 5 = −11 °C.',
            rubricKeywords: ['−6 °C', '−11 °C', 'işlem adımları'],
          },
          {
            id: 'g7-mat-tymm-s2-q2',
            order: 2,
            outcomeCode: 'MAT.7.1.4',
            unitLabel: 'Rasyonel Sayı Problemleri',
            points: 15,
            stem: '2/7’si dolu olan bir su deposuna 180 litre daha su eklendiğinde deponun 5/7’si dolmuş oluyor. Buna göre deponun tamamı kaç litre su alır?',
            sampleAnswer:
              'Eklenen kesir: 5/7 − 2/7 = 3/7.\n3/7’si 180 L ise 1/7’si: 180 ÷ 3 = 60 L.\nTamamı: 7 × 60 = 420 L.',
            rubricKeywords: ['3/7', '60 L', '420 L'],
          },
          {
            id: 'g7-mat-tymm-s2-q3',
            order: 3,
            outcomeCode: 'MAT.7.1.6',
            unitLabel: 'Orantılı Durumları Yorumlama',
            points: 20,
            stem: 'Aşağıdaki iki gerçek yaşam durumunu orantı türünü (doğru/ters) belirterek çözünüz:\na) 4 kg elmaya 120 TL ödenirse aynı elmadan 7 kg almak için kaç TL ödenir?\nb) Eşit güçteki 6 işçi bir işi 10 günde bitiriyorsa 12 işçi aynı işi kaç günde bitirir?',
            sampleAnswer:
              'a) Doğru orantı: 1 kg = 120 ÷ 4 = 30 TL → 7 × 30 = 210 TL.\nb) Ters orantı: İş miktarı sabit = 6 × 10 = 60 işçi·gün → 60 ÷ 12 = 5 gün.',
            rubricKeywords: ['doğru orantı', '210 TL', 'ters orantı', '5 gün'],
          },
          {
            id: 'g7-mat-tymm-s2-q4',
            order: 4,
            outcomeCode: 'MAT.7.1.2',
            unitLabel: 'Ondalık ve Devirli Gösterim',
            points: 15,
            stem: '0,6̄ ve 1,25 sayılarını rasyonel sayı (a/b) biçiminde yazarak toplamlarını en sade kesir olarak bulunuz.',
            sampleAnswer:
              '0,6̄ = 6/9 = 2/3 ve 1,25 = 125/100 = 5/4.\nToplam: 2/3 + 5/4 = 8/12 + 15/12 = 23/12.',
            rubricKeywords: ['2/3', '5/4', '23/12'],
          },
          {
            id: 'g7-mat-tymm-s2-q5',
            order: 5,
            outcomeCode: 'MAT.7.2.1',
            unitLabel: 'Cebirsel İfadelerle İşlemler',
            points: 20,
            stem: 'Kısa kenarı (x + 2) cm ve uzun kenarı (3x − 1) cm olan bir dikdörtgenin çevresini gösteren cebirsel ifadeden, 1/2 · (2x − 4) ifadesi çıkarıldığında elde edilen en sade cebirsel ifadeyi bulunuz.',
            sampleAnswer:
              'Çevre = 2[(x + 2) + (3x − 1)] = 2(4x + 1) = 8x + 2.\n1/2 · (2x − 4) = x − 2.\nFark: (8x + 2) − (x − 2) = 8x + 2 − x + 2 = 7x + 4.',
            rubricKeywords: ['8x + 2', 'x − 2', '7x + 4'],
          },
          {
            id: 'g7-mat-tymm-s2-q6',
            order: 6,
            outcomeCode: 'MAT.7.2.2',
            unitLabel: 'Gerçek Yaşam Eşitsizlik Problemi',
            points: 15,
            stem: '500 TL bütçesi olan Kerem, 140 TL’lik müze kartı aldıktan sonra tanesi 60 TL olan kitaplardan satın almak istemektedir. Bu durumu bir eşitsizlik ile modelleyiniz ve Kerem’in en fazla kaç kitap alabileceğini bulunuz.',
            sampleAnswer:
              'Eşitsizlik: 140 + 60x ≤ 500.\n60x ≤ 360 → x ≤ 6.\nKerem en fazla 6 kitap alabilir.',
            rubricKeywords: ['140 + 60x ≤ 500', 'x ≤ 6', 'en fazla 6'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Muhakeme & Modelleme',
        description:
          'Çok adımlı rasyonel işlemler, harita ölçeği (orantı), negatif rasyonel katsayılı dağılma ve denklem kurma problemleri.',
        questions: [
          {
            id: 'g7-mat-tymm-s3-q1',
            order: 1,
            outcomeCode: 'MAT.7.1.1',
            unitLabel: 'Tam Sayıların Kuvveti',
            points: 15,
            stem: '(−3)³ + (−4)² − (−2)² işleminin sonucunu işaretlere dikkat ederek bulunuz.',
            sampleAnswer:
              '(−3)³ = −27, (−4)² = +16, (−2)² = +4.\nİşlem: −27 + 16 − 4 = −15.',
            rubricKeywords: ['−27', '+16', '−4', '−15'],
          },
          {
            id: 'g7-mat-tymm-s3-q2',
            order: 2,
            outcomeCode: 'MAT.7.1.4',
            unitLabel: 'Rasyonel Sayı Problemleri',
            points: 20,
            stem: 'a) Elif 1.500 TL’lik bursunun 3/5’ini malzemelere, kalanının 1/3’ünü kitaplara harcadığına göre geriye kaç TL’si kalır?\nb) (1 − 1/3) × (1 + 1/2) işlemini sonuçlandırınız.',
            sampleAnswer:
              'a) Malzeme: 900 TL, kalan: 600 TL, kitap: 200 TL, geriye kalan: 400 TL.\nb) (2/3) × (3/2) = 1.',
            rubricKeywords: ['900 TL', '400 TL', '1'],
          },
          {
            id: 'g7-mat-tymm-s3-q3',
            order: 3,
            outcomeCode: 'MAT.7.1.5',
            unitLabel: 'Birimsiz Oran İlişkileri',
            points: 15,
            stem: 'Bir sınıfta 12 kız ve 18 erkek öğrenci vardır.\na) Kız öğrencilerin sayısının erkek öğrencilerin sayısına oranını en sade biçimde yazınız.\nb) Kız öğrencilerin sayısının sınıf mevcuduna oranını bulunuz ve bu oranların birimli mi birimsiz mi olduğunu gerekçelendiriniz.',
            sampleAnswer:
              'a) 12/18 = 2/3.\nb) 12/30 = 2/5. Her iki çokluk da kişi sayısı olduğundan aynı birimlerin oranı birimsiz orandır.',
            rubricKeywords: ['2/3', '2/5', 'birimsiz oran'],
          },
          {
            id: 'g7-mat-tymm-s3-q4',
            order: 4,
            outcomeCode: 'MAT.7.1.6',
            unitLabel: 'Ölçek ve Orantı Problemi',
            points: 15,
            stem: 'Ölçeği 1 : 500.000 olan bir haritada iki şehir arasındaki uzaklık 6 cm olarak ölçülmüştür. Bu iki şehir arasındaki gerçek uzaklık kaç kilometredir?',
            sampleAnswer:
              'Gerçek uzaklık = 6 × 500.000 = 3.000.000 cm.\nMetreye çevirme: 3.000.000 ÷ 100 = 30.000 m.\nKilometreye çevirme: 30.000 ÷ 1.000 = 30 km.',
            rubricKeywords: ['3.000.000 cm', '30.000 m', '30 km'],
          },
          {
            id: 'g7-mat-tymm-s3-q5',
            order: 5,
            outcomeCode: 'MAT.7.2.1',
            unitLabel: 'Negatif Rasyonel Katsayı ile Çarpma',
            points: 20,
            stem: '(−2/3) · (6x − 9) + (5x − 4) cebirsel ifadesini en sade biçimde yazınız ve x = −5 için değerini hesaplayınız.',
            sampleAnswer:
              'Dağılma özelliği: (−4x + 6) + (5x − 4) = x + 2.\nx = −5 için: −5 + 2 = −3.',
            rubricKeywords: ['−4x + 6', 'x + 2', '−3'],
          },
          {
            id: 'g7-mat-tymm-s3-q6',
            order: 6,
            outcomeCode: 'MAT.7.2.2',
            unitLabel: 'Denklem Kurma Problemi',
            points: 15,
            stem: 'Bir sayının 3 katının 5 eksiği, aynı sayının 2 katının 9 fazlasına eşittir. Bu durumu denklemle ifade ederek sayıyı bulunuz.',
            sampleAnswer:
              'Denklem: 3x − 5 = 2x + 9.\n3x − 2x = 9 + 5 → x = 14.\nKontrol: 3(14) − 5 = 37 ve 2(14) + 9 = 37.',
            rubricKeywords: ['3x − 5 = 2x + 9', 'x = 14'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. FEN BİLİMLERİ (7. Sınıf — TYMM)
  // =========================================================================
  {
    id: 'g7-fen-1-2',
    routeName: 'grade7-fen-written-exam-1-2',
    hash: '#/7-sinif-fen-1-donem-2-yazili',
    storageKey: 'rlgs_g7_fen_tymm_1_2_v2',
    subjectSlug: 'fen-bilimleri',
    subjectLabel: '7. Sınıf Fen Bilimleri · TYMM · 1. Dönem 2. Yazılı',
    examTitle: '7. Sınıf Fen Bilimleri 1. Dönem 2. Yazılı Örneği (Maarif Modeli)',
    shortFooterLabel: '7. Sınıf Fen Bilimleri 1. Dönem 2. Yazılı',
    bannerMeta: 'Maarif Modeli (TYMM) · 3 Senaryo · 100 Puan',
    bannerDescription:
      'Uzay Çağı (FB.7.1), Kuvvet ve Enerjiyi Keşfedelim (FB.7.2: iş, kinetik-potansiyel enerji, dönüşüm ve korunum) ile Vücudumuzdaki Sistemler (FB.7.3: sindirim ve dolaşım).',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Bilimsel gözlem, model ve gerekçelerle açık uçlu cevabını buraya yaz...',
    noteLine:
      '2026–2027 Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmıştır.',
    backRoute: { name: 'grade7-hub' },
    backLabel: '7. Sınıf Sınav Merkezine Dön',
    classPlaceholder: 'Örn: 7/A',
    theme: {
      bannerBg: 'bg-emerald-50/70',
      bannerBorder: 'border-emerald-200',
      bannerLabel: 'text-emerald-800',
      bannerButton: 'bg-[#047857] hover:bg-emerald-800',
      scenarioWrap: 'border-emerald-200 bg-emerald-50/60',
      scenarioLabel: 'text-emerald-800',
      scenarioText: 'text-emerald-950',
      scenarioSelectorBorder: 'border-emerald-200',
      scenarioActiveBtn: 'bg-[#047857] text-white',
      scenarioHoverBtn: 'hover:bg-emerald-50',
      headerEyebrow: 'text-[#047857]',
      outcomeText: 'text-emerald-800',
      revealBtn: 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100',
      sampleBox: 'border-emerald-200 bg-emerald-50/70 text-emerald-950',
      sampleTitle: 'text-emerald-900',
      sampleIcon: 'text-emerald-700',
      sampleDivider: 'border-emerald-200/80',
      sampleMeta: 'text-emerald-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '6 Soru · 100 Puan · Temel Kapsam',
        description:
          'Uzay Çağı, fiziksel anlamda iş, kinetik/potansiyel enerji dönüşümü ile sindirim ve dolaşım sistemlerine dayalı dengeli Maarif Modeli yazılısı.',
        questions: [
          {
            id: 'g7-fen-tymm-s1-q1',
            order: 1,
            outcomeCode: 'FB.7.1.1',
            unitLabel: 'Uzay Çağı · Uzay Teknolojileri',
            points: 15,
            stem: 'Uzay araştırmalarında kullanılan “yapay uydu” ve “uzay sondası” araçlarını amaçları ve çalışma biçimleri bakımından bir benzerlik ve iki farklılık yazarak karşılaştırınız.',
            sampleAnswer:
              'Benzerlik: Her ikisi de bilimsel veri/görüntü toplamak için uzaya gönderilen insansız araçlardır.\nFarklılık: Yapay uydular Dünya veya bir gök cismi yörüngesinde dolanır; uzay sondaları ise yörüngeden uzaklaşıp başka gezegen veya gök cisimlerini yerinde inceler.',
            rubricKeywords: ['insansız veri toplama', 'yörünge', 'uzak gök cismi inceleme'],
          },
          {
            id: 'g7-fen-tymm-s1-q2',
            order: 2,
            outcomeCode: 'FB.7.1.3',
            unitLabel: 'Uzay Çağı · Uzay Kirliliği',
            points: 15,
            stem: 'Uzay kirliliğine yol açan iki problemi tanımlayınız ve bu problemi azaltmaya yönelik geliştirilebilecek bir çözüm önerisi yazınız.',
            sampleAnswer:
              'Problem nedenleri: Ömrünü tamamlamış yapay uydular ve roketlerden ayrılan enkaz parçaları.\nÇözüm önerisi: Görevi biten uyduların kontrollü olarak atmosfere düşürülüp yakılması veya yeniden kullanılabilir roket teknolojilerinin yaygınlaştırılması.',
            rubricKeywords: ['işlevsiz uydu', 'roket enkazı', 'yeniden kullanılabilir / imha'],
          },
          {
            id: 'g7-fen-tymm-s1-q3',
            order: 3,
            outcomeCode: 'FB.7.2.1',
            unitLabel: 'Kuvvet ve Enerjiyi Keşfedelim · İş',
            points: 15,
            stem: 'Fiziksel anlamda iş yapılabilmesi için gerekli iki koşulu yazınız ve “sırtındaki çantayla düz yolda yürüyen öğrenci” örneğinde iş yapılıp yapılmadığını gerekçelendiriniz.',
            sampleAnswer:
              'Koşullar: Cisme kuvvet uygulanmalı ve cisim uygulanan kuvvet doğrultusunda yer değiştirmelidir.\nÖrnek: Çantaya uygulanan kuvvet yukarı yönde, hareket ise yatay doğrultuda (birbirine dik) olduğu için çanta üzerinde fiziksel anlamda iş yapılmaz.',
            rubricKeywords: ['kuvvet', 'aynı doğrultuda yer değiştirme', 'dik olduğu için iş yok'],
          },
          {
            id: 'g7-fen-tymm-s1-q4',
            order: 4,
            outcomeCode: 'FB.7.2.2',
            unitLabel: 'Kinetik ve Potansiyel Enerji',
            points: 20,
            stem: 'Kinetik enerji ile çekim potansiyel enerjisinin özelliklerini, bağlı oldukları değişkenler üzerinden karşılaştırınız (bir benzerlik ve iki farklılık yazınız).',
            sampleAnswer:
              'Benzerlik: Her iki enerji türü de cismin kütlesine bağlıdır.\nFarklılık: Kinetik enerji hareketten kaynaklanır ve sürate bağlıdır. Çekim potansiyel enerjisi konumdan kaynaklanır ve yerden yüksekliğe bağlıdır.',
            rubricKeywords: ['kütle ortak', 'sürat / hareket', 'yükseklik / konum'],
          },
          {
            id: 'g7-fen-tymm-s1-q5',
            order: 5,
            outcomeCode: 'FB.7.3.1',
            unitLabel: 'Vücudumuzdaki Sistemler · Sindirim',
            points: 20,
            stem: 'Besinlerin sindirim kanalında izlediği yolu sırasıyla yazınız ve kimyasal sindirimin tamamlanıp emilimin gerçekleştiği organı belirtiniz.',
            sampleAnswer:
              'Sıra: Ağız → Yutak → Yemek borusu → Mide → İnce bağırsak → Kalın bağırsak → Anüs.\nBesinlerin kimyasal sindiriminin tamamlandığı ve kana emilimin büyük ölçüde gerçekleştiği organ ince bağırsaktır.',
            rubricKeywords: ['ağız–yutak–yemek borusu–mide–ince–kalın bağırsak–anüs', 'ince bağırsak'],
          },
          {
            id: 'g7-fen-tymm-s1-q6',
            order: 6,
            outcomeCode: 'FB.7.3.3',
            unitLabel: 'Vücudumuzdaki Sistemler · Dolaşım',
            points: 15,
            stem: 'Dolaşım sistemini oluşturan üç temel yapıyı yazınız ve atardamar ile toplardamarın temel görev farkını belirtiniz.',
            sampleAnswer:
              'Üç temel yapı: Kalp, damarlar ve kan.\nGörev farkı: Atardamarlar kanı kalpten vücut organlarına (ve akciğere) taşır; toplardamarlar ise organlardan gelen kanı tekrar kalbe getirir.',
            rubricKeywords: ['kalp–damar–kan', 'atardamar: kalpten dışa', 'toplardamar: kalbe doğru'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · Model & Enerji Korunumu',
        description:
          'Yıldızların yaşamı, galaksi-evren ilişkisi, enerji dönüşüm örüntüsü, sindirim sağlığı ve kanın görevleri.',
        questions: [
          {
            id: 'g7-fen-tymm-s2-q1',
            order: 1,
            outcomeCode: 'FB.7.1.4',
            unitLabel: 'Uzay Çağı · Yıldızların Yaşamı',
            points: 15,
            stem: 'Büyük kütleli ve küçük kütleli yıldızların yaşam döngüsünün son aşamalarında nasıl farklı yapılar oluşturduğunu açıklayınız.',
            sampleAnswer:
              'Küçük kütleli yıldızlar (ör. Güneş) kızıl dev → gezegenimsi bulutsu → beyaz cüce evreleriyle yaşamını sonlandırır.\nBüyük kütleli yıldızlar ise süper dev → süpernova patlaması sonrasında nötron yıldızı veya kara deliğe dönüşür.',
            rubricKeywords: ['beyaz cüce', 'süpernova', 'kara delik / nötron yıldızı'],
          },
          {
            id: 'g7-fen-tymm-s2-q2',
            order: 2,
            outcomeCode: 'FB.7.1.5',
            unitLabel: 'Yıldız, Galaksi ve Evren',
            points: 15,
            stem: '“Dünya, Güneş Sistemi, Samanyolu Galaksisi, Evren” kavramlarını hiyerarşik olarak küçükten büyüğe sıralayınız ve galaksinin tanımını yapınız.',
            sampleAnswer:
              'Sıralama: Dünya < Güneş Sistemi < Samanyolu Galaksisi < Evren.\nGalaksi (gök ada): Kütle çekimiyle bir arada duran milyarlarca yıldız, gezegen, gaz ve toz bulutundan oluşan dev sistemdir.',
            rubricKeywords: ['Dünya < Güneş Sistemi < Samanyolu < Evren', 'milyarlarca yıldız sistemi'],
          },
          {
            id: 'g7-fen-tymm-s2-q3',
            order: 3,
            outcomeCode: 'FB.7.2.3',
            unitLabel: 'Enerji Dönüşümü ve Korunumu',
            points: 20,
            stem: 'Sürtünmesiz bir rayda tepeden serbest bırakılan oyuncak arabanın iniş ve çıkış noktalarındaki enerji dönüşümünü açıklayarak “enerjinin korunumu” genellemesini yazınız.',
            sampleAnswer:
              'Araba en tepedeyken çekim potansiyel enerjisi en fazladır; indikçe potansiyel enerji kinetik enerjiye dönüşür. En alt noktada kinetik enerji maksimumdur. Yukarı çıkarken tekrar potansiyele dönüşür.\nGenelleme: Enerji yoktan var edilemez, var olan enerji yok edilemez; bir türden diğerine dönüşür (toplam enerji korunur).',
            rubricKeywords: ['potansiyel ↔ kinetik', 'toplam enerji korunur'],
          },
          {
            id: 'g7-fen-tymm-s2-q4',
            order: 4,
            outcomeCode: 'FB.7.3.1',
            unitLabel: 'Sindirim Yardımcı Organları',
            points: 15,
            stem: 'Sindirim sistemine yardımcı olan karaciğer ve pankreasın salgıladıkları sıvıların sindirimdeki görevlerini yazınız.',
            sampleAnswer:
              '• Karaciğer: Safra sıvısını üretir; yağların fiziksel (mekanik) sindirimini sağlar.\n• Pankreas: Pankreas öz suyunu üretir; karbonhidrat, protein ve yağların kimyasal sindirimini sağlayan enzimleri ince bağırsağa gönderir.',
            rubricKeywords: ['karaciğer / safra', 'yağların mekanik sindirimi', 'pankreas / enzim'],
          },
          {
            id: 'g7-fen-tymm-s2-q5',
            order: 5,
            outcomeCode: 'FB.7.3.2',
            unitLabel: 'Sindirim Sistemi Sağlığı',
            points: 15,
            stem: 'Sindirim sistemi sağlığını korumak için günlük yaşamda dikkat edilmesi gereken üç davranış yazınız.',
            sampleAnswer:
              '1) Lifli (posa içeren) sebze, meyve ve tam tahıllı besinler tüketmek.\n2) Lokmaları iyice çiğneyerek ve yeterince su içerek beslenmek.\n3) Aşırı yağlı, baharatlı, asitli yiyeceklerden ve zararlı alışkanlıklardan (sigara/alkol) uzak durmak.',
            rubricKeywords: ['lifli beslenme', 'iyice çiğneme / su', 'zararlı alışkanlıklardan kaçınma'],
          },
          {
            id: 'g7-fen-tymm-s2-q6',
            order: 6,
            outcomeCode: 'FB.7.3.3',
            unitLabel: 'Kan Hücreleri ve Görevleri',
            points: 20,
            stem: 'Kanımızda bulunan alyuvar, akyuvar ve kan pulcuklarının görevlerini birer cümleyle açıklayınız.',
            sampleAnswer:
              '• Alyuvar: İçindeki hemoglobin ile oksijen ve karbondioksit taşır.\n• Akyuvar: Vücudu mikroplara karşı savunarak bağışıklık sağlar.\n• Kan pulcukları: Yaralanmalarda kanın pıhtılaşmasını sağlayarak kan kaybını önler.',
            rubricKeywords: ['alyuvar: gaz taşıma', 'akyuvar: savunma', 'kan pulcuğu: pıhtılaşma'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Sorgulama & Çıkarım',
        description:
          'Uzay gözlem araçları modeli, iş-kuvvet verisi yorumlama, sürtünme etkisi, büyük-küçük kan dolaşımı ve kalbin odacıkları.',
        questions: [
          {
            id: 'g7-fen-tymm-s3-q1',
            order: 1,
            outcomeCode: 'FB.7.1.2',
            unitLabel: 'Uzay Gözlem Araçları Modeli',
            points: 15,
            stem: 'Bir teleskop modelinin şehir merkezinden uzak, yüksek ve bulutsuz bir tepeye kurulmasının görüntü kalitesine etkisini iki bilimsel gerekçeyle açıklayınız.',
            sampleAnswer:
              '1) Şehirdeki ışık kirliliğini en aza indirerek sönük gök cisimlerinin net görülmesini sağlar.\n2) Yüksek rakımda atmosfer tabakası daha ince ve nem/bulutluluk daha az olduğu için ışığın kırılması ve dağılması azalır.',
            rubricKeywords: ['ışık kirliliği', 'atmosfer kalınlığı / bulutluluk'],
          },
          {
            id: 'g7-fen-tymm-s3-q2',
            order: 2,
            outcomeCode: 'FB.7.2.1',
            unitLabel: 'İşin Bağlı Olduğu Faktörler',
            points: 15,
            stem: 'Aynı yükseklikteki rafa 10 N’luk bir kutuyu 2 m yükselten Ali ile 20 N’luk bir kutuyu 2 m yükselten Zeynep’ten hangisi daha fazla fiziksel iş yapmıştır? Neden?',
            sampleAnswer:
              'Yer değiştirmeler (2 m) aynı olduğu hâlde Zeynep’in uyguladığı kuvvet (20 N) Ali’nin kuvvetinden (10 N) daha büyük olduğu için Zeynep daha fazla iş yapmıştır (40 J > 20 J).',
            rubricKeywords: ['Zeynep', 'kuvvet büyük', '40 J > 20 J'],
          },
          {
            id: 'g7-fen-tymm-s3-q3',
            order: 3,
            outcomeCode: 'FB.7.2.3',
            unitLabel: 'Sürtünme ve Enerji Dönüşümü',
            points: 20,
            stem: 'Kaydıraktan aşağı inen bir çocuğun bir süre sonra zeminde yavaşlayıp durması olayında kinetik enerji hangi enerjiye dönüşmüştür? Toplam enerji korunur mu? Açıklayınız.',
            sampleAnswer:
              'Sürtünme kuvveti nedeniyle çocuğun kinetik enerjisinin bir kısmı ısı enerjisine (ve az miktarda sese) dönüşür. Evrendeki toplam enerji yine korunur; enerji yalnızca biçim değiştirmiştir.',
            rubricKeywords: ['sürtünme', 'ısı enerjisi', 'toplam enerji korunur'],
          },
          {
            id: 'g7-fen-tymm-s3-q4',
            order: 4,
            outcomeCode: 'FB.7.3.1',
            unitLabel: 'Mekanik ve Kimyasal Sindirim',
            points: 15,
            stem: 'Ekmek (karbonhidrat), et (protein) ve yağların kimyasal sindiriminin başladığı organları sırasıyla yazınız.',
            sampleAnswer:
              '• Karbonhidratlar: Ağızda başlar.\n• Proteinler: Midede başlar.\n• Yağlar: İnce bağırsakta başlar.',
            rubricKeywords: ['karbonhidrat: ağız', 'protein: mide', 'yağ: ince bağırsak'],
          },
          {
            id: 'g7-fen-tymm-s3-q5',
            order: 5,
            outcomeCode: 'FB.7.3.3',
            unitLabel: 'Küçük ve Büyük Kan Dolaşımı',
            points: 20,
            stem: 'Küçük kan dolaşımı ile büyük kan dolaşımının amaçlarını ve başlangıç–bitiş noktalarını karşılaştırarak yazınız.',
            sampleAnswer:
              '• Küçük kan dolaşımı: Kirli kanı akciğerde temizlemektir. Kalbin sağ karıncığından başlar, akciğere gider, temizlenen kan sol kulakçığa döner.\n• Büyük kan dolaşımı: Temiz kanı tüm vücuda dağıtmaktır. Kalbin sol karıncığından başlar, vücut organlarını dolaşır, kirlenen kan sağ kulakçığa döner.',
            rubricKeywords: ['küçük: sağ karıncık → akciğer → sol kulakçık', 'büyük: sol karıncık → vücut → sağ kulakçık'],
          },
          {
            id: 'g7-fen-tymm-s3-q6',
            order: 6,
            outcomeCode: 'FB.7.3.3',
            unitLabel: 'Damar Çeşitleri ve Madde Alışverişi',
            points: 15,
            stem: 'Kılcal damarların yapısının atardamar ve toplardamarlardan çok daha ince olmasının vücut için sağladığı faydayı açıklayınız.',
            sampleAnswer:
              'İnce duvarlı ve geniş yüzeyli kılcal damarlar, kan ile doku hücreleri arasında besin, oksijen, karbondioksit ve atık madde alışverişinin kolay ve hızlı gerçekleşmesini sağlar.',
            rubricKeywords: ['ince duvar', 'madde alışverişi', 'oksijen ve besin geçişi'],
          },
        ],
      },
    ],
  },
];
