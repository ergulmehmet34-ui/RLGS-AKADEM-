export type ScienceBadgeId =
  | 'mutfak-kimyacisi'
  | 'kuvvet-ustasi'
  | 'isik-ve-ses-avcisi'
  | 'canli-bilimci'
  | 'gokyuzu-kasifi';

export type SciencePlanMode = '15-day' | '30-day';

export interface ScienceBadge {
  id: ScienceBadgeId;
  title: string;
  rangeLabel: string;
  topics: string;
  experimentIds: number[];
  accentHex: string;
  textClass: string;
  bgSoftClass: string;
  borderClass: string;
  solidBgClass: string;
  ringClass: string;
}

export interface ScienceExperiment {
  id: number;
  badgeId: ScienceBadgeId;
  title: string;
  materials: string[];
  materialsRaw: string;
  steps: [string, string, string];
  observationPrompt: string;
  observationPlaceholder: string;
  secret: string;
  curriculumTopic: string;
  adultSupervision?: boolean;
  latexWarning?: boolean;
  allergyNote?: string;
  safetyNote?: string;
  longRunningNote?: string;
  variableTip?: boolean;
}

export interface ScienceLifeProgress {
  completedIds: number[];
  predictions: Record<number, string>;
  observations: Record<number, string>;
  revealedSecrets: number[];
  checkedMaterials: string[];
  studentName: string;
  favoriteExperimentId: number | null;
  planMode: SciencePlanMode;
  planStartDate: string;
  day1Started: boolean;
}

export const SCIENCE_LIFE_STORAGE_KEY = 'rlgs_science_life_v1';

export const SCIENCE_LIFE_PDF_URL =
  '/assets/aistudio/RLGS_Akademi_30_Gu_nlu_k_Bilim_Meydan_Okumas__ab2a32f2.pdf';

export const SCIENCE_BADGES: ScienceBadge[] = [
  {
    id: 'mutfak-kimyacisi',
    title: 'Mutfak Kimyacısı',
    rangeLabel: '1–6',
    topics: 'Asit-baz, karışımların ayrılması, yoğunluk, hâl değişimi',
    experimentIds: [1, 2, 3, 4, 5, 6],
    accentHex: '#be185d',
    textClass: 'text-pink-700 dark:text-pink-300',
    bgSoftClass: 'bg-pink-50 dark:bg-pink-950/35',
    borderClass: 'border-pink-200 dark:border-pink-900/60',
    solidBgClass: 'bg-pink-700 dark:bg-pink-600',
    ringClass: 'ring-pink-500/40',
  },
  {
    id: 'kuvvet-ustasi',
    title: 'Kuvvet Ustası',
    rangeLabel: '7–12',
    topics: 'Basınç, hava direnci, denge, etki–tepki, eylemsizlik',
    experimentIds: [7, 8, 9, 10, 11, 12],
    accentHex: '#ea580c',
    textClass: 'text-orange-700 dark:text-orange-300',
    bgSoftClass: 'bg-orange-50 dark:bg-orange-950/35',
    borderClass: 'border-orange-200 dark:border-orange-900/60',
    solidBgClass: 'bg-orange-600 dark:bg-orange-500',
    ringClass: 'ring-orange-500/40',
  },
  {
    id: 'isik-ve-ses-avcisi',
    title: 'Işık ve Ses Avcısı',
    rangeLabel: '13–18',
    topics: 'Kırılma, renk, aynalar, ses, elektriklenme',
    experimentIds: [13, 14, 15, 16, 17, 18],
    accentHex: '#6d28d9',
    textClass: 'text-violet-700 dark:text-violet-300',
    bgSoftClass: 'bg-violet-50 dark:bg-violet-950/35',
    borderClass: 'border-violet-200 dark:border-violet-900/60',
    solidBgClass: 'bg-violet-700 dark:bg-violet-600',
    ringClass: 'ring-violet-500/40',
  },
  {
    id: 'canli-bilimci',
    title: 'Canlı Bilimci',
    rangeLabel: '19–24',
    topics: 'Dolaşım, duyu organları, bitki büyümesi, kalıtsal özellikler',
    experimentIds: [19, 20, 21, 22, 23, 24],
    accentHex: '#15803d',
    textClass: 'text-green-700 dark:text-green-300',
    bgSoftClass: 'bg-green-50 dark:bg-green-950/35',
    borderClass: 'border-green-200 dark:border-green-900/60',
    solidBgClass: 'bg-green-700 dark:bg-green-600',
    ringClass: 'ring-green-500/40',
  },
  {
    id: 'gokyuzu-kasifi',
    title: 'Gökyüzü Kâşifi',
    rangeLabel: '25–30',
    topics: 'Mevsim ve gölge, Ay’ın evreleri, enerji, su döngüsü',
    experimentIds: [25, 26, 27, 28, 29, 30],
    accentHex: '#1d4ed8',
    textClass: 'text-blue-700 dark:text-blue-300',
    bgSoftClass: 'bg-blue-50 dark:bg-blue-950/35',
    borderClass: 'border-blue-200 dark:border-blue-900/60',
    solidBgClass: 'bg-blue-700 dark:bg-blue-600',
    ringClass: 'ring-blue-500/40',
  },
];

export const SAFETY_RULES: string[] = [
  'Başlamadan önce bir büyüğüne ne yapacağını söyle.',
  '“Büyüğünle yap” yazan görevleri tek başına yapma.',
  'Deneyde kullandığın hiçbir şeyi yeme, içme. (23. görevdeki temiz meyveler hariç.)',
  'Güneş’e doğrudan asla bakma.',
  'Sirke, karbonat ya da sabun gözüne gelirse bol suyla yıka, büyüğüne haber ver.',
  'Ev temizlik ürünlerini birbirine karıştırma.',
  'Masanı topla, ellerini yıka.',
];

export const MATERIALS_CHECKLIST: string[] = [
  'mor lahana',
  'limon',
  'karbonat',
  'sirke',
  'tuz',
  'bal, sıvı yağ',
  'gazoz ya da maden suyu',
  'kuru üzüm',
  'un, kakao',
  'kuru fasulye',
  'elma, armut',
  '5 aynı bardak',
  '2 karton bardak',
  'küçük şişe',
  'pet şişe',
  'kalıp sabun',
  'balonlar',
  'ip',
  'pipet',
  'bant',
  'kürdan',
  '2 çatal',
  'metal kaşık',
  'madeni para',
  'bilye',
  'karton',
  'kâğıt, kalem',
  'siyah keçeli kalem',
  'kahve filtresi',
  'pamuk',
  'kum, küçük taş',
  'kilitli poşet',
  'cetvel',
];

export const SCIENCE_EXPERIMENTS: ScienceExperiment[] = [
  {
    id: 1,
    badgeId: 'mutfak-kimyacisi',
    title: 'Renk Değiştiren Su',
    materials: ['Yarım mor lahana', 'ılık su', '4 bardak', 'limon', 'karbonat', 'kalıp sabun'],
    materialsRaw: 'Yarım mor lahana, ılık su, 4 bardak, limon, karbonat, kalıp sabun',
    steps: [
      'Lahanayı bir büyüğünle doğra, ılık suda 10 dakika beklet, mor suyu süz.',
      'Mor suyu bardaklara böl.',
      'Birine limon, birine karbonat, birine sabunlu su ekle.',
    ],
    observationPrompt: 'Limon, karbonat ve sabun eklediğinde renkler nasıl değişti?',
    observationPlaceholder: 'Limon: ...  Karbonat: ...  Sabun: ...',
    secret:
      'Mor lahanadaki renk maddesi asitte pembeye, bazda maviye ve yeşile döner. Bu yüzden doğal bir ayıraçtır.',
    curriculumTopic: 'Asitler ve bazlar · Doğal ayıraçlar',
    adultSupervision: true,
    safetyNote: 'Lahanayı doğramak için mutlaka bir büyüğünden yardım al; karışımları içme.',
  },
  {
    id: 2,
    badgeId: 'mutfak-kimyacisi',
    title: 'Kendi Kendine Şişen Balon',
    materials: ['Küçük şişe', 'sirke', 'karbonat', 'balon'],
    materialsRaw: 'Küçük şişe, sirke, karbonat, balon',
    steps: [
      'Şişeye 3 parmak sirke koy.',
      'Balonun içine 2 tatlı kaşığı karbonat doldur.',
      'Balonu şişenin ağzına tak, elinle sıkıca tut. Yüzünü uzak tut, karbonatı içeri dök.',
    ],
    observationPrompt: 'Balon kaç saniyede şişti?',
    observationPlaceholder: 'Balon yaklaşık ... saniyede şişti.',
    secret:
      'Sirke ile karbonat karbondioksit gazı üretir. Gaz yer kaplar ve balonu şişirir.',
    curriculumTopic: 'Kimyasal tepkime · Gaz çıkışı',
    latexWarning: true,
    safetyNote: 'Yüzünü şişeden uzak tut. Lateks alerjin varsa bu deneyi yapma.',
  },
  {
    id: 3,
    badgeId: 'mutfak-kimyacisi',
    title: 'Siyahın Sırrı',
    materials: ['Siyah keçeli kalem (suyla çıkan)', 'kahve filtresi ya da peçete', 'su'],
    materialsRaw: 'Siyah keçeli kalem (suyla çıkan), kahve filtresi ya da peçete, su',
    steps: [
      'Şeridin altından 2 cm yukarıya kalın bir nokta yap.',
      'Şeridin yalnızca ucunu suya değdir, nokta suyun üstünde kalsın.',
      '10 dakika bekle.',
    ],
    observationPrompt: 'Siyahın içinden çıkan renkler:',
    observationPlaceholder: 'Gördüğüm renkler: ...',
    secret:
      'Siyah mürekkep bir karışımdır. Su yukarı çıkarken her rengi farklı uzaklığa taşır.',
    curriculumTopic: 'Karışımların ayrılması · Kromatografi',
  },
  {
    id: 4,
    badgeId: 'mutfak-kimyacisi',
    title: 'Dans Eden Üzümler',
    materials: ['Şeffaf bardak', 'gazoz ya da maden suyu', '6 kuru üzüm'],
    materialsRaw: 'Şeffaf bardak, gazoz ya da maden suyu, 6 kuru üzüm',
    steps: [
      'Bardağı gazozla doldur.',
      'Kuru üzümleri içine bırak.',
      '2 dakika hiç dokunmadan izle.',
    ],
    observationPrompt: 'Bir üzüm 1 dakikada kaç kez çıkıp indi?',
    observationPlaceholder: '1 dakikada yaklaşık ... kez çıkıp indi.',
    secret:
      'Gaz kabarcıkları üzüme yapışıp onu yukarı taşır. Yüzeyde patlayınca üzüm batar.',
    curriculumTopic: 'Yoğunluk ve kaldırma kuvveti',
  },
  {
    id: 5,
    badgeId: 'mutfak-kimyacisi',
    title: 'Bardakta Gökdelen',
    materials: ['Bal', 'su', 'sıvı yağ', 'uzun bardak', 'üzüm', 'küçük mantar ya da plastik kapak'],
    materialsRaw: 'Bal, su, sıvı yağ, uzun bardak, üzüm, küçük mantar ya da plastik kapak',
    steps: [
      'Önce balı, sonra suyu, en son yağı yavaşça dök.',
      'Beş dakika bekle.',
      'Küçük cisimleri bırak: Hangisi hangi katta duracak?',
    ],
    observationPrompt: 'Üzüm ve kapak hangi katlarda durdu?',
    observationPlaceholder: 'Üzüm ... katta, kapak ... katta durdu.',
    secret: 'Yoğunluğu en fazla olan bal altta, en az olan yağ üstte kalır.',
    curriculumTopic: 'Sıvı ve katılarda yoğunluk',
  },
  {
    id: 6,
    badgeId: 'mutfak-kimyacisi',
    title: 'Buz Oltası',
    materials: ['Bir buz', 'ip', 'tuz', 'tabak'],
    materialsRaw: 'Bir buz, ip, tuz, tabak',
    steps: [
      'İpin ucunu ıslat, buzun üstüne koy.',
      'Üzerine bir tutam tuz serp.',
      '60 saniye bekle, ipi yavaşça kaldır.',
    ],
    observationPrompt: 'Buz havada kaç saniye asılı kaldı?',
    observationPlaceholder: 'Buz ... saniye asılı kaldı.',
    secret: 'Tuz buzun yüzeyini eritir. Eriyen su, ipin çevresinde yeniden donar.',
    curriculumTopic: 'Hâl değişimi · Donma noktası düşmesi',
  },
  {
    id: 7,
    badgeId: 'kuvvet-ustasi',
    title: 'Düşmeyen Su',
    materials: ['Bardak', 'su', 'kartpostal gibi düz karton'],
    materialsRaw: 'Bardak, su, kartpostal gibi düz karton',
    steps: [
      'Lavabonun üstünde bardağı suyla ağzına kadar doldur.',
      'Kartonu kapat, elinle bastırarak ters çevir.',
      'Elini kartondan yavaşça çek.',
    ],
    observationPrompt: 'Yarım bardak suyla da oldu mu?',
    observationPlaceholder: 'Tam dolu: ...  Yarım bardak: ...',
    secret:
      'Alttan iten açık hava basıncı, bardaktaki suyun ağırlığını taşıyabilir. Suyun yüzeyi de kenarları kapatır.',
    curriculumTopic: 'Açık hava basıncı',
    safetyNote: 'Islanmamak için deneyi mutlaka lavabonun üstünde yap.',
  },
  {
    id: 8,
    badgeId: 'kuvvet-ustasi',
    title: 'Hangisi Önce Düşer?',
    materials: ['Aynı boyda iki kâğıt'],
    materialsRaw: 'Aynı boyda iki kâğıt',
    steps: [
      'Kâğıtlardan birini sıkıca buruştur.',
      'İkisini aynı yükseklikten aynı anda bırak.',
      'Sonra ikisini de buruştur, yeniden dene.',
    ],
    observationPrompt: '1. ve 2. denemede önce düşen hangisi oldu?',
    observationPlaceholder: '1. denemede: ...  2. denemede: ...',
    secret: 'Ağırlıkları aynıdır. Düz kâğıda daha fazla hava direnci etki eder.',
    curriculumTopic: 'Hava direnci ve yüzey alanı',
  },
  {
    id: 9,
    badgeId: 'kuvvet-ustasi',
    title: 'Kâğıt Köprü',
    materials: ['İki kâğıt', 'iki kitap yığını', 'madeni paralar'],
    materialsRaw: 'İki kâğıt, iki kitap yığını, madeni paralar',
    steps: [
      'Kitapların arasını 15 cm aç. Düz kâğıdı köprü yap, ortasına para koy.',
      'İkinci kâğıdı akordeon gibi katla.',
      'Aynı deneyi katlanmış kâğıtla yap.',
    ],
    observationPrompt: 'Düz ve akordeon köprü kaç para taşıdı?',
    observationPlaceholder: 'Düz: ... para.  Akordeon: ... para.',
    secret: 'Katlar kâğıdın bükülmesini zorlaştırır. Şekil, dayanıklılığı değiştirir.',
    curriculumTopic: 'Dayanıklılık ve değişken kontrolü',
    variableTip: true,
  },
  {
    id: 10,
    badgeId: 'kuvvet-ustasi',
    title: 'Yerçekimine Kafa Tut',
    materials: ['İki çatal', 'bir kürdan', 'bir bardak'],
    materialsRaw: 'İki çatal, bir kürdan, bir bardak',
    steps: [
      'İki çatalın dişlerini birbirine geçir.',
      'Kürdanı dişlerin arasına sıkıştır.',
      'Çatal sapları bardağa doğru baksın. Kürdanı bardağın kenarına koy, denge noktasını bul.',
    ],
    observationPrompt: 'Kaç denemede dengelendi?',
    observationPlaceholder: '... denemede dengede kaldı.',
    secret:
      'Çatallar yüzünden ağırlık merkezi destek noktasının altına iner. Düzenek bu yüzden dengede kalır.',
    curriculumTopic: 'Ağırlık merkezi ve denge',
  },
  {
    id: 11,
    badgeId: 'kuvvet-ustasi',
    title: 'Balon Roketi',
    materials: ['Uzun ip', 'pipet', 'balon', 'bant'],
    materialsRaw: 'Uzun ip, pipet, balon, bant',
    steps: [
      'İpi pipetten geçir, iki sandalye arasına ger.',
      'Balonu şişir, ağzını tut, pipete bantla.',
      'Geri say ve bırak!',
    ],
    observationPrompt: 'Roket kaç adım gitti? (Az ve çok şişince)',
    observationPlaceholder: 'Az şişince: ... adım  Çok şişince: ... adım',
    secret: 'Hava geriye fırlar, balon ileri itilir: etki ve tepki.',
    curriculumTopic: 'Etki–tepki kuvveti ve değişken avı',
    latexWarning: true,
    variableTip: true,
    safetyNote: 'Lateks alerjin varsa bu deneyi yapma.',
  },
  {
    id: 12,
    badgeId: 'kuvvet-ustasi',
    title: 'Tembel Para',
    materials: ['Bardak', 'karton', 'madeni para'],
    materialsRaw: 'Bardak, karton, madeni para',
    steps: [
      'Kartonu bardağın, parayı kartonun üstüne koy.',
      'Kartona parmağınla yandan hızlıca fiske vur.',
      'Sonra kartonu yavaşça çekmeyi dene.',
    ],
    observationPrompt: 'Hızlı ve yavaş çektiğinde para ne yaptı?',
    observationPlaceholder: 'Hızlı: para ...  Yavaş: para ...',
    secret:
      'Para durumunu korumak ister (eylemsizlik). Karton hızla çekilince para yerinde kalır ve düşer.',
    curriculumTopic: 'Eylemsizlik',
  },
  {
    id: 13,
    badgeId: 'isik-ve-ses-avcisi',
    title: 'Yön Değiştiren Ok',
    materials: ['Düz, yuvarlak bir bardak', 'su', 'kâğıt', 'kalem'],
    materialsRaw: 'Düz, yuvarlak bir bardak, su, kâğıt, kalem',
    steps: [
      'Kâğıda sağı gösteren kalın bir ok çiz.',
      'Kâğıdı bardağın 15 cm arkasına koy.',
      'Bardağa su doldururken oka bak.',
    ],
    observationPrompt: 'Okun yönü ne oldu?',
    observationPlaceholder: 'Su doldurunca ok ...',
    secret: 'Su dolu bardak mercek gibi davranır. Işığı kırar, sağ ile solu değiştirir.',
    curriculumTopic: 'Işığın kırılması · Mercek etkisi',
  },
  {
    id: 14,
    badgeId: 'isik-ve-ses-avcisi',
    title: 'Evde Gökkuşağı',
    materials: ['Bardak', 'su', 'beyaz kâğıt', 'güneş ışığı ya da telefon feneri'],
    materialsRaw: 'Bardak, su, beyaz kâğıt, güneş ışığı ya da telefon feneri',
    steps: [
      'Bardağı ağzına kadar suyla doldur.',
      'Pencere kenarına, güneş ışığının içinden geçeceği yere koy.',
      'Kâğıdı yerde gezdirerek renkleri yakala. Güneş’e doğrudan bakma!',
    ],
    observationPrompt: 'Gördüğüm renklerin sırası:',
    observationPlaceholder: 'Sırayla gördüğüm renkler: ...',
    secret:
      'Beyaz ışık bütün renklerin karışımıdır. Suda kırılırken her renk farklı açıyla sapar.',
    curriculumTopic: 'Beyaz ışığın renklerine ayrılması',
    adultSupervision: true,
    safetyNote: 'Güneş’e doğrudan asla bakma! Gerekirse telefon feneri kullan.',
  },
  {
    id: 15,
    badgeId: 'isik-ve-ses-avcisi',
    title: 'İpli Telefon',
    materials: ['İki karton bardak', '5 metre ip', 'kürdan'],
    materialsRaw: 'İki karton bardak, 5 metre ip, kürdan',
    steps: [
      'Bardakların altını kürdanla del, ipi geçirip düğümle.',
      'İki ucu iki kişi tutsun, ipi iyice gersin.',
      'Biri fısıldasın, öbürü dinlesin.',
    ],
    observationPrompt: 'İp gevşekken ve gerginken ses nasıldı?',
    observationPlaceholder: 'İp gevşekken: ...  Gerginken: ...',
    secret: 'Ses bir titreşimdir. Gergin ip titreşimi iyi iletir, gevşek ip iletemez.',
    curriculumTopic: 'Sesin titreşimle yayılması',
  },
  {
    id: 16,
    badgeId: 'isik-ve-ses-avcisi',
    title: 'Bardak Piyanosu',
    materials: ['5 aynı bardak', 'su', 'tahta kaşık'],
    materialsRaw: '5 aynı bardak, su, tahta kaşık',
    steps: [
      'Bardaklara farklı miktarlarda su koy.',
      'Kaşıkla kenarlarına hafifçe vur.',
      'İnce sesten kalın sese diz, küçük bir melodi çal.',
    ],
    observationPrompt: 'En kalın ses hangi bardaktan çıktı?',
    observationPlaceholder: 'En kalın ses: en ... su olan bardak.',
    secret: 'Su arttıkça bardak daha yavaş titreşir, ses kalınlaşır.',
    curriculumTopic: 'Ses yüksekliği ve titreşim hızı',
  },
  {
    id: 17,
    badgeId: 'isik-ve-ses-avcisi',
    title: 'Suyu Büken Balon',
    materials: ['Balon', 'musluk', 'küçük kâğıt parçaları'],
    materialsRaw: 'Balon, musluk, küçük kâğıt parçaları',
    steps: [
      'Şişirilmiş balonu saçına ya da yünlü kazağa 20 kez sürt.',
      'Kâğıt parçalarına yaklaştır.',
      'Musluktan ince bir su akıt, balonu değdirmeden yaklaştır.',
    ],
    observationPrompt: 'Su balona doğru mu, ters yöne mi büküldü?',
    observationPlaceholder: 'Su ... yöne büküldü.',
    secret: 'Sürtünmeyle elektrik yüklenen balon, suyu ve kâğıdı kendine çeker.',
    curriculumTopic: 'Sürtünme ile elektriklenme',
    latexWarning: true,
    safetyNote: 'Lateks alerjin varsa bu deneyi yapma.',
  },
  {
    id: 18,
    badgeId: 'isik-ve-ses-avcisi',
    title: 'Kaşıktaki Ben',
    materials: ['Parlak bir metal kaşık'],
    materialsRaw: 'Parlak bir metal kaşık',
    steps: [
      'Kaşığın çukur tarafına bak.',
      'Arka tarafına bak.',
      'Çukur tarafı yüzüne iyice yaklaştırıp uzaklaştır.',
    ],
    observationPrompt: 'Çukur tarafta ve arkada görüntün nasıldı?',
    observationPlaceholder: 'Çukur tarafta görüntüm: ...  Arkada: ...',
    secret:
      'Çukur (iç) yüz çukur ayna, arka yüz tümsek ayna gibidir. Çukur ayna uzaktaki görüntüyü ters gösterir.',
    curriculumTopic: 'Çukur ve tümsek aynalar',
  },
  {
    id: 19,
    badgeId: 'canli-bilimci',
    title: 'Kalbinin Ritmi',
    materials: ['Saat ya da kronometre'],
    materialsRaw: 'Saat ya da kronometre',
    steps: [
      'Otururken nabzını 30 saniye say, 2 ile çarp.',
      '1 dakika yerinde zıpla (sağlık sorunun varsa yürü).',
      'Hemen ve 3 dakika sonra yeniden ölç.',
    ],
    observationPrompt: 'Üç ölçüm sonucunu kaydet (atım/dk):',
    observationPlaceholder: 'Dinlenirken: ...  Hemen sonra: ...  3 dk sonra: ...',
    secret: 'Kasların daha çok oksijene ihtiyaç duyar. Kalp daha hızlı kan pompalar.',
    curriculumTopic: 'Dolaşım sistemi ve nabız',
    safetyNote: 'Sağlık sorunun varsa zıplamak yerine hafif tempoda yürü.',
  },
  {
    id: 20,
    badgeId: 'canli-bilimci',
    title: 'Gözündeki Görünmez Nokta',
    materials: ['Bu sayfa ve sağ gözün'],
    materialsRaw: 'Bu sayfa ve sağ gözün',
    steps: [
      'Sol gözünü kapat. Sağ gözünle yandaki × işaretine bak.',
      'Ekranı (ya da sayfayı) kol mesafesinden yavaşça yaklaştır.',
      'Gözünü ×’ten ayırma. Siyah nokta bir an kaybolacak!',
    ],
    observationPrompt: 'Nokta yaklaşık kaç cm uzaklıkta kayboldu?',
    observationPlaceholder: 'Nokta yaklaşık ... cm uzaklıkta kayboldu.',
    secret:
      'Görme sinirinin gözden çıktığı yerde ışığı algılayan hücre yoktur. Beynin o boşluğu doldurur.',
    curriculumTopic: 'Gözün yapısı ve kör nokta',
  },
  {
    id: 21,
    badgeId: 'canli-bilimci',
    title: 'Fasulye Oteli',
    materials: ['4 fasulye', '2 bardak', 'pamuk', 'su'],
    materialsRaw: '4 fasulye, 2 bardak, pamuk, su',
    steps: [
      'Bardaklara ıslak pamuk ve ikişer fasulye koy.',
      'Birini pencere önüne, birini kapalı dolaba yerleştir.',
      'İkisine eşit su ver. 10 gün boyunca boylarını ölç.',
    ],
    observationPrompt: '10. gün ışıkta ve karanlıkta fasulyelerin boyu:',
    observationPlaceholder: '10. gün. Işıkta: ... cm.  Karanlıkta: ... cm.',
    secret:
      'Karanlıkta bitki ışığa ulaşmak için hızla uzar ama soluk ve zayıf kalır. Işıkta kısa ama sağlam büyür.',
    curriculumTopic: 'Bitki büyümesi ve ışığın etkisi',
    longRunningNote: '10 gün sürer · İlk günden başlat!',
    variableTip: true,
  },
  {
    id: 22,
    badgeId: 'canli-bilimci',
    title: 'Refleks Testi',
    materials: ['30 cm’lik cetvel', 'bir arkadaş'],
    materialsRaw: '30 cm’lik cetvel, bir arkadaş',
    steps: [
      'Arkadaşın cetveli sıfır aşağıda olacak biçimde tutsun.',
      'Parmaklarını sıfırın iki yanında hazır beklet.',
      'Haber vermeden bıraksın, yakala! 5 kez dene.',
    ],
    observationPrompt: 'En iyi yakalama mesafesi (küçük sayı = hızlı refleks):',
    observationPlaceholder: 'En iyi yakalama: ... cm',
    secret:
      'Gözün görür, beynin karar verir, kasın hareket eder. 5 cm yaklaşık 0,10 s; 20 cm yaklaşık 0,20 s demektir.',
    curriculumTopic: 'Sinir sistemi ve refleks süresi',
  },
  {
    id: 23,
    badgeId: 'canli-bilimci',
    title: 'Burnun Olmadan Tat',
    materials: ['Küçük elma ve armut dilimleri', 'göz bandı'],
    materialsRaw: 'Küçük elma ve armut dilimleri, göz bandı',
    steps: [
      'Alerjin olmayan yiyecekleri seç.',
      'Gözünü bağla, burnunu kapat, dilimleri sırayla tat.',
      'Tahminini söyle, sonra burnunu aç.',
    ],
    observationPrompt: 'Burun kapalı ve açıkken kaç doğru tahmin yaptın?',
    observationPlaceholder: 'Burun kapalı: ... / 5 doğru.  Açık: ... / 5 doğru.',
    secret:
      'Lezzetin büyük bölümünü burnumuz algılar. Dil yalnızca temel tatları ayırt eder.',
    curriculumTopic: 'Tat ve koku alma ilişkisi',
    adultSupervision: true,
    allergyNote: 'Gıda alerjilerini önceden kontrol et. Yalnızca temiz meyveler kullan.',
  },
  {
    id: 24,
    badgeId: 'canli-bilimci',
    title: 'Parmak İzi Arşivi',
    materials: ['Kurşun kalem', 'kâğıt', 'şeffaf bant'],
    materialsRaw: 'Kurşun kalem, kâğıt, şeffaf bant',
    steps: [
      'Kâğıdı kurşun kalemle iyice karala.',
      'Parmağını sür, üstüne bant yapıştır.',
      'Bandı kaldırıp beyaz kâğıda yapıştır. Ailenden de al.',
    ],
    observationPrompt: 'Parmak izin hangi desene benziyor? (halka / ilmek / kemer)',
    observationPlaceholder: 'Benimki: halka / ilmek / kemer',
    secret:
      'Her insanın parmak izi kendine özgündür. Tek yumurta ikizlerininki bile farklıdır.',
    curriculumTopic: 'Bireysel farklılıklar ve kalıtsal özellikler',
  },
  {
    id: 25,
    badgeId: 'gokyuzu-kasifi',
    title: 'Gölge Saati',
    materials: ['Bir çubuk', 'taş ya da tebeşir'],
    materialsRaw: 'Bir çubuk, taş ya da tebeşir',
    steps: [
      'Çubuğu güneşli bir yere dik.',
      'Sabah, öğle ve ikindi gölgenin ucunu işaretle.',
      'Üç gölgenin boyunu ölç.',
    ],
    observationPrompt: 'Sabah, öğle ve ikindi gölge boyları:',
    observationPlaceholder: 'Sabah: ... cm  Öğle: ... cm  İkindi: ... cm',
    secret: 'Güneş öğle vakti en yüksektedir, gölge en kısadır.',
    curriculumTopic: 'Güneş ışınlarının geliş açısı ve gölge boyu',
  },
  {
    id: 26,
    badgeId: 'gokyuzu-kasifi',
    title: 'Ay Günlüğü',
    materials: ['Gökyüzü', 'kalem'],
    materialsRaw: 'Gökyüzü, kalem',
    steps: [
      'Hava kararınca Ay’ı bul (bulutluysa ertesi gece).',
      'Şeklini çiz, saatini yaz.',
      'Üç gece arayla dört kez tekrarla.',
    ],
    observationPrompt: '4 gözlemde ışıklı kısmı ve tarih/saati not al:',
    observationPlaceholder: '1. gözlem: ...  2. gözlem: ...  3. gözlem: ...  4. gözlem: ...',
    secret:
      'Ay hep yarısı aydınlık bir küredir. Dünya’nın çevresinde dolandıkça aydınlık kısmını farklı görürüz.',
    curriculumTopic: 'Ay’ın evreleri',
    longRunningNote: '10 gece sürer · İlk günden başlat!',
  },
  {
    id: 27,
    badgeId: 'gokyuzu-kasifi',
    title: 'Krater Fabrikası',
    materials: ['Tepsi', 'un', 'kakao', 'bilye', 'cetvel'],
    materialsRaw: 'Tepsi, un, kakao, bilye, cetvel',
    steps: [
      'Tepsiye 3 cm un ser, üstüne kakao ele.',
      'Bilyeyi 20 cm, sonra 100 cm yükseklikten bırak.',
      'Kraterlerin genişliğini ölç.',
    ],
    observationPrompt: '20 cm ve 100 cm’den açılan krater genişlikleri:',
    observationPlaceholder: '20 cm’den: ... cm.  100 cm’den: ... cm.',
    secret:
      'Yüksekten bırakılan bilyenin enerjisi daha fazladır, daha büyük krater açar.',
    curriculumTopic: 'Çekim potansiyel ve kinetik enerji',
    variableTip: true,
  },
  {
    id: 28,
    badgeId: 'gokyuzu-kasifi',
    title: 'Poşette Yağmur',
    materials: ['Kilitli poşet', 'su', 'bant', 'güneşli pencere'],
    materialsRaw: 'Kilitli poşet, su, bant, güneşli pencere',
    steps: [
      'Poşete 4 kaşık su koy, kilitle.',
      'Pencereye bantla.',
      'Birkaç saat sonra ve ertesi gün bak.',
    ],
    observationPrompt: 'Poşetin üst kısmında ne gördün?',
    observationPlaceholder: 'Birkaç saat sonra: ...  Ertesi gün: ...',
    secret:
      'Su buharlaşır, serin yüzeyde yoğuşur, damla olup iner. Bu, küçük bir su döngüsüdür.',
    curriculumTopic: 'Su döngüsü · Buharlaşma ve yoğuşma',
  },
  {
    id: 29,
    badgeId: 'gokyuzu-kasifi',
    title: 'Çamurdan Temiz Suya',
    materials: ['Yarım pet şişe', 'pamuk', 'kum', 'küçük taşlar', 'çamurlu su'],
    materialsRaw: 'Yarım pet şişe, pamuk, kum, küçük taşlar, çamurlu su',
    steps: [
      'Şişenin ağzına sırayla pamuk, kum ve taş koy.',
      'Çamurlu suyu yavaşça dök.',
      'Çıkan suyu ilkiyle karşılaştır. Sakın içme!',
    ],
    observationPrompt: 'Kaç kez süzünce berraklaştı?',
    observationPlaceholder: '... kez süzünce daha berrak oldu.',
    secret:
      'Katmanlar iri parçacıkları tutar ama mikropları tutmaz. Bu yüzden su içilmez.',
    curriculumTopic: 'Süzme yöntemi ve su arıtımı',
    adultSupervision: true,
    safetyNote: 'Elde edilen su mikropları içerir; sakın içme!',
  },
  {
    id: 30,
    badgeId: 'gokyuzu-kasifi',
    title: 'Senin Deneyin',
    materials: ['Merakın'],
    materialsRaw: 'Merakın',
    steps: [
      'Bir soru yaz: “... değişirse ... ne olur?”',
      'Neyi değiştireceksin, neyi ölçeceksin, neyi aynı tutacaksın?',
      'Dene, sonucu ailene anlat!',
    ],
    observationPrompt: 'Bağımsız, bağımlı ve kontrol değişkenlerini yaz:',
    observationPlaceholder: 'Değiştirdiğim: ...  Ölçtüğüm: ...  Aynı tuttuğum: ...',
    secret:
      'İyi bir deneyde yalnızca bir şey değiştirilir. Artık sen de bir bilim insanı gibi düşünüyorsun!',
    curriculumTopic: 'Bilimsel yöntem ve değişkenler',
  },
];

export const ADULT_GUIDE_NOTES = {
  purpose:
    'Doğru cevabı bulmak değil, tahmin etme, deneme ve açıklama alışkanlığı kazandırmak. Tahmini yanlış çıkan çocuğa “Sence neden öyle oldu?” diye sorun.',
  mondayBoard:
    'Her hafta başında öğrenciler gözlemlerini karşılaştırsın. Farklı sonuçlar en iyi tartışmayı başlatır.',
  variableHunt:
    'Her görevde bağımsız, bağımlı ve kontrol edilen değişkeni buldurun. Özellikle 9, 11, 21 ve 27. görevler uygundur.',
  warning:
    'Ilık su, kesme ve tatma içeren görevlerde yanlarında olun. Gıda alerjilerini önceden kontrol edin. Lateks alerjisi olan çocuklar balonlu görevleri (2, 11, 17) yapmasın.',
};

export function getBadgeById(id: ScienceBadgeId): ScienceBadge {
  return SCIENCE_BADGES.find((b) => b.id === id) ?? SCIENCE_BADGES[0];
}

export function getExperimentById(id: number): ScienceExperiment {
  return SCIENCE_EXPERIMENTS.find((e) => e.id === id) ?? SCIENCE_EXPERIMENTS[0];
}

export function getBadgeEarned(badge: ScienceBadge, completedIds: number[]): boolean {
  return badge.experimentIds.every((id) => completedIds.includes(id));
}

export function getBadgeCompletedCount(badge: ScienceBadge, completedIds: number[]): number {
  return badge.experimentIds.filter((id) => completedIds.includes(id)).length;
}

export function createDefaultScienceLifeProgress(): ScienceLifeProgress {
  return {
    completedIds: [],
    predictions: {},
    observations: {},
    revealedSecrets: [],
    checkedMaterials: [],
    studentName: '',
    favoriteExperimentId: null,
    planMode: '30-day',
    planStartDate: new Date().toISOString().slice(0, 10),
    day1Started: false,
  };
}

export function loadScienceLifeProgress(): ScienceLifeProgress {
  try {
    const raw = window.localStorage.getItem(SCIENCE_LIFE_STORAGE_KEY);
    if (!raw) return createDefaultScienceLifeProgress();
    const parsed = JSON.parse(raw) as Partial<ScienceLifeProgress>;
    return {
      completedIds: Array.isArray(parsed.completedIds)
        ? parsed.completedIds.filter((n) => typeof n === 'number' && n >= 1 && n <= 30)
        : [],
      predictions:
        parsed.predictions && typeof parsed.predictions === 'object' ? parsed.predictions : {},
      observations:
        parsed.observations && typeof parsed.observations === 'object' ? parsed.observations : {},
      revealedSecrets: Array.isArray(parsed.revealedSecrets)
        ? parsed.revealedSecrets.filter((n) => typeof n === 'number' && n >= 1 && n <= 30)
        : [],
      checkedMaterials: Array.isArray(parsed.checkedMaterials)
        ? parsed.checkedMaterials.filter((s) => typeof s === 'string')
        : [],
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      favoriteExperimentId:
        typeof parsed.favoriteExperimentId === 'number' &&
        parsed.favoriteExperimentId >= 1 &&
        parsed.favoriteExperimentId <= 30
          ? parsed.favoriteExperimentId
          : null,
      planMode: parsed.planMode === '15-day' ? '15-day' : '30-day',
      planStartDate:
        typeof parsed.planStartDate === 'string' && parsed.planStartDate.length > 0
          ? parsed.planStartDate
          : new Date().toISOString().slice(0, 10),
      day1Started: Boolean(parsed.day1Started),
    };
  } catch {
    return createDefaultScienceLifeProgress();
  }
}

export function saveScienceLifeProgress(progress: ScienceLifeProgress): void {
  try {
    window.localStorage.setItem(SCIENCE_LIFE_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
