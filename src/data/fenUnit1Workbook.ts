export interface WorkbookQuizItem {
  number: number;
  stem: string;
  options: [string, string, string, string];
  answer: 'A' | 'B' | 'C' | 'D';
}

export const WORKBOOK_META = {
  title: 'Mevsimler ve İklim — Çalışma Fasikülü',
  subtitle: '8. Sınıf Fen Bilimleri · 1. Ünite · A4 Çalışma ve Tekrar Fasikülü',
  term: '2026–2027 · 8 Sayfa',
  totalPages: 8,
  originalPdfUrl: '/assets/aistudio/MEVSI_MLERVEI_KLI_MSON_08610f37.pdf',
};

export const SEASON_DATES_TABLE = [
  ['21 Haziran', 'Yengeç Dönencesi (KYK)', 'Yaz başlangıcı · En uzun gündüz', 'Kış başlangıcı · En uzun gece'],
  ['21 Aralık', 'Oğlak Dönencesi (GYK)', 'Kış başlangıcı · En uzun gece', 'Yaz başlangıcı · En uzun gündüz'],
  ['21 Mart', 'Ekvator (Ekinoks)', 'İlkbahar · 12 saat gündüz / 12 saat gece', 'Sonbahar · 12 saat gündüz / 12 saat gece'],
  ['23 Eylül', 'Ekvator (Ekinoks)', 'Sonbahar · 12 saat gündüz / 12 saat gece', 'İlkbahar · 12 saat gündüz / 12 saat gece'],
];

export const SEASONS_FILL_BLANKS = [
  '1. Mevsimlerin oluşmasının iki temel nedeni Dünya’nın Güneş etrafında dolanması ve _____________ eğikliğidir.',
  '2. Dünya’nın dönme ekseni ile yörünge düzlemi arasındaki eğiklik açısı ____________ dir.',
  '3. Güneş ışınları yüzeye dik (büyük açıyla) geldiğinde aydınlanma alanı _____________ , birim alana düşen enerji _____________ .',
  '4. Dünya’nın Güneş’e en yakın olduğu tarih _____________ (günberi), en uzak olduğu tarih _____________ (günöte) dir.',
  '5. 21 Haziran’da _____________ Yarım Küre’de en uzun gündüz yaşanır; Güneş ışınları _____________ Dönencesi’ne dik gelir.',
  '6. Dünya’nın kendi ekseni etrafındaki dönüşü _____________ süreyi, Güneş etrafındaki dolanımı _____________ süreyi oluşturur.',
];

export const SEASONS_TRUE_FALSE = [
  '1. Dünya’nın Güneş’e yaklaşıp uzaklaşması mevsimlerin oluşmasının temel nedenidir.',
  '2. 21 Mart ve 23 Eylül tarihlerinde tüm dünyada gece ve gündüz süreleri eşittir.',
  '3. 21 Aralık’tan sonra Kuzey Yarım Küre’de gündüz süreleri uzamaya başlar.',
  '4. İki yarım kürede aynı anda aynı mevsim yaşanır.',
  '5. Bir cismin öğle vakti gölge boyu en kısa ise ışınlar o noktaya en büyük açıyla gelmiştir.',
  '6. Eksen eğikliği olmasaydı yıllık sıcaklık değişimleri ve mevsimler oluşmazdı.',
];

export const TILT_SCENARIO_ROWS = [
  ['0° (Eğiklik yok)', 'Daima Ekvator', 'Yıl boyunca 12 sa / 12 sa', 'Mevsim oluşmaz'],
  ['20° (Azalırsa)', '20° K – 20° G arası', 'Gündüz–gece farkı azalır', 'Mevsimler daha ılıman'],
  ['23°27’ (Günümüz)', '23°27’ K – 23°27’ G arası', 'Dengeli mevsimlik fark', '4 belirgin mevsim'],
  ['35° (Artarsa)', '35° K – 35° G arası', 'Gündüz–gece farkı artar', 'Yazlar daha sıcak, kışlar daha soğuk'],
];

export const PRESSURE_COMPARE_ROWS = [
  ['Hava Sıcaklığı', 'Soğuk', 'Sıcak'],
  ['Hava Hareketi', 'Alçalıcı (yukarıdan aşağı)', 'Yükselici (aşağıdan yukarı)'],
  ['Tanecik Yoğunluğu', 'Fazla (boşluk az)', 'Az (boşluk fazla)'],
  ['Hava Durumu', 'Genellikle açık ve güneşli', 'Bulutlu, yağış ihtimali yüksek'],
  ['Rüzgâr Yönü', 'Çevreye doğru eser (YB → AB)', 'Çevreden merkeze doğru gelir'],
];

export const BEAUFORT_ROWS = [
  ['0', '0–1', 'Sakin — Duman dik yükselir'],
  ['1–3', '2–19', 'Hafif rüzgâr — Yapraklar hışırdar'],
  ['4–5', '20–38', 'Orta / serin rüzgâr — İnce dallar sallanır'],
  ['6–7', '39–61', 'Kuvvetli rüzgâr — Büyük dallar hareket eder'],
  ['8', '62–74', 'Fırtına — Ağaç dalları kırılabilir'],
  ['9–12', '75+', 'Kuvvetli fırtına / Kasırga — Ciddi hasar riski'],
];

export const PRECIPITATION_ROWS = [
  ['Gökyüzüne yakın', 'Sıvı (0 °C üstü)', 'Yağmur', 'Su damlacıkları birleşip ağırlaşarak düşer.'],
  ['Gökyüzüne yakın', 'Katı (0 °C altı)', 'Kar', 'Su buharı yavaşça buz kristallerine dönüşür.'],
  ['Gökyüzüne yakın', 'Ani donma', 'Dolu', 'Su damlaları yükselen akımlarla buz topları olur.'],
  ['Yeryüzüne yakın', 'Sıvı', 'Çiy', 'Sabah yaprak/cam yüzeylerde su damlacıkları oluşur.'],
  ['Yeryüzüne yakın', 'Katı', 'Kırağı', 'Su buharı doğrudan buz kristallerine dönüşür.'],
  ['Yeryüzüne yakın', 'Asılı damlacık', 'Sis', 'Görüş mesafesini azaltan yer bulutlarıdır.'],
];

export const CLIMATE_CLASSIFY_ITEMS = [
  '1. Antalya’da yaz mevsimi sıcak ve kurak, kış mevsimi ılık ve yağışlı geçer.',
  '2. Yarın sabah Marmara Bölgesi’nde yer yer sis ve hafif yağmur bekleniyor.',
  '3. Karadeniz kıyıları her mevsim düzenli yağış alır.',
  '4. Erzurum’da dün gece hava sıcaklığı −14 °C olarak ölçüldü.',
  '5. İç Anadolu Bölgesi’nde bozkır bitki örtüsü yaygındır.',
  '6. Hafta sonu rüzgârın saatte 45 km hıza ulaşacağı tahmin ediliyor.',
  '7. Türkiye’nin en az yağış alan yerlerinden biri Tuz Gölü çevresidir.',
  '8. Bugün öğleden sonra sağanak yağış nedeniyle dolu uyarısı yapıldı.',
];

export const CLIMATE_TRUE_FALSE = [
  '1. Rüzgâr daima yüksek basınç alanından alçak basınç alanına doğru eser.',
  '2. Alçak basınç alanında hava molekülleri arasındaki boşluk yüksek basınç alanına göre azdır.',
  '3. Gündüzleri deniz karaya göre daha soğuk olduğu için rüzgâr denizden karaya eser.',
  '4. İklim bilimine meteoroloji, bu alanda çalışan bilim insanına meteorolog denir.',
  '5. Sera gazlarının artması küresel iklim değişikliğinin temel nedenlerindendir.',
  '6. K ve L şehirlerinin aylık sıcaklık–yağış grafiğinde en yüksek sıcaklık Temmuz’da ise şehirler KYK’dedir.',
];

export const TEST_1_QUESTIONS: WorkbookQuizItem[] = [
  {
    number: 1,
    stem: 'Mevsimlerin oluşmasının temel iki nedeni aşağıdakilerden hangisidir?',
    options: [
      'Dünya’nın kendi ekseni etrafında dönmesi ve Güneş’e uzaklığının değişmesi',
      'Dünya’nın Güneş etrafında dolanması ve eksen eğikliği',
      'Ay’ın Dünya etrafında dolanması ve okyanus akıntıları',
      'Atmosferin kalınlığı ve bulutluluk oranı',
    ],
    answer: 'B',
  },
  {
    number: 2,
    stem: '21 Haziran tarihinde Güney Yarım Küre’de aşağıdakilerden hangisi yaşanır?',
    options: [
      'Yaz mevsimi başlar ve en uzun gündüz görülür.',
      'Gece ve gündüz süreleri birbirine eşittir.',
      'Kış mevsimi başlar ve en uzun gece görülür.',
      'Güneş ışınları Oğlak Dönencesi’ne dik gelir.',
    ],
    answer: 'C',
  },
  {
    number: 3,
    stem: 'Güneş ışınları bir yüzeye eğik (küçük) açıyla geldiğinde aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Aydınlanan alan küçülür, birim alana düşen enerji artar.',
      'Aydınlanan alan büyür, birim alana düşen enerji azalır.',
      'Öğle vakti cismin gölge boyu sıfır olur.',
      'Yüzey sıcaklığı yılın en yüksek değerine ulaşır.',
    ],
    answer: 'B',
  },
  {
    number: 4,
    stem: 'Kuzey Yarım Küre’de bulunan bir şehirde 21 Aralık’tan 21 Mart’a kadar gündüz süresi nasıl değişir?',
    options: [
      'Sürekli kısalır.',
      'Değişmez, 12 saatte sabit kalır.',
      'Önce kısalır sonra uzar.',
      'Sürekli uzayarak 21 Mart’ta 12 saate ulaşır.',
    ],
    answer: 'D',
  },
  {
    number: 5,
    stem: 'Bir cismin öğle vakti ölçülen gölge boyu 21 Haziran’da sıfır olduğuna göre bu cisim nerededir?',
    options: [
      'Yengeç Dönencesi’nde',
      'Oğlak Dönencesi’nde',
      'Ekvator’da',
      'Kuzey Kutup Dairesi’nde',
    ],
    answer: 'A',
  },
  {
    number: 6,
    stem: 'Eksen eğikliği günümüzdeki 23°27’ yerine 0° olsaydı aşağıdakilerden hangisi beklenirdi?',
    options: [
      'Mevsim sıcaklık farkları çok artardı.',
      'Dönenceler arası bölge genişlerdi.',
      'Yıl boyunca gece ve gündüz süreleri eşit olurdu.',
      'Aynı anda iki yarım kürede zıt mevsimler oluşurdu.',
    ],
    answer: 'C',
  },
];

export const TEST_2_QUESTIONS: WorkbookQuizItem[] = [
  {
    number: 1,
    stem: 'Aşağıdakilerden hangisi yüksek basınç (YB) alanının özelliklerinden biridir?',
    options: [
      'Yükselici hava hareketi gözlenir.',
      'Hava genellikle bulutlu ve yağışlıdır.',
      'Alçalıcı hava hareketi ve açık hava görülür.',
      'Çevreden merkeze doğru rüzgâr eser.',
    ],
    answer: 'C',
  },
  {
    number: 2,
    stem: 'Gündüz vakti kara denizden daha hızlı ısındığına göre oluşan deniz melteminin yönü nedir?',
    options: [
      'Denizden karaya doğru',
      'Karadan denize doğru',
      'Sadece yukarıdan aşağıya doğru',
      'Rüzgâr hiç oluşmaz',
    ],
    answer: 'A',
  },
  {
    number: 3,
    stem: 'Atmosferdeki gazların yaklaşık oranları hangi seçenekte doğru sıralanmıştır?',
    options: [
      'Oksijen (%78) > Azot (%21) > Diğer (%1)',
      'Azot (%78) > Oksijen (%21) > Diğer (%1)',
      'Karbondioksit (%78) > Azot (%21) > Oksijen (%1)',
      'Azot (%50) > Oksijen (%49) > Su buharı (%1)',
    ],
    answer: 'B',
  },
  {
    number: 4,
    stem: 'Sabah saatlerinde otomobil camlarının üzerinde ince buz kristallerinin görülmesi hangi hava olayıdır?',
    options: ['Çiy', 'Sis', 'Yağmur', 'Kırağı'],
    answer: 'D',
  },
  {
    number: 5,
    stem: 'Aşağıdaki ifadelerden hangisi doğrudan bir iklim bilgisidir?',
    options: [
      'Yarın Ankara’da öğleden sonra gök gürültülü sağanak bekleniyor.',
      'Rize’de yıl boyunca yağış miktarı yüksektir.',
      'Bu gece kıyılarda rüzgârın hızı artacak.',
      'Pazartesi günü hava sıcaklığı 5 °C düşecek.',
    ],
    answer: 'B',
  },
  {
    number: 6,
    stem: 'Kuru ve ıslak termometre arasındaki sıcaklık farkının en az olduğu bölgede aşağıdakilerden hangisi doğrudur?',
    options: [
      'Havadaki nem oranı en fazladır.',
      'Yağmur yağma ihtimali en azdır.',
      'Hava tamamen kurudur.',
      'Basınç farkı sıfırdır.',
    ],
    answer: 'A',
  },
];

export const EVAL_TEST_QUESTIONS: WorkbookQuizItem[] = [
  {
    number: 1,
    stem: '21 Aralık günü gündüz süresi K’de 18 saat, L’de 9 saat, M’de 13 saat ise hangi şehirler Güney Yarım Küre’dedir?',
    options: ['Yalnız L', 'K ve M', 'L ve M', 'K, L ve M'],
    answer: 'B',
  },
  {
    number: 2,
    stem: 'Deniz 24 °C, kara 30 °C iken rüzgâr hızı 8 m/s; deniz 25 °C, kara 25 °C iken rüzgâr hızı 0 m/s ölçülüyor. Bu veriden hangisine kesin ulaşılır?',
    options: [
      'Sıcaklık farkı arttıkça rüzgârın hızı artar.',
      'Rüzgâr daima karadan denize eser.',
      'Deniz her zaman karadan sıcaktır.',
      'Rüzgâr hızı sıcaklıktan bağımsızdır.',
    ],
    answer: 'A',
  },
  {
    number: 3,
    stem: 'Aynı 10 cm kar yağışı İstanbul’da turuncu kod, Erzurum’da yeşil kod alıyorsa bu durum neyi gösterir?',
    options: [
      'Her şehirde aynı renk kodu kullanılmalıdır.',
      'Benzer hava olaylarının etkileri bölgelere göre değişir.',
      'Erzurum’da kış mevsimi yaşanmaz.',
      'Turuncu kod tehlike olmadığını bildirir.',
    ],
    answer: 'B',
  },
  {
    number: 4,
    stem: 'Fosil yakıt kullanımının artması ve orman alanlarının azalması aşağıdakilerden hangisini doğrudan hızlandırır?',
    options: [
      'Dünya’nın eksen eğikliğinin artmasını',
      'Kendi ekseni etrafındaki dönüş süresinin uzamasını',
      'Sera etkisinin güçlenmesini ve küresel iklim değişikliğini',
      'Günberi ve günöte tarihlerinin değişmesini',
    ],
    answer: 'C',
  },
];

export const ANSWER_KEY_SUMMARY = {
  fillBlanks:
    '1) eksen · 2) 23°27’ · 3) küçülür / artar · 4) 3 Ocak / 4 Temmuz · 5) Kuzey / Yengeç · 6) günlük (24 saat) / yıllık (365 gün 6 saat)',
  seasonsTF: '1) Y · 2) D · 3) D · 4) Y · 5) D · 6) D',
  climateClassify:
    'İklim: 1, 3, 5, 7 · Hava Olayı: 2, 4, 6, 8',
  climateTF: '1) D · 2) Y · 3) D · 4) Y (Klimatoloji / Klimatolog) · 5) D · 6) D',
  test1: '1) B · 2) C · 3) B · 4) D · 5) A · 6) C',
  test2: '1) C · 2) A · 3) B · 4) D · 5) B · 6) A',
  evalTest: '1) B · 2) A · 3) B · 4) C',
};
