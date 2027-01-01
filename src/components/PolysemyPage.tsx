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

interface PolysemyPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type PolysemyTab = 'kesfet' | 'karsilastir' | 'kalip' | 'eslestir' | 'tuzaklar' | 'test';
type MeaningKind = 'Temel Anlam' | 'Yan Anlam' | 'Mecaz Anlam' | 'Terim Anlam';

interface WordMeaningEntry {
  word: string;
  wordClass: string;
  usages: {
    definition: string;
    sentence: string;
    kind: MeaningKind;
  }[];
}

const POLYSEMY_WORDS: WordMeaningEntry[] = [
  {
    word: 'kırmak',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'Sert bir cismi parçalara ayırmak',
        sentence: 'Koşarken elindeki cam bardağı yere düşürüp kırdı.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'İncitmek, gücendirmek, üzmek',
        sentence: 'Düşünmeden söylediği sözlerle yakın arkadaşını kırdı.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Fiyatı veya hızı indirmek, düşürmek',
        sentence: 'Esnaf düzenli müşterileri için fiyatta biraz kırdı.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Bir ışının ortam değiştirirken yönünü değiştirmesi',
        sentence: 'Cam prizma güneş ışığını kırarak renklere ayırdı.',
        kind: 'Terim Anlam',
      },
      {
        definition: 'Kurallara uymamak, bozmak',
        sentence: 'Takımın en eski rekorunu final maçında kırdı.',
        kind: 'Mecaz Anlam',
      },
    ],
  },
  {
    word: 'açmak',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'Kapalı bir şeyi açık duruma getirmek',
        sentence: 'Hava sıcak olduğu için sınıfın penceresini açtı.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Güzelleştirmek, yakışmak, ferahlık vermek',
        sentence: 'Açık mavi gömlek yüzünün rengini gerçekten açtı.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Çiçeklerin tomurcuklarının açılması',
        sentence: 'Nisan gelince bahçedeki papatyalar birer birer açtı.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Çözmek, açıklığa kavuşturmak',
        sentence: 'Öğretmen zor görünen konuyu örneklerle güzelce açtı.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Çalıştırmak, başlatmak',
        sentence: 'Akşam haberlerini izlemek için televizyonu açtı.',
        kind: 'Yan Anlam',
      },
    ],
  },
  {
    word: 'düşmek',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'Yer çekimi etkisiyle yukarıdan aşağıya inmek',
        sentence: 'Rüzgâr esince sarı yapraklar kaldırıma düştü.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Değeri, seviyesi veya sıcaklığı azalmak',
        sentence: 'Gece yarısına doğru hava sıcaklığı sıfırın altına düştü.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Birinin payına kalmak, isabet etmek',
        sentence: 'Bu proje görevinde grafik hazırlamak bana düştü.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Yakışmak, uygun olmak',
        sentence: 'Bu ağır sorumluluk en çok deneyimli kaptana düşer.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Bir yere doğru yönelmek, gitmek',
        sentence: 'Sabah erkenden çantalarını alıp yola düştüler.',
        kind: 'Mecaz Anlam',
      },
    ],
  },
  {
    word: 'tutmak',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'Elde bulundurmak, kavramak',
        sentence: 'Küçük çocuk annesinin elini sıkıca tuttu.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Beğenmek, hoşlanmak, benimsemek',
        sentence: 'Bu yeni hikâye kitabını okurların çoğu tuttu.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Kira veya ücret karşılığı elde etmek',
        sentence: 'Okula yakın olduğu için bu daireyi tuttular.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Yerine getirmek, sadık kalmak',
        sentence: 'Verdiği sözü ne olursa olsun mutlaka tutar.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Etkisi altına almak, rahatsız etmek',
        sentence: 'Virajlı yollarda otobüs beni hep tutar.',
        kind: 'Yan Anlam',
      },
    ],
  },
  {
    word: 'çıkmak',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'İçeriden dışarıya doğru gitmek',
        sentence: 'Zil çalınca öğrenciler sırayla sınıftan çıktı.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Yayımlanmak, basılmak',
        sentence: 'Yazarın yeni deneme kitabı bu hafta çıktı.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Tırmanmak, yükselmek',
        sentence: 'Beşinci kata asansör bozuk olduğu için merdivenle çıktı.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Sonuç olarak elde edilmek, anlaşılmak',
        sentence: 'Denemede matematikten yalnızca iki yanlış çıktı.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Bütçeyi veya gücü aşmamak, yetmek',
        sentence: 'Biriktirdiğimiz parayla bütün okul ihtiyaçları çıktı.',
        kind: 'Mecaz Anlam',
      },
    ],
  },
  {
    word: 'çekmek',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'Bir şeyi kuvvet uygulayarak kendine doğru getirmek',
        sentence: 'Halatı iki ucundan sıkıca çekip gerdiler.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Katlanmak, tahammül etmek, yaşamak',
        sentence: 'Ailesi yeni şehre taşınınca ilk yıl çok zorluk çekti.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Tartıda belirli bir ağırlık göstermek',
        sentence: 'Pazardan aldığımız karpuz tam altı kilo çekti.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Kamera ile görüntü kaydetmek',
        sentence: 'Boğaz manzarasında sınıfça hatıra fotoğrafı çektik.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'İlgisini toplamak, yöneltmek',
        sentence: 'Sergideki renkli tablolar herkesin dikkatini çekti.',
        kind: 'Mecaz Anlam',
      },
    ],
  },
  {
    word: 'geçmek',
    wordClass: 'Fiil',
    usages: [
      {
        definition: 'Bir yerden başka bir yere doğru gitmek',
        sentence: 'Işık yeşil yanınca yaya geçidinden karşıya geçti.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Zamanın ilerlemesi, tükenmesi',
        sentence: 'Sınav süresi göz açıp kapayıncaya kadar geçti.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Sona ermek, dinmek, iyileşmek',
        sentence: 'Dinlenip su içince baş ağrısı tamamen geçti.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Bir yarışta veya sıralamada öne geçmek, aşmak',
        sentence: 'Son turdaki hızıyla bütün rakiplerini geçti.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'İçinde yer almak, sözü edilmek',
        sentence: 'Bu kelime destanın üçüncü bölümünde de geçiyor.',
        kind: 'Terim Anlam',
      },
    ],
  },
  {
    word: 'göz',
    wordClass: 'İsim',
    usages: [
      {
        definition: 'Görme organı',
        sentence: 'Toz kaçınca gözlerini uzun süre ovuşturdu.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Mobilya, dolap veya çekmece bölmesi',
        sentence: 'Kalemliğini masanın üst gözüne koydu.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Görüş açısı, bakış, anlayış',
        sentence: 'Soruna bir de karşı tarafın gözüyle bakmalısın.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Kötü bakış, nazar',
        sentence: 'Büyükanne bahçedeki güzel güllere göz değmesin dedi.',
        kind: 'Mecaz Anlam',
      },
    ],
  },
  {
    word: 'baş',
    wordClass: 'İsim',
    usages: [
      {
        definition: 'İnsan ve hayvanlarda beyni barındıran üst organ',
        sentence: 'Güneşten korunmak için başına şapka taktı.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Bir şeyin en üst veya ön bölümü',
        sentence: 'Sıranın en başında duran öğrenci kapıyı açtı.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'Yönetici, önder, lider',
        sentence: 'Ekiplerin başı toplantıda yeni planı anlattı.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Başlangıç zamanı veya noktası',
        sentence: 'Yazının başından itibaren ana düşünce vurgulanıyor.',
        kind: 'Yan Anlam',
      },
    ],
  },
  {
    word: 'ağır',
    wordClass: 'Sıfat',
    usages: [
      {
        definition: 'Tartıda çok çeken, hafif karşıtı',
        sentence: 'Kitaplarla dolu ağır koliyi birlikte taşıdık.',
        kind: 'Temel Anlam',
      },
      {
        definition: 'Yavaş hareket eden, telaşsız',
        sentence: 'Yaşlı adam ağır adımlarla parkta yürüyordu.',
        kind: 'Yan Anlam',
      },
      {
        definition: 'İncitici, kırıcı, sert',
        sentence: 'Tartışma sırasında kimseye ağır sözler söylememeliyiz.',
        kind: 'Mecaz Anlam',
      },
      {
        definition: 'Çetin, zorlu, sorumluluğu yüksek',
        sentence: 'Takım kaptanlığı gerçekten ağır bir görevdir.',
        kind: 'Mecaz Anlam',
      },
    ],
  },
];

const IDIOM_POLYSEMY: {
  word: string;
  intro: string;
  idioms: { phrase: string; meaning: string; example: string }[];
}[] = [
  {
    word: 'el',
    intro: '“El” sözcüğü deyimlerde yardım, yetenek, yönetim veya terk etme gibi çok farklı anlamlar kazanır.',
    idioms: [
      {
        phrase: 'el atmak',
        meaning: 'Bir işe karışmak veya yardım ederek başlamak',
        example: 'Bahçe temizliğine hepimiz el atınca iş çabuk bitti.',
      },
      {
        phrase: 'el çekmek',
        meaning: 'Bir işten vazgeçmek, ilgisini kesmek',
        example: 'Yorulduğu için o projeden erken el çekti.',
      },
      {
        phrase: 'ele geçirmek',
        meaning: 'Sahip olmak, yakalamak, kontrolü almak',
        example: 'Arşivdeki kayıp belgeler sonunda ele geçirildi.',
      },
      {
        phrase: 'elinden gelmek',
        meaning: 'Yapabilmek, gücü yetmek',
        example: 'Sana yardımcı olmak için elimden geleni yaparım.',
      },
    ],
  },
  {
    word: 'göz',
    intro: '“Göz” sözcüğü dikkat, cesaret, özlem ve değer verme gibi kavramları ifade eder.',
    idioms: [
      {
        phrase: 'gözden geçirmek',
        meaning: 'Kontrol etmek, yeniden incelemek',
        example: 'Sınavı teslim etmeden önce tüm cevapları gözden geçirdi.',
      },
      {
        phrase: 'göz yummak',
        meaning: 'Bir hatayı veya kusuru görmezlikten gelmek',
        example: 'Disiplinsiz davranışlara göz yumulmadı.',
      },
      {
        phrase: 'gözüne girmek',
        meaning: 'Beğeni ve sevgi kazanmak',
        example: 'Çalışkanlığıyla öğretmenlerinin gözüne girdi.',
      },
      {
        phrase: 'gözünü korkutmak',
        meaning: 'Cesaretini kırmak, çekinmesini sağlamak',
        example: 'Uzun paragraf soruları artık gözümü korkutmuyor.',
      },
    ],
  },
  {
    word: 'kulak',
    intro: '“Kulak” sözcüğü dinleme, önemseme veya gizlice işitme anlamlarıyla kullanılır.',
    idioms: [
      {
        phrase: 'kulak vermek',
        meaning: 'Dikkatlice dinlemek',
        example: 'Sunum yapan arkadaşımıza sessizce kulak verdik.',
      },
      {
        phrase: 'kulak asmamak',
        meaning: 'Önemsememek, dikkate almamak',
        example: 'Söylenen gereksiz eleştirilere hiç kulak asmadı.',
      },
      {
        phrase: 'kulak kabartmak',
        meaning: 'Belli etmeden dinlemeye çalışmak',
        example: 'Yan masadaki konuşmaya merakla kulak kabarttı.',
      },
      {
        phrase: 'kulağına küpe olmak',
        meaning: 'Alınan dersin hiç unutulmaması',
        example: 'Bu deneyim ona ömür boyu kulağına küpe oldu.',
      },
    ],
  },
  {
    word: 'dil',
    intro: '“Dil” sözcüğü konuşma tarzı, ifade gücü veya ikna etme anlamlarına bürünür.',
    idioms: [
      {
        phrase: 'dil dökmek',
        meaning: 'Birini ikna etmek için güzel sözler söylemek',
        example: 'Kardeşini parka gitmeye razı etmek için epey dil döktü.',
      },
      {
        phrase: 'dile getirmek',
        meaning: 'Söylemek, ifade etmek',
        example: 'Toplantıda öğrencilerin beklentilerini dile getirdi.',
      },
      {
        phrase: 'dilinde tüy bitmek',
        meaning: 'Aynı şeyi tekrar tekrar söylemekten usanmak',
        example: 'Odanı topla demekten dilimde tüy bitti.',
      },
      {
        phrase: 'diline dolamak',
        meaning: 'Bir sözü gereksiz yere sürekli tekrarlamak',
        example: 'Şarkının nakaratını bütün gün diline doladı.',
      },
    ],
  },
];

interface MatchingRound {
  word: string;
  definitions: { id: string; text: string }[];
  sentences: { id: string; sentence: string; matchId: string }[];
}

const MATCHING_ROUNDS: MatchingRound[] = [
  {
    word: 'tutmak',
    definitions: [
      { id: 't1', text: 'Beğenmek, hoşlanmak, benimsemek' },
      { id: 't2', text: 'Ücret veya kira karşılığı sağlamak' },
      { id: 't3', text: 'Yerine getirmek, sadık kalmak' },
    ],
    sentences: [
      { id: 's1', sentence: 'Denize yakın küçük bir yazlık tuttular.', matchId: 't2' },
      { id: 's2', sentence: 'Sözünü her koşulda tutan güvenilir biridir.', matchId: 't3' },
      { id: 's3', sentence: 'Bu yazarın sade anlatımını okurlar çok tuttu.', matchId: 't1' },
    ],
  },
  {
    word: 'açmak',
    definitions: [
      { id: 'a1', text: 'Yakışmak, güzelleştirmek, ferahlatmak' },
      { id: 'a2', text: 'Açıklığa kavuşturmak, ayrıntılamak' },
      { id: 'a3', text: 'Çalışır duruma getirmek' },
    ],
    sentences: [
      { id: 's4', sentence: 'Bu konuyu sınıfta birkaç örnekle daha da açtı.', matchId: 'a2' },
      { id: 's5', sentence: 'Sarı renk çalışma odasını gerçekten açtı.', matchId: 'a1' },
      { id: 's6', sentence: 'Hava kararınca bahçedeki lambaları açtık.', matchId: 'a3' },
    ],
  },
  {
    word: 'çıkmak',
    definitions: [
      { id: 'c1', text: 'Yayımlanmak, basılmak' },
      { id: 'c2', text: 'Sonuç olarak anlaşılmak' },
      { id: 'c3', text: 'Yukarı doğru tırmanmak' },
    ],
    sentences: [
      { id: 's7', sentence: 'Yeni bilim dergisi bu ay sonunda çıktı.', matchId: 'c1' },
      { id: 's8', sentence: 'Çocuklar neşeyle tepeye kadar çıktılar.', matchId: 'c3' },
      { id: 's9', sentence: 'Testte tahmin ettiğinden daha yüksek puan çıktı.', matchId: 'c2' },
    ],
  },
];

interface TrapItem {
  id: number;
  word: string;
  pair: [string, string];
  answer: 'Çok Anlamlılık' | 'Eş Seslilik (Sesteşlik)';
  explanation: string;
}

const POLYSEMY_VS_HOMONYMY: TrapItem[] = [
  {
    id: 1,
    word: 'diş',
    pair: ['Çocuğun süt dişi sallanıyor.', 'Tarağın iki dişi kırılmış.'],
    answer: 'Çok Anlamlılık',
    explanation: 'Tarağın çıkıntısı biçim benzerliği nedeniyle “diş” olarak adlandırılmıştır (yan anlam).',
  },
  {
    id: 2,
    word: 'gül',
    pair: ['Bahçedeki kırmızı gül açtı.', 'Bu fıkraya sınıfça çok güldük.'],
    answer: 'Eş Seslilik (Sesteşlik)',
    explanation: 'Çiçek ve gülmek eylemi arasında hiçbir anlam bağı yoktur; iki ayrı sözcüktür.',
  },
  {
    id: 3,
    word: 'ağ',
    pair: ['Balıkçılar denize ağ attı.', 'Bilgisayarlar aynı ağa bağlandı.'],
    answer: 'Çok Anlamlılık',
    explanation: 'İletişim ağı, birbirine bağlı örgü görünümünden benzetmeyle türetilmiş bir anlamdır.',
  },
  {
    id: 4,
    word: 'ben',
    pair: ['Bu soruyu ben çözdüm.', 'Yüzünde küçük bir ben vardı.'],
    answer: 'Eş Seslilik (Sesteşlik)',
    explanation: 'Kişi zamiri ile derideki leke arasında hiçbir anlam ortaklığı yoktur.',
  },
  {
    id: 5,
    word: 'burun',
    pair: ['Soğuktan burnu kızardı.', 'Gemi, kayalık burnu dönünce göründü.'],
    answer: 'Çok Anlamlılık',
    explanation: 'Denize uzanan kara çıkıntısı şekil benzerliğinden dolayı “burun” adını almıştır.',
  },
  {
    id: 6,
    word: 'çay',
    pair: ['Kahvaltıda sıcak çay içtik.', 'Köyün kenarından serin bir çay akıyor.'],
    answer: 'Eş Seslilik (Sesteşlik)',
    explanation: 'İçecek ile akarsu arasında anlam ilişkisi yoktur; eş sesli sözcüklerdir.',
  },
  {
    id: 7,
    word: 'kol',
    pair: ['Spor yaparken sağ kolu ağrıdı.', 'Kapının kolu elimizde kaldı.'],
    answer: 'Çok Anlamlılık',
    explanation: 'Kapının tutulan uzantısı insan koluna benzetilerek yan anlam kazanmıştır.',
  },
  {
    id: 8,
    word: 'yaz',
    pair: ['Bu yaz köyde dinleneceğiz.', 'Defterine ödevlerini düzenli yaz.'],
    answer: 'Eş Seslilik (Sesteşlik)',
    explanation: 'Mevsim adı ile yazmak eylemi tamamen farklı iki kavramdır.',
  },
  {
    id: 9,
    word: 'sırt',
    pair: ['Çantayı sırtına takıp yürüdü.', 'Dağın sırtında karlar henüz erimemiş.'],
    answer: 'Çok Anlamlılık',
    explanation: 'Dağın üst bölümü insan sırtına benzetildiği için aynı sözcüğün yan anlamıdır.',
  },
  {
    id: 10,
    word: 'kaz',
    pair: ['Bahçeye fidan dikmek için toprağı kaz.', 'Göl kenarında beyaz kazlar yüzüyor.'],
    answer: 'Eş Seslilik (Sesteşlik)',
    explanation: 'Kazmak fiili ile bir kuş türü olan kaz arasında anlam bağı bulunmaz.',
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
    stem: '“Kırmak” sözcüğü aşağıdaki cümlelerde kaç farklı anlamda kullanılmıştır?\n• Vazoyu yere düşürüp kırdı.\n• Sert sözleriyle arkadaşını kırdı.\n• Prizma güneş ışığını kırıyor.\n• Düzenli müşterisi için fiyattan kırdı.',
    options: ['1', '2', '3', '4'],
    correctIndex: 3,
    explanation:
      'Sırasıyla “parçalamak”, “incitmek”, “yönünü değiştirmek (terim)” ve “fiyatta indirim yapmak” olmak üzere 4 farklı anlamda kullanılmıştır.',
  },
  {
    id: 2,
    stem: '“Tutmak” sözcüğü aşağıdakilerin hangisinde “beğenmek, hoşlanmak, benimsemek” anlamında kullanılmıştır?',
    options: [
      'Merdivenden inerken tırabzanı sıkıca tuttu.',
      'Babası bu yaz köyde yeni bir ev tuttu.',
      'Okurlar yazarın son romanını gerçekten çok tuttu.',
      'Arkadaşına verdiği bütün sözleri zamanında tuttu.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğinde “tutmak”, okurların kitabı beğenip benimsemesi anlamında kullanılmıştır.',
  },
  {
    id: 3,
    stem: '“Düşmek” sözcüğü aşağıdaki cümlelerin hangisinde “birinin payına kalmak, isabet etmek” anlamındadır?',
    options: [
      'Ağaçtan olgun elmalar çimenlere düştü.',
      'Bu sunumda görselleri hazırlamak bana düştü.',
      'Gece yağan yağmurla hava sıcaklığı düştü.',
      'Çantasını alıp gün doğmadan yola düştü.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde “bana düştü” ifadesi görevin kendi payına kaldığını belirtir.',
  },
  {
    id: 4,
    stem: '“Açmak” sözcüğü aşağıdakilerin hangisinde “yakışmak, güzelleştirmek, ferahlatmak” anlamında kullanılmıştır?',
    options: [
      'Bu açık mavi gömlek yüzünü çok açtı.',
      'Sabah serinliğinde odanın pencerelerini açtı.',
      'Öğretmen zor soruyu tahtada ayrıntılı açtı.',
      'Nisan gelince erik ağaçları erkenden açtı.',
    ],
    correctIndex: 0,
    explanation:
      'A seçeneğinde rengin kişiye yakışıp yüzünü ferah/güzel gösterdiği anlatılmaktadır.',
  },
  {
    id: 5,
    stem: '“Çıkmak” sözcüğü aşağıdakilerin hangisinde “yayımlanmak, basılmak” anlamında kullanılmıştır?',
    options: [
      'Zil çalınca öğrenciler bahçeye çıktı.',
      'Deneme sınavında iki tane dikkatsizlik yanlışı çıktı.',
      'Şairin yeni şiir kitabı geçen hafta çıktı.',
      'Asansör arızalı olunca merdivenle yukarı çıktı.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğinde bir kitabın yayımlanıp okurla buluşması “çıkmak” sözcüğüyle ifade edilmiştir.',
  },
  {
    id: 6,
    stem: 'Aşağıdaki cümle çiftlerinden hangisi “çok anlamlılık” değil, “eş seslilik (sesteşlik)” örneğidir?',
    options: [
      'Ağzındaki diş sızladı. / Tarağın bir dişi kırıldı.',
      'Bu işi ben yaparım. / Çenesinde küçük bir ben var.',
      'Gemi burnu döndü. / Soğuktan burnu kızardı.',
      'Dağın sırtı karlıydı. / Çantayı sırtına aldı.',
    ],
    correctIndex: 1,
    explanation:
      '“Ben” (kişi zamiri) ve “ben” (derideki leke) arasında hiçbir anlam ilişkisi olmadığından eş seslidir. Diğer üç seçenekte biçim benzerliğine dayalı yan anlamlar vardır.',
  },
  {
    id: 7,
    stem: '“Göz” sözcüğü aşağıdakilerin hangisinde “yan anlam” kazanmıştır?',
    options: [
      'Gözüne toz kaçtığı için hemen suyla yıkadı.',
      'Defterini masanın üst gözünde unutmuş.',
      'Yeni görevi gözünde gereğinden fazla büyüttü.',
      'Olaylara her zaman tarafsız gözle bakmalısın.',
    ],
    correctIndex: 1,
    explanation:
      'Masanın veya dolabın bölmesi olan “göz”, biçim ve işlev benzerliğiyle türediği için yan anlamdır. A temel, C ve D mecaz anlamdır.',
  },
  {
    id: 8,
    stem: '“Ağır” sözcüğü aşağıdakilerin hangisinde “incitici, kırıcı” anlamında kullanılmıştır?',
    options: [
      'Eşyaların bulunduğu ağır sandığı zor taşıdık.',
      'Yaşlı kaplumbağa ağır adımlarla ilerledi.',
      'Söylediği ağır sözlerle sınıf arkadaşını üzdü.',
      'Bu dönem ekipte oldukça ağır bir sorumluluk aldı.',
    ],
    correctIndex: 2,
    explanation:
      'C seçeneğinde “ağır sözler” kırıcı, incitici sözler anlamındadır.',
  },
  {
    id: 9,
    stem: '“Çekmek” sözcüğü aşağıdaki cümlelerin hangisinde “tartıda belli bir ağırlık göstermek” anlamında kullanılmıştır?',
    options: [
      'Pazardan seçtiğimiz kabak tam beş kilo çekti.',
      'Yeni okulda ilk dönem biraz uyum sıkıntısı çekti.',
      'Sıra arkadaşım çantasını masanın altına çekti.',
      'Tarihi köprünün önünde güzel bir fotoğraf çekti.',
    ],
    correctIndex: 0,
    explanation:
      'A seçeneğinde kabağın ağırlığının beş kilogram geldiği belirtilmiştir.',
  },
  {
    id: 10,
    stem: '“Geçmek” sözcüğü aşağıdaki anlamların hangisini ÖRNEKLEMEMEKTEDİR?\n• Baş ağrısı ilacı içince geçti.\n• Yaya geçidinden karşıya geçti.\n• Sınav süresi beklediğimizden hızlı geçti.',
    options: [
      'Bir yerden başka bir yere gitmek',
      'Sona ermek, dinmek',
      'Zamanın tükenmesi, ilerlemesi',
      'Bir yarışmada rakiplerini geride bırakmak',
    ],
    correctIndex: 3,
    explanation:
      'Verilen üç cümlede sırasıyla “dinmek”, “bir yerden diğerine gitmek” ve “zamanın ilerlemesi” anlamları vardır; yarışmada öne geçmek anlamı örneklenmemiştir.',
  },
];

const KIND_STYLE: Record<MeaningKind, string> = {
  'Temel Anlam': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'Yan Anlam': 'border-blue-200 bg-blue-50 text-blue-800',
  'Mecaz Anlam': 'border-purple-200 bg-purple-50 text-purple-800',
  'Terim Anlam': 'border-amber-200 bg-amber-50 text-amber-800',
};

const TABS: { id: PolysemyTab; label: string }[] = [
  { id: 'kesfet', label: 'Sözcük İnceleyici' },
  { id: 'karsilastir', label: 'Anlam Türleri' },
  { id: 'kalip', label: 'Deyimlerde Çok Anlam' },
  { id: 'eslestir', label: 'Anlam Eşleştirme' },
  { id: 'tuzaklar', label: 'Çok Anlam mı, Sesteş mi?' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function PolysemyPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PolysemyPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-1');

  const [activeTab, setActiveTab] = useState<PolysemyTab>('kesfet');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWord, setSelectedWord] = useState(POLYSEMY_WORDS[0].word);
  const [selectedIdiomWord, setSelectedIdiomWord] = useState(IDIOM_POLYSEMY[0].word);

  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  const [trapAnswers, setTrapAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const filteredWords = useMemo(() => {
    const q = searchTerm.trim().toLocaleLowerCase('tr-TR');
    if (!q) return POLYSEMY_WORDS;
    return POLYSEMY_WORDS.filter(
      (entry) =>
        entry.word.toLocaleLowerCase('tr-TR').includes(q) ||
        entry.usages.some(
          (u) =>
            u.definition.toLocaleLowerCase('tr-TR').includes(q) ||
            u.sentence.toLocaleLowerCase('tr-TR').includes(q)
        )
    );
  }, [searchTerm]);

  const currentWord =
    filteredWords.find((w) => w.word === selectedWord) ??
    filteredWords[0] ??
    POLYSEMY_WORDS[0];

  const currentIdiomGroup =
    IDIOM_POLYSEMY.find((g) => g.word === selectedIdiomWord) ?? IDIOM_POLYSEMY[0];

  const allSentences = useMemo(
    () => MATCHING_ROUNDS.flatMap((r) => r.sentences),
    []
  );

  const matchScore = useMemo(
    () =>
      allSentences.reduce(
        (acc, s) => acc + (matchAnswers[s.id] === s.matchId ? 1 : 0),
        0
      ),
    [allSentences, matchAnswers]
  );

  const trapScore = useMemo(
    () =>
      POLYSEMY_VS_HOMONYMY.reduce(
        (acc, item) => acc + (trapAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [trapAnswers]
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
      {/* Top Bar */}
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
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Sözcükte Anlam
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'word-relations' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Anlam İlişkileri
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 1. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Çok Anlamlılık
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Tek bir sözcüğün farklı cümlelerde temel, yan, mecaz ve terim anlamlar
          kazanmasını keşfet. LGS’de en sık çıkan “kaç farklı anlamda kullanılmıştır?”,
          “anlam eşleştirme” ve “çok anlamlılık mı, sesteşlik mi?” sorularına pratik yap.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: 'Temel Anlam', sub: 'Akla gelen ilk anlam' },
            { title: 'Yan Anlam', sub: 'Şekil / işlev benzerliği' },
            { title: 'Mecaz Anlam', sub: 'Soyutlaşmış yeni anlam' },
            { title: 'Terim Anlam', sub: 'Bilim, sanat veya spor dalı' },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{card.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{card.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Çok anlamlılık bölümleri"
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

      {/* Main Content */}
      <main className="mt-6 space-y-6">
        {activeTab === 'kesfet' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çok Anlamlı Sözcük İnceleyici
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Bir sözcük seçerek aynı kelimenin cümle bağlamına göre kazandığı farklı
                  anlamları karşılaştır.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Sözcük veya anlam ara..."
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {filteredWords.map((entry) => (
                <button
                  key={entry.word}
                  type="button"
                  onClick={() => setSelectedWord(entry.word)}
                  className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    currentWord.word === entry.word
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {entry.word}
                  <span
                    className={`ml-1.5 text-[11px] font-normal ${
                      currentWord.word === entry.word ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    ({entry.usages.length})
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                <h3 className="font-display text-xl font-bold text-[#0F2D59] dark:text-amber-400">
                  “{currentWord.word}”
                </h3>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {currentWord.wordClass} · {currentWord.usages.length} farklı anlam örneği
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {currentWord.usages.map((usage, idx) => (
                  <div
                    key={usage.definition}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {idx + 1}. Anlam
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${KIND_STYLE[usage.kind]}`}
                      >
                        {usage.kind}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#0F2D59] dark:text-amber-400">
                      {usage.definition}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      “{usage.sentence}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'karsilastir' && (
          <>
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                {
                  title: 'Temel (Gerçek) Anlam',
                  border: 'border-emerald-200',
                  bg: 'bg-emerald-50/40',
                  desc: 'Sözcük söylendiğinde zihinde uyanan ilk, en yaygın anlamdır. Sözlükte genellikle 1. sırada yer alır.',
                  example: 'Çocuk koşarken ayağını taşa vurup incitti. (ayak: organ)',
                },
                {
                  title: 'Yan Anlam',
                  border: 'border-blue-200',
                  bg: 'bg-blue-50/40',
                  desc: 'Temel anlamdan tamamen kopmadan şekil veya işlev benzerliğiyle kazanılan somut yeni anlamdır.',
                  example: 'Masanın ayağı kırılınca tahta parçasıyla destekledik. (biçim benzerliği)',
                },
                {
                  title: 'Mecaz Anlam',
                  border: 'border-purple-200',
                  bg: 'bg-purple-50/40',
                  desc: 'Sözcüğün gerçek ve yan anlamından tamamen uzaklaşıp benzetme ya da soyutlaştırma yoluyla kazandığı anlamdır.',
                  example: 'Bu soğuk tavırları toplantının havasını bozdu. (soğuk: samimiyetsiz)',
                },
                {
                  title: 'Terim Anlam',
                  border: 'border-amber-200',
                  bg: 'bg-amber-50/40',
                  desc: 'Bilim, sanat, spor veya meslek dalına özgü özel ve kesin bir kavramı karşılayan anlamdır.',
                  example: 'Şiirin ikinci dizesinde zengin uyak kullanılmış. (dize, uyak: edebiyat terimi)',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className={`rounded-2xl border ${card.border} ${card.bg} p-5`}
                >
                  <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {card.desc}
                  </p>
                  <p className="mt-3 rounded-lg border border-white/80 bg-white p-3 text-xs font-medium text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    Örnek: {card.example}
                  </p>
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  En Sık Yapılan Hata: Çok Anlamlılık ve Eş Seslilik Farkı
                </h2>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">Çok Anlamlılık</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong>Tek bir sözcük</strong> vardır. Diğer anlamlar temel anlamla
                    bağlantılıdır (benzerlik veya mecaz yoluyla türemiştir).
                  </p>
                  <p className="mt-2.5 text-xs text-slate-800 dark:text-slate-200">
                    • <strong>ağ</strong>: balık ağı ↔ bilgisayar ağı (örgü benzerliği)
                    <br />• <strong>kol</strong>: insan kolu ↔ gömlek kolu (şekil benzerliği)
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">Eş Seslilik (Sesteşlik)</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Yazılışı aynı olan <strong>farklı sözcükler</strong> vardır. Anlamları
                    arasında hiçbir bağ yoktur.
                  </p>
                  <p className="mt-2.5 text-xs text-slate-800 dark:text-slate-200">
                    • <strong>yüz</strong>: 100 sayısı / çehre / yüzmek fiili
                    <br />• <strong>çay</strong>: içecek / akarsu
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'kalip' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Deyimlerde Çok Anlamlılık
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Aynı temel sözcük farklı deyimlerde yer alarak birbirinden çok uzak anlamlar
              taşır. Bir sözcüğe tıkla ve örneklerini incele:
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {IDIOM_POLYSEMY.map((g) => (
                <button
                  key={g.word}
                  type="button"
                  onClick={() => setSelectedIdiomWord(g.word)}
                  className={`rounded-lg border px-4 py-1.5 text-sm font-semibold transition-colors ${
                    selectedIdiomWord === g.word
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {g.word}
                </button>
              ))}
            </div>

            <p className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-sm text-blue-950 dark:border-blue-800/70 dark:text-blue-100">
              {currentIdiomGroup.intro}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {currentIdiomGroup.idioms.map((item) => (
                <div
                  key={item.phrase}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{item.phrase}</p>
                  <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Anlamı: {item.meaning}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    “{item.example}”
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'eslestir' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Anlam Eşleştirme Laboratuvarı
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Aynı sözcüğün farklı cümlelerde hangi anlamda kullanıldığını seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {matchScore} / {allSentences.length}
                </span>
                <button
                  type="button"
                  onClick={() => setMatchAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-6">
              {MATCHING_ROUNDS.map((round) => (
                <div
                  key={round.word}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800"
                >
                  <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                    “{round.word}” Sözcüğü
                  </h3>
                  <div className="mt-3 space-y-3">
                    {round.sentences.map((s) => {
                      const picked = matchAnswers[s.id];
                      const correct = picked === s.matchId;
                      return (
                        <div
                          key={s.id}
                          className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            “{s.sentence}”
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {round.definitions.map((def) => {
                              let cls =
                                'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300';
                              if (picked) {
                                if (def.id === s.matchId) {
                                  cls =
                                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                                } else if (def.id === picked) {
                                  cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                                } else {
                                  cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                                }
                              }
                              return (
                                <button
                                  key={def.id}
                                  type="button"
                                  disabled={Boolean(picked)}
                                  onClick={() =>
                                    setMatchAnswers((prev) => ({
                                      ...prev,
                                      [s.id]: def.id,
                                    }))
                                  }
                                  className={`rounded-lg border px-3 py-1.5 text-left text-xs font-semibold transition-colors ${cls}`}
                                >
                                  {def.text}
                                </button>
                              );
                            })}
                          </div>
                          {picked && (
                            <p
                              className={`mt-2 text-xs font-semibold ${
                                correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                              }`}
                            >
                              {correct
                                ? 'Doğru eşleştirme!'
                                : `Doğru anlam: ${
                                    round.definitions.find((d) => d.id === s.matchId)
                                      ?.text
                                  }`}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'tuzaklar' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çok Anlamlılık mı, Eş Seslilik mi?
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Cümle çiftlerinde altı çizili (aynı yazılışlı) sözcüklerin ilişkisini
                  belirle.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {trapScore} / {POLYSEMY_VS_HOMONYMY.length}
                </span>
                <button
                  type="button"
                  onClick={() => setTrapAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {POLYSEMY_VS_HOMONYMY.map((item) => {
                const picked = trapAnswers[item.id];
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-blue-800 dark:text-blue-300">
                      {item.id}. Sözcük: “{item.word}”
                    </p>
                    <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">• {item.pair[0]}</p>
                    <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">• {item.pair[1]}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {(['Çok Anlamlılık', 'Eş Seslilik (Sesteşlik)'] as const).map(
                        (opt) => {
                          let cls =
                            'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                          if (picked) {
                            if (opt === item.answer) {
                              cls =
                                'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                            } else if (opt === picked) {
                              cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                            } else {
                              cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(picked)}
                              onClick={() =>
                                setTrapAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: opt,
                                }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        }
                      )}
                    </div>

                    {picked && (
                      <p
                        className={`mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>
                          <strong>
                            {isCorrect ? 'Doğru! ' : `${item.answer}. `}
                          </strong>
                          {item.explanation}
                        </span>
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
                  Çok anlamlılık konusundan 10 soru çöz, anında açıklamaları incele.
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
                    setConfirmedSummary(false);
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
                    <p className="whitespace-pre-line text-sm leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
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
                            onClick={() =>
                              setTestAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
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
                            ? 'Doğru cevap! '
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
                    ? 'Çok anlamlılık konusunda harikasın!'
                    : testScore >= 6
                      ? 'Çok iyi gidiyorsun! Yanlışlarını inceleyip tekrar deneyebilirsin.'
                      : 'Sözcük inceleyici ve sesteşlik farkı bölümlerini tekrar gözden geçir.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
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
