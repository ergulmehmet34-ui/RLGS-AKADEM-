import { PageRoute, SubjectSlug } from '../types/lgs';

export interface InteractiveLabItem {
  label: string;
  route: PageRoute;
}

export interface UnitInteractiveLabGroup {
  unitId: string;
  subjectSlug: SubjectSlug;
  unitOrder: number;
  unitTitle: string;
  description: string;
  items: InteractiveLabItem[];
}

export const INTERACTIVE_LAB_GROUPS: UnitInteractiveLabGroup[] = [
  // Fen Bilimleri
  {
    unitId: 'fen-1',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 1,
    unitTitle: 'Mevsimler ve İklim',
    description:
      'Konuyu uygulamalı öğrenmek için aşağıdaki simülasyon ve çalışma sayfalarını açabilirsin.',
    items: [
      { label: 'Mevsimler ve Işık Açısı Animasyonu', route: { name: 'seasons-light-angle-lab' } },
      { label: 'Mevsimlerin Oluşumu', route: { name: 'seasons' } },
      { label: 'İklim ve Hava Olayları', route: { name: 'climate' } },
    ],
  },
  {
    unitId: 'fen-2',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 2,
    unitTitle: 'DNA ve Genetik Kod',
    description:
      'DNA’nın yapısı ve eşlenmesi laboratuvarını veya çaprazlama içeren genel DNA ve Genetik Kod sayfasını aç.',
    items: [
      { label: 'DNA Eşlenmesi Animasyonu', route: { name: 'dna-replication-lab' } },
      { label: 'DNA ve Genetik Kod', route: { name: 'dna' } },
      { label: 'DNA’nın Yapısı ve Eşlenmesi', route: { name: 'dna-structure-replication' } },
    ],
  },
  {
    unitId: 'fen-3',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 3,
    unitTitle: 'Basınç',
    description:
      'Katı, sıvı, açık hava ve kapalı kap gaz basıncını uygulamalı keşfetmek için simülasyon sayfalarını aç.',
    items: [
      { label: 'Katı Basıncı', route: { name: 'solid-pressure' } },
      { label: 'Sıvı Basıncı', route: { name: 'liquid-pressure' } },
      { label: 'Açık Hava Basıncı', route: { name: 'atmospheric-pressure' } },
      { label: 'Kapalı Kap Gaz Basıncı', route: { name: 'gas-pressure' } },
    ],
  },
  {
    unitId: 'fen-4',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 4,
    unitTitle: 'Madde ve Endüstri',
    description:
      'Periyodik sistem, element sınıfları, kimyasal değişimler, asit–baz, öz ısı ve hal değişimlerini uygulamalı çalış.',
    items: [
      { label: 'Periyodik Sistemin Tarihçesi', route: { name: 'periodic-history' } },
      { label: 'Periyodik Sistemin Özellikleri', route: { name: 'periodic-properties' } },
      { label: 'Elementlerin Özellikleri', route: { name: 'element-properties' } },
      {
        label: 'Fiziksel ve Kimyasal Değişimler',
        route: { name: 'physical-chemical-changes' },
      },
      { label: 'Kimyasal Tepkime ve Kütle Korunumu', route: { name: 'chemical-reaction-mass-lab' } },
      { label: 'Kimyasal Tepkimeler', route: { name: 'chemical-reactions' } },
      { label: 'Asitler ve Bazlar', route: { name: 'acids-bases' } },
      { label: 'Öz Isı Isınma Yarışı', route: { name: 'specific-heat-race-lab' } },
      { label: 'Öz Isı', route: { name: 'specific-heat' } },
      { label: 'Hal Değişimleri', route: { name: 'phase-changes' } },
    ],
  },
  {
    unitId: 'fen-5',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 5,
    unitTitle: 'Basit Makineler',
    description:
      'Basit makinelerin kuvvet–yol dengesini, işin korunumunu ve sağladığı avantajları uygulamalı simülatörlerle keşfet.',
    items: [
      {
        label: 'Basit Makinelerin Genel Avantajları',
        route: { name: 'simple-machines-overview' },
      },
      { label: 'Makara ve Palanga İp Çekme', route: { name: 'pulley-block-lab' } },
      { label: 'Makaralar ve Palangalar', route: { name: 'pulleys' } },
      { label: 'Eğik Düzlem ve Vida', route: { name: 'inclined-plane-screw' } },
      { label: 'Dişliler ve Kasnaklar', route: { name: 'gears-belts' } },
      { label: 'Çıkrık', route: { name: 'wheel-axle' } },
      { label: 'Bileşik Makineler', route: { name: 'compound-machines' } },
    ],
  },
  {
    unitId: 'fen-6',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 6,
    unitTitle: 'Enerji Dönüşümleri ve Çevre Bilimi',
    description:
      'Besin zinciri, madde döngüleri ve sürdürülebilir kalkınma konularını etkileşimli simülasyonlarla çalış.',
    items: [
      { label: 'Fotosentez Hızı Simülatörü', route: { name: 'photosynthesis-rate-lab' } },
      { label: 'Besin Zinciri ve Enerji Akışı', route: { name: 'food-chain' } },
      { label: 'Madde Döngüleri ve Çevre Sorunları', route: { name: 'matter-cycles' } },
      { label: 'Sürdürülebilir Kalkınma', route: { name: 'sustainable-development' } },
    ],
  },
  {
    unitId: 'fen-7',
    subjectSlug: 'fen-bilimleri',
    unitOrder: 7,
    unitTitle: 'Elektrik Yükleri ve Elektrik Enerjisi',
    description:
      'Elektrik yükleri, elektroskop yaprak hareketleri, topraklama ve enerji dönüşümünü etkileşimli deneylerle çalış.',
    items: [
      { label: 'Elektrik Yükleri ve Elektriklenme', route: { name: 'electric-charges' } },
      { label: 'Elektroskop ve Elektron Akışı', route: { name: 'electroscope-electron-lab' } },
      {
        label: 'Elektrik Yüklü Cisimler ve Elektroskop',
        route: { name: 'charged-bodies-electroscope' },
      },
      {
        label: 'Elektrik Enerjisinin Dönüşümü',
        route: { name: 'electric-energy-conversion' },
      },
    ],
  },

  // Matematik
  {
    unitId: 'mat-1',
    subjectSlug: 'matematik',
    unitOrder: 1,
    unitTitle: 'Çarpanlar ve Katlar',
    description:
      'Pozitif çarpanlar, asal çarpan algoritma yöntemi, aralarında asal sayılar ve EBOB–EKOK hesaplayıcı sayfalarını aç.',
    items: [
      {
        label: 'Asal Çarpanlarına Ayırma Animasyonu',
        route: { name: 'prime-factor-animation-lab' },
      },
      {
        label: 'EBOB–EKOK Canlı Animasyonu',
        route: { name: 'ebob-ekok-lab' },
      },
      {
        label: 'Pozitif Tam Sayıların Pozitif Çarpanları',
        route: { name: 'positive-factors' },
      },
      { label: 'Asal Çarpan Algoritması', route: { name: 'prime-factor-algorithm' } },
      { label: 'Aralarında Asal Sayılar', route: { name: 'coprime-numbers' } },
      { label: 'EBOB–EKOK ve Çarpanlar Laboratuvarı', route: { name: 'factors' } },
    ],
  },
  {
    unitId: 'mat-2',
    subjectSlug: 'matematik',
    unitOrder: 2,
    unitTitle: 'Üslü İfadeler',
    description:
      'Üslü ifadelerde sıralama, ondalık çözümleme, 10’un farklı kuvvetleri, toplama–çıkarma ve bilimsel gösterim sayfalarını aç.',
    items: [
      {
        label: 'Birim Çevirme Laboratuvarı (Kütle, Alan, Hacim)',
        route: { name: 'unit-conversion-lab' },
      },
      { label: 'Üslü İfadelerde Sıralama', route: { name: 'exponents-ordering' } },
      { label: 'Ondalık İfadelerin Çözümlenmesi', route: { name: 'decimal-expansion' } },
      { label: '10’un Farklı Kuvvetleriyle Yazma', route: { name: 'powers-of-ten' } },
      { label: 'Toplama ve Çıkarma', route: { name: 'exponents-add-sub' } },
      { label: 'Üslü İfadeler Laboratuvarı', route: { name: 'exponents' } },
    ],
  },
  {
    unitId: 'mat-3',
    subjectSlug: 'matematik',
    unitOrder: 3,
    unitTitle: 'Kareköklü İfadeler',
    description:
      'Kök çözümleyici, dört işlem laboratuvarı, rasyonel–irrasyonel sınıflandırıcı ve sonucu doğal sayı yapan çarpanlar sayfalarını aç.',
    items: [
      {
        label: 'Karenin Alanından Kenar Uzunluğu Bulma',
        route: { name: 'square-area-side-lab' },
      },
      {
        label: 'Sayı Doğrusunda Kareköklü Sayı Tahmini',
        route: { name: 'sqrt-number-line-lab' },
      },
      { label: 'Doğal Sayı Yapan Çarpanlar', route: { name: 'square-root-factors' } },
      { label: 'Kareköklü İfadeler Laboratuvarı', route: { name: 'square-roots' } },
    ],
  },
  {
    unitId: 'mat-4',
    subjectSlug: 'matematik',
    unitOrder: 4,
    unitTitle: 'Veri Analizi ve Olasılık',
    description:
      'Canlı daire, sütun ve çizgi grafik dönüştürücü, eksen yanılsaması testi ve olasılık laboratuvarını aç.',
    items: [
      { label: 'Çizgi ve Sütun Grafikleri', route: { name: 'line-bar-graphs' } },
      { label: 'Daire Grafikleri', route: { name: 'pie-charts' } },
      {
        label: 'Basit Olayların Olma Olasılığı',
        route: { name: 'simple-probability' },
      },
      { label: 'Veri Analizi Laboratuvarı', route: { name: 'data-analysis' } },
    ],
  },
  {
    unitId: 'mat-5',
    subjectSlug: 'matematik',
    unitOrder: 5,
    unitTitle: 'Cebirsel İfadeler ve Özdeşlikler',
    description:
      'Cebirsel ifadeler, çarpım kuralları ve özdeşlikleri uygulamalı modellerle çalış.',
    items: [
      { label: 'Özdeşliklerin Alan İspatı', route: { name: 'identities-area-lab' } },
      { label: 'Cebirsel İfadeler', route: { name: 'algebraic-expressions' } },
      { label: 'Özdeşlikler', route: { name: 'identities' } },
    ],
  },
  {
    unitId: 'mat-6',
    subjectSlug: 'matematik',
    unitOrder: 6,
    unitTitle: 'Doğrusal Denklemler',
    description:
      'Canlı koordinat sistemi ve doğru çizici, adım adım denklem çözücü, rampa eğim hesaplayıcı ve çözümlü testi aç.',
    items: [
      { label: 'Eğim ve Doğru Grafiği (y = mx + n)', route: { name: 'slope-linear-lab' } },
      { label: 'Doğrusal Denklemler', route: { name: 'linear-equations' } },
    ],
  },
  {
    unitId: 'mat-7',
    subjectSlug: 'matematik',
    unitOrder: 7,
    unitTitle: 'Üçgenler, Eşlik ve Benzerlik',
    description:
      'Yardımcı elemanlar, canlı üçgen eşitsizliği ve açı–kenar çizicisi, benzerlik oranı simülatörü, Pisagor hesaplayıcı, 10’lu etkinlik ve çözümlü testi aç.',
    items: [
      { label: 'Pisagor Teoremi · Sıvı İspatı', route: { name: 'pythagoras-water-lab' } },
      {
        label: 'Üçgenler, Eşlik ve Benzerlik',
        route: { name: 'triangles-similarity' },
      },
    ],
  },
  {
    unitId: 'mat-8',
    subjectSlug: 'matematik',
    unitOrder: 8,
    unitTitle: 'Dönüşüm Geometrisi ve Geometrik Cisimler',
    description:
      'Canlı koordinat düzleminde öteleme ve yansıma, silindir açınım hesaplayıcısı, koni ana doğrusu ve merkez açı simülatörü, 10’lu etkinlik ve çözümlü testi aç.',
    items: [
      { label: 'Silindir ve Koni Açınım Animasyonu', route: { name: 'cylinder-cone-unfold-lab' } },
      {
        label: 'Dönüşüm Geometrisi ve Geometrik Cisimler',
        route: { name: 'transformation-solid-geometry' },
      },
    ],
  },

  // Türkçe
  {
    unitId: 'tr-1',
    subjectSlug: 'turkce',
    unitOrder: 1,
    unitTitle: 'Sözcükte Anlam',
    description:
      'Sözcükte anlam, anlam ilişkileri, çok anlamlılık, söz gruplarında anlam, yabancı sözcüklerin Türkçe karşılıkları ve söz sanatları sayfalarını aç.',
    items: [
      { label: 'Sözcükte Anlam', route: { name: 'word-meaning' } },
      { label: 'Sözcükler Arası Anlam İlişkileri', route: { name: 'word-relations' } },
      { label: 'Çok Anlamlılık', route: { name: 'polysemy' } },
      { label: 'Söz Gruplarında Anlam', route: { name: 'word-groups' } },
      {
        label: 'Yabancı Sözcüklerin Türkçe Karşılıkları',
        route: { name: 'turkish-equivalents' },
      },
      { label: 'Söz Sanatları', route: { name: 'figures-of-speech' } },
    ],
  },
  {
    unitId: 'tr-2',
    subjectSlug: 'turkce',
    unitOrder: 2,
    unitTitle: 'Cümlede Anlam',
    description:
      'Cümlede anlam, cümle oluşturma–tamamlama, doğrudan–dolaylı anlatım ve cümlenin anlatım özellikleri sayfalarını aç.',
    items: [
      { label: 'Cümlede Anlam', route: { name: 'sentence-meaning' } },
      { label: 'Cümle Oluşturma & Tamamlama', route: { name: 'sentence-building' } },
      {
        label: 'Doğrudan ve Dolaylı Anlatım',
        route: { name: 'direct-indirect-speech' },
      },
      {
        label: 'Cümlenin Anlatım Özellikleri',
        route: { name: 'sentence-expression-traits' },
      },
    ],
  },
  {
    unitId: 'tr-3',
    subjectSlug: 'turkce',
    unitOrder: 3,
    unitTitle: 'Paragraf ve Metinde Anlam',
    description:
      'Paragraf yorumlama, konu–başlık–anahtar kelime, ana düşünce–ana duygu, yardımcı düşünceler, metinde soru, hikâye unsurları, gerçek–kurgusal unsurlar, geçiş–bağlantı ifadeleri ile metin oluşturma ve tamamlama sayfalarını aç.',
    items: [
      { label: 'Paragraf Yorumlama', route: { name: 'paragraph' } },
      { label: 'Konu, Başlık & Anahtar Kelime', route: { name: 'topic-title-keywords' } },
      { label: 'Ana Düşünce & Ana Duygu', route: { name: 'main-idea-emotion' } },
      { label: 'Yardımcı Düşünceler', route: { name: 'supporting-ideas' } },
      { label: 'Metinde Soru', route: { name: 'questions-in-text' } },
      {
        label: 'Hikâye Unsurları & Anlatıcı Türleri',
        route: { name: 'story-elements' },
      },
      {
        label: 'Gerçek ve Kurgusal Unsurlar',
        route: { name: 'real-fictional-elements' },
      },
      {
        label: 'Geçiş ve Bağlantı İfadeleri',
        route: { name: 'transition-expressions' },
      },
      {
        label: 'Metin Oluşturma ve Metin Tamamlama',
        route: { name: 'text-building' },
      },
      {
        label: 'Metni İkiye Bölme ve Akışı Bozan Cümle',
        route: { name: 'paragraph-structure' },
      },
      {
        label: 'Anlatım Biçimleri ve Düşünceyi Geliştirme Yolları',
        route: { name: 'expression-methods' },
      },
      {
        label: 'Metin Karşılaştırma ve Dil–Anlatım Özellikleri',
        route: { name: 'text-comparison' },
      },
      {
        label: 'Metin Türleri',
        route: { name: 'text-types' },
      },
      {
        label: 'Görsel Okuma ve Grafik Yorumlama',
        route: { name: 'visual-reading' },
      },
      {
        label: 'Sözel Mantık ve Muhakeme',
        route: { name: 'verbal-logic' },
      },
    ],
  },
  {
    unitId: 'tr-4',
    subjectSlug: 'turkce',
    unitOrder: 4,
    unitTitle: 'Fiilimsiler',
    description:
      'İsim-fiil, sıfat-fiil ve zarf-fiil eklerini, kalıcı ad farklarını ve çözümlü fiilimsiler testini aç.',
    items: [{ label: 'Fiilimsiler', route: { name: 'verbals' } }],
  },
  {
    unitId: 'tr-5',
    subjectSlug: 'turkce',
    unitOrder: 5,
    unitTitle: 'Cümlenin Ögeleri ve Fiilde Çatı',
    description:
      'Özne, nesne, yüklem ve tümleç çözümleme ile özne/nesne ilişkisine göre fiilde çatı sayfalarını aç.',
    items: [
      { label: 'Cümlenin Ögeleri', route: { name: 'sentence-elements' } },
      { label: 'Fiilde Çatı', route: { name: 'verb-voice' } },
    ],
  },
  {
    unitId: 'tr-6',
    subjectSlug: 'turkce',
    unitOrder: 6,
    unitTitle: 'Yazım Kuralları, Noktalama ve Sözel Mantık',
    description:
      'TDK yazım kuralları, noktalama işaretleri, hata avcısı, sözel mantık tablo laboratuvarı ve çözümlü testleri aç.',
    items: [
      { label: 'Yazım Kuralları', route: { name: 'spelling-rules' } },
      { label: 'Noktalama İşaretleri', route: { name: 'punctuation' } },
      { label: 'Sözel Mantık', route: { name: 'verbal-logic' } },
    ],
  },
  {
    unitId: 'tr-7',
    subjectSlug: 'turkce',
    unitOrder: 7,
    unitTitle: 'Cümle Türleri',
    description:
      '4 temel başlık rehberi, 4 eksenli cümle çözümleyici, sınıflandırma alıştırmaları ve çözümlü testi aç.',
    items: [{ label: 'Cümle Türleri', route: { name: 'sentence-types' } }],
  },
  {
    unitId: 'tr-8',
    subjectSlug: 'turkce',
    unitOrder: 8,
    unitTitle: 'Anlatım Bozuklukları',
    description:
      'Anlama ve yapıya dayalı bozukluk rehberi, cümle düzeltici, türünü bul etkinliği ve çözümlü testi aç.',
    items: [
      { label: 'Anlatım Bozuklukları', route: { name: 'expression-errors' } },
    ],
  },

  // T.C. İnkılap Tarihi ve Atatürkçülük
  {
    unitId: 'ink-1',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 1,
    unitTitle: 'Bir Kahraman Doğuyor',
    description:
      'Uyanan Avrupa ve sarsılan Osmanlı, fikir akımları, öğrenim çizelgesi, görev yerleri ve çözümlü testi aç.',
    items: [{ label: 'Bir Kahraman Doğuyor', route: { name: 'a-hero-is-born' } }],
  },
  {
    unitId: 'ink-2',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 2,
    unitTitle: 'Millî Uyanış',
    description:
      'I. Dünya Savaşı cepheleri, Mondros ve cemiyetler, Millî Mücadele hazırlık süreci ve belge eşleştirme alıştırmasını aç.',
    items: [{ label: 'Millî Uyanış', route: { name: 'national-awakening' } }],
  },
  {
    unitId: 'ink-3',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 3,
    unitTitle: 'Millî Bir Destan',
    description:
      'Doğu, Güney ve Batı cepheleri, Sakarya ve Büyük Taarruz, Mudanya–Lozan süreci ve çözümlü testi aç.',
    items: [{ label: 'Millî Bir Destan', route: { name: 'national-epic' } }],
  },
  {
    unitId: 'ink-4',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 4,
    unitTitle: 'Atatürkçülük ve Çağdaşlaşan Türkiye',
    description:
      'Altı Atatürk ilkesi, alanlarına göre temel inkılaplar, ilke–inkılap eşleştirme ve çözümlü testi aç.',
    items: [
      { label: 'Atatürkçülük ve Çağdaşlaşan Türkiye', route: { name: 'ataturkism' } },
    ],
  },
  {
    unitId: 'ink-5',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 5,
    unitTitle: 'Demokratikleşme Çabaları',
    description:
      'CHF–TCF–SCF karşılaştırması, 1923–1934 kronolojisi, olay eşleştirme ve çözümlü testi aç.',
    items: [
      { label: 'Demokratikleşme Çabaları', route: { name: 'democratization' } },
    ],
  },
  {
    unitId: 'ink-6',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 6,
    unitTitle: 'Atatürk Dönemi Türk Dış Politikası',
    description:
      'Dış politika ilkeleri, Balkan Antantı–Montrö–Sadabat Paktı tablosu, Hatay süreci ve çözümlü testi aç.',
    items: [
      {
        label: 'Atatürk Dönemi Türk Dış Politikası',
        route: { name: 'foreign-policy' },
      },
    ],
  },
  {
    unitId: 'ink-7',
    subjectSlug: 'inkilap-tarihi',
    unitOrder: 7,
    unitTitle: 'Atatürk’ün Ölümü ve Sonrası',
    description:
      '10 Kasım ve Anıtkabir, Atatürk’ün eserleri, II. Dünya Savaşı denge politikası, 1945–1950 geçiş süreci ve çözümlü testi aç.',
    items: [
      {
        label: 'Atatürk’ün Ölümü ve Sonrası',
        route: { name: 'ataturk-death-aftermath' },
      },
    ],
  },

  // Din Kültürü ve Ahlak Bilgisi
  {
    unitId: 'din-1',
    subjectSlug: 'din-kulturu',
    unitOrder: 1,
    unitTitle: 'Kader ve Kaza İnancı',
    description:
      'Evrensel yasalar, külli–cüzi irade, tevekkül, Hz. Musa (a.s.), Ayetel Kürsi ve çözümlü testi aç.',
    items: [{ label: 'Kader ve Kaza İnancı', route: { name: 'destiny-and-decree' } }],
  },
  {
    unitId: 'din-2',
    subjectSlug: 'din-kulturu',
    unitOrder: 2,
    unitTitle: 'Zekât ve Sadaka',
    description:
      'Etkileşimli zekât hesaplayıcı, Tevbe 60. ayet, fitre, sadaka-i cariye, Hz. Şuayb (a.s.), Maûn Suresi ve çözümlü testi aç.',
    items: [{ label: 'Zekât ve Sadaka', route: { name: 'zakat-and-charity' } }],
  },
  {
    unitId: 'din-3',
    subjectSlug: 'din-kulturu',
    unitOrder: 3,
    unitTitle: 'Din ve Hayat',
    description:
      'Din, birey ve toplum ilişkisi, Zarurat-ı Hamse (5 temel değer), Hz. Yusuf (a.s.), Asr Suresi ve çözümlü testi aç.',
    items: [{ label: 'Din ve Hayat', route: { name: 'religion-and-life' } }],
  },
  {
    unitId: 'din-4',
    subjectSlug: 'din-kulturu',
    unitOrder: 4,
    unitTitle: 'Hz. Muhammed’in Örnekliği',
    description:
      'Güvenilirlik, merhamet, istişare, adalet, kararlılık, örnek olaylar, Kureyş Suresi ve çözümlü testi aç.',
    items: [
      { label: 'Hz. Muhammed’in Örnekliği', route: { name: 'prophet-example' } },
    ],
  },
  {
    unitId: 'din-5',
    subjectSlug: 'din-kulturu',
    unitOrder: 5,
    unitTitle: 'Kur’an-ı Kerim ve Özellikleri',
    description:
      'İslam’ın temel kaynakları, Kur’an’ın yapısı ve isimleri, ana konuları, özellikleri, Hz. Nuh kıssası ve çözümlü testi aç.',
    items: [
      {
        label: 'Kur’an-ı Kerim ve Özellikleri',
        route: { name: 'quran-characteristics' },
      },
    ],
  },

  // İngilizce
  {
    unitId: 'eng-1',
    subjectSlug: 'ingilizce',
    unitOrder: 1,
    unitTitle: 'Friendship',
    description:
      'Kelime rehberi, davet–kabul–red kalıpları, etkileşimli diyalog oluşturucu, davetiye inceleyici ve çözümlü testi aç.',
    items: [{ label: 'Friendship', route: { name: 'friendship' } }],
  },
  {
    unitId: 'eng-2',
    subjectSlug: 'ingilizce',
    unitOrder: 2,
    unitTitle: 'Teen Life',
    description:
      'Türler ve rutinler, canlı prefer cümlesi oluşturucu, sıklık zarfları ölçeği, alıştırmalar ve çözümlü testi aç.',
    items: [{ label: 'Teen Life', route: { name: 'teen-life' } }],
  },
  {
    unitId: 'eng-3',
    subjectSlug: 'ingilizce',
    unitOrder: 3,
    unitTitle: 'In the Kitchen',
    description:
      'Pişirme yöntemleri, araçlar, tat sıfatları, tarif sıralayıcı ve çözümlü testi aç.',
    items: [{ label: 'In the Kitchen', route: { name: 'in-the-kitchen' } }],
  },
  {
    unitId: 'eng-4',
    subjectSlug: 'ingilizce',
    unitOrder: 4,
    unitTitle: 'On the Phone & The Internet',
    description:
      'Telefon kalıpları, canlı görüşme simülatörü, internet kelimeleri, dijital güvenlik kuralları ve çözümlü testi aç.',
    items: [{ label: 'On the Phone & The Internet', route: { name: 'phone-internet' } }],
  },
  {
    unitId: 'eng-5',
    subjectSlug: 'ingilizce',
    unitOrder: 5,
    unitTitle: 'Adventures',
    description:
      'Ekstrem sporlar, ekipmanlar, sıfatlar, canlı prefer/would rather cümle kurucu, eşleştirme ve çözümlü testi aç.',
    items: [{ label: 'Adventures', route: { name: 'adventures' } }],
  },
  {
    unitId: 'eng-6',
    subjectSlug: 'ingilizce',
    unitOrder: 6,
    unitTitle: 'Tourism',
    description:
      'Tatil türleri, konaklama, iklim, Present Perfect/Past Simple rota kartı oluşturucu, eşleştirme ve çözümlü testi aç.',
    items: [{ label: 'Tourism', route: { name: 'tourism' } }],
  },
  {
    unitId: 'eng-7',
    subjectSlug: 'ingilizce',
    unitOrder: 7,
    unitTitle: 'Chores',
    description:
      'Ev işleri, fiil eşdizimleri, must/have to/responsible for cümle kurucu, eşleştirme ve çözümlü testi aç.',
    items: [{ label: 'Chores', route: { name: 'chores' } }],
  },
  {
    unitId: 'eng-8',
    subjectSlug: 'ingilizce',
    unitOrder: 8,
    unitTitle: 'Science',
    description:
      'Bilim kelimeleri, Invention/Discovery ayrımı, ünlü bilim insanları, eşleştirme ve çözümlü testi aç.',
    items: [{ label: 'Science', route: { name: 'science-unit' } }],
  },
  {
    unitId: 'eng-9',
    subjectSlug: 'ingilizce',
    unitOrder: 9,
    unitTitle: 'Natural Forces',
    description:
      'Doğal afetler, çevre sorunları, sebep–tahmin–önlem kartları, eşleştirme ve çözümlü testi aç.',
    items: [{ label: 'Natural Forces', route: { name: 'natural-forces' } }],
  },
];

const LAB_GROUPS_BY_UNIT_ID = new Map(
  INTERACTIVE_LAB_GROUPS.map((group) => [group.unitId, group])
);

export function getUnitLabGroup(unitId: string): UnitInteractiveLabGroup | undefined {
  return LAB_GROUPS_BY_UNIT_ID.get(unitId);
}

export function getLabGroupsBySubject(
  subjectSlug: SubjectSlug
): UnitInteractiveLabGroup[] {
  return INTERACTIVE_LAB_GROUPS.filter((group) => group.subjectSlug === subjectSlug);
}

export function getLabCountBySubject(subjectSlug: SubjectSlug): number {
  return INTERACTIVE_LAB_GROUPS.filter((g) => g.subjectSlug === subjectSlug).reduce(
    (sum, g) => sum + g.items.length,
    0
  );
}

export const TOTAL_INTERACTIVE_LAB_COUNT = INTERACTIVE_LAB_GROUPS.reduce(
  (sum, group) => sum + group.items.length,
  0
);
