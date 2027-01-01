import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface WordRelationsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type SectionTab = 'es-yakin' | 'zit' | 'sestes' | 'diger' | 'alistirma' | 'test';

const SYNONYM_PAIRS: { word: string; synonym: string; example: string }[] = [
  { word: 'ak', synonym: 'beyaz', example: 'Ak saçlı dedem eski hikâyeleri anlattı.' },
  { word: 'kara', synonym: 'siyah', example: 'Kara bulutlar gökyüzünü kapladı.' },
  { word: 'yurt', synonym: 'vatan', example: 'Yurt sevgisi her yurttaşın ortak değeridir.' },
  { word: 'anı', synonym: 'hatıra', example: 'Çocukluk anıları zihninde yeniden canlandı.' },
  { word: 'olanak', synonym: 'imkân', example: 'Bu kütüphane öğrencilere geniş olanaklar sunar.' },
  { word: 'neden', synonym: 'sebep', example: 'Gecikmenin nedenini toplantıda açıkladı.' },
  { word: 'özgür', synonym: 'hür', example: 'Sanatçı düşüncelerini özgürce dile getirdi.' },
  { word: 'yalın', synonym: 'sade', example: 'Yazar yalın bir anlatımı tercih etmiş.' },
  { word: 'öykü', synonym: 'hikâye', example: 'Bu öykünün kahramanı küçük bir denizci.' },
  { word: 'kuşku', synonym: 'şüphe', example: 'Söylediklerinde en ufak bir kuşku yoktu.' },
  { word: 'uyarı', synonym: 'ikaz', example: 'Öğretmenin uyarısını dikkate aldı.' },
  { word: 'doğa', synonym: 'tabiat', example: 'Doğayı korumak hepimizin sorumluluğudur.' },
  { word: 'konut', synonym: 'ev / mesken', example: 'Yeni konutlar güneş enerjisi kullanıyor.' },
  { word: 'sözcük', synonym: 'kelime', example: 'Metindeki bilinmeyen sözcüklerin altını çizdi.' },
  { word: 'yanıt', synonym: 'cevap', example: 'Soruya kısa ve net bir yanıt verdi.' },
  { word: 'ırak', synonym: 'uzak', example: 'Köyümüz şehir merkezine oldukça ıraktı.' },
];

const CONTEXT_TRAPS: {
  word: string;
  candidate: string;
  validSentence: string;
  invalidSentence: string;
  explanation: string;
}[] = [
  {
    word: 'kara',
    candidate: 'siyah',
    validSentence: 'Kara çantasını sırasının yanına bıraktı.',
    invalidSentence: 'O kara günleri kimse kolay kolay unutamadı.',
    explanation:
      '“Kara” gerçek anlamda renk bildirdiğinde “siyah” ile değişir. Ancak “kara gün” (kötü, uğursuz gün) mecaz anlam taşıdığından “siyah gün” denmez.',
  },
  {
    word: 'baş',
    candidate: 'kafa',
    validSentence: 'Top gelince başını hızla eğdi.',
    invalidSentence: 'Ekinlerin başı rüzgârda ağır ağır sallandı.',
    explanation:
      '“Baş” vücut organı anlamındayken “kafa” sözcüğüyle yer değiştirir; ancak “işin başı”, “satır başı” gibi yan/mecaz anlamlarda değişmez.',
  },
  {
    word: 'ak',
    candidate: 'beyaz',
    validSentence: 'Ak gömleğini özenle ütüledi.',
    invalidSentence: 'Alnı ak olarak bu görevden ayrıldı.',
    explanation:
      '“Alnı ak” deyimi “lekesiz, dürüst” anlamında kalıplaşmıştır. Deyimlerde eş anlamlı sözcükler birbirinin yerine kullanılamaz.',
  },
];

const NEAR_SYNONYMS: { pair: string; nuance: string; sentences: [string, string] }[] = [
  {
    pair: 'basmak — çiğnemek',
    nuance: '“Basmak” anlık dokunmayı; “çiğnemek” ise tekrarlayıp ezmeyi anlatır.',
    sentences: ['Kapının eşiğine bastı.', 'Çimleri saatlerce çiğnediler.'],
  },
  {
    pair: 'küsmek — darılmak',
    nuance: '“Darılmak” hafif kırgınlığı, “küsmek” ise ilişkiyi/konuşmayı kesmeyi ifade eder.',
    sentences: ['Sözüne biraz darıldı ama hemen barıştı.', 'Aylar boyunca birbirleriyle küstüler.'],
  },
  {
    pair: 'yalan — yanlış',
    nuance: '“Yalan” bile bile gerçeği gizlemektir; “yanlış” ise kasıtsız hata olabilir.',
    sentences: ['Doğruyu bilip yalan söyledi.', 'İşlemi aceleyle yaptığı için yanlış buldu.'],
  },
  {
    pair: 'istemek — dilemek',
    nuance: '“İstemek” talep etmeyi; “dilemek” ise temenni ve arzuyu anlatır.',
    sentences: ['Kütüphaneden iki kitap istedi.', 'Tüm yarışmacılara başarılar diledi.'],
  },
  {
    pair: 'bakmak — görmek',
    nuance: '“Bakmak” gözü yöneltmektir; “görmek” algılama ve fark etme sonucudur.',
    sentences: ['Pencereden sokağa uzun uzun baktı.', 'Kalabalığın içinde eski arkadaşını gördü.'],
  },
];

const ANTONYM_PAIRS: {
  word: string;
  trueAntonym: string;
  negativeTrap: string;
  note: string;
}[] = [
  {
    word: 'gelmek',
    trueAntonym: 'gitmek',
    negativeTrap: 'gelmemek',
    note: '“-ma / -me” eki olumsuzluk bildirir; zıt anlam değil, eylemin gerçekleşmediğini gösterir.',
  },
  {
    word: 'acı',
    trueAntonym: 'tatlı',
    negativeTrap: 'acısız',
    note: '“-sız / -siz” yokluk ekidir. “Acısız” sözcüğü “acı”nın zıddı değildir.',
  },
  {
    word: 'taze',
    trueAntonym: 'bayat',
    negativeTrap: 'taze değil',
    note: 'Bir sözcüğün “değil” ile olumsuzlanması karşıt anlam oluşturmaz.',
  },
  {
    word: 'geniş',
    trueAntonym: 'dar',
    negativeTrap: 'geniş olmayan',
    note: 'Zıt anlamlılıkta birbirine karşıt iki ayrı kavram söz konusudur.',
  },
  {
    word: 'zengin',
    trueAntonym: 'fakir (yoksul)',
    negativeTrap: 'zenginsiz',
    note: 'Olumsuz veya yokluk bildiren türevler zıt anlamlı kabul edilmez.',
  },
  {
    word: 'derin',
    trueAntonym: 'sığ',
    negativeTrap: 'derinliksiz',
    note: 'Bir kavramın eksikliği değil, tersi olan yeni bir kavram aranmalıdır.',
  },
];

const POLYSEMY_ANTONYMS: {
  word: string;
  contextA: string;
  antonymA: string;
  contextB: string;
  antonymB: string;
}[] = [
  {
    word: 'açık',
    contextA: 'Pencere hâlâ açık kalmış.',
    antonymA: 'kapalı',
    contextB: 'Açık mavi gömlek giymiş.',
    antonymB: 'koyu',
  },
  {
    word: 'kuru',
    contextA: 'Kuru odunları şömineye taşıdık.',
    antonymA: 'yaş / ıslak',
    contextB: 'Pilav bugün biraz kuru olmuş.',
    antonymB: 'sulu',
  },
  {
    word: 'ince',
    contextA: 'İnce bir çizgiyle sınırı ayırdı.',
    antonymA: 'kalın',
    contextB: 'Çok ince ve nazik bir insandır.',
    antonymB: 'kaba',
  },
  {
    word: 'doğru',
    contextA: 'Bu çizgi cetvelle doğru çizilmiş.',
    antonymA: 'eğri',
    contextB: 'Soruya doğru yanıt verdi.',
    antonymB: 'yanlış',
  },
  {
    word: 'soğuk',
    contextA: 'Dışarısı bu sabah çok soğuktu.',
    antonymA: 'sıcak',
    contextB: 'Konuğa soğuk bir tavır takındı.',
    antonymB: 'sıcak / samimi',
  },
];

const HOMONYM_WORDS: {
  word: string;
  meanings: { label: string; sentence: string }[];
  note?: string;
}[] = [
  {
    word: 'yüz',
    meanings: [
      { label: 'Sayı', sentence: 'Sınavdan yüz puan alarak sınıf birincisi oldu.' },
      { label: 'Çehre', sentence: 'Soğuktan yüzü kıpkırmızı kesilmişti.' },
      { label: 'Eylem (yüzmek)', sentence: 'Yaz tatilinde her sabah denizde yüzdü.' },
      { label: 'Deri soymak', sentence: 'Kurbanın derisini dikkatlice yüzdüler.' },
    ],
  },
  {
    word: 'gül',
    meanings: [
      { label: 'Çiçek', sentence: 'Bahçedeki kırmızı gül mis gibi kokuyordu.' },
      { label: 'Eylem (gülmek)', sentence: 'Bu fıkraya sınıfça dakikalarca güldük.' },
    ],
  },
  {
    word: 'çay',
    meanings: [
      { label: 'İçecek', sentence: 'Kahvaltıda taze demlenmiş çay içtik.' },
      { label: 'Akarsu', sentence: 'Köyün ortasından berrak bir çay akıyordu.' },
    ],
  },
  {
    word: 'yaz',
    meanings: [
      { label: 'Mevsim', sentence: 'Bu yaz kamp yapmak için dağlara gideceğiz.' },
      { label: 'Eylem (yazmak)', sentence: 'Önemli notları defterine düzenli yaz.' },
    ],
  },
  {
    word: 'ben',
    meanings: [
      { label: 'Kişi zamiri', sentence: 'Bu projeyi ben tek başıma hazırladım.' },
      { label: 'Derideki leke', sentence: 'Sağ yanağında küçük bir ben vardı.' },
    ],
  },
  {
    word: 'kaz',
    meanings: [
      { label: 'Hayvan', sentence: 'Gölün kıyısında beyaz kazlar dolaşıyordu.' },
      { label: 'Eylem (kazmak)', sentence: 'Fidan dikmek için bahçeyi biraz kazdık.' },
    ],
  },
  {
    word: 'düş',
    meanings: [
      { label: 'Rüya', sentence: 'Gece çok güzel bir düş gördüm.' },
      { label: 'Eylem (düşmek)', sentence: 'Islak merdivenden az kalsın düşecekti.' },
    ],
  },
  {
    word: 'ek',
    meanings: [
      { label: 'Dil bilgisi / İlave', sentence: 'Bu sözcük iki farklı çekim eki almıştır.' },
      { label: 'Eylem (ekmek)', sentence: 'Çiftçiler tarlaya buğday ekti.' },
    ],
  },
  {
    word: 'al',
    meanings: [
      { label: 'Kırmızı renk', sentence: 'Gelin başına al bir yazma örtmüştü.' },
      { label: 'Eylem (almak)', sentence: 'Kitaplıktan sevdiğin romanı al.' },
    ],
  },
];

const CIRCUMFLEX_TRAPS: { pair: string; meanings: [string, string] }[] = [
  {
    pair: 'kar / kâr',
    meanings: ['kar: Kışın yağan beyaz yağış', 'kâr: Alışverişte elde edilen kazanç'],
  },
  {
    pair: 'hal / hâl',
    meanings: ['hal: Meyve-sebze satılan yer', 'hâl: Durum, vaziyet'],
  },
  {
    pair: 'adet / âdet',
    meanings: ['adet: Sayı, tane', 'âdet: Gelenek, görenek'],
  },
  {
    pair: 'yar / yâr',
    meanings: ['yar: Uçurum', 'yâr: Sevgili, dost'],
  },
  {
    pair: 'aşık / âşık',
    meanings: ['aşık: Eklem kemiği (oyun)', 'âşık: Gönül vermiş kimse / halk ozanı'],
  },
];

const GENERAL_SPECIFIC_CHAINS: { title: string; steps: string[]; note: string }[] = [
  {
    title: 'Bitki Zinciri',
    steps: ['Varlık', 'Canlı', 'Bitki', 'Çiçek', 'Papatya'],
    note: 'Soldan sağa gidildikçe kapsam daralır (genelden özele); sağdan sola gidildikçe kapsam genişler (özelden genele).',
  },
  {
    title: 'Hayvan Zinciri',
    steps: ['Varlık', 'Canlı', 'Hayvan', 'Kuş', 'Serçe'],
    note: '“Hayvan” sözcüğü “kuş”a göre daha genel; “serçe” sözcüğü ise “kuş”a göre daha özel anlamlıdır.',
  },
  {
    title: 'Yer Zinciri',
    steps: ['Dünya', 'Kıta', 'Ülke', 'İl', 'İlçe', 'Mahalle'],
    note: 'Her bir halka bir önceki kavramın alt kümesini oluşturur.',
  },
  {
    title: 'Eser Zinciri',
    steps: ['Sanat', 'Edebiyat', 'Yazı', 'Hikâye', 'Masal'],
    note: '“Edebiyat” genel, “masal” ise bu örnekteki en özel kavramdır.',
  },
];

const QUAL_QUANT_ITEMS: {
  word: string;
  qualitative: string;
  quantitative: string;
  explanation: string;
}[] = [
  {
    word: 'yakın',
    qualitative: 'Ayşe benim en yakın arkadaşımdır.',
    quantitative: 'Okul, evimize oldukça yakın.',
    explanation: 'Dostluk ölçülemez (nitel); mesafe metreyle ölçülebilir (nicel).',
  },
  {
    word: 'büyük',
    qualitative: 'Gelecek için büyük hayaller kuruyor.',
    quantitative: 'Toplantı büyük salonda yapılacak.',
    explanation: 'Hayallerin büyüklüğü ölçülemez (nitel); salonun alanı ölçülebilir (nicel).',
  },
  {
    word: 'ağır',
    qualitative: 'Ağır sözleriyle herkesi üzdü.',
    quantitative: 'Bu koli taşımak için çok ağır.',
    explanation: 'Sözün ağırlığı mecazdır ve ölçülemez (nitel); kolinin kütlesi tartılır (nicel).',
  },
  {
    word: 'küçük',
    qualitative: 'Küçük bir nezaket insanı mutlu eder.',
    quantitative: 'Kutuda üç küçük kalem kalmış.',
    explanation: 'Nezaketin boyutu ölçülemez (nitel); kalemin boyu ölçülebilir (nicel).',
  },
  {
    word: 'soğuk',
    qualitative: 'Misafirlere soğuk bir tavır gösterdi.',
    quantitative: 'Bardaktaki su buz gibi soğuktu.',
    explanation: 'Tavır ölçülemez (nitel); suyun sıcaklığı termometreyle ölçülür (nicel).',
  },
];

const ONOMATOPOEIA_CHECK = {
  real: [
    { word: 'şırıltı', source: 'akan suyun sesi' },
    { word: 'fısıltı', source: 'alçak sesle konuşma' },
    { word: 'tıkırtı', source: 'sert yüzeylerin vurma sesi' },
    { word: 'patlamak', source: '“pat” sesinden türeme' },
    { word: 'gıcırdamak', source: '“gıcır” sesinden türeme' },
    { word: 'miyavlamak', source: 'kedinin “miyav” sesi' },
  ],
  traps: [
    { word: 'parlamak', reason: 'Işıkla ilgilidir, ses taklidi değildir.' },
    { word: 'kişnemek', reason: 'Atın sesidir ancak doğrudan ses kökü değildir.' },
    { word: 'ötmek', reason: 'Kuşun sesidir ama duyulan sesin taklidi değildir.' },
    { word: 'kükremek', reason: 'Aslanın sesini karşılar; taklit ses kökü yoktur.' },
    { word: 'esmek', reason: 'Rüzgârın hareketidir; ses yansıması değildir.' },
    { word: 'ışıl ışıl', reason: 'Görmeyle ilgili bir ikilemedir; ses taklidi değildir.' },
  ],
};

interface ClassifyItem {
  id: number;
  prompt: string;
  answer: string;
  options: string[];
  explanation: string;
}

const CLASSIFY_ITEMS: ClassifyItem[] = [
  {
    id: 1,
    prompt: '“Bu soruyu çözmek için epey çaba / gayret gösterdi.”',
    answer: 'Eş Anlamlı',
    options: ['Eş Anlamlı', 'Yakın Anlamlı', 'Zıt Anlamlı', 'Eş Sesli'],
    explanation: '“Çaba” ve “gayret” aynı kavramı karşılar ve cümlede birbirinin yerine kullanılabilir.',
  },
  {
    id: 2,
    prompt: '“Yüz yıl önce kurulan bu köyde herkes yüzünü doğaya dönmüş.”',
    answer: 'Eş Sesli',
    options: ['Eş Anlamlı', 'Zıt Anlamlı', 'Eş Sesli', 'Genel–Özel'],
    explanation: 'Yazılışları ve okunuşları aynı olan “yüz” sözcüğü sayı ve çehre anlamlarında kullanılmıştır.',
  },
  {
    id: 3,
    prompt: '“Geceye inat odanın içinde sıcak bir huzur vardı.” (huzur)',
    answer: 'Soyut Anlam',
    options: ['Somut Anlam', 'Soyut Anlam', 'Nicel Anlam', 'Yansıma'],
    explanation: '“Huzur” beş duyu organımızdan herhangi biriyle algılanamayan bir kavramdır.',
  },
  {
    id: 4,
    prompt: '“Kütüphanedeki geniş masada dört öğrenci çalışıyordu.” (geniş)',
    answer: 'Nicel Anlam',
    options: ['Nitel Anlam', 'Nicel Anlam', 'Soyut Anlam', 'Yansıma'],
    explanation: 'Masanın genişliği metreyle ölçülebildiği için “nicel anlam” taşır.',
  },
  {
    id: 5,
    prompt: '“Kapının gıcırtısı sessiz koridorda yankılandı.” (gıcırtısı)',
    answer: 'Yansıma',
    options: ['Somut (Yansıma değil)', 'Yansıma', 'Soyut Anlam', 'Eş Sesli'],
    explanation: '“Gıcır” doğadaki/çevredeki bir sesin taklididir; bu yüzden yansıma sözcüktür.',
  },
  {
    id: 6,
    prompt: '“Karanlıkta sakince oturmaktansa aydınlık bir gelecek için çalıştı.” (karanlık / aydınlık)',
    answer: 'Zıt Anlamlı',
    options: ['Eş Anlamlı', 'Yakın Anlamlı', 'Zıt Anlamlı', 'Genel–Özel'],
    explanation: '“Karanlık” ve “aydınlık” birbirinin tam karşıtı iki kavramdır.',
  },
  {
    id: 7,
    prompt: '“Büyük başarılar küçük adımlarla başlar.” (büyük)',
    answer: 'Nitel Anlam',
    options: ['Nitel Anlam', 'Nicel Anlam', 'Yansıma', 'Eş Sesli'],
    explanation: 'Başarının büyüklüğü sayısal olarak ölçülemez; durum/özellik bildirir.',
  },
  {
    id: 8,
    prompt: '“Okulda önce tüm öğrencileri, sonra sekizinci sınıfları topladılar.” (öğrenciler → 8. sınıflar)',
    answer: 'Genel–Özel',
    options: ['Eş Anlamlı', 'Yakın Anlamlı', 'Genel–Özel', 'Zıt Anlamlı'],
    explanation: '“Öğrenciler” daha geniş bir kümeyi, “8. sınıflar” onun daha dar bir bölümünü ifade eder.',
  },
  {
    id: 9,
    prompt: '“Ona küsmemişti ama söylediklerine biraz darılmıştı.” (küsmek / darılmak)',
    answer: 'Yakın Anlamlı',
    options: ['Eş Anlamlı', 'Yakın Anlamlı', 'Zıt Anlamlı', 'Eş Sesli'],
    explanation: 'Darılmak kırgınlığı, küsmek ise konuşmayı kesmeyi anlatır; aralarında ince anlam farkı vardır.',
  },
  {
    id: 10,
    prompt: '“Gece boyunca yıldızlar pırıl pırıl parladı.” (parladı)',
    answer: 'Yansıma Değil',
    options: ['Yansıma', 'Yansıma Değil', 'Zıt Anlamlı', 'Nicel Anlam'],
    explanation: 'Parlamak ışıkla ilgilidir; ses taklidi olmadığından yansıma sözcük değildir.',
  },
];

interface MiniQuestion {
  id: number;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const MINI_TEST: MiniQuestion[] = [
  {
    id: 1,
    stem: 'Aşağıdaki cümlelerin hangisinde birbirinin zıt (karşıt) anlamlısı olan sözcükler bir arada kullanılmıştır?',
    options: [
      'Gelen misafirler içeride otururken gelmeyenleri de telefonla aradık.',
      'Hayatın acı günlerini sabırla atlatınca tatlı günler de elbet gelir.',
      'Taze ekmek kalmadığı için bayatlamayan simitlerden aldık.',
      'Çocuklar korku ve endişe içinde birbirlerine sıkıca sarıldılar.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde “acı” ve “tatlı” sözcükleri gerçek anlamı dışındaki mecaz kullanımda da olsa birbirine karşıt anlamlıdır. A’da “gelen–gelmeyen” olumsuzluk, C’de “bayatlamayan” olumsuzluk tuzağıdır; D’de ise yakın anlamlı sözcükler vardır.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki sözcük çiftlerinden hangisi eş sesli (sesteş) değildir?',
    options: ['gül (çiçek) — gül (gülmek)', 'çay (içecek) — çay (akarsu)', 'kar (yağış) — kâr (kazanç)', 'yaz (mevsim) — yaz (yazmak)'],
    correctIndex: 2,
    explanation:
      '“Kar” ve “kâr” sözcüklerinin söylenişleri ve yazım işaretleri farklıdır (düzeltme işareti vardır). Bu yüzden sesteş kabul edilmezler.',
  },
  {
    id: 3,
    stem: 'Aşağıdaki cümlelerin hangisinde “kara” sözcüğü yerine “siyah” sözcüğü getirildiğinde cümlenin anlamı bozulur?',
    options: [
      'Kara paltosunu askıya asıp salona geçti.',
      'Gökyüzünü bir anda kara bulutlar kapladı.',
      'O kara günlerde en büyük desteği komşularından gördü.',
      'Masadaki kara kalemi bana uzatır mısın?',
    ],
    correctIndex: 2,
    explanation:
      '“Kara günler” ifadesi mecaz anlamda “kötü, sıkıntılı günler” demektir; yerine “siyah” getirildiğinde anlam bozulur.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki cümlelerin hangisinde altı çizili bölüm (tırnak içindeki sözcük) nicel anlamlıdır?',
    options: [
      'Arkadaşına çok “soğuk” bir karşılama yaptı.',
      'Dedesinin “ağır” öğütlerini hep aklında tuttu.',
      'Bu “geniş” koridorda öğrenciler rahatça yürüyebiliyor.',
      'Bize “küçük” bir sürpriz hazırladığını söyledi.',
    ],
    correctIndex: 2,
    explanation:
      'Koridorun genişliği metre ile ölçülebildiği için “geniş” nicel anlamlıdır. Diğer seçeneklerdeki sözcükler ölçülemeyen durum/nitelik bildirmektedir.',
  },
  {
    id: 5,
    stem: 'Aşağıdaki cümlelerin hangisinde yansıma bir sözcük kullanılmıştır?',
    options: [
      'Sabah erkenden kuşlar bahçedeki ağaçlarda ötüşüyordu.',
      'Dere boyunca ilerlerken suyun şırıltısı içimizi rahatlattı.',
      'Rüzgâr serin serin eserek yaprakları savuruyordu.',
      'Güneş doğunca deniz yüzeyi gümüş gibi parladı.',
    ],
    correctIndex: 1,
    explanation:
      '“Şırıltı” sözcüğü suyun çıkardığı “şır” sesinin taklidinden türemiştir. “Ötmek, esmek, parlamak” yansıma değildir.',
  },
  {
    id: 6,
    stem: '“Çiçek — Papatya — Canlı — Bitki — Varlık” sözcüklerinin genelden özele sıralanışı hangisinde doğru verilmiştir?',
    options: [
      'Varlık → Bitki → Canlı → Çiçek → Papatya',
      'Varlık → Canlı → Bitki → Çiçek → Papatya',
      'Papatya → Çiçek → Bitki → Canlı → Varlık',
      'Canlı → Varlık → Bitki → Papatya → Çiçek',
    ],
    correctIndex: 1,
    explanation:
      'En geniş kavram “Varlık”tır; onu “Canlı → Bitki → Çiçek → Papatya” sırası izler. C seçeneği özelden genele sıralanmıştır.',
  },
  {
    id: 7,
    stem: 'Aşağıdaki cümlelerin hangisinde soyut anlamlı bir sözcük YOKTUR?',
    options: [
      'Bu resimde derin bir özlem ve sessiz bir hüzün hissediliyor.',
      'Cesareti sayesinde zorlu yarışmayı başarıyla tamamladı.',
      'Balkondaki ıslak çamaşırları toplayıp sepete yerleştirdi.',
      'İyi bir dostluk yıllar geçse de değerini yitirmez.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğindeki “balkon, ıslak, çamaşır, sepet” sözcüklerinin tamamı duyularla algılanabilen somut sözcüklerdir. Diğer seçeneklerde “özlem, hüzün, cesaret, dostluk” soyuttur.',
  },
  {
    id: 8,
    stem: '“Eski” sözcüğünün zıt anlamlısı aşağıdaki cümlelerin hangisinde “bayat” değil “yeni”dir?',
    options: [
      'Eski ekmekleri çöpe atmayıp kuşlara verdik.',
      'Eski çantasını dolaba kaldırıp okul için yeni bir çanta aldı.',
      'Bu eski sütten artık yoğurt yapılmaz.',
      'Fırındaki en eski poğaça bu rafta kalmış.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde “eski” sözcüğü “kullanılmış, yıpranmış” anlamındadır; karşıtı “yeni”dir. Diğer cümlelerde yiyecek için kullanıldığından karşıtı “taze”dir.',
  },
  {
    id: 9,
    stem: 'Aşağıdaki cümlelerin hangisinde “yakın anlamlı” sözcükler bir arada kullanılmıştır?',
    options: [
      'Sınavda tüm soruları doğru yanıtladı, tek bir yanlış bile yapmadı.',
      'Yıllardır dost oldukları hâlde bazen küçük konulara küser, darılırlardı.',
      'Sabah eve uğrayıp akşam tekrar yola çıktı.',
      'Bu anısını, yani çocukluk hatırasını defalarca anlattı.',
    ],
    correctIndex: 1,
    explanation:
      '“Küsmek” ve “darılmak” tam aynı anlama gelmeyen ama anlamca birbirine çok yakın iki sözcüktür. A zıt, C zıt (sabah/akşam), D eş anlamlı (anı/hatıra) içerir.',
  },
  {
    id: 10,
    stem: 'Aşağıdakilerin hangisinde altı çizili sözcükler arasında sesteşlik ilişkisi YOKTUR? (Tırnak içine alınmıştır.)',
    options: [
      'Bu “bağ”daki üzümler çok tatlı. / Ayakkabısının “bağ”ı çözülmüş.',
      '“Dal”da minik bir serçe vardı. / Hızla soğuk suya “dal”dı.',
      '“Ağ”ı denize savurdular. / İpler “ağ” gibi örülmüştü.',
      '“Ben” yarın kütüphaneye gideceğim. / Çenesinde küçük bir “ben” var.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğindeki ikinci “ağ”, ilk “ağ” sözcüğünün benzetme yoluyla kazandığı anlamıdır (aynı kökten çok anlamlılık). Diğer seçeneklerde tamamen farklı anlamlı sesteş sözcükler vardır.',
  },
];

const TABS: { id: SectionTab; label: string }[] = [
  { id: 'es-yakin', label: 'Eş & Yakın Anlam' },
  { id: 'zit', label: 'Zıt Anlam & Tuzaklar' },
  { id: 'sestes', label: 'Eş Sesli (Sesteş)' },
  { id: 'diger', label: 'Genel–Özel · Nitel–Nicel · Yansıma' },
  { id: 'alistirma', label: 'Sınıflandırma' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function WordRelationsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: WordRelationsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-1');

  const [activeTab, setActiveTab] = useState<SectionTab>('es-yakin');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHomonym, setSelectedHomonym] = useState(HOMONYM_WORDS[0].word);
  const [selectedQualWord, setSelectedQualWord] = useState(QUAL_QUANT_ITEMS[0].word);

  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [showTestSummary, setShowTestSummary] = useState(false);

  const filteredSynonyms = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return SYNONYM_PAIRS;
    return SYNONYM_PAIRS.filter(
      (item) =>
        item.word.toLocaleLowerCase('tr-TR').includes(q) ||
        item.synonym.toLocaleLowerCase('tr-TR').includes(q) ||
        item.example.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [searchQuery]);

  const currentHomonym =
    HOMONYM_WORDS.find((w) => w.word === selectedHomonym) ?? HOMONYM_WORDS[0];

  const currentQual =
    QUAL_QUANT_ITEMS.find((w) => w.word === selectedQualWord) ?? QUAL_QUANT_ITEMS[0];

  const classifyScore = useMemo(
    () =>
      CLASSIFY_ITEMS.reduce(
        (acc, item) => acc + (classifyAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [classifyAnswers]
  );

  const testScore = useMemo(
    () =>
      MINI_TEST.reduce(
        (acc, q) => acc + (testAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [testAnswers]
  );

  const testAnsweredCount = Object.keys(testAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb / Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-1' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 1. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'word-meaning' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Sözcükte Anlam Sayfası
          </button>

          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-1')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '1. Ünite Tamamlandı' : '1. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 1. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Sözcükler Arası Anlam İlişkileri
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Eş anlamlı, yakın anlamlı, zıt anlamlı ve eş sesli sözcüklerin yanı sıra
          genel–özel, somut–soyut, nitel–nicel anlam ve yansıma sözcükleri bağlam
          örnekleriyle karşılaştır; LGS tuzaklarını etkileşimli alıştırmalarla pekiştir.
        </p>

        {/* Quick Highlights */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: 'Eş / Yakın Anlam', sub: 'Bağlam & deyim tuzakları' },
            { title: 'Zıt Anlam', sub: '“-ma/-me” ve “-sız” uyarısı' },
            { title: 'Eş Sesli (Sesteş)', sub: 'Düzeltme işareti (â/î)' },
            { title: 'Anlam Türleri', sub: 'Genel–özel, nitel–nicel' },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Konu bölümleri"
        className="mt-6 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === tab.id
                ? 'bg-[#0F2D59] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="mt-6 space-y-6">
        {activeTab === 'es-yakin' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                    Eş Anlamlı (Anlamdaş) Sözcükler
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Yazılışları ve okunuşları farklı, anlamları aynı olan sözcüklerdir.
                    Aynı cümlede birbirinin yerine kullanıldıklarında anlam değişmez (mecaz ve
                    deyimler hariç).
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Sözcük ara (ör. anı, yurt)..."
                    className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {filteredSynonyms.map((pair) => (
                  <div
                    key={pair.word}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                      {pair.word} <span className="font-normal text-slate-400">=</span>{' '}
                      <span className="text-blue-700 dark:text-blue-400">{pair.synonym}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {pair.example}
                    </p>
                  </div>
                ))}
                {filteredSynonyms.length === 0 && (
                  <p className="col-span-full rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    “{searchQuery}” ile eşleşen eş anlamlı sözcük bulunamadı.
                  </p>
                )}
              </div>
            </section>

            {/* Bağlam Tuzağı */}
            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  LGS Uyarısı: Bağlam Tuzağı (Her Zaman Değişmez!)
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {CONTEXT_TRAPS.map((trap) => (
                  <div
                    key={trap.word}
                    className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900"
                  >
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                      “{trap.word}” ↔ “{trap.candidate}”
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-xs text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{trap.validSentence}</span>
                    </p>
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-800 dark:text-rose-300">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{trap.invalidSentence}</span>
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {trap.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Yakın Anlamlı */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Yakın Anlamlı Sözcükler
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Yazılışları ve okunuşları farklı olan, tam anlamdaş olmamakla birlikte
                anlamca birbirini çağrıştıran sözcüklerdir.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {NEAR_SYNONYMS.map((item) => (
                  <div
                    key={item.pair}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{item.pair}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.nuance}
                    </p>
                    <div className="mt-2.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      <p>• {item.sentences[0]}</p>
                      <p>• {item.sentences[1]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'zit' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Zıt (Karşıt) Anlam ve Olumsuzluk Tuzağı
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Anlamca birbirinin tamamen tersi olan sözcüklerdir. Bir sözcüğün olumsuz
                biçimi (<strong>-ma/-me, -sız/-siz, değil</strong>) onun zıt anlamlısı{' '}
                <strong>değildir</strong>.
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-4 py-3">Sözcük</th>
                      <th className="px-4 py-3 text-emerald-800 dark:text-emerald-300">Doğru Zıt Anlam</th>
                      <th className="px-4 py-3 text-rose-800 dark:text-rose-300">Olumsuzluk Tuzağı (Yanlış)</th>
                      <th className="px-4 py-3">Açıklama</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {ANTONYM_PAIRS.map((row) => (
                      <tr key={row.word} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-[#0F2D59] dark:text-amber-400">{row.word}</td>
                        <td className="px-4 py-3 font-semibold text-emerald-700 dark:text-emerald-400">
                          {row.trueAntonym}
                        </td>
                        <td className="px-4 py-3 text-rose-700 line-through dark:text-rose-400">
                          {row.negativeTrap}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                Cümleye Göre Değişen Zıt Anlamlar
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Çok anlamlı sözcüklerin zıt anlamlısı, cümledeki anlamına göre değişebilir.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {POLYSEMY_ANTONYMS.map((item) => (
                  <div
                    key={item.word}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">“{item.word}”</p>
                    <div className="mt-2.5 space-y-2 text-xs">
                      <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                        <p className="text-slate-700 dark:text-slate-300">{item.contextA}</p>
                        <p className="mt-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          Zıddı: {item.antonymA}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                        <p className="text-slate-700 dark:text-slate-300">{item.contextB}</p>
                        <p className="mt-1 font-semibold text-blue-700 dark:text-blue-400">
                          Zıddı: {item.antonymB}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'sestes' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Eş Sesli (Sesteş) Sözcük İnceleyici
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Yazılışları ve okunuşları aynı, anlamları tamamen farklı sözcüklerdir. Bir
                sözcük seçerek farklı cümlelerdeki anlamlarını karşılaştır.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {HOMONYM_WORDS.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => setSelectedHomonym(item.word)}
                    className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                      selectedHomonym === item.word
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.word}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentHomonym.meanings.map((m, idx) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-800/70"
                  >
                    <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                      {idx + 1}. Anlam · {m.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                      {m.sentence}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                Dikkat: Sesteş Olmayanlar! (Düzeltme İşareti & Çok Anlamlılık)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                Üzerinde düzeltme işareti (<strong>â, î, û</strong>) bulunan sözcükler ile
                işaretsiz biçimleri söylenişçe farklı olduğu için <strong>sesteş değildir</strong>.
                Aynı kökten mecaz/yan anlam kazanan kullanımlar da sesteşlik değil{' '}
                <strong>çok anlamlılık</strong> sayılır.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {CIRCUMFLEX_TRAPS.map((item) => (
                  <div
                    key={item.pair}
                    className="rounded-xl border border-amber-200 bg-white p-3.5 dark:border-amber-800/70 dark:bg-slate-900"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{item.pair}</p>
                    <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">• {item.meanings[0]}</p>
                    <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">• {item.meanings[1]}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'diger' && (
          <>
            {/* Genel - Özel */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Genel – Özel Anlam İlişkisi
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Birden çok varlığı içine alan sözcük <strong>genel</strong>, tek bir türü
                veya varlığı karşılayan sözcük <strong>özel</strong> anlamlıdır.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {GENERAL_SPECIFIC_CHAINS.map((chain) => (
                  <div
                    key={chain.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{chain.title}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      {chain.steps.map((step, idx) => (
                        <div key={step} className="inline-flex items-center gap-1.5">
                          <span
                            className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                              idx === 0
                                ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                                : idx === chain.steps.length - 1
                                  ? 'border-blue-300 bg-blue-100 text-blue-900 dark:text-blue-200'
                                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                            }`}
                          >
                            {step}
                          </span>
                          {idx < chain.steps.length - 1 && (
                            <ArrowRight
                              className="h-3.5 w-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {chain.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Nitel - Nicel */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Nitel ve Nicel Anlam Karşılaştırıcı
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Ölçülebilen, sayılabilen özellikler <strong>nicel</strong>; ölçülemeyen
                nitelik/durumlar <strong>nitel</strong> anlam taşır. Bir sözcüğe tıkla:
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {QUAL_QUANT_ITEMS.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => setSelectedQualWord(item.word)}
                    className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                      selectedQualWord === item.word
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.word}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-4">
                  <p className="text-xs font-bold text-purple-800">
                    Nitel Anlam (Ölçülemez)
                  </p>
                  <p className="mt-1.5 text-sm text-slate-900 dark:text-slate-100">{currentQual.qualitative}</p>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 dark:border-teal-800/70">
                  <p className="text-xs font-bold text-teal-800 dark:text-teal-300">
                    Nicel Anlam (Ölçülebilir)
                  </p>
                  <p className="mt-1.5 text-sm text-slate-900 dark:text-slate-100">{currentQual.quantitative}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">{currentQual.explanation}</p>
            </section>

            {/* Somut - Soyut */}
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Somut Anlam
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Beş duyu organımızdan (görme, işitme, koklama, tatma, dokunma) en az
                  biriyle algılanabilen kavramlardır.
                </p>
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                  rüzgâr, ses, ışık, duman, koku, sıcaklık, masa, soğuk
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  İpucu: “Rüzgâr, ses, ışık” gözle görünmese de işitme veya dokunma/görme ile
                  algılandığı için <strong>somuttur</strong>.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Soyut Anlam
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Beş duyu organımızla algılanamayan; zihnimizde ve duygularımızda var olan
                  kavramlardır.
                </p>
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                  sevgi, cesaret, umut, özlem, rüya, zekâ, öfke, vicdan
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  İpucu: “Rüya” ve “hayal” duyularla algılanamadığı için <strong>soyuttur</strong>.
                </p>
              </div>
            </section>

            {/* Yansıma Sözcükler */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Yansıma Sözcükler
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Doğadaki ve çevremizdeki seslerin taklit edilmesiyle oluşan sözcüklerdir.
                Mutlaka <strong>işitme</strong> duyusuna dayanır.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-800/70">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Yansıma Olanlar
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {ONOMATOPOEIA_CHECK.real.map((item) => (
                      <li key={item.word} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>
                          <strong>{item.word}</strong> —{' '}
                          <span className="text-xs text-slate-600 dark:text-slate-400">{item.source}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-800/70">
                  <p className="text-xs font-bold text-rose-800 dark:text-rose-300">
                    Yansıma Olmayanlar (Sık Karıştırılanlar)
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {ONOMATOPOEIA_CHECK.traps.map((item) => (
                      <li key={item.word} className="flex items-start gap-2">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        <span>
                          <strong>{item.word}</strong> —{' '}
                          <span className="text-xs text-slate-600 dark:text-slate-400">{item.reason}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'alistirma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Etkileşimli Sınıflandırma Alıştırması
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her cümledeki anlam ilişkisini seç ve açıklamayı anında gör.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {classifyScore} / {CLASSIFY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setClassifyAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {CLASSIFY_ITEMS.map((item) => {
                const picked = classifyAnswers[item.id];
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800"
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="mr-1.5 font-bold text-[#0F2D59] dark:text-amber-400">{item.id}.</span>
                      {item.prompt}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.options.map((option) => {
                        let style =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40';
                        if (picked) {
                          if (option === item.answer) {
                            style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                          } else if (option === picked) {
                            style = 'border-rose-400 bg-rose-50 text-rose-900';
                          } else {
                            style = 'border-slate-200 bg-slate-100 text-slate-400';
                          }
                        }
                        return (
                          <button
                            key={option}
                            type="button"
                            disabled={Boolean(picked)}
                            onClick={() =>
                              setClassifyAnswers((prev) => ({
                                ...prev,
                                [item.id]: option,
                              }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${style}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p
                        className={`mt-3 text-xs leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        <strong>{isCorrect ? 'Doğru! ' : `Doğru cevap: ${item.answer}. `}</strong>
                        {item.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'test' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çözümlü LGS Tarzı Mini Test
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Sözcükler arası anlam ilişkilerinden 10 soru çöz, anında çözüm açıklamalarını gör.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Cevaplanan: {testAnsweredCount} / {MINI_TEST.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTestAnswers({});
                    setShowTestSummary(false);
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Yeniden Çöz
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {MINI_TEST.map((q) => {
                const pickedIdx = testAnswers[q.id];
                const answered = pickedIdx !== undefined;
                const isCorrect = pickedIdx === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800"
                  >
                    <p className="text-sm leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                      {q.id}. {q.stem}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx];
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (idx === q.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (idx === pickedIdx) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={letter}
                            type="button"
                            disabled={answered}
                            onClick={() => {
                              setTestAnswers((prev) => ({ ...prev, [q.id]: idx }));
                            }}
                            className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed font-medium transition-colors sm:text-sm ${cls}`}
                          >
                            <span className="font-bold">{letter})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200'
                        }`}
                      >
                        <strong>
                          {isCorrect
                            ? 'Harika, doğru! '
                            : `Yanlış. Doğru yanıt: ${['A', 'B', 'C', 'D'][q.correctIndex]}. `}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {testAnsweredCount === MINI_TEST.length && (
              <div className="mt-6 rounded-xl border border-[#0F2D59]/20 bg-blue-50/70 p-5 text-center">
                <p className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Mini Test Sonucu: {testScore} / {MINI_TEST.length} Doğru
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {testScore >= 9
                    ? 'Sözcükler arası anlam ilişkilerine tam olarak hâkimsin!'
                    : testScore >= 6
                      ? 'Güzel bir sonuç! Yanlış yaptığın soruların açıklamalarına tekrar göz atabilirsin.'
                      : 'Konu sekmelerindeki tuzak uyarılarını inceleyip testi yeniden çözebilirsin.'}
                </p>
                {!showTestSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowTestSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-1');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '1. Üniteyi Tamamlandı İşaretle'}
                  </button>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
