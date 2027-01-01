import { QuizQuestion } from '../types/lgs';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // TÜRKÇE
  {
    id: 'q-tr-1',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: '“Sanatçı, son romanında okurları derinden sarsan bir dil kullanmış.” cümlesindeki “sarsmak” sözcüğünün anlamı aşağıdakilerden hangisidir?',
    options: [
      'Fiziksel olarak sallamak',
      'Güçlü bir biçimde etkilemek',
      'Zor durumda bırakmak',
      'Hareketini hızlandırmak',
    ],
    correctIndex: 1,
    explanation:
      '“Sarsmak” burada gerçek anlamı olan sallamaktan uzaklaşarak okuru duygusal ve düşünsel açıdan güçlü biçimde etkilemek anlamında (mecaz) kullanılmıştır.',
  },
  {
    id: 'q-tr-2',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde amaç-sonuç ilişkisi vardır?',
    options: [
      'Yağmur yağdığı için pikniği erteledik.',
      'Düzenli tekrar yaparsan netlerin artar.',
      'Sınava yetişmek üzere evden erken çıktı.',
      'Kitap okuma alışkanlığı kelime dağarcığını geliştirir.',
    ],
    correctIndex: 2,
    explanation:
      '“Sınava yetişmek üzere” ifadesinde eylemin hangi hedefle (amaçla) yapıldığı belirtilmektedir. Diğer seçenekler neden-sonuç, koşul-sonuç ve genel yargı cümleleridir.',
  },
  {
    id: 'q-tr-3',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    stem: '“Bir işi başarmak için sadece istemek yetmez. Her gün küçük ama istikrarlı adımlar atmak gerekir. Thomas Edison’un ‘Deha yüzde bir ilham, yüzde doksan dokuz terdir.’ sözü de bunu kanıtlar.” Bu parçada aşağıdaki düşünceyi geliştirme yollarından hangisi kullanılmıştır?',
    options: [
      'Benzetme',
      'Tanık gösterme',
      'Sayısal verilerden yararlanma',
      'Tanımlama',
    ],
    correctIndex: 1,
    explanation:
      'Yazar düşüncesini desteklemek için Thomas Edison’un adını ve doğrudan sözünü birlikte kullanmıştır; bu yöntem tanık göstermedir.',
  },
  {
    id: 'q-tr-4',
    subjectSlug: 'turkce',
    unitId: 'tr-4',
    difficulty: 'Orta',
    stem: '“Kitabını bitirmeden uyuyamayan çocuk, sabah erkenden kalkıp okulun yolunu tuttu.” cümlesinde altı çizili olmasa da kaç tane fiilimsi vardır?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      'Fiilimsiler: “bitir-meden” (zarf-fiil), “uyu-yama-yan” (sıfat-fiil) ve “kalk-ıp” (zarf-fiil) olmak üzere toplam 3 tanedir.',
  },
  {
    id: 'q-tr-5',
    subjectSlug: 'turkce',
    unitId: 'tr-5',
    difficulty: 'Orta',
    stem: '“Usta marangoz, atölyedeki ceviz masayı özenle cilaladı.” cümlesinde aşağıdakilerden hangisi belirtili nesnedir?',
    options: [
      'Usta marangoz',
      'atölyedeki ceviz masayı',
      'özenle',
      'cilaladı',
    ],
    correctIndex: 1,
    explanation:
      'Yüklem “cilaladı”, özne “Usta marangoz”dur. “Neyi cilaladı?” sorusunun cevabı olan “atölyedeki ceviz masayı” belirtili nesnedir.',
  },
  {
    id: 'q-tr-6',
    subjectSlug: 'turkce',
    unitId: 'tr-6',
    difficulty: 'Zor',
    stem: 'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
    options: [
      'Biliyorum ki bu çalışma sana çok katkı sağlayacak.',
      'Masadaki defteri bana uzatır mısın?',
      'Toplantı 14 Kasım Salı günü yapılacak.',
      'Sen de mi bizimle gelmiyeceksin?',
    ],
    correctIndex: 3,
    explanation:
      'Konuşma dilindeki daralma yazı diline aktarılmaz; “gelmiyeceksin” değil “gelmeyeceksin” şeklinde yazılmalıdır.',
  },

  // MATEMATİK
  {
    id: 'q-mat-1',
    subjectSlug: 'matematik',
    unitId: 'mat-1',
    difficulty: 'Temel',
    stem: 'İki zilden biri 18 dakikada bir, diğeri 24 dakikada bir çalmaktadır. İkisi birlikte saat 09.00’da çaldığına göre tekrar birlikte en erken saat kaçta çalarlar?',
    options: ['09.48', '10.00', '10.12', '10.24'],
    correctIndex: 2,
    explanation:
      'EKOK(18, 24) = 72 dakikadır. 72 dakika = 1 saat 12 dakika. 09.00 + 1 saat 12 dakika = 10.12.',
  },
  {
    id: 'q-mat-2',
    subjectSlug: 'matematik',
    unitId: 'mat-2',
    difficulty: 'Orta',
    stem: '(2⁵ × 2⁻²) ÷ 2⁻¹ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['2²', '2³', '2⁴', '2⁶'],
    correctIndex: 2,
    explanation:
      'Pay: 2⁵⁺⁽⁻²⁾ = 2³. Bölme: 2³ ÷ 2⁻¹ = 2³⁻⁽⁻¹⁾ = 2⁴.',
  },
  {
    id: 'q-mat-3',
    subjectSlug: 'matematik',
    unitId: 'mat-3',
    difficulty: 'Temel',
    stem: '√50 + √32 − √18 işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['4√2', '5√2', '6√2', '8√2'],
    correctIndex: 2,
    explanation:
      '√50 = 5√2, √32 = 4√2, √18 = 3√2. İşlem: 5√2 + 4√2 − 3√2 = 6√2.',
  },
  {
    id: 'q-mat-4',
    subjectSlug: 'matematik',
    unitId: 'mat-4',
    difficulty: 'Orta',
    stem: 'Bir sınıftaki 30 öğrencinin 12’si kız, 18’i erkektir. Bu veri bir daire grafiğinde gösterildiğinde kız öğrencilere ait merkez açı kaç derece olur?',
    options: ['108°', '120°', '144°', '160°'],
    correctIndex: 2,
    explanation:
      'Oran: 12 / 30 = 2 / 5. Merkez açı: (2 / 5) × 360° = 144°.',
  },
  {
    id: 'q-mat-5',
    subjectSlug: 'matematik',
    unitId: 'mat-5',
    difficulty: 'Orta',
    stem: 'x² − 49 cebirsel ifadesinin çarpanlarına ayrılmış hâli aşağıdakilerden hangisidir?',
    options: [
      '(x − 7)²',
      '(x − 7)(x + 7)',
      '(x + 7)²',
      '(x − 49)(x + 1)',
    ],
    correctIndex: 1,
    explanation:
      'İki kare farkı özdeşliği: a² − b² = (a − b)(a + b). 49 = 7² olduğundan sonuç (x − 7)(x + 7) olur.',
  },
  {
    id: 'q-mat-6',
    subjectSlug: 'matematik',
    unitId: 'mat-6',
    difficulty: 'Zor',
    stem: 'Dikey yüksekliği 1,8 m ve yatay uzunluğu 4,5 m olan bir rampanın eğimi aşağıdakilerden hangisidir?',
    options: ['0,25', '0,30', '0,40', '0,45'],
    correctIndex: 2,
    explanation:
      'Eğim = Dikey / Yatay = 1,8 / 4,5 = 18 / 45 = 2 / 5 = 0,40.',
  },

  // FEN BİLİMLERİ
  {
    id: 'q-fen-1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: 'Aşağıdaki tarihlerden hangisinde Dünya’nın her yerinde gece ve gündüz süreleri eşittir?',
    options: ['21 Haziran', '21 Aralık', '23 Eylül', '1 Ocak'],
    correctIndex: 2,
    explanation:
      '21 Mart ve 23 Eylül ekinoks tarihlerinde Güneş ışınları ekvatora dik gelir ve tüm dünyada 12 saat gece, 12 saat gündüz yaşanır.',
  },
  {
    id: 'q-fen-2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-2',
    difficulty: 'Orta',
    stem: 'Bir DNA molekülünde toplam 1200 nükleotid bulunmaktadır. Bu DNA’da 250 adet Adenin (A) olduğuna göre kaç adet Guanin (G) nükleotidi vardır?',
    options: ['250', '350', '450', '500'],
    correctIndex: 1,
    explanation:
      'A = T olduğundan T = 250 (A + T = 500). Kalan: 1200 − 500 = 700 (G + C). G = C olduğundan G = 700 ÷ 2 = 350.',
  },
  {
    id: 'q-fen-3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-3',
    difficulty: 'Orta',
    stem: 'Sıvı basıncının derinlikle doğru orantılı olduğunu ispatlamak isteyen bir öğrenci deneyinde hangi iki değişkeni sabit tutmalıdır?',
    options: [
      'Derinlik ve sıvı cinsi',
      'Sıvı cinsi ve yerçekimi ortamı',
      'Kabın şekli ve derinlik',
      'Sıvı hacmi ve derinlik',
    ],
    correctIndex: 1,
    explanation:
      'Bağımsız değişken derinlik ise yalnızca derinlik değiştirilmelidir; sıvının cinsi (yoğunluğu) ve ortam sabit tutulmalıdır.',
  },
  {
    id: 'q-fen-4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-4',
    difficulty: 'Temel',
    stem: 'Bir kimyasal tepkime sonunda aşağıdakilerden hangisi kesinlikle korunur?',
    options: [
      'Molekül sayısı',
      'Maddelerin rengi',
      'Toplam kütle',
      'Gaz hacmi',
    ],
    correctIndex: 2,
    explanation:
      'Kapalı kapta gerçekleşen tüm kimyasal tepkimelerde toplam kütle, atom sayısı ve atom cinsi her zaman korunur.',
  },
  {
    id: 'q-fen-5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-5',
    difficulty: 'Zor',
    stem: 'Sürtünmesiz bir eğik düzlemin yüksekliği 2 m, uzunluğu 6 m’dir. 300 N ağırlığındaki bir yükü sabit hızla yukarı çıkarmak için gereken kuvvet kaç Newton’dur?',
    options: ['50 N', '100 N', '150 N', '200 N'],
    correctIndex: 1,
    explanation:
      'F × l = P × h → F × 6 = 300 × 2 → F = 600 ÷ 6 = 100 N.',
  },

  // T.C. İNKILAP TARİHİ
  {
    id: 'q-ink-1',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    stem: 'Mustafa Kemal’in çok uluslu Osmanlı Devleti’ni olumsuz etkilediğini gözlemlediği ve Fransız İhtilali ile dünyaya yayılan fikir akımı hangisidir?',
    options: ['Sanayileşme', 'Milliyetçilik', 'Sömürgecilik', 'Aydınlanma'],
    correctIndex: 1,
    explanation:
      'Fransız İhtilali’nin yaydığı milliyetçilik (ulusçuluk) akımı imparatorluklar içinde yaşayan azınlıkların bağımsızlık isyanlarına yol açmıştır.',
  },
  {
    id: 'q-ink-2',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: 'Millî Mücadele’nin amaç, gerekçe ve yönteminin ilk kez belirlendiği belge aşağıdakilerden hangisidir?',
    options: [
      'Amasya Genelgesi',
      'Erzurum Kongresi',
      'Misak-ı Millî',
      'Sevr Antlaşması',
    ],
    correctIndex: 0,
    explanation:
      '22 Haziran 1919’da yayımlanan Amasya Genelgesi ile “Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.” denilerek gerekçe, “Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.” denilerek amaç ve yöntem ortaya konmuştur.',
  },
  {
    id: 'q-ink-3',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-3',
    difficulty: 'Orta',
    stem: 'TBMM’nin uluslararası alanda imzaladığı ve Doğu Cephesi’ni kapatan ilk askerî-siyasi başarı belgesi hangisidir?',
    options: [
      'Moskova Antlaşması',
      'Ankara Antlaşması',
      'Gümrü Antlaşması',
      'Mudanya Ateşkes Antlaşması',
    ],
    correctIndex: 2,
    explanation:
      'Ermenistan ile 3 Aralık 1920’de imzalanan Gümrü Antlaşması, TBMM’nin ilk askerî ve siyasi zaferidir.',
  },
  {
    id: 'q-ink-4',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-4',
    difficulty: 'Temel',
    stem: 'Türkiye’de eğitim-öğretim kurumlarının tek çatı altında birleştirilmesini sağlayan kanun aşağıdakilerden hangisidir?',
    options: [
      'Soyadı Kanunu',
      'Tevhid-i Tedrisat Kanunu',
      'Kabotaş Kanunu',
      'Takrir-i Sükûn Kanunu',
    ],
    correctIndex: 1,
    explanation:
      '3 Mart 1924’te kabul edilen Tevhid-i Tedrisat (Öğretim Birliği) Kanunu ile tüm okullar Millî Eğitim Bakanlığı’na bağlanmıştır.',
  },

  // DİN KÜLTÜRÜ
  {
    id: 'q-din-1',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    stem: 'Güneş’in doğuş ve batış saatlerinin belirli bir düzen içinde gerçekleşmesi evrendeki hangi yasaya örnektir?',
    options: [
      'Biyolojik yasa',
      'Toplumsal yasa',
      'Fiziksel yasa',
      'Ekonomik yasa',
    ],
    correctIndex: 2,
    explanation:
      'Madde, enerji, gök cisimlerinin hareketleri ve doğa olayları fiziksel yasalar kapsamındadır.',
  },
  {
    id: 'q-din-2',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    stem: 'Aşağıdakilerden hangisi sadaka-i cariye kapsamında değerlendirilir?',
    options: [
      'Ramazan ayında verilen fitre',
      'İhtiyaç sahibine yapılan bir kerelik gıda yardımı',
      'İnsanların yararlanması için okul veya çeşme yaptırmak',
      'Güler yüzlü davranmak',
    ],
    correctIndex: 2,
    explanation:
      'Okul, hastane, köprü veya çeşme yaptırmak gibi insanlığın sürekli faydalandığı hayır işleri sadaka-i cariyedir.',
  },
  {
    id: 'q-din-3',
    subjectSlug: 'din-kulturu',
    unitId: 'din-3',
    difficulty: 'Temel',
    stem: 'Aşağıdakilerden hangisi İslam dininin korunmasını esas aldığı beş temel değerden (Zarurat-ı Hamse) biri değildir?',
    options: [
      'Canın korunması',
      'Malın korunması',
      'Şöhretin korunması',
      'Aklın korunması',
    ],
    correctIndex: 2,
    explanation:
      'Beş temel değer can, mal, nesil, akıl ve dinin korunmasıdır. Şöhret bunlardan biri değildir.',
  },
  {
    id: 'q-din-4',
    subjectSlug: 'din-kulturu',
    unitId: 'din-4',
    difficulty: 'Orta',
    stem: 'Hz. Muhammed’in önemli kararlar almadan önce sahabeleriyle fikir alışverişinde bulunması aşağıdaki kavramlardan hangisiyle ifade edilir?',
    options: ['İstişare', 'Tevekkül', 'Sabır', 'Tefekkür'],
    correctIndex: 0,
    explanation:
      'Önemli konularda bilgili ve güvenilir kişilere danışarak ortak karar alma yöntemine istişare denir.',
  },

  // İNGİLİZCE
  {
    id: 'q-eng-1',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Temel',
    stem: 'Selin: “Are you doing anything tomorrow evening? Shall we go to the cinema?”\nEfe: “_______ I have to visit my grandparents.”\nChoose the best option to complete the dialogue.',
    options: [
      'Sure, what time does it start?',
      'That sounds great, I’ll be there.',
      'I’d love to, but I can’t make it.',
      'Of course, count me in!',
    ],
    correctIndex: 2,
    explanation:
      'Efe, büyükanne ve büyükbabasını ziyaret edeceği şeklinde bir mazeret sunduğu için daveti reddeden ifade (“I’d love to, but I can’t make it.”) seçilmelidir.',
  },
  {
    id: 'q-eng-2',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Temel',
    stem: '“Kerem really loves pop music, but he _______ listening to classical music because he finds it boring.”',
    options: ['is fond of', 'prefers', 'can’t stand', 'is crazy about'],
    correctIndex: 2,
    explanation:
      '“because he finds it boring” (çünkü sıkıcı buluyor) ifadesi olumsuz bir tutum gerektirir: “can’t stand” (tahammül edemez).',
  },
  {
    id: 'q-eng-3',
    subjectSlug: 'ingilizce',
    unitId: 'eng-3',
    difficulty: 'Orta',
    stem: '“First, crack two eggs into a bowl. _______, add a glass of milk and whisk them well.”',
    options: ['Finally', 'Next', 'Before', 'Never'],
    correctIndex: 1,
    explanation:
      'İlk adım (“First”) verildikten sonra tarifin ikinci adımına geçerken “Next” / “Then” bağlacı kullanılır.',
  },
  {
    id: 'q-eng-4',
    subjectSlug: 'ingilizce',
    unitId: 'eng-4',
    difficulty: 'Orta',
    stem: 'Secretary: “Hello, Blue Star Office. How may I help you?”\nCaller: “Could I speak to Mr. Yılmaz, please?”\nSecretary: “_______ I’ll put you through.”',
    options: [
      'He is out of the office right now.',
      'Sorry, you dialed the wrong number.',
      'Hold on a moment, please.',
      'Please call back next week.',
    ],
    correctIndex: 2,
    explanation:
      'Sekreter “I’ll put you through” (sizi bağlıyorum) dediğine göre hemen öncesinde hatta beklemesini istemelidir: “Hold on a moment, please.”',
  },
];

export function getQuestionsBySubject(subjectSlug: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.subjectSlug === subjectSlug);
}

export function getQuestionsBySession(session: 'sozel' | 'sayisal'): QuizQuestion[] {
  const sozelSlugs = new Set(['turkce', 'inkilap-tarihi', 'din-kulturu', 'ingilizce']);
  return QUIZ_QUESTIONS.filter((q) =>
    session === 'sozel' ? sozelSlugs.has(q.subjectSlug) : !sozelSlugs.has(q.subjectSlug)
  );
}
