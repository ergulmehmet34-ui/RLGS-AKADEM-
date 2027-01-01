import { QuizQuestion } from '../types/lgs';

/**
 * 7. Sınıf 2. Yazılıya Kadar Yeni Nesil Genel Deneme — Sözel Bölüm (50 Soru)
 * 2026–2027 Türkiye Yüzyılı Maarif Modeli (TYMM)
 * - Türkçe: 20 soru (Hayat Boyu Gelişim, Bir Hilal Uğruna, İletişim ve Sosyal İlişkiler)
 * - Sosyal Bilgiler: 10 soru (SB.7.1 Birlikte Yaşamak, SB.7.2 Evimiz Dünya, SB.7.3 Ortak Mirasımız)
 *   Not: Ortak sıralama tablosuyla şema uyumu için subjectSlug 'inkilap-tarihi' tutulur;
 *   arayüzde 7. sınıf denemesinde "Sosyal Bilgiler" olarak gösterilir.
 * - Din Kültürü: 10 soru (DKAB.7.1 Melek ve Ahiret İnancı + Nâs, DKAB.7.2 Hac Umre Kurban + Kâfirûn)
 * - İngilizce (A2.3): 10 soru (Theme 1–4)
 */
export const YENI_NESIL_7_SOZEL: QuizQuestion[] = [
  // ===================== TÜRKÇE (20 soru) =====================
  {
    id: 'yn7-tr-1',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.1',
    difficulty: 'Orta',
    context:
      '“Hayat Boyu Gelişim” temasında bir öğrenci “açmak” sözcüğünün farklı cümlelerdeki anlamlarını kartlara yazmıştır.',
    visual: {
      kind: 'card-row',
      title: '“Açmak” Sözcüğü Bağlam Kartları',
      cards: [
        { label: 'I. Kart', value: 'Pencereyi açtı.', sub: 'Kapalıyı aralamak' },
        { label: 'II. Kart', value: 'Yeni bir kulüp açtık.', sub: 'Kurmak, başlatmak' },
        { label: 'III. Kart', value: 'Konuyu arkadaşlarına açtı.', sub: 'Derdini paylaşmak', highlight: true },
        { label: 'IV. Kart', value: 'Zarfları sırayla açtı.', sub: 'Zarfı yırtıp bakmak' },
      ],
    },
    stem: 'Numaralanmış kartların hangisinde “açmak” sözcüğü “duygu veya düşüncesini birine anlatmak” anlamında kullanılmıştır?',
    options: ['I. Kart', 'II. Kart', 'III. Kart', 'IV. Kart'],
    correctIndex: 2,
    explanation:
      'III. karttaki “konuyu arkadaşlarına açtı” ifadesi duygu, düşünce veya bir meseleyi paylaşmak/anlatmak anlamında mecaz kullanım taşır.',
  },
  {
    id: 'yn7-tr-2',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.2',
    difficulty: 'Orta',
    context:
      'Bir eğitim bülteninde öğrenme alışkanlıklarıyla ilgili aşağıdaki alıntı paylaşılmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'Hayat Boyu Gelişim Bülteni',
      text: '“İnsan bir ağaca benzer; yeni bilgi dalları uzatmayı bıraktığı gün gövdesi büyümeyi değil, yalnızca yaşlanmayı sürdürür.”',
    },
    stem: 'Bu cümledeki altı çizili anlam örgüsüyle asıl vurgulanmak istenen aşağıdakilerden hangisidir?',
    options: [
      'Ağaçların her mevsim yaprak döktüğü',
      'İnsanın gelişimini sürdürebilmesi için sürekli öğrenmesi gerektiği',
      'Bilginin yalnızca gençlik yıllarında işe yaradığı',
      'Yaşlandıkça hafızanın tamamen kaybolduğu',
    ],
    correctIndex: 1,
    explanation:
      '“Yeni bilgi dalları uzatmayı bırakmak” sürekli öğrenmeden kopmayı simgeler; yazar gelişim için hayat boyu öğrenmenin şart olduğunu vurgular.',
  },
  {
    id: 'yn7-tr-3',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.3',
    difficulty: 'Orta',
    context:
      'Bir kütüphane kulübünde öğrenciler dört deyimi anlamlarıyla eşleştirmiştir.',
    visual: {
      kind: 'table',
      title: 'Deyim – Anlam Kontrol Kartı',
      headers: ['Deyim', 'Yazılan Anlam'],
      rows: [
        ['Göz kulak olmak', 'Korumak, gözetmek'],
        ['İpe un sermek', 'İstenilen işi yapmamak için bahane bulmak'],
        ['Dili tutulmak', 'Çok konuşup karşısındakini ikna etmek'],
        ['Kafa yormak', 'Bir konu üzerinde derin düşünmek'],
      ],
    },
    stem: 'Tablodaki deyimlerden hangisinin anlamı yanlış yazılmıştır?',
    options: ['Göz kulak olmak', 'İpe un sermek', 'Dili tutulmak', 'Kafa yormak'],
    correctIndex: 2,
    explanation:
      '“Dili tutulmak” çok konuşmak değil; şaşkınlık, korku veya heyecandan konuşamaz duruma gelmek demektir.',
  },
  {
    id: 'yn7-tr-4',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.4',
    difficulty: 'Orta',
    context:
      '“Bir Hilal Uğruna” teması kapsamında sınıf panosuna dört tarihî anı cümlesi asılmıştır.',
    visual: {
      kind: 'card-row',
      title: 'Pano Cümleleri (Öznel / Nesnel)',
      cards: [
        { label: '1', value: '1920’de TBMM', sub: 'Ankara’da açıldı.' },
        { label: '2', value: 'İstiklal Marşı', sub: '12 Mart 1921’de kabul edildi.' },
        { label: '3', value: 'O destan', sub: 'Eşsiz ve en duygu yüklü metindir.', highlight: true },
        { label: '4', value: 'Şiir 10 kıta', sub: 'Olarak yazılmıştır.' },
      ],
    },
    stem: 'Numaralanmış cümlelerden hangisi kanıtlanabilirlik açısından diğerlerinden farklıdır?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      '1, 2 ve 4 numaralı cümleler herkesçe doğrulanabilen nesnel yargılardır. 3 numaralı cümledeki “eşsiz ve en duygu yüklü” ifadeleri kişisel beğeni içerdiğinden öznel yargıdır.',
  },
  {
    id: 'yn7-tr-5',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.5',
    difficulty: 'Zor',
    context:
      'Bir iletişim uzmanının iki öğrenciyle yaptığı grup sohbeti aşağıda verilmiştir.',
    visual: {
      kind: 'chat',
      title: 'İletişim Kulübü Sohbeti',
      messages: [
        { sender: 'Kaan', text: 'Toplantıya sürekli geç kalıyorsun, hiç umursamıyorsun!', time: '16:02', align: 'left' },
        { sender: 'Zeynep', text: 'Geç kaldığında sunum sıramız aksadığı için kaygılanıyorum.', time: '16:04', align: 'right' },
      ],
    },
    stem: 'Bu sohbetle ilgili aşağıdaki çıkarımlardan hangisi doğrudur?',
    options: [
      'Kaan “ben dili” kullanarak yapıcı bir çözüm sunmuştur.',
      'Zeynep “ben dili” ile kendi duygusunu ifade ederek suçlamadan iletişim kurmuştur.',
      'Her iki öğrenci de birbirine yönelik önyargılı genellemeler yapmıştır.',
      'İletişimde sorunu çözen yaklaşım yüksek sesle eleştirmektir.',
    ],
    correctIndex: 1,
    explanation:
      'Kaan “sen dili” ile suçlayıcı konuşmuş, Zeynep ise davranışın kendisinde yarattığı duyguyu (“kaygılanıyorum”) söyleyerek sağlıklı “ben dili” kullanmıştır.',
  },
  {
    id: 'yn7-tr-6',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.6',
    difficulty: 'Orta',
    context:
      'Okuma hızını ve anlama düzeyini inceleyen bir öğretmen dört farklı sınıfın aylık ortalama kitap okuma sayısını grafikte paylaşmıştır.',
    visual: {
      kind: 'bar-chart',
      title: 'Sınıflara Göre Aylık Ortalama Okunan Kitap Sayısı',
      unit: 'kitap',
      labels: ['7-A', '7-B', '7-C', '7-D'],
      series: [
        { name: 'Ekim', color: '#94A3B8', values: [2.1, 2.5, 1.8, 3.0] },
        { name: 'Aralık', color: '#0F2D59', values: [3.2, 2.8, 3.4, 3.1] },
      ],
    },
    stem: 'Grafiğe göre Ekim’den Aralık’a okuma ortalamasında en büyük artışı gösteren sınıf hangisidir?',
    options: ['7-A', '7-B', '7-C', '7-D'],
    correctIndex: 2,
    explanation:
      'Artışlar: 7-A = +1,1; 7-B = +0,3; 7-C = 3,4 − 1,8 = +1,6; 7-D = +0,1. En büyük artış 7-C sınıfındadır.',
  },
  {
    id: 'yn7-tr-7',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.7',
    difficulty: 'Orta',
    context:
      'Bir bilgilendirici metinden alınan aşağıdaki bölümü dikkatle okuyunuz.',
    visual: {
      kind: 'quote-box',
      title: 'Bilgilendirici Metin Parçası',
      text: '“Düzenli uyku, öğrenilen bilgilerin uzun süreli belleğe aktarılmasında kritik rol oynar. Örneğin bir gün önce öğrenilen yabancı kelimeler, derin uyku evresinde zihinde pekiştirilir. Bu nedenle sınav öncesi sabahlamak çoğu zaman başarıyı düşürür.”',
    },
    stem: 'Bu metnin yapısı ve düşünceyi geliştirme yolu ile ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Tanık gösterme kullanılmıştır.',
      'Örnekleme ve neden-sonuç ilişkisi kurulmuştur.',
      'Sayısal verilerden yararlanılmıştır.',
      'Benzetme ve kişileştirme yapılmıştır.',
    ],
    correctIndex: 1,
    explanation:
      '“Örneğin…” ifadesiyle örnekleme, “Bu nedenle…” ifadesiyle neden-sonuç ilişkisi kurulmuştur.',
  },
  {
    id: 'yn7-tr-8',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.8',
    difficulty: 'Zor',
    context:
      'Aşağıdaki paragrafta bir öğrencinin toplum içinde empati kurmayı öğrenmesi anlatılmaktadır.',
    visual: {
      kind: 'quote-box',
      title: 'Paragraf — İletişim ve Sosyal İlişkiler',
      text: '“Kalabalık sınıflarda herkesin aynı anda konuşması bir ses duvarı örer. Oysa dinlemek, karşımızdakinin dünyasına açılan sessiz bir kapıdır. Konuşmadan önce bir an durup anlamaya çalışmak, en zor anlaşmazlıkları bile yumuşatır.”',
    },
    stem: 'Bu parçanın ana düşüncesi aşağıdakilerden hangisidir?',
    options: [
      'Sınıf mevcutları her okulda azaltılmalıdır.',
      'Etkili dinleme ve empati, kişiler arası iletişimdeki sorunları çözer.',
      'Sessiz olmak her durumda konuşmaktan daha kolaydır.',
      'İnsanlar yalnızca kendi fikirlerini savunmalıdır.',
    ],
    correctIndex: 1,
    explanation:
      'Parça, konuşmaktan çok dinlemenin ve karşımızdakini anlamaya çalışmanın (empatinin) anlaşmazlıkları yumuşattığını savunmaktadır.',
  },
  {
    id: 'yn7-tr-9',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.9',
    difficulty: 'Orta',
    context:
      'Bir öğretmen öğrencilerinden “zaman yönetimi” temalı bir yazının planlama aşamasında anahtar kelimeleri seçmelerini istemiştir.',
    visual: {
      kind: 'card-row',
      title: 'Yazma Süreci — Anahtar Kelime Havuzu',
      cards: [
        { label: 'Grup A', value: 'Öncelik, Plan', sub: 'Erteleme, Disiplin', highlight: true },
        { label: 'Grup B', value: 'Mevsim, Bulut', sub: 'Yağmur, Rüzgâr' },
        { label: 'Grup C', value: 'Reçete, Un', sub: 'Fırın, Şeker' },
        { label: 'Grup D', value: 'Nota, Perde', sub: 'Ritim, Keman' },
      ],
    },
    stem: 'Buna göre yazma amacına en uygun anahtar kelime grubu hangisidir?',
    options: ['Grup A', 'Grup B', 'Grup C', 'Grup D'],
    correctIndex: 0,
    explanation:
      '“Öncelik, plan, erteleme, disiplin” sözcükleri doğrudan zaman yönetimi temasıyla örtüşür.',
  },
  {
    id: 'yn7-tr-10',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.10',
    difficulty: 'Orta',
    context:
      'Türkçe dersinde fiillerde kip ve anlam (zaman) kayması örnekleri aşağıdaki tabloda incelenmektedir.',
    visual: {
      kind: 'table',
      title: 'Fiillerde Kip ve Anlam Kayması Tablosu',
      headers: ['Cümle', 'Fiildeki Kip', 'Kastedilen Zaman/Anlam'],
      rows: [
        ['Yarın sabah İzmir’e gidiyorum.', 'Şimdiki zaman (-yor)', 'Gelecek zaman (-ecek)'],
        ['Nasrettin Hoca bir gün pazara gider.', 'Geniş zaman (-r)', 'Geçmiş zaman (-miş)'],
        ['Öğrenciler bahçede sessizce bekliyor.', 'Şimdiki zaman (-yor)', 'Şimdiki zaman (-yor)'],
        ['Bu kuralı mutlaka defterine yazacaksın.', 'Gelecek zaman (-ecek)', 'Emir/Gereklilik'],
      ],
    },
    stem: 'Tablodaki cümlelerin hangisinde anlam (kip) kayması yoktur?',
    options: [
      'Yarın sabah İzmir’e gidiyorum.',
      'Nasrettin Hoca bir gün pazara gider.',
      'Öğrenciler bahçede sessizce bekliyor.',
      'Bu kuralı mutlaka defterine yazacaksın.',
    ],
    correctIndex: 2,
    explanation:
      '“Öğrenciler bahçede sessizce bekliyor.” cümlesinde eylem şu anda yapıldığı için kullanılan kip (-yor) ile kastedilen zaman aynıdır; anlam kayması yoktur.',
  },
  {
    id: 'yn7-tr-11',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.11',
    difficulty: 'Orta',
    context:
      'Bir dergi editörü dört farklı cümlede çekimli fiilleri dilek kipi ve haber kipi olarak ayırmaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Fiil Kipi Kartları',
      cards: [
        { label: '1', value: 'Okuyalım', sub: 'İstek kipi' },
        { label: '2', value: 'Çalışmalısın', sub: 'Gereklilik kipi' },
        { label: '3', value: 'Dün bitirdi', sub: 'Görülen geçmiş zaman', highlight: true },
        { label: '4', value: 'Keşke gelse', sub: 'Dilek-şart kipi' },
      ],
    },
    stem: 'Numaralanmış kartlardan hangisi haber (bildirme) kipiyle çekimlenmiştir?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      '“Bitirdi” fiili görülen geçmiş zaman (-di) ekini alarak haber kipiyle çekimlenmiştir. 1 (istek), 2 (gereklilik) ve 4 (şart) dilek kipleridir.',
  },
  {
    id: 'yn7-tr-12',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.12',
    difficulty: 'Zor',
    context:
      'Bir okul kütüphanesinde dört öğrenci (Aslı, Berk, Cem, Duru) pazartesiden perşembeye her gün farklı bir kişi olmak üzere nöbet tutmaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Kütüphane Nöbet İpuçları',
      cards: [
        { label: 'İpucu 1', value: 'Duru ≠ Pzt', sub: 'Perşembe nöbet tutmuyor' },
        { label: 'İpucu 2', value: 'Aslı → Cem', sub: 'Aslı, Cem’den hemen önce' },
        { label: 'İpucu 3', value: 'Berk = Pzt', sub: 'İlk gün nöbetçi', highlight: true },
        { label: 'Toplam', value: '4 Gün', sub: 'Pzt · Sal · Çar · Per' },
      ],
    },
    stem: 'Verilen ipuçlarına göre Çarşamba günü kütüphanede kim nöbet tutmuştur?',
    options: ['Aslı', 'Berk', 'Cem', 'Duru'],
    correctIndex: 0,
    explanation:
      'Berk = Pazartesi. Duru Perşembe tutmadığı ve Aslı-Cem art arda (Aslı hemen önce) olduğu için: Pzt: Berk, Sal: Duru, Çar: Aslı, Per: Cem.',
  },
  {
    id: 'yn7-tr-13',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.13',
    difficulty: 'Orta',
    context:
      'Bir metni özetlerken dikkat edilmesi gereken kurallar hakkında öğretmen şu uyarıyı yapmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'Özetleme Stratejisi',
      text: '“Başarılı bir özet, metindeki gereksiz ayrıntıları ve süslü örnekleri ayıklayıp ana düşünce ile temel olay örgüsünü kendi cümlelerinle kısaca aktarır.”',
    },
    stem: 'Aşağıdakilerden hangisi iyi bir özet metninde yapılmaması gereken bir davranıştır?',
    options: [
      'Metnin ana fikrini korumak',
      'Kendi kişisel yorum ve eleştirilerini metnin yargısıymış gibi eklemek',
      'Tekrarlanan örnekleri elemek',
      'Kendi cümleleriyle kısa ve anlaşılır yazmak',
    ],
    correctIndex: 1,
    explanation:
      'Özet nesnel ve sadık olmalıdır; yazarın söylemediği kişisel yorumları metnin yargısıymış gibi eklemek doğru değildir.',
  },
  {
    id: 'yn7-tr-14',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.14',
    difficulty: 'Orta',
    context:
      'Aşağıdaki cümlelerde noktalama işaretlerinin kullanımı test edilmektedir.',
    visual: {
      kind: 'table',
      title: 'Noktalama Kontrol Tablosu',
      headers: ['Seçenek', 'Örnek Cümle'],
      rows: [
        ['I', 'Bugün çok çalıştım; ancak ödevin yarısı bitti.'],
        ['II', 'Pazardan elma, armut ve muz aldım.'],
        ['III', 'Ne kadar da güzel bir bahar sabahı?'],
        ['IV', 'Öğretmen: “Planlı çalışan kazanır.” dedi.'],
      ],
    },
    stem: 'Numaralanmış cümlelerden hangisinde noktalama yanlışı vardır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'III. cümle soru sormamakta, şaşkınlık ve beğeni bildirmektedir; sonuna soru işareti (?) değil ünlem (!) konmalıdır.',
  },
  {
    id: 'yn7-tr-15',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.15',
    difficulty: 'Orta',
    context:
      '“Bir Hilal Uğruna” temasında bir öğrencinin yazdığı kısa anı metninin sonuna uygun bir geçiş ifadesi seçilecektir.',
    visual: {
      kind: 'quote-box',
      title: 'Anı Metni Boşluk Tamamlama',
      text: '“Dedemin anlattığı cephe hikâyeleri bizi çok etkiledi. —– o gün vatan sevgisinin sadece sözlerle değil, fedakârlıkla yaşatıldığını anladık.”',
    },
    stem: 'Boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
    options: ['Buna rağmen', 'Oysa', 'Çünkü', 'Kısacası'],
    correctIndex: 3,
    explanation:
      'İkinci cümle ilk cümlenin çıkardığı genel sonucu toparladığından “Kısacası” geçiş ifadesi anlam bütünlüğünü sağlar.',
  },
  {
    id: 'yn7-tr-16',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.16',
    difficulty: 'Temel',
    context:
      'Bir sınıf panosunda dört farklı söz sanatına örnek kartlar hazırlanmıştır.',
    visual: {
      kind: 'table',
      title: 'Söz Sanatları Eşleştirme',
      headers: ['Kart', 'Dize / Cümle'],
      rows: [
        ['1', 'Güneş dağların ardından bize gülümsedi.'],
        ['2', 'Bir ah çeksem dağı taşı eritir.'],
        ['3', 'Çocuk bir rüzgâr gibi koşarak kapıdan çıktı.'],
        ['4', 'Karşıki köyün ışıkları yavaşça söndü.'],
      ],
    },
    stem: 'Numaralanmış kartların hangisinde benzetme (teşbih) sanatı vardır?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      '3. kartta çocuk koşma yönünden rüzgâra benzetilmiştir. 1’de kişileştirme, 2’de abartma vardır; 4 düz anlatımdır.',
  },
  {
    id: 'yn7-tr-17',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.17',
    difficulty: 'Orta',
    context:
      'Bir yazım kuralları yarışmasında öğrencilere “de / da” ve “ki” bağlacının yazıldığı dört cümle sorulmuştur.',
    visual: {
      kind: 'card-row',
      title: 'Yazım Yarışması Kartları',
      cards: [
        { label: 'A', value: 'Sınıfta', sub: 'kimse kalmamıştı.' },
        { label: 'B', value: 'Duydumki', sub: 'şehir dışına çıkmışsın.', highlight: true },
        { label: 'C', value: 'Kitabı da', sub: 'çantana koy.' },
        { label: 'D', value: 'Evdeki', sub: 'hesap çarşıya uymaz.' },
      ],
    },
    stem: 'Hangi kartta yazım yanlışı yapılmıştır?',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    explanation:
      '“Duydum ki” ifadesindeki “ki” bağlaçtır ve ayrı yazılmalıdır (“Duydum ki şehir dışına çıkmışsın.”).',
  },
  {
    id: 'yn7-tr-18',
    subjectSlug: 'turkce',
    unitId: 'T.Y.7.1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki grafik bir öğrencinin yazılı anlatım ödevinde hangi bölüme ne kadar zaman ayırdığını göstermektedir.',
    visual: {
      kind: 'pie-chart',
      title: 'Yazma Süreci Zaman Dağılımı',
      slices: [
        { label: 'Planlama', value: 20, color: '#0F2D59', display: '%20' },
        { label: 'Taslak Yazma', value: 50, color: '#047857', display: '%50' },
        { label: 'Düzeltme ve Gözden Geçirme', value: 25, color: '#F59E0B', display: '%25' },
        { label: 'Paylaşma', value: 5, color: '#94A3B8', display: '%5' },
      ],
    },
    stem: 'Bu grafiğe göre öğrenci yazma sürecinde planlama aşamasından sonraki en uzun zamanı hangi aşamaya ayırmıştır?',
    options: ['Planlama', 'Taslak Yazma', 'Düzeltme ve Gözden Geçirme', 'Paylaşma'],
    correctIndex: 1,
    explanation:
      'Grafikte en yüksek pay %50 ile taslak yazma aşamasına aittir.',
  },
  {
    id: 'yn7-tr-19',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.18',
    difficulty: 'Zor',
    context:
      'Bir metinde sebep-sonuç, amaç-sonuç ve koşul cümleleri karşılaştırılmaktadır.',
    visual: {
      kind: 'table',
      title: 'Cümlede Anlam İlişkileri',
      headers: ['No', 'Cümle'],
      rows: [
        ['1', 'Kardeşine yardım etmek için erken uyandı.'],
        ['2', 'Hava çok soğuduğu için maç ertelendi.'],
        ['3', 'Düzenli tekrar yaparsan konuyu kolay kavrarsın.'],
        ['4', 'Türkçe sınavına iyi hazırlanmış.'],
      ],
    },
    stem: 'Buna göre 1, 2 ve 3 numaralı cümlelerdeki anlam ilişkileri sırasıyla aşağıdakilerin hangisinde doğru verilmiştir?',
    options: [
      'Amaç-sonuç / Neden-sonuç / Koşul-sonuç',
      'Neden-sonuç / Amaç-sonuç / Koşul-sonuç',
      'Koşul-sonuç / Neden-sonuç / Amaç-sonuç',
      'Amaç-sonuç / Koşul-sonuç / Neden-sonuç',
    ],
    correctIndex: 0,
    explanation:
      '1: “yardım etmek için” (amaç-sonuç), 2: “soğuduğu için” (gerçekleşmiş neden → neden-sonuç), 3: “yaparsan” (koşul-sonuç).',
  },
  {
    id: 'yn7-tr-20',
    subjectSlug: 'turkce',
    unitId: 'T.O.7.19',
    difficulty: 'Orta',
    context:
      'Aşağıdaki paragrafta anlatım biçimi sorulmaktadır.',
    visual: {
      kind: 'quote-box',
      title: 'Paragraf',
      text: '“Kapıyı açınca taş avlunun serinliği yüzümüze vurdu. Ortadaki küçük havuzda su şırıldıyor, kenarındaki sardunyalar güneşle birlikte kızıl bir şerit oluşturuyordu. Yaşlı ev sahibi gülümseyerek bizi karşıladı.”',
    },
    stem: 'Bu parçanın anlatımında ağır basan anlatım biçimi aşağıdakilerden hangisidir?',
    options: ['Açıklama', 'Tartışma', 'Betimleme', 'Sayısal aktarım'],
    correctIndex: 2,
    explanation:
      'Taş avlunun serinliği, suyun şırıltısı ve kızıl sardunyalar gözümüzde canlandırıldığı için betimleme (izlenim kazandırma) ağır basmaktadır.',
  },

  // ===================== SOSYAL BİLGİLER (10 soru, TYMM SB.7.1–SB.7.3) =====================
  {
    id: 'yn7-sb-1',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.1',
    difficulty: 'Orta',
    context:
      '“Birlikte Yaşamak” öğrenme alanında öğrenciler iletişim engellerini ve çözüm yollarını tabloya yazmıştır.',
    visual: {
      kind: 'table',
      title: 'İletişim Davranışları Tablosu',
      headers: ['Durum', 'Örnek Davranış'],
      rows: [
        ['1', 'Konuşmacının sözünü kesmeden göz teması kurmak'],
        ['2', 'Karşısındakinin yerine kendini koyarak duygusunu anlamak'],
        ['3', 'Dinlemeden kesin hüküm verip etiketlemek'],
        ['4', 'Sorunu çözerken ben dili kullanmak'],
      ],
    },
    stem: 'Tablodaki numaralanmış davranışlardan hangisi sağlıklı iletişimi engeller?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      'Dinlemeden kesin hüküm vermek ve etiketlemek önyargılı yaklaşımdır; iletişimi koparır. Diğer üçü etkili iletişimi güçlendirir.',
  },
  {
    id: 'yn7-sb-2',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.1',
    difficulty: 'Orta',
    context:
      'Bir belediye, şehirdeki parkları ve toplu taşıma araçlarını özel gereksinimli bireyler için erişilebilir hâle getirmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Erişilebilir Şehir Uygulamaları',
      cards: [
        { label: 'Kaldırımlar', value: 'Hissedilebilir yüzey', sub: 'Görme engelli desteği' },
        { label: 'Otobüsler', value: 'Sesli uyarı', sub: 'Düşük tabanlı rampa' },
        { label: 'Web Sitesi', value: 'İşaret dili', sub: 'Bilgiye erişim' },
        { label: 'Amaç', value: 'Fırsat Eşitliği', sub: 'Toplumsal katılım', highlight: true },
      ],
    },
    stem: 'Bu uygulamaların temel amacı aşağıdakilerden hangisidir?',
    options: [
      'Şehir içi ulaşım ücretlerini artırmak',
      'Özel gereksinimli bireylerin toplumsal hayata eşit ve bağımsız katılımını sağlamak',
      'Özel araç kullanımını teşvik etmek',
      'Sadece belirli bir mahallede park sayısını düşürmek',
    ],
    correctIndex: 1,
    explanation:
      'Erişilebilirlik düzenlemeleri tüm vatandaşların eğitim, ulaşım ve sosyal yaşama fırsat eşitliği içinde katılmasını sağlar.',
  },
  {
    id: 'yn7-sb-3',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.1',
    difficulty: 'Orta',
    context:
      'Kitle iletişim araçları ve sosyal medyanın millî meselelerdeki rolü sınıfça tartışılmaktadır.',
    visual: {
      kind: 'quote-box',
      title: 'Dijital Okuryazarlık Notu',
      text: '“Afet, kriz veya millî meselelerle ilgili sosyal medyada dolaşan her bilgi doğrulanmış değildir. Resmî kaynakları kontrol etmek toplumsal dayanışmayı korur.”',
    },
    stem: 'Bu nota göre bilinçli bir dijital vatandaşın öncelikle yapması gereken aşağıdakilerden hangisidir?',
    options: [
      'Her haberi kaynağına bakmadan hızlıca paylaşmak',
      'Bilgiyi güvenilir ve resmî kaynaklardan teyit etmek',
      'Sadece anonim hesaplardan gelen içeriklere inanmak',
      'Kriz anlarında doğru bilgilendirmeyi engellemek',
    ],
    correctIndex: 1,
    explanation:
      'Yanlış bilgi (dezenformasyon) paniği artırır; güvenilir ve resmî kaynaklardan doğrulama yapmak bilinçli medya okuryazarlığının temelidir.',
  },
  {
    id: 'yn7-sb-4',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.2',
    difficulty: 'Orta',
    context:
      '“Evimiz Dünya” öğrenme alanında Türkiye’nin uluslararası insani yardım ve bölgesel barış faaliyetleri kartlarda özetlenmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Türkiye’nin Küresel Rolü',
      cards: [
        { label: 'TİKA', value: 'Kalkınma', sub: 'Eğitim ve altyapı desteği' },
        { label: 'Kızılay', value: 'İnsani Yardım', sub: 'Afet ve sağlık desteği', highlight: true },
        { label: 'AFAD', value: 'Arama-Kurtarma', sub: 'Sınır ötesi afet müdahale' },
        { label: 'Diplomasi', value: 'Arabuluculuk', sub: 'Bölgesel barış çabaları' },
      ],
    },
    stem: 'Bu kartlardaki çalışmalar Türkiye’nin hangi alanda etkinliğini doğrudan göstermektedir?',
    options: [
      'Sadece tarımsal ithalatı artırma',
      'Küresel barış, insani dayanışma ve kalkınma iş birliği',
      'Ülke sınırlarını kapatarak dış dünyadan izole olma',
      'Tarihî eserleri yurt dışına taşıma',
    ],
    correctIndex: 1,
    explanation:
      'TİKA, Kızılay, AFAD ve diplomatik arabuluculuk Türkiye’nin insani yardım ve bölgesel/küresel barışa katkısını ortaya koyar.',
  },
  {
    id: 'yn7-sb-5',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.2',
    difficulty: 'Zor',
    context:
      'Küreselleşmenin günlük yaşama olumlu ve olumsuz etkileri aşağıdaki tabloda karşılaştırılmıştır.',
    visual: {
      kind: 'table',
      title: 'Küreselleşme Etkileri Analizi',
      headers: ['Boyut', 'Örnek Gelişme'],
      rows: [
        ['İletişim', 'Farklı ülkelerdeki bilim insanlarının anlık veri paylaşması'],
        ['Ekonomi', 'Yerel üreticilerin dünya pazarlarına ürün satabilmesi'],
        ['Kültür', 'Yerel dillerin ve geleneklerin tek tip hâle gelme riski'],
      ],
    },
    stem: 'Bu tabloya göre küreselleşme ile ilgili aşağıdakilerden hangisine ulaşılabilir?',
    options: [
      'Yalnızca olumsuz sonuçlar doğurmuştur.',
      'Bilgi ve ticareti hızlandırırken yerel kültürlerin korunmasını da önemli hâle getirmiştir.',
      'Ülkeler arasındaki ulaşımı tamamen durdurmuştur.',
      'Bilimsel iş birliğini imkânsız kılmıştır.',
    ],
    correctIndex: 1,
    explanation:
      'Küreselleşme hem olumlu fırsatlar (bilgi/ticaret ağı) hem de kültürel tek tipleşme gibi dikkat edilmesi gereken riskler barındırır.',
  },
  {
    id: 'yn7-sb-6',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.3',
    difficulty: 'Orta',
    context:
      '“Ortak Mirasımız” öğrenme alanında Osmanlı Devleti’nin Rumeli’de uyguladığı iskân ve istimalet politikaları incelenmektedir.',
    visual: {
      kind: 'card-row',
      title: 'Osmanlı Fetih Politikaları',
      cards: [
        { label: 'İskân', value: 'Yerleştirme', sub: 'Anadolu’dan konargöçerleri taşıma' },
        { label: 'İstimalet', value: 'Hoşgörü', sub: 'Din, dil ve mal güvenliği', highlight: true },
        { label: 'Adalet', value: 'Tahrir & Vergi', sub: 'Ölçülü vergilendirme' },
        { label: 'Sonuç', value: 'Kalıcılık', sub: 'Bölgede huzur ve birlik' },
      ],
    },
    stem: 'İskân ve istimalet politikalarının birlikte uygulanması aşağıdakilerden hangisini doğrudan sağlamıştır?',
    options: [
      'Fethedilen bölgelerde Osmanlı egemenliğinin kalıcı olması ve halkın devlete bağlanması',
      'Balkanlarda ticaretin tamamen sona ermesi',
      'Halkın zorla göç ettirilip şehirlerin boşaltılması',
      'Denizciliğin tamamen bırakılması',
    ],
    correctIndex: 0,
    explanation:
      'İskân ile nüfus/ekonomik canlılık, istimalet (hoşgörü) ile halkın güveni sağlanmış; bu da Balkanlardaki hâkimiyeti kalıcı kılmıştır.',
  },
  {
    id: 'yn7-sb-7',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.3',
    difficulty: 'Orta',
    context:
      'Lale Devri’nde (1718–1730) gerçekleştirilen başlıca yenilikler aşağıdaki tarih kartlarında gösterilmiştir.',
    visual: {
      kind: 'table',
      title: 'Lale Devri (1718–1730) Yenilikleri',
      headers: ['Alan', 'Yenilik'],
      rows: [
        ['Kültür', 'İlk Türk matbaasının kurulması (İbrahim Müteferrika)'],
        ['Sağlık', 'Çiçek aşısının uygulanmaya başlanması'],
        ['Güvenlik', 'Tulumbacılar Ocağının (itfaiye) kurulması'],
        ['Diplomasi', 'Avrupa başkentlerine geçici elçilikler açılması'],
      ],
    },
    stem: 'Bu tabloya bakılarak Lale Devri ile ilgili aşağıdakilerden hangisi söylenebilir?',
    options: [
      'Sadece askerî alanda köklü değişiklikler yapılmıştır.',
      'Bilim, kültür, sağlık ve şehir yaşamına yönelik yeniliklere ağırlık verilmiştir.',
      'Avrupa ile tüm diplomatik ilişkiler kesilmiştir.',
      'Kitap basımı tamamen yasaklanmıştır.',
    ],
    correctIndex: 1,
    explanation:
      'Matbaa, çiçek aşısı, itfaiye örgütü ve geçici elçilikler Lale Devri’nde kültürel, sağlık, sivil güvenlik ve diplomasi alanındaki yenilikleri gösterir.',
  },
  {
    id: 'yn7-sb-8',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.3',
    difficulty: 'Orta',
    context:
      'Osmanlı toplumunda vakıf kültürü sayesinde cami, medrese, şifahane, imaret ve kervansaray gibi yapılar inşa edilmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Vakıf Kültürünün İşlevi',
      text: '“Vakıflar; ihtiyaç sahiplerine ücretsiz yemek dağıtılan imaretlerden, yolcuların konakladığı kervansaraylara ve hastaların tedavi edildiği şifahanelerden sorumlu sivil dayanışma kurumlarıydı.”',
    },
    stem: 'Vakıfların bu özellikleri aşağıdakilerden hangisine en güçlü kanıttır?',
    options: [
      'Toplumda sosyal yardımlaşma ve dayanışma kültürünün kurumsallaştığına',
      'Sağlık hizmetlerinin yalnızca zenginlere verildiğine',
      'Ticaret yollarının güvensiz bırakıldığına',
      'Eğitimin tamamen yurt dışından yönetildiğine',
    ],
    correctIndex: 0,
    explanation:
      'Vakıflar eğitim, sağlık ve yoksullara yardım hizmetlerini karşılıksız sunarak toplumsal dayanışmayı kurumsallaştırmıştır.',
  },
  {
    id: 'yn7-sb-9',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.3',
    difficulty: 'Zor',
    context:
      'Fatih Sultan Mehmet’in 1453’te İstanbul’u fethi hem Türk tarihi hem de dünya tarihi açısından önemli sonuçlar doğurmuştur.',
    visual: {
      kind: 'card-row',
      title: 'İstanbul’un Fethinin Sonuçları',
      cards: [
        { label: 'Siyasi', value: 'Bizans sona erdi', sub: 'Orta Çağ kapandı' },
        { label: 'Ekonomik', value: 'Ticaret yolları', sub: 'Osmanlı denetimi → Coğrafi Keşifler' },
        { label: 'Kültürel', value: 'Bilginler İtalya’ya', sub: 'Rönesans’a katkı', highlight: true },
        { label: 'Osmanlı', value: 'Başkent İstanbul', sub: 'Cihan devleti yolu' },
      ],
    },
    stem: 'Aşağıdakilerden hangisi İstanbul’un fethinin dünya tarihini etkileyen ekonomik sonuçlarından biridir?',
    options: [
      'Osmanlı Devleti’nin Anadolu-Rumeli toprak bütünlüğünü sağlaması',
      'Avrupalıların yeni ticaret yolları arayarak Coğrafi Keşifleri başlatması',
      'İstanbul’un Osmanlı başkenti ilan edilmesi',
      'Topkapı Sarayı’nın inşa edilmesi',
    ],
    correctIndex: 1,
    explanation:
      'İpek ve Baharat yollarının önemli merkezlerinin Osmanlı kontrolüne geçmesi, Avrupalı devletleri yeni ticaret yolları aramaya (Coğrafi Keşifler) yöneltmiştir.',
  },
  {
    id: 'yn7-sb-10',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'SB.7.3',
    difficulty: 'Orta',
    context:
      'Bir tarih öğrencisi Osmanlı’da “değişim ve süreklilik” kavramını incelerken aşağıdaki tabloyu hazırlamıştır.',
    visual: {
      kind: 'table',
      title: 'Tarihsel Kaynaklar — Değişim ve Süreklilik',
      headers: ['Konu', '15. Yüzyıl', '18. Yüzyıl'],
      rows: [
        ['Kitap Çoğaltma', 'El yazması (hattatlar)', 'Matbaa da kullanılmaya başlandı'],
        ['Adalet Anlayışı', 'Kanun ve hakkaniyet', 'Kanun ve hakkaniyet'],
      ],
    },
    stem: 'Bu tablo tarihsel süreçte aşağıdakilerden hangisinin yaşandığını gösterir?',
    options: [
      'Hiçbir alanda yenilik yapılmadığını',
      'Bazı alanlarda yenilikler (değişim) yaşanırken temel değerlerin korunarak sürdüğünü',
      'Adalet anlayışının tamamen terk edildiğini',
      'El yazması eserlerin tamamının yok edildiğini',
    ],
    correctIndex: 1,
    explanation:
      'Kitap çoğaltma yöntemindeki yenilik değişimi, adalet anlayışının devam etmesi ise sürekliliği örneklendirir.',
  },

  // ===================== DİN KÜLTÜRÜ (10 soru, TYMM DKAB.7.1–DKAB.7.2) =====================
  {
    id: 'yn7-din-1',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.1',
    difficulty: 'Temel',
    context:
      'İslam inancında dört büyük meleğin görevleri aşağıdaki tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Dört Büyük Melek ve Görevleri',
      headers: ['Melek', 'Temel Görevi'],
      rows: [
        ['Cebrail (a.s.)', 'Peygamberlere vahiy iletmek'],
        ['Mikâil (a.s.)', 'Tabiat olaylarını ve rızıkları yönetmek'],
        ['İsrafil (a.s.)', 'Kıyamet ve diriliş için sûr’a üflemek'],
        ['Azrail (a.s.)', '?'],
      ],
    },
    stem: 'Tablodaki “?” işareti ile gösterilen görev aşağıdakilerden hangisidir?',
    options: [
      'İnsanların sevap ve günahlarını yazmak',
      'Eceli gelenlerin ruhunu Allah’ın izniyle almak',
      'Kabirde soru sormak',
      'Yağmur ve rüzgârı düzenlemek',
    ],
    correctIndex: 1,
    explanation:
      'Azrail (a.s.), ölüm meleğidir (Melekü’l-Mevt) ve Allah’ın izniyle eceli gelen canlıların ruhunu alır.',
  },
  {
    id: 'yn7-din-2',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.1',
    difficulty: 'Orta',
    context:
      'Meleklere ve diğer gaybi varlıklara iman konusunu çalışan bir öğrenci aşağıdaki kartları hazırlamıştır.',
    visual: {
      kind: 'card-row',
      title: 'Diğer Melekler Görev Kartları',
      cards: [
        { label: 'Kirâmen Kâtibîn', value: 'Yazıcı Melekler', sub: 'Amelleri kaydeder', highlight: true },
        { label: 'Hafaza Melekleri', value: 'Koruyucu', sub: 'Allah’ın izniyle korur' },
        { label: 'Münker – Nekir', value: 'Sorgu Melekleri', sub: 'Kabirde soru sorar' },
        { label: 'İrade', value: 'İtaatkâr', sub: 'Sadece hayır işlerler' },
      ],
    },
    stem: 'Kirâmen Kâtibîn meleklerine inanan bir öğrencinin günlük yaşamında hangi davranışı sergilemesi en beklenendir?',
    options: [
      'Kimse görmediğinde kuralları rahatlıkla çiğnemek',
      'Her söz ve davranışının kayıt altında olduğu bilinciyle sorumlu davranmak',
      'İyiliklerini yalnızca başkaları bilsin diye yapmak',
      'Hatalarını asla düzeltmeye çalışmamak',
    ],
    correctIndex: 1,
    explanation:
      'Amellerin Kirâmen Kâtibîn tarafından kaydedildiğini bilmek kişiye öz denetim, dürüstlük ve sorumluluk bilinci kazandırır.',
  },
  {
    id: 'yn7-din-3',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.1',
    difficulty: 'Orta',
    context:
      'Ahiret hayatının aşamalarını öğrenen bir öğrenci kavram kartlarını sıraya dizmektedir.',
    visual: {
      kind: 'card-row',
      title: 'Ahiret Aşamaları',
      cards: [
        { label: '1', value: 'Kıyamet', sub: 'Dünya hayatının sonu' },
        { label: '2', value: 'Ba’s', sub: 'Yeniden diriliş' },
        { label: '3', value: 'Haşir & Mahşer', sub: 'Toplanma yeri' },
        { label: '4', value: 'Mizan', sub: 'Amellerin tartılması', highlight: true },
      ],
    },
    stem: 'Ahiret inancındaki “Mizan” kavramı aşağıdakilerden hangisini ifade eder?',
    options: [
      'Ölüm anından kıyamete kadar süren kabir hayatı (Berzah)',
      'Dünyadaki iyilik ve kötülüklerin adaletle ölçüldüğü manevi terazi',
      'Yeniden diriliş için sûr’a üflenmesi',
      'Cennetin sekiz kapısından biri',
    ],
    correctIndex: 1,
    explanation:
      'Mizan, hesap gününde insanların dünya hayatında yaptıkları iyilik ve kötülüklerin tam bir adaletle değerlendirildiği manevi terazidir.',
  },
  {
    id: 'yn7-din-4',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda Nâs suresinde geçen bazı ifadeler ve anlamları eşleştirilmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Nâs Suresi Meali (Özet)',
      text: '“De ki: Cinlerden ve insanlardan; insanların kalplerine vesvese veren sinsi vesvesecinin kötülüğünden, insanların Rabbine, insanların Melikine (hükümdarına), insanların İlahına sığınırım.”',
    },
    stem: 'Nâs suresinin verilmek istenen temel mesajı aşağıdakilerden hangisidir?',
    options: [
      'Kötü düşünce ve vesveselere karşı yalnızca Allah’a sığınmak gerektiği',
      'İnsanların dünya malına hiç dokunmaması gerektiği',
      'Zorluklarla karşılaşıldığında umutsuzluğa kapılmak gerektiği',
      'Sadece belirli bir günde dua edilebileceği',
    ],
    correctIndex: 0,
    explanation:
      'Nâs suresi, kalplere kötü telkin (vesvese) veren her türlü kötülükten korunmak için tüm varlıkların Rabbi olan Allah’a sığınmayı öğütler.',
  },
  {
    id: 'yn7-din-5',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.1',
    difficulty: 'Orta',
    context:
      'Bir öğretmen meleklerle insanlar ve cinler arasındaki temel farkları tabloya aktarmıştır.',
    visual: {
      kind: 'table',
      title: 'Varlıklar Karşılaştırma Tablosu',
      headers: ['Özellik', 'Melek', 'İnsan'],
      rows: [
        ['Yaratıldığı madde', 'Nur (ışık)', 'Toprak'],
        ['Görülme durumu', 'Gaybi (duyularla görülmez)', 'Görülebilir'],
        ['İrade / Seçim', 'Daima itaat eder', 'Özgür iradesi vardır'],
      ],
    },
    stem: 'Tabloya göre aşağıdakilerden hangisi yalnızca insanlara ait bir özelliktir?',
    options: [
      'Allah’ın yarattığı bir varlık olması',
      'Özgür iradesiyle iyilik veya kötülüğü seçebilmesi ve bu yüzden sorumlu tutulması',
      'Nurdan yaratılması',
      'Yeme, içme ve uyuma ihtiyacının olmaması',
    ],
    correctIndex: 1,
    explanation:
      'İnsan özgür iradeye sahiptir; seçimleri nedeniyle sorumluluk taşır. Melekler ise nurdan yaratılmış olup yalnızca Allah’ın emirlerine uyarlar.',
  },
  {
    id: 'yn7-din-6',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.2',
    difficulty: 'Orta',
    context:
      '“Hac, Umre ve Kurban” ünitesinde hac ile umre arasındaki benzerlik ve farklar kartlarda gösterilmiştir.',
    visual: {
      kind: 'table',
      title: 'Hac ve Umre Karşılaştırması',
      headers: ['Özellik', 'Hac', 'Umre'],
      rows: [
        ['Hükmü', 'Farz (imkânı olana)', 'Sünnet'],
        ['Zamanı', 'Zilhicce ayının belirli günleri', 'Yılın her zamanında'],
        ['Arafat Vakfesi', 'Var (Farz)', 'Yok'],
        ['İhram, Tavaf, Sa’y', 'Var', 'Var'],
      ],
    },
    stem: 'Tabloya göre aşağıdakilerden hangisi hac ile umrenin ortak unsurlarından biri değildir?',
    options: ['İhrama girmek', 'Kâbe’yi tavaf etmek', 'Safa–Merve arası sa’y yapmak', 'Arafat vakfesi yapmak'],
    correctIndex: 3,
    explanation:
      'Arafat vakfesi yalnızca hac ibadetinde (farz olarak) yapılır; umrede vakfe yoktur.',
  },
  {
    id: 'yn7-din-7',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.2',
    difficulty: 'Temel',
    context:
      'Kâbe etrafında yapılan bazı ibadet kavramları aşağıdaki sözlük kartlarında tanımlanmıştır.',
    visual: {
      kind: 'card-row',
      title: 'Hac Kavramları Kartı',
      cards: [
        { label: 'Tavaf', value: '7 kez dönüş', sub: 'Kâbe’nin etrafında' },
        { label: 'Sa’y', value: 'Safa – Merve', sub: '7 kez gidiş-geliş', highlight: true },
        { label: 'Şavt', value: '1 dönüş', sub: 'Kâbe çevresinde bir tur' },
        { label: 'İhram', value: 'Özel niyet/örtü', sub: 'Yasaklara uyma' },
      ],
    },
    stem: 'Hacer-ül Esved hizasından başlayarak Kâbe’nin etrafında bir kez dönmeye ne ad verilir?',
    options: ['Tavaf', 'Şavt', 'Sa’y', 'Vakfe'],
    correctIndex: 1,
    explanation:
      'Kâbe etrafındaki her bir dönüşe “şavt”, yedi şavtın tamamına ise “tavaf” adı verilir.',
  },
  {
    id: 'yn7-din-8',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.2',
    difficulty: 'Orta',
    context:
      'Kurban ibadetinin toplumsal ve kültürel yansımaları bir afişte özetlenmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Kurban ve Toplumsal Dayanışma',
      text: '“Kurban; yalnızca et kesmek değil, Allah’a yakınlaşma, şükretme, kırgınlıkları giderme ve ihtiyaç sahipleriyle paylaşarak kardeşliği güçlendirme ibadetidir.”',
    },
    stem: 'Bu açıklamaya göre kurban ibadetinin toplumumuza kazandırdığı en önemli değer aşağıdakilerden hangisidir?',
    options: [
      'Bireysellik ve paylaşmadan uzak durma',
      'Yardımlaşma, dayanışma ve sosyal adalet bilinci',
      'Yalnızca kendi ailesini düşünme',
      'İsrafı artırma',
    ],
    correctIndex: 1,
    explanation:
      'Kurban kesen kişinin etini akrabaları ve ihtiyaç sahipleriyle paylaşması toplumsal dayanışmayı ve kardeşlik bağlarını güçlendirir.',
  },
  {
    id: 'yn7-din-9',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.2',
    difficulty: 'Orta',
    context:
      'Kâfirûn suresinin mesajı üzerine bir sınıf etkinliğinde aşağıdaki meal okunmuştur.',
    visual: {
      kind: 'quote-box',
      title: 'Kâfirûn Suresi (Son Ayet Meali)',
      text: '“...Ben sizin taptıklarınıza tapacak değilim. Siz de benim taptığıma tapacak değilsiniz. Sizin dininiz size, benim dinim banadır.”',
    },
    stem: 'Kâfirûn suresi ile ilgili aşağıdakilerden hangisine ulaşılabilir?',
    options: [
      'İnançta tavizsiz olunması gerektiğini ve herkesin kendi inancının sorumluluğunu taşıdığını bildirir.',
      'İnsanların zorla aynı inanca sokulmasını emreder.',
      'Sadece kurban kesme kurallarını anlatır.',
      'Hac günlerinin takvimini açıklar.',
    ],
    correctIndex: 0,
    explanation:
      'Kâfirûn suresi tevhit inancında net ve kararlı duruşu ifade ederken “Sizin dininiz size, benim dinim banadır” ilkesiyle inançta zorlama olmadığını vurgular.',
  },
  {
    id: 'yn7-din-10',
    subjectSlug: 'din-kulturu',
    unitId: 'DKAB.7.2',
    difficulty: 'Zor',
    context:
      'Bir öğrenci, hac ibadeti sırasında farklı milletlerden ve dillerden milyonlarca insanın aynı beyaz ihramı giydiğini gözlemlemiştir.',
    visual: {
      kind: 'chat',
      title: 'Hac İbadeti Üzerine Sohbet',
      messages: [
        { sender: 'Salih', text: 'Herkesin sade beyaz ihram giymesi ne anlam taşıyor?', time: '11:20', align: 'left' },
        { sender: 'Bilal', text: 'Statü, zenginlik ve ırk farkı olmadan tüm insanların Allah katında eşit olduğunu gösteriyor.', time: '11:22', align: 'right' },
      ],
    },
    stem: 'Bu sohbete göre ihram uygulamasının öne çıkardığı evrensel mesaj aşağıdakilerden hangisidir?',
    options: ['Üstünlük yarışı', 'Eşitlik ve kardeşlik', 'Ticari rekabet', 'Yalnızlaşma'],
    correctIndex: 1,
    explanation:
      'İhram, dünya makam ve servet göstergelerini bir kenara bırakarak tüm insanların eşitliğini ve kardeşliğini simgeler.',
  },

  // ===================== İNGİLİZCE (10 soru, TYMM A2.3 Theme 1–4) =====================
  {
    id: 'yn7-eng-1',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.1',
    difficulty: 'Temel',
    context:
      'Theme 1 (School Life & Education): Read the notice board about weekly school clubs.',
    visual: {
      kind: 'table',
      title: 'Atatürk Secondary School — Club Schedule',
      headers: ['Club', 'Day', 'Room', 'Fee'],
      rows: [
        ['Robotics Club', 'Monday', 'Lab 2', 'Free'],
        ['Drama Club', 'Wednesday', 'Hall A', 'Free'],
        ['Chess Club', 'Friday', 'Room 104', 'Free'],
      ],
    },
    stem: 'Kerem loves acting on stage and practicing dialogues. Which day should he join a club?',
    options: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
    correctIndex: 1,
    explanation:
      'Acting on stage matches the Drama Club, which meets on Wednesday in Hall A.',
  },
  {
    id: 'yn7-eng-2',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.1',
    difficulty: 'Orta',
    context:
      'Read the short chat between two 7th-grade students preparing for a school project.',
    visual: {
      kind: 'chat',
      title: 'School Life Chat',
      messages: [
        { sender: 'Ece', text: 'What is your favorite subject this term?', time: '15:10', align: 'left' },
        { sender: 'Mert', text: 'I really enjoy Science because we do interesting experiments in the lab.', time: '15:12', align: 'right' },
      ],
    },
    stem: 'Why does Mert like Science?',
    options: [
      'Because he never does homework.',
      'Because he enjoys doing experiments in the lab.',
      'Because the class is always outdoors.',
      'Because he dislikes lab work.',
    ],
    correctIndex: 1,
    explanation:
      'Mert explicitly says “because we do interesting experiments in the lab.”',
  },
  {
    id: 'yn7-eng-3',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.2',
    difficulty: 'Orta',
    context:
      'Theme 2 (Classroom Life & Learning): The school library tracks the number of digital and printed books read by 7th graders.',
    visual: {
      kind: 'bar-chart',
      title: 'Books Read This Term (Numbers 500–1000)',
      unit: 'books',
      labels: ['7-A', '7-B', '7-C', '7-D'],
      series: [{ name: 'Books', color: '#0F2D59', values: [650, 820, 540, 790] }],
    },
    stem: 'Which sentence correctly reports the data for class 7-B?',
    options: [
      'Class 7-B read six hundred and fifty books.',
      'Class 7-B read eight hundred and twenty books.',
      'Class 7-B read five hundred and forty books.',
      'Class 7-B read seven hundred and ninety books.',
    ],
    correctIndex: 1,
    explanation:
      '820 is read in English as “eight hundred and twenty.”',
  },
  {
    id: 'yn7-eng-4',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.2',
    difficulty: 'Orta',
    context:
      'Read the ordinal celebration card from the school anniversary poster.',
    visual: {
      kind: 'card-row',
      title: 'School Milestone Dates (Ordinal Numbers)',
      cards: [
        { label: 'Library', value: '50th year', sub: 'fiftieth' },
        { label: 'Science Fair', value: '62nd event', sub: 'sixty-second' },
        { label: 'Sports Day', value: '75th festival', sub: '?', highlight: true },
        { label: 'School Building', value: '100th year', sub: 'one hundredth' },
      ],
    },
    stem: 'Which option correctly writes the ordinal number “75th”?',
    options: ['seventy-five', 'seventy-fifth', 'seventeenth', 'seventieth-five'],
    correctIndex: 1,
    explanation:
      '75th in English is written as “seventy-fifth.”',
  },
  {
    id: 'yn7-eng-5',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.2',
    difficulty: 'Orta',
    context:
      'Read the teacher’s classroom rule about digital learning tools.',
    visual: {
      kind: 'quote-box',
      title: 'Classroom Notice',
      text: '“You can use your tablets to look up new vocabulary and watch educational videos during group work, but please turn off game notifications.”',
    },
    stem: 'According to the notice, students are allowed to use tablets for —–.',
    options: [
      'playing video games during lessons',
      'checking new words and watching educational videos',
      'texting friends during exams',
      'sharing game notifications with the class',
    ],
    correctIndex: 1,
    explanation:
      'The notice permits using tablets “to look up new vocabulary and watch educational videos.”',
  },
  {
    id: 'yn7-eng-6',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.3',
    difficulty: 'Orta',
    context:
      'Theme 3 (Personal Life & Well-Being): Read the dialogue at the school clinic.',
    visual: {
      kind: 'chat',
      title: 'Health Advice Dialogue',
      messages: [
        { sender: 'Ali', text: 'I feel terrible. I have a sore throat and a bad cough.', time: '10:05', align: 'left' },
        { sender: 'Nurse', text: 'You should drink warm herbal tea and rest at home. You shouldn’t drink cold water.', time: '10:06', align: 'right' },
      ],
    },
    stem: 'What advice does the nurse give to Ali?',
    options: [
      'He should go running outside.',
      'He should drink cold water.',
      'He should drink warm herbal tea and rest.',
      'He shouldn’t stay at home.',
    ],
    correctIndex: 2,
    explanation:
      'The nurse advises Ali to drink warm herbal tea and rest at home, and warns him not to drink cold water.',
  },
  {
    id: 'yn7-eng-7',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.3',
    difficulty: 'Orta',
    context:
      'Read the weekly screen-time survey about digital balance and well-being.',
    visual: {
      kind: 'pie-chart',
      title: 'Student Daily Free-Time Routine',
      slices: [
        { label: 'Outdoor Sports', value: 30, color: '#047857', display: '30%' },
        { label: 'Social Media', value: 45, color: '#DC2626', display: '45%' },
        { label: 'Reading & Hobbies', value: 25, color: '#0F2D59', display: '25%' },
      ],
    },
    stem: 'Which advice best helps this student improve digital balance?',
    options: [
      'You should spend more time scrolling late at night.',
      'You should reduce social media time and spend more time on offline hobbies.',
      'You shouldn’t read any printed books.',
      'You should stop doing outdoor sports.',
    ],
    correctIndex: 1,
    explanation:
      'Spending 45% of free time on social media is high; reducing screen time and focusing on offline hobbies creates better well-being.',
  },
  {
    id: 'yn7-eng-8',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.3',
    difficulty: 'Temel',
    context:
      'Look at the pros and cons table of social media created in English class.',
    visual: {
      kind: 'table',
      title: 'Social Media: Pros vs Cons',
      headers: ['Pros (+)', 'Cons (−)'],
      rows: [
        ['Easy communication with friends', 'Too much screen time hurts eyes'],
        ['Useful educational channels', 'Cyberbullying and false news'],
      ],
    },
    stem: 'Which statement is listed as a negative side (con) of social media?',
    options: [
      'Easy communication with friends',
      'Useful educational channels',
      'Cyberbullying and false news',
      'Quick language practice',
    ],
    correctIndex: 2,
    explanation:
      '“Cyberbullying and false news” is in the Cons (−) column.',
  },
  {
    id: 'yn7-eng-9',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.4',
    difficulty: 'Orta',
    context:
      'Theme 4 (Family Life & Home): Read the family weekend hobby cards.',
    visual: {
      kind: 'card-row',
      title: 'Weekend Family Activities',
      cards: [
        { label: 'Grandparents', value: 'Gardening', sub: 'Growing tomatoes' },
        { label: 'Parents', value: 'Board Games', sub: 'Playing chess together' },
        { label: 'Sister', value: 'Painting', sub: 'Watercolors at home' },
        { label: 'Me', value: 'Baking', sub: 'Making apple pie', highlight: true },
      ],
    },
    stem: 'What do the parents enjoy doing together at home?',
    options: ['Gardening', 'Playing board games', 'Painting watercolors', 'Baking apple pie'],
    correctIndex: 1,
    explanation:
      'The card for Parents lists “Board Games — Playing chess together.”',
  },
  {
    id: 'yn7-eng-10',
    subjectSlug: 'ingilizce',
    unitId: 'ENG.7.4',
    difficulty: 'Zor',
    context:
      'Read the paragraph about the generation gap inside a family.',
    visual: {
      kind: 'quote-box',
      title: 'Family Life Blog',
      text: '“My grandfather prefers reading printed newspapers and talking face to face, while my younger brother loves digital e-books and instant messages. Every Sunday, we sit together at dinner without phones so we can understand each other better.”',
    },
    stem: 'How does the family reduce the generation gap every Sunday?',
    options: [
      'By using phones during dinner',
      'By sitting together at dinner without phones and talking',
      'By never reading newspapers or e-books',
      'By eating dinner in separate rooms',
    ],
    correctIndex: 1,
    explanation:
      'They have dinner together without phones every Sunday so they can communicate and understand each other better.',
  },
];
