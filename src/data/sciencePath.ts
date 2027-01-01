export const FEN_KESIF_PDF_URL =
  '/assets/aistudio/RLGS_Fen8_Kesif_Kitabi_f566bec3.pdf';
export const FEN_KESIF_DOWNLOAD_NAME =
  'RLGS-Akademi-8-Sinif-Fen-Kesif-Kitabi.pdf';
export const SCIENCE_PATH_STORAGE_KEY = 'rlgs_fen_kesif_v1';

export interface ExplorePoint {
  num: number;
  title: string;
  body: string;
}

export interface ColorKeyItem {
  label: string;
  colorName: string;
  hex: string;
  anyColor?: boolean;
}

export interface DiagramLabelItem {
  id: number;
  answer: string;
  acceptedAnswers: string[];
  partKey: string;
}

export interface MatchBuildTask {
  type: 'match';
  instruction: string;
  choices: string[];
  items: {
    id: string;
    prompt: string;
    answer: string;
  }[];
}

export interface OrderBuildTask {
  type: 'order';
  instruction: string;
  leftHint: string;
  rightHint: string;
  correctOrder: string[];
  shuffledInitial: string[];
  notePrompt: string;
}

export type BuildTask = MatchBuildTask | OrderBuildTask;

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  answer: 'D' | 'Y';
}

export interface CipherTask {
  hint: string;
  scrambledLetters: string[];
  answer: string;
}

export interface FlashcardItem {
  id: string;
  stopId: number;
  num: number;
  front: string;
  back: string;
}

export interface SciencePathStop {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  accentHex: string;
  pageRange: string;
  explorePoints: ExplorePoint[];
  colorKey: ColorKeyItem[];
  colorLabels: DiagramLabelItem[];
  colorTargets: { key: string; label: string; targetHex?: string }[];
  buildTask: BuildTask;
  trueFalse: TrueFalseQuestion[];
  cipher: CipherTask;
  flashcards: FlashcardItem[];
}

export interface StopProgressState {
  exploreDone: boolean;
  colorDone: boolean;
  buildDone: boolean;
  challengeDone: boolean;
  paintedParts: Record<string, string>;
  labelInputs: Record<number, string>;
  matchAnswers: Record<string, string>;
  orderAnswers: string[];
  buildNote: string;
  tfAnswers: Record<number, 'D' | 'Y'>;
  cipherUsedIndices: number[];
  reflection: string;
}

export interface SciencePathProgress {
  stops: Record<number, StopProgressState>;
  masteredCards: string[];
}

function makeCards(
  stopId: number,
  pairs: [string, string][]
): FlashcardItem[] {
  return pairs.map(([front, back], i) => ({
    id: `s${stopId}-c${i + 1}`,
    stopId,
    num: i + 1,
    front,
    back,
  }));
}

export const SCIENCE_PATH_STOPS: SciencePathStop[] = [
  {
    id: 1,
    code: '01',
    title: 'Mevsimler ve İklim',
    subtitle: 'Dünya dönüyor, mevsimler değişiyor',
    accentHex: '#312e81',
    pageRange: 's. 3–6',
    explorePoints: [
      {
        num: 1,
        title: 'Eksen eğikliği',
        body: 'Dünya’nın ekseni yaklaşık 23° 27’ eğiktir.',
      },
      {
        num: 2,
        title: 'Mevsimler',
        body: 'Eksen eğikliği ve Güneş çevresinde dolanma sonucu oluşur.',
      },
      {
        num: 3,
        title: 'Hava olayı',
        body: 'Dar bir alanda, kısa sürede görülür; meteoroloji inceler.',
      },
      {
        num: 4,
        title: 'İklim',
        body: 'Geniş bir bölgede uzun yılların ortalamasıdır; klimatoloji inceler.',
      },
    ],
    colorKey: [
      { label: 'Güneş', colorName: 'SARI', hex: '#facc15' },
      { label: 'Dünya', colorName: 'MAVİ', hex: '#3b82f6' },
      {
        label: 'Yörünge',
        colorName: 'İstediğin renk',
        hex: '#a855f7',
        anyColor: true,
      },
    ],
    colorTargets: [
      { key: 'sun', label: 'Güneş', targetHex: '#facc15' },
      { key: 'earth', label: 'Dünya', targetHex: '#3b82f6' },
      { key: 'orbit', label: 'Yörünge' },
    ],
    colorLabels: [
      { id: 1, answer: 'Güneş', acceptedAnswers: ['gunes', 'güneş'], partKey: 'sun' },
      { id: 2, answer: 'Dünya', acceptedAnswers: ['dunya', 'dünya'], partKey: 'earth' },
      {
        id: 3,
        answer: 'Dönme ekseni',
        acceptedAnswers: ['donme ekseni', 'dönme ekseni', 'eksen'],
        partKey: 'axis',
      },
      { id: 4, answer: 'Yörünge', acceptedAnswers: ['yorunge', 'yörünge'], partKey: 'orbit' },
      { id: 5, answer: 'Ekvator', acceptedAnswers: ['ekvator'], partKey: 'equator' },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her ifadeye “Hava olayı” ya da “İklim” parçasını yerleştir.',
      choices: ['Hava olayı', 'İklim'],
      items: [
        { id: '1', prompt: 'Bugün İzmir yağmurlu', answer: 'Hava olayı' },
        { id: '2', prompt: 'Akdeniz’de yazlar sıcak ve kuraktır', answer: 'İklim' },
        { id: '3', prompt: 'Yarın Ankara’da sis bekleniyor', answer: 'Hava olayı' },
        { id: '4', prompt: 'Karadeniz kıyısı her mevsim yağışlıdır', answer: 'İklim' },
        { id: '5', prompt: 'Öğleden sonra dolu yağdı', answer: 'Hava olayı' },
        { id: '6', prompt: 'Doğu Anadolu’da kışlar uzun ve serttir', answer: 'İklim' },
      ],
    },
    trueFalse: [
      {
        id: 1,
        statement: 'Mevsimler Dünya’nın Güneş’e uzaklığı yüzünden oluşur.',
        answer: 'Y',
      },
      {
        id: 2,
        statement: '21 Haziran’da Kuzey Yarım Küre’de yaz başlar.',
        answer: 'D',
      },
      {
        id: 3,
        statement: 'İki yarım kürede aynı anda aynı mevsim yaşanır.',
        answer: 'Y',
      },
      {
        id: 4,
        statement: 'İklimi inceleyen bilim dalı klimatolojidir.',
        answer: 'D',
      },
      {
        id: 5,
        statement: 'Rüzgâr, yüksek basınçtan alçak basınca doğru eser.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'İklim bilimi',
      scrambledLetters: ['A', 'M', 'İ', 'İ', 'L', 'T', 'L', 'K', 'O', 'J', 'O'],
      answer: 'KLİMATOLOJİ',
    },
    flashcards: makeCards(1, [
      ['Eksen eğikliği', 'Mevsimlerin oluşmasındaki temel etkendir.'],
      ['21 Haziran', 'Kuzey Yarım Küre’de en uzun gündüz yaşanır.'],
      ['21 Aralık', 'Kuzey Yarım Küre’de en uzun gece yaşanır.'],
      ['Ekinoks', 'Gece ve gündüzün eşit olduğu tarihtir.'],
      ['Hava olayı', 'Kısa süreli atmosfer olaylarıdır.'],
      ['İklim', 'Uzun yıllar boyunca görülen ortalama hava durumudur.'],
      ['Meteoroloji', 'Hava olaylarını inceleyen bilim dalıdır.'],
      ['Klimatoloji', 'İklimi inceleyen bilim dalıdır.'],
    ]),
  },
  {
    id: 2,
    code: '02',
    title: 'DNA ve Genetik Kod',
    subtitle: 'Yaşamın şifresi',
    accentHex: '#be123c',
    pageRange: 's. 7–10',
    explorePoints: [
      {
        num: 1,
        title: 'Yapı',
        body: 'Büyükten küçüğe: kromozom, DNA, gen, nükleotid.',
      },
      {
        num: 2,
        title: 'Nükleotid',
        body: 'Fosfat, deoksiriboz şekeri ve organik bazdan oluşur.',
      },
      {
        num: 3,
        title: 'Eşleşme',
        body: 'Adenin ile timin, guanin ile sitozin eşleşir.',
      },
      {
        num: 4,
        title: 'Eşlenme',
        body: 'DNA, hücre bölünmeden önce kendini kopyalar.',
      },
    ],
    colorKey: [
      { label: 'Fosfat', colorName: 'SARI', hex: '#facc15' },
      { label: 'Şeker', colorName: 'MAVİ', hex: '#3b82f6' },
      {
        label: 'Bazlar',
        colorName: 'İstediğin renk',
        hex: '#f43f5e',
        anyColor: true,
      },
    ],
    colorTargets: [
      { key: 'phosphate', label: 'Fosfat', targetHex: '#facc15' },
      { key: 'sugar', label: 'Şeker (deoksiriboz)', targetHex: '#3b82f6' },
      { key: 'bases', label: 'Organik bazlar' },
    ],
    colorLabels: [
      { id: 1, answer: 'Fosfat', acceptedAnswers: ['fosfat', 'p'], partKey: 'phosphate' },
      {
        id: 2,
        answer: 'Şeker (deoksiriboz)',
        acceptedAnswers: ['seker', 'şeker', 'deoksiriboz', 'deoksiriboz sekeri', 'deoksiriboz şekeri', 'seker (deoksiriboz)'],
        partKey: 'sugar',
      },
      { id: 3, answer: 'Nükleotid', acceptedAnswers: ['nukleotid', 'nükleotid'], partKey: 'nucleotide' },
      {
        id: 4,
        answer: 'Hidrojen bağı',
        acceptedAnswers: ['hidrojen bagi', 'hidrojen bağı', 'bag', 'bağ'],
        partKey: 'bond',
      },
      {
        id: 5,
        answer: 'Organik baz',
        acceptedAnswers: ['organik baz', 'baz', 'adenin'],
        partKey: 'bases',
      },
    ],
    buildTask: {
      type: 'order',
      instruction: 'Kalıtım birimlerini büyükten küçüğe sırala.',
      leftHint: 'en büyük',
      rightHint: 'en küçük',
      correctOrder: ['Kromozom', 'DNA', 'Gen', 'Nükleotid'],
      shuffledInitial: ['Nükleotid', 'Gen', 'DNA', 'Kromozom'],
      notePrompt: 'Neden bu sırayı seçtin? Kısaca açıkla:',
    },
    trueFalse: [
      { id: 1, statement: 'DNA’da adenin karşısına timin gelir.', answer: 'D' },
      { id: 2, statement: 'Gen, kromozomdan büyüktür.', answer: 'Y' },
      { id: 3, statement: 'Nükleotid adını yapısındaki bazdan alır.', answer: 'D' },
      { id: 4, statement: 'DNA’da urasil bazı bulunur.', answer: 'Y' },
      {
        id: 5,
        statement: 'DNA eşlenmesi kalıtsal bilginin aktarılmasını sağlar.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'DNA’nın yapı birimi',
      scrambledLetters: ['D', 'K', 'İ', 'E', 'N', 'L', 'O', 'T', 'Ü'],
      answer: 'NÜKLEOTİD',
    },
    flashcards: makeCards(2, [
      ['DNA', 'Yönetici moleküldür; çift zincirlidir.'],
      ['Gen', 'DNA’nın görev birimi olan bölümüdür.'],
      ['Kromozom', 'DNA ve proteinlerden oluşur.'],
      ['Nükleotid', 'DNA’nın yapı birimidir.'],
      ['Adenin', 'DNA’da timinle eşleşir.'],
      ['Guanin', 'DNA’da sitozinle eşleşir.'],
      ['Deoksiriboz', 'DNA’nın yapısındaki şekerdir.'],
      ['DNA eşlenmesi', 'DNA’nın kendini kopyalamasıdır.'],
    ]),
  },
  {
    id: 3,
    code: '03',
    title: 'Kalıtım ve Biyoteknoloji',
    subtitle: 'Kime benziyorsun?',
    accentHex: '#c2410c',
    pageRange: 's. 11–14',
    explorePoints: [
      {
        num: 1,
        title: 'Genotip ve fenotip',
        body: 'Genotip genetik yapı, fenotip dış görünüştür.',
      },
      {
        num: 2,
        title: 'Baskın ve çekinik',
        body: 'Baskın gen büyük, çekinik gen küçük harfle gösterilir.',
      },
      {
        num: 3,
        title: 'Değişimler',
        body: 'Mutasyon genetik yapıda, modifikasyon genlerin işleyişinde değişimdir.',
      },
      {
        num: 4,
        title: 'Biyoteknoloji',
        body: 'Canlılardan yararlanarak ürün geliştirmedir.',
      },
    ],
    colorKey: [
      { label: 'A geni', colorName: 'KIRMIZI', hex: '#ef4444' },
      { label: 'a geni', colorName: 'MAVİ', hex: '#3b82f6' },
      {
        label: 'Kutular',
        colorName: 'İstediğin renk',
        hex: '#fbbf24',
        anyColor: true,
      },
    ],
    colorTargets: [
      { key: 'geneA', label: 'A geni (baskın)', targetHex: '#ef4444' },
      { key: 'genea', label: 'a geni (çekinik)', targetHex: '#3b82f6' },
      { key: 'boxes', label: 'Yavru kutuları' },
    ],
    colorLabels: [
      {
        id: 1,
        answer: 'Anne genotipi',
        acceptedAnswers: ['anne genotipi', 'anne'],
        partKey: 'mother',
      },
      {
        id: 2,
        answer: 'Baba genotipi',
        acceptedAnswers: ['baba genotipi', 'baba'],
        partKey: 'father',
      },
      {
        id: 3,
        answer: 'Eşey hücresindeki gen',
        acceptedAnswers: ['esey hucresindeki gen', 'eşey hücresindeki gen', 'gamet', 'cekini gen', 'a geni'],
        partKey: 'genea',
      },
      {
        id: 4,
        answer: 'Yavru genotipi',
        acceptedAnswers: ['yavru genotipi', 'yavru', 'olusan yavru'],
        partKey: 'boxes',
      },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her örneğin hangi kavrama ait olduğunu seç.',
      choices: ['Modifikasyon', 'Mutasyon', 'Adaptasyon', 'Biyoteknoloji'],
      items: [
        { id: '1', prompt: 'Güneşte tenin bronzlaşması', answer: 'Modifikasyon' },
        { id: '2', prompt: 'Altı parmaklılık', answer: 'Mutasyon' },
        { id: '3', prompt: 'Devenin hörgücünde yağ depolaması', answer: 'Adaptasyon' },
        { id: '4', prompt: 'Bakteriye insülin ürettirilmesi', answer: 'Biyoteknoloji' },
        { id: '5', prompt: 'Kaktüsün diken yapraklı olması', answer: 'Adaptasyon' },
        { id: '6', prompt: 'Sporla kasların gelişmesi', answer: 'Modifikasyon' },
      ],
    },
    trueFalse: [
      {
        id: 1,
        statement: 'Aa genotipli bireyde baskın özellik görülür.',
        answer: 'D',
      },
      { id: 2, statement: 'Modifikasyon kalıtsaldır.', answer: 'Y' },
      {
        id: 3,
        statement: 'Çaprazlamada aa genotipi oluşma olasılığı %25’tir.',
        answer: 'D',
      },
      { id: 4, statement: 'Her mutasyon yararlıdır.', answer: 'Y' },
      {
        id: 5,
        statement: 'Akraba evliliği kalıtsal hastalık riskini artırır.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'Gen yapısındaki değişim',
      scrambledLetters: ['Y', 'N', 'M', 'A', 'O', 'S', 'U', 'T'],
      answer: 'MUTASYON',
    },
    flashcards: makeCards(3, [
      ['Genotip', 'Canlının genetik yapısıdır.'],
      ['Fenotip', 'Canlının dış görünüşüdür.'],
      ['Baskın gen', 'Etkisini her durumda gösteren gendir.'],
      ['Çekinik gen', 'Etkisini saf (homozigot) hâlde gösterir.'],
      ['Mutasyon', 'Genlerin yapısında oluşan değişimdir.'],
      ['Modifikasyon', 'Çevre etkisiyle genlerin işleyişindeki değişimdir.'],
      ['Adaptasyon', 'Yaşama ve üreme şansını artıran kalıtsal özelliktir.'],
      ['Biyoteknoloji', 'Canlıları kullanarak ürün geliştirme çalışmalarıdır.'],
    ]),
  },
  {
    id: 4,
    code: '04',
    title: 'Basınç',
    subtitle: 'Küçük alan, büyük etki',
    accentHex: '#15803d',
    pageRange: 's. 15–18',
    explorePoints: [
      {
        num: 1,
        title: 'Katı basıncı',
        body: 'Ağırlık artarsa artar; yüzey alanı artarsa azalır.',
      },
      {
        num: 2,
        title: 'Sıvı basıncı',
        body: 'Derinlik ve sıvının yoğunluğu arttıkça artar.',
      },
      {
        num: 3,
        title: 'Açık hava basıncı',
        body: 'Yükseklere çıkıldıkça azalır.',
      },
      {
        num: 4,
        title: 'Pascal ilkesi',
        body: 'Kapalı kaptaki sıvı, basıncı her yöne aynen iletir.',
      },
    ],
    colorKey: [
      { label: 'Sıvı', colorName: 'MAVİ', hex: '#38bdf8' },
      { label: 'Pistonlar', colorName: 'GRİ', hex: '#94a3b8' },
      { label: 'Kuvvet okları', colorName: 'KIRMIZI', hex: '#ef4444' },
    ],
    colorTargets: [
      { key: 'liquid', label: 'Sıvı', targetHex: '#38bdf8' },
      { key: 'pistons', label: 'Pistonlar', targetHex: '#94a3b8' },
      { key: 'arrows', label: 'Kuvvet okları', targetHex: '#ef4444' },
    ],
    colorLabels: [
      {
        id: 1,
        answer: 'Küçük piston',
        acceptedAnswers: ['kucuk piston', 'küçük piston'],
        partKey: 'pistons',
      },
      {
        id: 2,
        answer: 'Küçük kuvvet',
        acceptedAnswers: ['kucuk kuvvet', 'küçük kuvvet'],
        partKey: 'arrows',
      },
      { id: 3, answer: 'Sıvı', acceptedAnswers: ['sivi', 'sıvı', 'su'], partKey: 'liquid' },
      {
        id: 4,
        answer: 'Büyük piston',
        acceptedAnswers: ['buyuk piston', 'büyük piston'],
        partKey: 'pistons',
      },
      {
        id: 5,
        answer: 'Büyük kuvvet',
        acceptedAnswers: ['buyuk kuvvet', 'büyük kuvvet'],
        partKey: 'arrows',
      },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her örnekte basınç artar mı, azalır mı? Seç.',
      choices: ['Artar', 'Azalır'],
      items: [
        { id: '1', prompt: 'Bıçağı bilemek', answer: 'Artar' },
        { id: '2', prompt: 'Kar ayakkabısı giymek', answer: 'Azalır' },
        { id: '3', prompt: 'Dalgıcın derine inmesi', answer: 'Artar' },
        { id: '4', prompt: 'Dağa tırmanınca açık hava basıncı', answer: 'Azalır' },
        { id: '5', prompt: 'İş makinesine palet takmak', answer: 'Azalır' },
        { id: '6', prompt: 'Raptiyenin ucunu sivriltmek', answer: 'Artar' },
      ],
    },
    trueFalse: [
      { id: 1, statement: 'Basıncın birimi pascaldır.', answer: 'D' },
      { id: 2, statement: 'Sivri uçlu çivi basıncı azaltır.', answer: 'Y' },
      { id: 3, statement: 'Sıvı basıncı derinlikle artar.', answer: 'D' },
      {
        id: 4,
        statement: 'Açık hava basıncı dağın tepesinde daha fazladır.',
        answer: 'Y',
      },
      {
        id: 5,
        statement: 'Su cenderesi Pascal ilkesiyle çalışır.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'Açık hava basıncını ölçer',
      scrambledLetters: ['O', 'R', 'E', 'E', 'M', 'B', 'R', 'A', 'T'],
      answer: 'BAROMETRE',
    },
    flashcards: makeCards(4, [
      ['Basınç', 'Birim yüzeye dik etki eden kuvvettir.'],
      ['Pascal (Pa)', 'Basıncın birimidir.'],
      ['Katı basıncı', 'Ağırlık ve temas yüzeyine bağlıdır.'],
      ['Sıvı basıncı', 'Derinlik ve yoğunluğa bağlıdır.'],
      ['Açık hava basıncı', 'Atmosferin uyguladığı basınçtır.'],
      ['Barometre', 'Açık hava basıncını ölçen araçtır.'],
      ['Manometre', 'Kapalı kaplardaki gaz basıncını ölçer.'],
      ['Pascal ilkesi', 'Sıvılar basıncı her yöne aynen iletir.'],
    ]),
  },
  {
    id: 5,
    code: '05',
    title: 'Periyodik Sistem',
    subtitle: 'Elementlerin adresi',
    accentHex: '#6d28d9',
    pageRange: 's. 19–22',
    explorePoints: [
      {
        num: 1,
        title: 'Düzen',
        body: 'Elementler artan atom numarasına göre dizilir.',
      },
      {
        num: 2,
        title: 'Grup ve periyot',
        body: 'Dikey sütun grup, yatay sıra periyottur.',
      },
      {
        num: 3,
        title: 'Sınıflar',
        body: 'Metaller, ametaller, yarı metaller ve soy gazlar.',
      },
      {
        num: 4,
        title: 'Fiziksel ve kimyasal',
        body: 'Kimyasal değişimde yeni madde oluşur.',
      },
    ],
    colorKey: [
      { label: 'Metaller', colorName: 'GRİ', hex: '#94a3b8' },
      { label: 'Ametaller', colorName: 'SARI', hex: '#facc15' },
      { label: 'Yarı metaller', colorName: 'YEŞİL', hex: '#4ade80' },
      { label: 'Soy gazlar', colorName: 'MOR', hex: '#c084fc' },
    ],
    colorTargets: [
      { key: 'metals', label: 'Metaller', targetHex: '#94a3b8' },
      { key: 'nonmetals', label: 'Ametaller', targetHex: '#facc15' },
      { key: 'metalloids', label: 'Yarı metaller', targetHex: '#4ade80' },
      { key: 'noble', label: 'Soy gazlar', targetHex: '#c084fc' },
    ],
    colorLabels: [
      {
        id: 1,
        answer: '1A grubunun ilk elementi',
        acceptedAnswers: ['1a grubunun ilk elementi', 'hidrojen', '1a ilk element'],
        partKey: 'nonmetals',
      },
      {
        id: 2,
        answer: '8A grubunun ilk elementi',
        acceptedAnswers: ['8a grubunun ilk elementi', 'helyum', '8a ilk element'],
        partKey: 'noble',
      },
      {
        id: 3,
        answer: 'Metal örneği',
        acceptedAnswers: ['metal ornegi', 'metal örneği', 'sodyum', 'metal'],
        partKey: 'metals',
      },
      {
        id: 4,
        answer: 'Ametal örneği',
        acceptedAnswers: ['ametal ornegi', 'ametal örneği', 'oksijen', 'ametal'],
        partKey: 'nonmetals',
      },
      {
        id: 5,
        answer: 'Yarı metal örneği',
        acceptedAnswers: ['yari metal ornegi', 'yarı metal örneği', 'bor', 'yari metal', 'yarı metal'],
        partKey: 'metalloids',
      },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her elementin sınıfını seç.',
      choices: ['Metal', 'Ametal', 'Yarı metal', 'Soy gaz'],
      items: [
        { id: '1', prompt: 'Sodyum (Na)', answer: 'Metal' },
        { id: '2', prompt: 'Oksijen (O)', answer: 'Ametal' },
        { id: '3', prompt: 'Neon (Ne)', answer: 'Soy gaz' },
        { id: '4', prompt: 'Silisyum (Si)', answer: 'Yarı metal' },
        { id: '5', prompt: 'Magnezyum (Mg)', answer: 'Metal' },
        { id: '6', prompt: 'Klor (Cl)', answer: 'Ametal' },
      ],
    },
    trueFalse: [
      { id: 1, statement: 'Yatay sıralara periyot denir.', answer: 'D' },
      { id: 2, statement: 'Hidrojen bir metaldir.', answer: 'Y' },
      { id: 3, statement: 'Soy gazlar kararlı yapıdadır.', answer: 'D' },
      { id: 4, statement: 'Ametaller elektriği iyi iletir.', answer: 'Y' },
      {
        id: 5,
        statement: 'Camın kırılması fiziksel değişimdir.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'Yatay sıra',
      scrambledLetters: ['P', 'T', 'E', 'İ', 'Y', 'O', 'R'],
      answer: 'PERİYOT',
    },
    flashcards: makeCards(5, [
      ['Atom numarası', 'Proton sayısına eşittir.'],
      ['Grup', 'Periyodik sistemdeki dikey sütundur.'],
      ['Periyot', 'Periyodik sistemdeki yatay sıradır.'],
      ['Metal', 'Parlaktır; ısı ve elektriği iyi iletir.'],
      ['Ametal', 'Genellikle mat ve yalıtkandır.'],
      ['Yarı metal', 'Metal ve ametal özellikleri gösterir.'],
      ['Soy gaz', '8A grubundaki kararlı gazdır.'],
      ['Mendeleyev', 'Elementleri atom ağırlıklarına göre sıraladı.'],
    ]),
  },
  {
    id: 6,
    code: '06',
    title: 'Tepkimeler, Asitler ve Bazlar',
    subtitle: 'Turnusol ne söylüyor?',
    accentHex: '#0f766e',
    pageRange: 's. 23–26',
    explorePoints: [
      {
        num: 1,
        title: 'Tepkime',
        body: 'Atomlar yeniden düzenlenir; toplam kütle korunur.',
      },
      {
        num: 2,
        title: 'Asit',
        body: 'pH değeri 7’den küçüktür; mavi turnusolu kırmızıya çevirir.',
      },
      {
        num: 3,
        title: 'Baz',
        body: 'pH değeri 7’den büyüktür; kırmızı turnusolu maviye çevirir.',
      },
      {
        num: 4,
        title: 'Güvenlik',
        body: 'Asit ve bazlar tadılmaz, birbiriyle gelişigüzel karıştırılmaz.',
      },
    ],
    colorKey: [
      { label: 'Asit bölgesi (0–6)', colorName: 'KIRMIZI', hex: '#ef4444' },
      { label: 'Nötr (7)', colorName: 'YEŞİL', hex: '#22c55e' },
      { label: 'Baz bölgesi (8–14)', colorName: 'MAVİ', hex: '#3b82f6' },
    ],
    colorTargets: [
      { key: 'acid', label: 'Asit bölgesi (0–6)', targetHex: '#ef4444' },
      { key: 'neutral', label: 'Nötr (7)', targetHex: '#22c55e' },
      { key: 'base', label: 'Baz bölgesi (8–14)', targetHex: '#3b82f6' },
    ],
    colorLabels: [
      { id: 1, answer: 'pH cetveli', acceptedAnswers: ['ph cetveli', 'ph', 'cetvel'], partKey: 'scale' },
      {
        id: 2,
        answer: 'Asidik çözelti',
        acceptedAnswers: ['asidik cozelti', 'asidik çözelti', 'asit', 'limon suyu'],
        partKey: 'acid',
      },
      {
        id: 3,
        answer: 'Nötr madde',
        acceptedAnswers: ['notr madde', 'nötr madde', 'notr', 'nötr', 'saf su'],
        partKey: 'neutral',
      },
      {
        id: 4,
        answer: 'Bazik çözelti',
        acceptedAnswers: ['bazik cozelti', 'bazik çözelti', 'baz', 'sabunlu su'],
        partKey: 'base',
      },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her maddeye “Asit”, “Baz” ya da “Nötr” parçasını seç.',
      choices: ['Asit', 'Baz', 'Nötr'],
      items: [
        { id: '1', prompt: 'Sirke', answer: 'Asit' },
        { id: '2', prompt: 'Sabunlu su', answer: 'Baz' },
        { id: '3', prompt: 'Saf su', answer: 'Nötr' },
        { id: '4', prompt: 'Limon suyu', answer: 'Asit' },
        { id: '5', prompt: 'Çamaşır suyu', answer: 'Baz' },
        { id: '6', prompt: 'Portakal suyu', answer: 'Asit' },
      ],
    },
    trueFalse: [
      {
        id: 1,
        statement: 'Kimyasal tepkimede toplam kütle korunur.',
        answer: 'D',
      },
      {
        id: 2,
        statement: 'Limon suyunun pH değeri 7’den büyüktür.',
        answer: 'Y',
      },
      {
        id: 3,
        statement: 'Bazlar kırmızı turnusolu maviye çevirir.',
        answer: 'D',
      },
      {
        id: 4,
        statement: 'Asit yağmurları tarihî eserlere zarar verir.',
        answer: 'D',
      },
      { id: 5, statement: 'Saf suyun pH değeri 0’dır.', answer: 'Y' },
    ],
    cipher: {
      hint: 'Asit ve bazı ayırt eden kâğıt',
      scrambledLetters: ['U', 'T', 'N', 'L', 'O', 'S', 'U', 'R'],
      answer: 'TURNUSOL',
    },
    flashcards: makeCards(6, [
      ['Kimyasal tepkime', 'Yeni maddelerin oluştuğu değişimdir.'],
      ['Girenler', 'Tepkimeye başlayan maddelerdir.'],
      ['Ürünler', 'Tepkime sonunda oluşan maddelerdir.'],
      ['Kütlenin korunumu', 'Girenlerin toplam kütlesi ürünlerinkine eşittir.'],
      ['Asit', 'pH değeri 7’den küçük maddedir.'],
      ['Baz', 'pH değeri 7’den büyük maddedir.'],
      ['pH', 'Asitlik ve bazlık ölçüsüdür.'],
      ['Ayıraç', 'Asit ve bazı renk değiştirerek belli eden maddedir.'],
    ]),
  },
  {
    id: 7,
    code: '07',
    title: 'Basit Makineler',
    subtitle: 'İşi kolaylaştır!',
    accentHex: '#a16207',
    pageRange: 's. 27–30',
    explorePoints: [
      {
        num: 1,
        title: 'Amaç',
        body: 'İş kolaylığı sağlar; işten ve enerjiden kazanç sağlamaz.',
      },
      {
        num: 2,
        title: 'Makara',
        body: 'Sabit makara yön değiştirir; hareketli makara kuvvet kazandırır.',
      },
      {
        num: 3,
        title: 'Kaldıraç',
        body: 'Destek, yük ve kuvvetin yerine göre çeşitlenir.',
      },
      {
        num: 4,
        title: 'Diğerleri',
        body: 'Eğik düzlem, çıkrık, dişli, kasnak ve vida.',
      },
    ],
    colorKey: [
      { label: 'Destek', colorName: 'KAHVERENGİ', hex: '#92400e' },
      { label: 'Kaldıraç kolu', colorName: 'SARI', hex: '#facc15' },
      { label: 'Yükler', colorName: 'MAVİ', hex: '#3b82f6' },
      { label: 'İp', colorName: 'KIRMIZI', hex: '#ef4444' },
    ],
    colorTargets: [
      { key: 'fulcrum', label: 'Destek', targetHex: '#92400e' },
      { key: 'bar', label: 'Kaldıraç kolu', targetHex: '#facc15' },
      { key: 'loads', label: 'Yükler', targetHex: '#3b82f6' },
      { key: 'rope', label: 'İp', targetHex: '#ef4444' },
    ],
    colorLabels: [
      { id: 1, answer: 'Destek', acceptedAnswers: ['destek'], partKey: 'fulcrum' },
      { id: 2, answer: 'Yük', acceptedAnswers: ['yuk', 'yük'], partKey: 'loads' },
      { id: 3, answer: 'Kuvvet', acceptedAnswers: ['kuvvet'], partKey: 'force' },
      {
        id: 4,
        answer: 'Kaldıraç kolu',
        acceptedAnswers: ['kaldirac kolu', 'kaldıraç kolu', 'kol'],
        partKey: 'bar',
      },
      {
        id: 5,
        answer: 'Sabit makara',
        acceptedAnswers: ['sabit makara', 'makara'],
        partKey: 'pulley',
      },
      { id: 6, answer: 'İp', acceptedAnswers: ['ip'], partKey: 'rope' },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her araca uygun basit makine türünü seç.',
      choices: ['Kaldıraç', 'Eğik düzlem', 'Sabit makara', 'Çıkrık'],
      items: [
        { id: '1', prompt: 'Tahterevalli', answer: 'Kaldıraç' },
        { id: '2', prompt: 'Engelli rampası', answer: 'Eğik düzlem' },
        { id: '3', prompt: 'Bayrak direği tepesindeki tekerlek', answer: 'Sabit makara' },
        { id: '4', prompt: 'Kapı kolu', answer: 'Çıkrık' },
        { id: '5', prompt: 'Makas', answer: 'Kaldıraç' },
        { id: '6', prompt: 'Dağ yolundaki virajlar', answer: 'Eğik düzlem' },
      ],
    },
    trueFalse: [
      {
        id: 1,
        statement: 'Basit makineler işten kazanç sağlar.',
        answer: 'Y',
      },
      {
        id: 2,
        statement: 'Sabit makara kuvvetin yönünü değiştirir.',
        answer: 'D',
      },
      {
        id: 3,
        statement: 'Kuvvetten kazanç varsa yoldan kayıp vardır.',
        answer: 'D',
      },
      {
        id: 4,
        statement: 'Eğik düzlemin boyu uzarsa gereken kuvvet artar.',
        answer: 'Y',
      },
      {
        id: 5,
        statement: 'Tahterevalli bir kaldıraçtır.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'Destek üzerinde dönen çubuk',
      scrambledLetters: ['K', 'R', 'I', 'D', 'Ç', 'A', 'A', 'L'],
      answer: 'KALDIRAÇ',
    },
    flashcards: makeCards(7, [
      ['Basit makine', 'İş yapma kolaylığı sağlayan araçtır.'],
      ['Sabit makara', 'Kuvvetin yönünü değiştirir.'],
      ['Hareketli makara', 'Kuvvetten kazanç sağlar.'],
      ['Kaldıraç', 'Destek çevresinde dönebilen çubuktur.'],
      ['Eğik düzlem', 'Yükü daha az kuvvetle yukarı çıkarır.'],
      ['Çıkrık', 'Aynı eksenli, yarıçapları farklı silindirlerdir.'],
      ['Dişli çark', 'Hareketi ve kuvveti aktarır.'],
      ['Vida', 'Eğik düzlemin silindire sarılmış hâlidir.'],
    ]),
  },
  {
    id: 8,
    code: '08',
    title: 'Besin Zinciri ve Fotosentez',
    subtitle: 'Enerjinin yolculuğu',
    accentHex: '#4d7c0f',
    pageRange: 's. 31–34',
    explorePoints: [
      {
        num: 1,
        title: 'Fotosentez',
        body: 'Karbondioksit ve su, ışıkla besin ve oksijene dönüşür.',
      },
      {
        num: 2,
        title: 'Solunum',
        body: 'Besinlerden enerji elde edilir.',
      },
      {
        num: 3,
        title: 'Besin zinciri',
        body: 'Üreticiden tüketicilere enerji aktarımıdır.',
      },
      {
        num: 4,
        title: 'Ayrıştırıcılar',
        body: 'Ölü atıkları parçalayıp maddeyi doğaya kazandırır.',
      },
    ],
    colorKey: [
      { label: 'Güneş', colorName: 'SARI', hex: '#facc15' },
      { label: 'Yapraklar', colorName: 'YEŞİL', hex: '#22c55e' },
      { label: 'Toprak ve kök', colorName: 'KAHVERENGİ', hex: '#92400e' },
    ],
    colorTargets: [
      { key: 'sun', label: 'Güneş', targetHex: '#facc15' },
      { key: 'leaves', label: 'Yapraklar', targetHex: '#22c55e' },
      { key: 'soil', label: 'Toprak ve kök', targetHex: '#92400e' },
    ],
    colorLabels: [
      {
        id: 1,
        answer: 'Güneş ışığı',
        acceptedAnswers: ['gunes isigi', 'güneş ışığı', 'gunes', 'güneş', 'isik', 'ışık'],
        partKey: 'sun',
      },
      {
        id: 2,
        answer: 'Karbondioksit',
        acceptedAnswers: ['karbondioksit', 'co2'],
        partKey: 'co2',
      },
      { id: 3, answer: 'Su', acceptedAnswers: ['su', 'h2o'], partKey: 'water' },
      { id: 4, answer: 'Oksijen', acceptedAnswers: ['oksijen', 'o2'], partKey: 'o2' },
      { id: 5, answer: 'Besin', acceptedAnswers: ['besin', 'glikoz'], partKey: 'food' },
    ],
    buildTask: {
      type: 'order',
      instruction: 'Besin zincirindeki enerji akışını sırala.',
      leftHint: 'enerji kaynağı',
      rightHint: 'son tüketici',
      correctOrder: ['Güneş', 'Buğday', 'Fare', 'Yılan', 'Kartal'],
      shuffledInitial: ['Yılan', 'Güneş', 'Fare', 'Kartal', 'Buğday'],
      notePrompt: 'Neden bu sırayı seçtin? Kısaca açıkla:',
    },
    trueFalse: [
      {
        id: 1,
        statement: 'Fotosentez kloroplastta gerçekleşir.',
        answer: 'D',
      },
      {
        id: 2,
        statement: 'Bitkiler yalnızca gündüz solunum yapar.',
        answer: 'Y',
      },
      { id: 3, statement: 'Fotosentezde oksijen üretilir.', answer: 'D' },
      {
        id: 4,
        statement: 'Enerji üst basamaklara çıkıldıkça artar.',
        answer: 'Y',
      },
      {
        id: 5,
        statement: 'Oksijensiz solunumda oksijen kullanılmaz.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'Bitkinin besin üretmesi',
      scrambledLetters: ['T', 'E', 'Z', 'O', 'S', 'N', 'T', 'F', 'O', 'E'],
      answer: 'FOTOSENTEZ',
    },
    flashcards: makeCards(8, [
      ['Üretici', 'Kendi besinini üreten canlıdır.'],
      ['Tüketici', 'Besinini hazır alan canlıdır.'],
      ['Ayrıştırıcı', 'Ölü atıkları parçalayan canlıdır.'],
      ['Fotosentez', 'Işık enerjisiyle besin üretilmesidir.'],
      ['Klorofil', 'Işığı soğuran yeşil pigmenttir.'],
      ['Oksijenli solunum', 'Besinin oksijenle parçalanıp enerji vermesidir.'],
      ['Fermantasyon', 'Oksijensiz enerji elde etme yollarındandır.'],
      ['Biyolojik birikim', 'Zararlı maddelerin üst basamaklarda artmasıdır.'],
    ]),
  },
  {
    id: 9,
    code: '09',
    title: 'Madde Döngüleri ve Çevre',
    subtitle: 'Doğada hiçbir şey boşa gitmez',
    accentHex: '#1d4ed8',
    pageRange: 's. 35–38',
    explorePoints: [
      {
        num: 1,
        title: 'Su döngüsü',
        body: 'Buharlaşma, yoğuşma ve yağışla sürer.',
      },
      {
        num: 2,
        title: 'Karbon ve azot',
        body: 'Canlılar, hava ve toprak arasında dolaşır.',
      },
      {
        num: 3,
        title: 'Küresel iklim değişikliği',
        body: 'Sera gazlarının artışı başlıca nedenidir.',
      },
      {
        num: 4,
        title: 'Sürdürülebilirlik',
        body: 'Kaynakları gelecek kuşakları düşünerek kullanmaktır.',
      },
    ],
    colorKey: [
      { label: 'Güneş', colorName: 'SARI', hex: '#facc15' },
      { label: 'Sular', colorName: 'MAVİ', hex: '#38bdf8' },
      { label: 'Dağ', colorName: 'KAHVERENGİ', hex: '#92400e' },
      { label: 'Bulut', colorName: 'GRİ', hex: '#94a3b8' },
    ],
    colorTargets: [
      { key: 'sun', label: 'Güneş', targetHex: '#facc15' },
      { key: 'water', label: 'Sular', targetHex: '#38bdf8' },
      { key: 'mountain', label: 'Dağ', targetHex: '#92400e' },
      { key: 'cloud', label: 'Bulut', targetHex: '#94a3b8' },
    ],
    colorLabels: [
      { id: 1, answer: 'Güneş', acceptedAnswers: ['gunes', 'güneş'], partKey: 'sun' },
      {
        id: 2,
        answer: 'Buharlaşma',
        acceptedAnswers: ['buharlasma', 'buharlaşma'],
        partKey: 'evaporation',
      },
      {
        id: 3,
        answer: 'Yoğuşma (bulut)',
        acceptedAnswers: ['yogusma', 'yoğuşma', 'bulut', 'yogusma (bulut)'],
        partKey: 'cloud',
      },
      { id: 4, answer: 'Yağış', acceptedAnswers: ['yagis', 'yağış', 'yagmur', 'yağmur'], partKey: 'rain' },
      {
        id: 5,
        answer: 'Yüzey suyu',
        acceptedAnswers: ['yuzey suyu', 'yüzey suyu', 'su', 'deniz', 'göl', 'gol'],
        partKey: 'water',
      },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her davranış çevreye yararlı mı, zararlı mı? Seç.',
      choices: ['Yararlı', 'Zararlı'],
      items: [
        { id: '1', prompt: 'Toplu taşıma kullanmak', answer: 'Yararlı' },
        { id: '2', prompt: 'Ormanları yok etmek', answer: 'Zararlı' },
        { id: '3', prompt: 'Güneş enerjisi kullanmak', answer: 'Yararlı' },
        { id: '4', prompt: 'Atık yağı lavaboya dökmek', answer: 'Zararlı' },
        { id: '5', prompt: 'Ağaç dikmek', answer: 'Yararlı' },
        { id: '6', prompt: 'Gereksiz ışık yakmak', answer: 'Zararlı' },
      ],
    },
    trueFalse: [
      {
        id: 1,
        statement: 'Su döngüsünün enerji kaynağı Güneş’tir.',
        answer: 'D',
      },
      {
        id: 2,
        statement: 'Havadaki azotu bitkiler doğrudan yaprakla alır.',
        answer: 'Y',
      },
      {
        id: 3,
        statement: 'Fosil yakıtlar sera gazı salımını artırır.',
        answer: 'D',
      },
      {
        id: 4,
        statement: 'Geri dönüşüm kaynak tasarrufu sağlar.',
        answer: 'D',
      },
      {
        id: 5,
        statement: 'Ozon tabakası asit yağmurlarını oluşturur.',
        answer: 'Y',
      },
    ],
    cipher: {
      hint: 'Suyun gaza dönüşmesi',
      scrambledLetters: ['R', 'Ş', 'H', 'L', 'A', 'U', 'A', 'B', 'A', 'M'],
      answer: 'BUHARLAŞMA',
    },
    flashcards: makeCards(9, [
      ['Su döngüsü', 'Suyun doğadaki sürekli dolaşımıdır.'],
      ['Karbon döngüsü', 'Karbonun canlı ve cansızlar arasında dolaşımıdır.'],
      ['Azot döngüsü', 'Azotun toprak, hava ve canlılar arasında dolaşımıdır.'],
      ['Sera etkisi', 'Bazı gazların ısıyı atmosferde tutmasıdır.'],
      ['Ozon tabakası', 'Güneş’in zararlı morötesi ışınlarını süzer.'],
      ['Ekolojik ayak izi', 'İnsanın doğa üzerindeki etkisinin ölçüsüdür.'],
      ['Geri dönüşüm', 'Atıkların yeniden ham maddeye dönüştürülmesidir.'],
      ['Sürdürülebilir kalkınma', 'Geleceğin ihtiyaçlarını da gözeten gelişmedir.'],
    ]),
  },
  {
    id: 10,
    code: '10',
    title: 'Elektrik Yükleri ve Enerjisi',
    subtitle: 'Barajdan evine',
    accentHex: '#991b1b',
    pageRange: 's. 39–42',
    explorePoints: [
      {
        num: 1,
        title: 'Elektriklenme',
        body: 'Sürtünme, dokunma ve etki ile gerçekleşir.',
      },
      {
        num: 2,
        title: 'Dönüşüm',
        body: 'Elektrik enerjisi ısı, ışık ve harekete dönüşür.',
      },
      {
        num: 3,
        title: 'Üretim',
        body: 'Santrallerde jeneratör, hareket enerjisini elektriğe çevirir.',
      },
      {
        num: 4,
        title: 'Tasarruf',
        body: 'Verimli araç kullan, gereksiz çalışanı kapat.',
      },
    ],
    colorKey: [
      { label: 'Su', colorName: 'MAVİ', hex: '#38bdf8' },
      { label: 'Baraj duvarı', colorName: 'GRİ', hex: '#94a3b8' },
      { label: 'Türbin', colorName: 'KIRMIZI', hex: '#ef4444' },
      { label: 'Jeneratör', colorName: 'YEŞİL', hex: '#22c55e' },
    ],
    colorTargets: [
      { key: 'water', label: 'Su', targetHex: '#38bdf8' },
      { key: 'dam', label: 'Baraj duvarı', targetHex: '#94a3b8' },
      { key: 'turbine', label: 'Türbin', targetHex: '#ef4444' },
      { key: 'generator', label: 'Jeneratör', targetHex: '#22c55e' },
    ],
    colorLabels: [
      {
        id: 1,
        answer: 'Baraj gölü',
        acceptedAnswers: ['baraj golu', 'baraj gölü', 'su'],
        partKey: 'water',
      },
      {
        id: 2,
        answer: 'Baraj duvarı',
        acceptedAnswers: ['baraj duvari', 'baraj duvarı', 'duvar'],
        partKey: 'dam',
      },
      { id: 3, answer: 'Türbin', acceptedAnswers: ['turbin', 'türbin'], partKey: 'turbine' },
      {
        id: 4,
        answer: 'Jeneratör',
        acceptedAnswers: ['jenerator', 'jeneratör'],
        partKey: 'generator',
      },
      {
        id: 5,
        answer: 'Elektrik iletim hattı',
        acceptedAnswers: ['elektrik iletim hatti', 'elektrik iletim hattı', 'iletim hatti', 'iletim hattı', 'kablo'],
        partKey: 'line',
      },
    ],
    buildTask: {
      type: 'match',
      instruction: 'Her araçtaki temel enerji dönüşümünü seç.',
      choices: [
        'Elektrik › ısı',
        'Elektrik › ışık',
        'Elektrik › hareket',
        'Hareket › elektrik',
        'Işık › elektrik',
      ],
      items: [
        { id: '1', prompt: 'Ütü', answer: 'Elektrik › ısı' },
        { id: '2', prompt: 'Ampul', answer: 'Elektrik › ışık' },
        { id: '3', prompt: 'Vantilatör', answer: 'Elektrik › hareket' },
        { id: '4', prompt: 'Elektrikli ocak', answer: 'Elektrik › ısı' },
        { id: '5', prompt: 'Jeneratör', answer: 'Hareket › elektrik' },
        { id: '6', prompt: 'Güneş pili', answer: 'Işık › elektrik' },
      ],
    },
    trueFalse: [
      { id: 1, statement: 'Aynı cins yükler birbirini iter.', answer: 'D' },
      { id: 2, statement: 'Sigorta devreyi aşırı akımdan korur.', answer: 'D' },
      {
        id: 3,
        statement: 'Güneş yenilenemez bir enerji kaynağıdır.',
        answer: 'Y',
      },
      {
        id: 4,
        statement: 'Jeneratör elektriği hareket enerjisine dönüştürür.',
        answer: 'Y',
      },
      {
        id: 5,
        statement: 'Elektroskop yük varlığını anlamaya yarar.',
        answer: 'D',
      },
    ],
    cipher: {
      hint: 'Santralde elektrik üreten araç',
      scrambledLetters: ['J', 'Ö', 'E', 'R', 'R', 'T', 'N', 'E', 'A'],
      answer: 'JENERATÖR',
    },
    flashcards: makeCards(10, [
      ['Elektroskop', 'Cismin yüklü olup olmadığını gösterir.'],
      ['Topraklama', 'Yüklü cismin toprağa bağlanarak nötrlenmesidir.'],
      ['Sigorta', 'Aşırı akımda devreyi keser.'],
      ['Jeneratör', 'Hareket enerjisini elektriğe dönüştürür.'],
      ['Elektrik motoru', 'Elektriği hareket enerjisine dönüştürür.'],
      ['Hidroelektrik santral', 'Suyun enerjisinden elektrik üretir.'],
      ['Rüzgâr santrali', 'Rüzgârın enerjisinden elektrik üretir.'],
      ['Kilovatsaat', 'Elektrik enerjisi tüketim birimidir.'],
    ]),
  },
];

export const ALL_SCIENCE_PATH_FLASHCARDS: FlashcardItem[] =
  SCIENCE_PATH_STOPS.flatMap((s) => s.flashcards);

export const COLOR_PALETTE_OPTIONS = [
  { name: 'Sarı', hex: '#facc15' },
  { name: 'Mavi', hex: '#3b82f6' },
  { name: 'Açık Mavi', hex: '#38bdf8' },
  { name: 'Kırmızı', hex: '#ef4444' },
  { name: 'Yeşil', hex: '#22c55e' },
  { name: 'Mor', hex: '#c084fc' },
  { name: 'Gri', hex: '#94a3b8' },
  { name: 'Kahverengi', hex: '#92400e' },
  { name: 'Turuncu', hex: '#fb923c' },
];

export function createEmptyStopState(stop: SciencePathStop): StopProgressState {
  return {
    exploreDone: false,
    colorDone: false,
    buildDone: false,
    challengeDone: false,
    paintedParts: {},
    labelInputs: {},
    matchAnswers: {},
    orderAnswers:
      stop.buildTask.type === 'order' ? [...stop.buildTask.shuffledInitial] : [],
    buildNote: '',
    tfAnswers: {},
    cipherUsedIndices: [],
    reflection: '',
  };
}

export function createInitialSciencePathProgress(): SciencePathProgress {
  const stops: Record<number, StopProgressState> = {};
  for (const stop of SCIENCE_PATH_STOPS) {
    stops[stop.id] = createEmptyStopState(stop);
  }
  return { stops, masteredCards: [] };
}

export function loadSciencePathProgress(): SciencePathProgress {
  const fallback = createInitialSciencePathProgress();
  try {
    const raw = localStorage.getItem(SCIENCE_PATH_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SciencePathProgress>;
    const mergedStops: Record<number, StopProgressState> = {};
    for (const stop of SCIENCE_PATH_STOPS) {
      const saved = parsed.stops?.[stop.id];
      const empty = createEmptyStopState(stop);
      mergedStops[stop.id] = saved
        ? {
            ...empty,
            ...saved,
            paintedParts: saved.paintedParts ?? {},
            labelInputs: saved.labelInputs ?? {},
            matchAnswers: saved.matchAnswers ?? {},
            orderAnswers:
              Array.isArray(saved.orderAnswers) && saved.orderAnswers.length > 0
                ? saved.orderAnswers
                : empty.orderAnswers,
            tfAnswers: saved.tfAnswers ?? {},
            cipherUsedIndices: Array.isArray(saved.cipherUsedIndices)
              ? saved.cipherUsedIndices
              : [],
          }
        : empty;
    }
    return {
      stops: mergedStops,
      masteredCards: Array.isArray(parsed.masteredCards)
        ? parsed.masteredCards
        : [],
    };
  } catch {
    return fallback;
  }
}

export function saveSciencePathProgress(progress: SciencePathProgress): void {
  try {
    localStorage.setItem(SCIENCE_PATH_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function getStopStarCount(state?: StopProgressState): number {
  if (!state) return 0;
  return (
    (state.exploreDone ? 1 : 0) +
    (state.colorDone ? 1 : 0) +
    (state.buildDone ? 1 : 0) +
    (state.challengeDone ? 1 : 0)
  );
}

export function getTotalStars(progress: SciencePathProgress): number {
  return SCIENCE_PATH_STOPS.reduce(
    (sum, s) => sum + getStopStarCount(progress.stops[s.id]),
    0
  );
}

export function getCompletedStopCount(progress: SciencePathProgress): number {
  return SCIENCE_PATH_STOPS.filter(
    (s) => getStopStarCount(progress.stops[s.id]) === 4
  ).length;
}

export function normalizeTurkish(text: string): string {
  return text
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?()]/g, (c) => (c === '(' || c === ')' ? c : ''))
    .trim();
}
