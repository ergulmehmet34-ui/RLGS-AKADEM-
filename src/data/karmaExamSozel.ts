import { QuizQuestion } from '../types/lgs';

/**
 * 1–3. Ünite Karma Deneme — Sözel Bölüm (50 Soru)
 * Türkçe: 20 (7 tr-1 + 7 tr-2 + 6 tr-3)
 * İnkılap Tarihi: 10 (3 ink-1 + 4 ink-2 + 3 ink-3)
 * Din Kültürü: 10 (3 din-1 + 4 din-2 + 3 din-3)
 * İngilizce: 10 (3 eng-1 + 4 eng-2 + 3 eng-3)
 */
export const KARMA_SOZEL_QUESTIONS: QuizQuestion[] = [
  // ===================== TÜRKÇE (20 Soru: 7 tr-1 + 7 tr-2 + 6 tr-3) =====================
  {
    id: 'km-tr-1',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: '“Kırık” sözcüğü aşağıdaki cümlelerin hangisinde mecaz anlamıyla kullanılmıştır?',
    options: [
      'Masadaki kırık bardağı çöpe attı.',
      'Kırık sandalyeyi tamir etmek için çivi aldı.',
      'Arkadaşına karşı içi hâlâ çok kırıktı.',
      'Rüzgâr kırık camdan içeri giriyordu.',
    ],
    correctIndex: 2,
    explanation:
      '“İçi kırık olmak” fiziksel parçalanmayı değil, duygusal incinmişliği ve gücenmeyi ifade ettiği için mecaz anlamdır.',
  },
  {
    id: 'km-tr-2',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde bir bilim dalına özgü terim anlamlı sözcük kullanılmıştır?',
    options: [
      'Hücre duvarı bitkilere dayanıklılık sağlar.',
      'Sabahki yürüyüşte oldukça yorulduk.',
      'Yeni aldığı mont soğuktan iyi koruyor.',
      'Kardeşimle birlikte bulmaca çözdük.',
    ],
    correctIndex: 0,
    explanation:
      '“Hücre duvarı” biyoloji bilimine ait özel bir kavram olduğu için terim anlamlıdır.',
  },
  {
    id: 'km-tr-3',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: '“Bu kadar önemli bir kararı kılı kırk yararak almamız gerekir.” cümlesindeki deyimin anlamı nedir?',
    options: [
      'Acele ederek çabucak karar vermek',
      'Her ayrıntıyı titizlikle ve uzun uzun incelemek',
      'Başkalarının fikrini hiç dinlememek',
      'İşi şansa ve tesadüfe bırakmak',
    ],
    correctIndex: 1,
    explanation:
      '“Kılı kırk yarmak” en küçük ayrıntıyı bile gözden kaçırmadan aşırı titiz davranmak anlamına gelir.',
  },
  {
    id: 'km-tr-4',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: 'Aşağıdaki atasözlerinden hangisi “tutumlu olmanın önemini” vurgular?',
    options: [
      'İyilik eden iyilik bulur.',
      'Ak akçe kara gün içindir.',
      'Güneş girmeyen eve doktor girer.',
      'Tatlı dil yılanı deliğinden çıkarır.',
    ],
    correctIndex: 1,
    explanation:
      '“Ak akçe kara gün içindir.” atasözü zor zamanlar için birikim ve tasarruf yapmanın gereğini anlatır.',
  },
  {
    id: 'km-tr-5',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: '“Çıkmak” sözcüğü aşağıdakilerin hangisinde “sona ermek, bitmek” anlamında kullanılmıştır?',
    options: [
      'Sabah erkenden evden çıktı.',
      'Bu ayın sonuyla birlikte kış çıktı.',
      'Merdivenleri hızlıca yukarı çıktı.',
      'Bahçedeki çiçekler topraktan çıktı.',
    ],
    correctIndex: 1,
    explanation:
      '“Kış çıktı” ifadesi mevsimin sona erdiğini, bittiğini bildirir.',
  },
  {
    id: 'km-tr-6',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: '“Sanatçı, eserlerinde Anadolu insanının yüreğine dokunan yalın bir dil tercih ediyor.” cümlesindeki “yüreğine dokunmak” söz öbeğinin anlamı aşağıdakilerden hangisidir?',
    options: [
      'İnsanları derinden duygulandırıp etkilemek',
      'Sağlık sorunlarını anlatmak',
      'Zor ve anlaşılmaz kelimeler seçmek',
      'Tarihî olayları sıralamak',
    ],
    correctIndex: 0,
    explanation:
      '“Yüreğine dokunmak” mecaz olarak içten bir duygusal bağ kurmak ve derinden etkilemek demektir.',
  },
  {
    id: 'km-tr-7',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Zor',
    stem: 'Aşağıdaki cümlelerin hangisinde karşıt (zıt) anlamlı sözcükler bir arada kullanılmıştır?',
    options: [
      'Yavaş adımlarla ilerleyip sessizce oturdu.',
      'Karanlık gecenin ardından aydınlık sabah geldi.',
      'Geniş bahçedeki büyük çınar ağacı gölge veriyordu.',
      'Tatlı elmaları sepete düzenli yerleştirdi.',
    ],
    correctIndex: 1,
    explanation:
      '“Karanlık” ve “aydınlık” sözcükleri anlamca birbirinin zıttıdır.',
  },
  // tr-2 (7 soru)
  {
    id: 'km-tr-8',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde amaç-sonuç ilişkisi vardır?',
    options: [
      'Elektrikler kesildiği için ödevini yazamadı.',
      'Müzedeki eserleri görebilmek amacıyla erkenden sıraya girdi.',
      'Erken yatarsan sabah dinç uyanırsın.',
      'Hava güneşliydi ve kuşlar ötüyordu.',
    ],
    correctIndex: 1,
    explanation:
      '“Eserleri görebilmek amacıyla” ifadesi sıraya girme eyleminin hedefini belirttiğinden amaç-sonuç cümlesidir.',
  },
  {
    id: 'km-tr-9',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde neden-sonuç ilişkisi vardır?',
    options: [
      'Oyun oynamak üzere bahçeye koştu.',
      'Yorgun düştüğünden erkenden uykuya daldı.',
      'Kitabını bitirirsen bana da verir misin?',
      'Bu hafta hava sıcaklığı 20 derece olacak.',
    ],
    correctIndex: 1,
    explanation:
      'Erkenden uyuma eylemi gerçekleşmiştir ve gerekçesi “yorgun düşmesi”dir.',
  },
  {
    id: 'km-tr-10',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisi nesnel bir yargı içermektedir?',
    options: [
      'Bu şehrin en güzel mevsimi sonbahardır.',
      'Filmin müzikleri izleyiciyi büyüleyen bir güzellikteydi.',
      'İstiklal Marşı 12 Mart 1921 tarihinde kabul edilmiştir.',
      'Sinemaya gitmek kitap okumaktan daha eğlencelidir.',
    ],
    correctIndex: 2,
    explanation:
      'İstiklal Marşı’nın kabul tarihi belgeye dayalı ve herkesçe kanıtlanabilir nesnel bir bilgidir.',
  },
  {
    id: 'km-tr-11',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: 'Aşağıdaki cümlelerin hangisinde koşula bağlılık söz konusudur?',
    options: [
      'Düzenli not tuttuğun sürece konuları unutmazsın.',
      'Fırtına yüzünden vapur seferleri durdu.',
      'Kardeşine sürpriz yapmak için pasta aldı.',
      'Okulumuzun bahçesi oldukça geniştir.',
    ],
    correctIndex: 0,
    explanation:
      'Konuları unutmama durumu “düzenli not tutma” şartına bağlanmıştır.',
  },
  {
    id: 'km-tr-12',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: '“Doğum günüme kadar arayıp sormanı beklerdim ama yine unuttun.” cümlesine hâkim olan duygu aşağıdakilerden hangisidir?',
    options: ['Sevinç', 'Sitem', 'Beğeni', 'Korku'],
    correctIndex: 1,
    explanation:
      'Kişinin birine karşı duyduğu kırgınlığı yumuşak ve doğrudan o kişiye söylemesi sitemdir.',
  },
  {
    id: 'km-tr-13',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: '“Bu hafta sonu da kütüphanede buluşmayı düşünüyoruz.” cümlesinden aşağıdakilerden hangisi kesinlikle çıkarılır?',
    options: [
      'Daha önceki hafta sonlarından en az birinde kütüphanede buluşulmuştur.',
      'Kütüphane evlerine çok yakındır.',
      'Hepsi aynı sınıfta okumaktadır.',
      'Buluşma sadece Pazar günü olacaktır.',
    ],
    correctIndex: 0,
    explanation:
      '“Bu hafta sonu da” ifadesi aynı eylemin geçmişte de yapıldığı örtülü anlamını taşır.',
  },
  {
    id: 'km-tr-14',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Zor',
    stem: 'Aşağıdaki cümlelerin hangisinde “varsayım” anlamı vardır?',
    options: [
      'Diyelim ki bu yarışmada birinci oldun, ödülünle ne yapardın?',
      'Yarınki sınav oldukça kolay geçecek gibi görünüyor.',
      'Keşke tatil biraz daha uzun sürseydi.',
      'Bugünkü hava dünkünden daha serin.',
    ],
    correctIndex: 0,
    explanation:
      '“Diyelim ki” ifadesi gerçekleşmemiş bir durumu kısa süreliğine olmuş kabul etme (varsayım) anlamı katar.',
  },
  // tr-3 (6 soru)
  {
    id: 'km-tr-15',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Temel',
    stem: '“Bir ulusun gerçek zenginliği madenlerinde değil, eğitimli ve düşünen gençlerindedir. Çünkü yer altı kaynakları tükenebilir ancak bilinçli bir toplum her zaman yeni değerler üretebilir.”\nBu parçanın ana düşüncesi aşağıdakilerden hangisidir?',
    options: [
      'Madenler dünyanın en pahalı varlıklarıdır.',
      'Ülkelerin kalıcı gücü eğitimli insan kaynağına bağlıdır.',
      'Eğitim yalnızca büyük şehirlerde verilmelidir.',
      'Gençler sadece mühendislik seçmelidir.',
    ],
    correctIndex: 1,
    explanation:
      'Metinde tükenen doğal kaynaklara karşı tükenmeyen ve değer üreten eğitimli insan gücünün önemi vurgulanmıştır.',
  },
  {
    id: 'km-tr-16',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Temel',
    stem: 'Bir metinde yazar kendi düşüncesini somutlaştırmak için ünlü bir kişinin doğrudan alıntılanan sözünü kullanıyorsa hangi düşünceyi geliştirme yolundan yararlanmıştır?',
    options: ['Benzetme', 'Tanık gösterme', 'Tanımlama', 'Sayısal veri'],
    correctIndex: 1,
    explanation:
      'İsim verip o kişinin sözünü aktarmak tanık göstermedir.',
  },
  {
    id: 'km-tr-17',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    stem: '“Makale, herhangi bir konuda bilgi vermek veya bir görüşü kanıtlamak amacıyla yazılan öğretici metin türüdür. Bu türde nesnel verilerden sıkça yararlanılır.”\nBu parçada hangi düşünceyi geliştirme yolu belirgin şekilde kullanılmıştır?',
    options: ['Tanımlama', 'Benzetme', 'Kişileştirme', 'Öyküleme'],
    correctIndex: 0,
    explanation:
      '“Makale … yazılan öğretici metin türüdür.” cümlesi “Bu nedir?” sorusuna yanıt verdiği için tanımlamadır.',
  },
  {
    id: 'km-tr-18',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    stem: '(I) Kitaplar, insanın hayal dünyasını genişleten en sadık dostlardır. (II) Her yeni roman okura farklı bir zaman ve mekânın kapısını açar. (III) Geçen hafta kırtasiyeden iki tane mavi tükenmez kalem aldım. (IV) Bu sayede okur hiç gitmediği yerleri bile yakından tanıma fırsatı bulur.\nParçada düşüncenin akışını bozan cümle hangisidir?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'I, II ve IV. cümleler kitap okumanın hayal gücüne katkısını anlatırken III. cümlede kalem satın alma olayına geçilmiştir.',
  },
  {
    id: 'km-tr-19',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    stem: '“Dar sokakları süsleyen taş evlerin pencerelerinden sardunyalar taşıyordu. Akşam güneşi duvarlara turuncu bir gölge düşürürken denizden hafif bir yosun kokusu geliyordu.”\nBu metinde aşağıdaki anlatım biçimlerinden hangisi ağır basmaktadır?',
    options: ['Tartışma', 'Betimleme', 'Açıklama', 'Öyküleme'],
    correctIndex: 1,
    explanation:
      'Mekânın renk, görüntü ve koku ayrıntılarıyla göz önünde canlandırılması betimlemedir.',
  },
  {
    id: 'km-tr-20',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Zor',
    stem: '“İnternet’te bilgiye ulaşmak saniyeler sürse de her bilginin doğru olduğu söylenemez. Araştırma yaparken güvenilir kurumların kaynaklarını kontrol etmek şarttır.”\nBu parçaya en uygun başlık aşağıdakilerden hangisidir?',
    options: [
      'Dijital Dünyada Doğru Bilgiyi Seçmek',
      'Eski Kütüphanelerin Tarihi',
      'Bilgisayar Donanım Parçaları',
      'Evde İnternet Bağlantısı Kurulumu',
    ],
    correctIndex: 0,
    explanation:
      'Parça çevrim içi bilginin güvenilirliğini denetlemenin önemini anlattığı için en kapsayıcı başlık budur.',
  },

  // ===================== İNKILAP TARİHİ (10 Soru: 3 ink-1 + 4 ink-2 + 3 ink-3) =====================
  {
    id: 'km-ink-1',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    stem: 'Fransız İhtilali’nin yaydığı hangi fikir akımı çok uluslu Osmanlı Devleti’nde azınlık isyanlarına yol açmıştır?',
    options: ['Milliyetçilik', 'Merkantilizm', 'İnsan hakları', 'Sömürgecilik'],
    correctIndex: 0,
    explanation:
      'Milliyetçilik (ulusçuluk) her milletin kendi devletini kurması düşüncesini yayarak imparatorlukların dağılmasını hızlandırmıştır.',
  },
  {
    id: 'km-ink-2',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    stem: 'Mustafa Kemal’in askerlik eğitimini tamamlayarak kurmay yüzbaşı rütbesiyle mezun olduğu okul aşağıdakilerden hangisidir?',
    options: [
      'Selanik Askerî Rüştiyesi',
      'Manastır Askerî İdadisi',
      'Harp Akademisi',
      'Şemsi Efendi Okulu',
    ],
    correctIndex: 2,
    explanation:
      'Mustafa Kemal 1905 yılında İstanbul’daki Harp Akademisi’nden kurmay yüzbaşı olarak mezun olmuştur.',
  },
  {
    id: 'km-ink-3',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    stem: 'Mustafa Kemal’in “Ben size taarruzu emretmiyorum, ölmeyi emrediyorum.” sözünü söylediği cephe aşağıdakilerden hangisidir?',
    options: ['Kafkas Cephesi', 'Çanakkale Cephesi', 'Kanal Cephesi', 'Irak Cephesi'],
    correctIndex: 1,
    explanation:
      'Bu tarihî emir 1915’te Çanakkale Cephesi’nde Arıburnu-Conkbayırı muharebeleri sırasında verilmiştir.',
  },
  {
    id: 'km-ink-4',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    stem: 'Aşağıdakilerden hangisi Osmanlı Devleti’nin I. Dünya Savaşı’nda taarruz amacıyla açtığı cephelerden biridir?',
    options: ['Çanakkale', 'Kanal', 'Irak', 'Suriye-Filistin'],
    correctIndex: 1,
    explanation:
      'Osmanlı’nın iki taarruz cephesi Kafkas ve Kanal cepheleridir; diğerleri savunma cephesidir.',
  },
  {
    id: 'km-ink-5',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: 'Mondros Ateşkes Antlaşması’ndan sonra tüm yurttaki millî cemiyetlerin tek çatı altında (Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti) birleştirildiği kongre hangisidir?',
    options: ['Erzurum Kongresi', 'Sivas Kongresi', 'Alaşehir Kongresi', 'Balıkesir Kongresi'],
    correctIndex: 1,
    explanation:
      'Sivas Kongresi’nde tüm millî cemiyetler birleştirilerek direnişin tek merkezden yürütülmesi sağlandı.',
  },
  {
    id: 'km-ink-6',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: '“Millî iradeyi hâkim kılmak esastır.” ilkesi Erzurum Kongresi’nde ilk kez vurgulanarak gelecekte hangi yönetim anlayışına geçileceğinin işareti verilmiştir?',
    options: ['Mutlakiyet', 'Cumhuriyet / Millî Egemenlik', 'Meşrutiyet', 'Manda'],
    correctIndex: 1,
    explanation:
      'Yönetim gücünün millete ait olması millî egemenliği ve cumhuriyet yönetimini işaret eder.',
  },
  {
    id: 'km-ink-7',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Zor',
    stem: 'TBMM’ye karşı çıkarılan ayaklanmaları bastırmak ve düzeni sağlamak amacıyla çıkarılan kanun hangisidir?',
    options: ['Hıyanet-i Vataniye Kanunu', 'Kabotaş Kanunu', 'Soyadı Kanunu', 'Medeni Kanun'],
    correctIndex: 0,
    explanation:
      '29 Nisan 1920’de çıkarılan Hıyanet-i Vataniye Kanunu ve kurulan İstiklal Mahkemeleri TBMM’nin otoritesini korumuştur.',
  },
  {
    id: 'km-ink-8',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-3',
    difficulty: 'Temel',
    stem: 'Kurtuluş Savaşı’nda düzenli ordu yerine bölge halkından oluşan Kuvâ-yı Millîye birliklerinin savaştığı cephe hangisidir?',
    options: ['Batı Cephesi', 'Doğu Cephesi', 'Güney Cephesi', 'Kafkas Cephesi'],
    correctIndex: 2,
    explanation:
      'Güney Cephesi’nde Maraş, Urfa ve Antep halkı düzenli ordu olmadan kendi imkânlarıyla Fransız ve Ermeni kuvvetlerine direnmiştir.',
  },
  {
    id: 'km-ink-9',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-3',
    difficulty: 'Orta',
    stem: 'I. İnönü Zaferi’nin ardından TBMM’nin ilk anayasası olarak kabul edilen ve “Egemenlik kayıtsız şartsız milletindir.” maddesini içeren belge hangisidir?',
    options: ['Teşkilat-ı Esasiye (1921)', 'Kanun-i Esasi', 'Tanzimat Fermanı', 'Islahat Fermanı'],
    correctIndex: 0,
    explanation:
      '20 Ocak 1921’de kabul edilen Teşkilat-ı Esasiye, Türk tarihinin yeni devlet temelli ilk anayasasıdır.',
  },
  {
    id: 'km-ink-10',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-3',
    difficulty: 'Zor',
    stem: 'Büyük Taarruz zaferi sonrasında Doğu Trakya, İstanbul ve Boğazların savaş yapılmadan TBMM yönetimine bırakılmasını sağlayan diplomatik belge hangisidir?',
    options: [
      'Gümrü Antlaşması',
      'Mudanya Ateşkes Antlaşması',
      'Ankara Antlaşması',
      'Moskova Antlaşması',
    ],
    correctIndex: 1,
    explanation:
      '11 Ekim 1922’de imzalanan Mudanya Ateşkes Antlaşması ile Millî Mücadele’nin askerî safhası başarıyla sona ermiştir.',
  },

  // ===================== DİN KÜLTÜRÜ (10 Soru: 3 din-1 + 4 din-2 + 3 din-3) =====================
  {
    id: 'km-din-1',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    stem: 'Kaderde takdir edilen bir olayın zamanı ve yeri geldiğinde gerçekleşmesine ne ad verilir?',
    options: ['Kaza', 'Tevekkül', 'İnfak', 'Zekât'],
    correctIndex: 0,
    explanation:
      'Allah’ın önceden takdir ettiği düzenin eyleme/gerçeğe dönüşmesi kaza kavramıdır.',
  },
  {
    id: 'km-din-2',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    stem: 'Suyun 100 °C’de kaynaması ve gezegenlerin yörüngelerinde hareket etmesi evrensel yasalardan hangisine örnektir?',
    options: ['Biyolojik yasa', 'Fiziksel yasa', 'Toplumsal yasa', 'Tarihsel yasa'],
    correctIndex: 1,
    explanation:
      'Madde ve enerjiyle ilgili deney ve gözlemlere dayalı kurallar fiziksel yasalardır.',
  },
  {
    id: 'km-din-3',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    stem: 'İnsanın gerekli tüm önlemleri aldıktan ve elinden gelen çabayı gösterdikten sonra sonucu Allah’a bırakmasına ne denir?',
    options: ['Tevekkül', 'Nisap', 'Fitre', 'Öşür'],
    correctIndex: 0,
    explanation:
      'Doğru tevekkül daima emek ve tedbirin ardından Allah’a güvenmektir.',
  },
  {
    id: 'km-din-4',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki mallardan hangisinde zekât oranı 1/30 olarak uygulanır?',
    options: ['Altın', 'Büyükbaş hayvan (sığır/manda)', 'Toprak ürünleri', 'Nakit para'],
    correctIndex: 1,
    explanation:
      'Büyükbaş hayvanlarda 30’da 1, küçükbaşta 40’ta 1, altın/parada 40’ta 1 zekât verilir.',
  },
  {
    id: 'km-din-5',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    stem: 'Vefat eden bir kimsenin ardından sevabı devam eden kalıcı hayır eserlerine (okul, çeşme, ağaç vb.) ne denir?',
    options: ['Fıtır sadakası', 'Sadaka-i cariye', 'Fidye', 'Öşür'],
    correctIndex: 1,
    explanation:
      'İnsanların sürekli faydalandığı hayır işleri sadaka-i cariyedir.',
  },
  {
    id: 'km-din-6',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    stem: '80 adet koyunu olan ve diğer şartları taşıyan bir Müslüman’ın vermesi gereken zekât miktarı kaç koyundur?',
    options: ['1', '2', '3', '4'],
    correctIndex: 0,
    explanation:
      'Küçükbaş hayvanlarda 40 ile 120 arası koyun için 1 koyun zekât verilir (80 koyun için 1 koyun).',
  },
  {
    id: 'km-din-7',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Zor',
    stem: 'Zekât ibadeti aşağıdakilerden hangisine verilebilir?',
    options: ['Anneye', 'Dedenin kendisine', 'İhtiyaç sahibi kardeşe', 'Eşine'],
    correctIndex: 2,
    explanation:
      'Kişi kardeşine bakmakla yükümlü olmadığından ihtiyaç sahibi kardeşine zekât verebilir.',
  },
  {
    id: 'km-din-8',
    subjectSlug: 'din-kulturu',
    unitId: 'din-3',
    difficulty: 'Temel',
    stem: 'İslam dininde alkol ve uyuşturucu gibi zararlı maddelerin yasaklanması aşağıdaki beş temel haktan (Zarurat-ı Hamse) hangisinin korunmasına yöneliktir?',
    options: ['Aklın korunması', 'Malın korunması', 'Dinin korunması', 'Vatanın korunması'],
    correctIndex: 0,
    explanation:
      'Zararlı alışkanlıklar muhakeme ve iradeyi zayıflattığı için yasaklanmıştır; bu doğrudan aklın korunmasıdır.',
  },
  {
    id: 'km-din-9',
    subjectSlug: 'din-kulturu',
    unitId: 'din-3',
    difficulty: 'Orta',
    stem: 'Hırsızlık, rüşvet ve ölçü-tartıda hile yapılmasının yasaklanması hangi temel değerin korunmasını amaçlar?',
    options: ['Canın korunması', 'Malın korunması', 'Neslin korunması', 'Aklın korunması'],
    correctIndex: 1,
    explanation:
      'Emek ve helal kazanç ilkeleri malın korunması ve toplumsal güven içindir.',
  },
  {
    id: 'km-din-10',
    subjectSlug: 'din-kulturu',
    unitId: 'din-3',
    difficulty: 'Zor',
    stem: 'İslam’ın aile kurumuna önem vermesi ve sağlıklı bir toplum yapısını hedeflemesi hangi temel hakkın kapsamındadır?',
    options: ['Neslin korunması', 'Malın korunması', 'Teknolojinin korunması', 'Sadece ticaret'],
    correctIndex: 0,
    explanation:
      'Sağlıklı aile ve çocukların güvenli eğitimi neslin korunması ilkesinin merkezindedir.',
  },

  // ===================== İNGİLİZCE (10 Soru: 3 eng-1 + 4 eng-2 + 3 eng-3) =====================
  {
    id: 'km-eng-1',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Temel',
    stem: '“Would you like to join my picnic?” — “_______, I’d love to but I have a dentist appointment.”',
    options: ['Awesome', 'Sorry', 'Of course', 'Count me in'],
    correctIndex: 1,
    explanation:
      'Dişçi randevusu mazereti sunarak daveti reddettiği için “Sorry” uygundur.',
  },
  {
    id: 'km-eng-2',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    stem: '“I always _______ my best friend because she never tells lies to me.”',
    options: ['count on', 'argue with', 'ignore', 'leave'],
    correctIndex: 0,
    explanation:
      'Hiç yalan söylemediği için ona daima güvenir: “count on” (güvenmek).',
  },
  {
    id: 'km-eng-3',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    stem: '“My cousin only thinks about himself and never shares anything. He is _______.”',
    options: ['generous', 'selfish', 'polite', 'loyal'],
    correctIndex: 1,
    explanation:
      'Sadece kendini düşünen ve paylaşmayan kişi “selfish” (bencil)dir.',
  },
  {
    id: 'km-eng-4',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Temel',
    stem: '“What do you usually do after school?” — “I _______ football twice a week.”',
    options: ['play', 'do', 'go', 'make'],
    correctIndex: 0,
    explanation:
      'Top ile oynanan takım sporlarında “play” fiili kullanılır: “play football”.',
  },
  {
    id: 'km-eng-5',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    stem: '“She prefers _______ documentaries to watching reality shows.”',
    options: ['watch', 'watching', 'watched', 'to watching'],
    correctIndex: 1,
    explanation:
      '“prefer + V-ing + to + V-ing” yapısında iki fiil de -ing alır.',
  },
  {
    id: 'km-eng-6',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    stem: '“This song is _______! Please turn it off, it hurts my ears.”',
    options: ['terrific', 'awful', 'awesome', 'amazing'],
    correctIndex: 1,
    explanation:
      'Kulaklarını acıttığını ve kapatmasını istediğini söylediğine göre olumsuz sıfat olan “awful” (berbat) seçilmelidir.',
  },
  {
    id: 'km-eng-7',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Zor',
    stem: '“I _______ go to the cinema — maybe only once a year.”',
    options: ['always', 'usually', 'hardly ever', 'often'],
    correctIndex: 2,
    explanation:
      'Yılda yalnızca bir kez gitmek “neredeyse hiç” (hardly ever) anlamına gelir.',
  },
  {
    id: 'km-eng-8',
    subjectSlug: 'ingilizce',
    unitId: 'eng-3',
    difficulty: 'Temel',
    stem: '“Before making soup, _______ the vegetables into small pieces.”',
    options: ['chop', 'bake', 'fry', 'pour'],
    correctIndex: 0,
    explanation:
      'Sebzeleri küçük parçalara doğramak fiili “chop”tur.',
  },
  {
    id: 'km-eng-9',
    subjectSlug: 'ingilizce',
    unitId: 'eng-3',
    difficulty: 'Orta',
    stem: 'Which kitchen tool do we use to grate cheese or carrots?',
    options: ['Grater', 'Whisk', 'Saucepan', 'Fork'],
    correctIndex: 0,
    explanation:
      'Peynir veya havuç rendelemek için “grater” (rende) kullanılır.',
  },
  {
    id: 'km-eng-10',
    subjectSlug: 'ingilizce',
    unitId: 'eng-3',
    difficulty: 'Zor',
    stem: '“First, boil the water. Second, add the pasta. _______, drain it and serve with sauce.”',
    options: ['Before', 'Finally', 'Yesterday', 'First'],
    correctIndex: 1,
    explanation:
      'Tarifin son adımına geçerken “Finally” (son olarak) bağlacı kullanılır.',
  },
];
