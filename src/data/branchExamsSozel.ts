import { QuizQuestion } from '../types/lgs';

/**
 * Sözel dersler branş denemeleri — her ders için ilk 2 üniteden
 * 10 + 10 = 20 özgün LGS tarzı soru (toplam 80 soru).
 */
export const BRANCH_SOZEL_QUESTIONS: QuizQuestion[] = [
  // ===================== TÜRKÇE (20 Soru: 10 tr-1 + 10 tr-2) =====================
  {
    id: 'br-tr-1',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: '“Bu projede ince düşünerek herkesin beğeneceği bir çözüm üretti.” cümlesindeki “ince” sözcüğünün anlamı aşağıdakilerden hangisidir?',
    options: [
      'Kalınlığı az olan',
      'Ayrıntıları dikkatle gözeten, duyarlı',
      'Boyu uzun ve zayıf',
      'Sesi tiz çıkan',
    ],
    correctIndex: 1,
    explanation:
      '“İnce düşünmek” ifadesinde fiziksel incelik değil, ayrıntıları özenle ve duyarlılıkla hesaplama anlamı (mecaz) vardır.',
  },
  {
    id: 'br-tr-2',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde “acı” sözcüğü gerçek anlamında kullanılmıştır?',
    options: [
      'Yıllar önce yaşanan acı olaylar hâlâ hatırlanıyor.',
      'Arkadaşının acı sözleri onu derinden üzdü.',
      'Yemeğe fazla biber koyunca çorba çok acı olmuş.',
      'Soğuk rüzgâr yüzüne acı bir şekilde çarpıyordu.',
    ],
    correctIndex: 2,
    explanation:
      'Çorbanın biberden dolayı acı olması tat alma duyusuyla ilgili olduğundan gerçek anlamdır.',
  },
  {
    id: 'br-tr-3',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde bir sanat veya bilim dalına özgü terim anlamlı sözcük vardır?',
    options: [
      'Tiyatronun ikinci perdesinde ışıklar aniden kapandı.',
      'Pencerenin perdesini çekip içeri güneş aldı.',
      'Sabah yürüyüşünde parktaki ağaçları inceledik.',
      'Defterini çantasına yerleştirip evden çıktı.',
    ],
    correctIndex: 0,
    explanation:
      '“Perde” sözcüğü tiyatro sanatında oyunun ana bölümlerinden birini karşıladığı için terim anlamlıdır.',
  },
  {
    id: 'br-tr-4',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: '“Takımın kaptanı zor maç öncesi arkadaşlarına moral vererek onların elini rahatlattı.” cümlesindeki deyimin anlamı aşağıdakilerden hangisidir?',
    options: [
      'Birini fiziksel olarak dinlendirmek',
      'Sıkıntıyı ve kaygıyı azaltıp işini kolaylaştırmak',
      'Söz verilen bir borcu ödemek',
      'Sorumluluğu tamamen başkasına devretmek',
    ],
    correctIndex: 1,
    explanation:
      '“Elini rahatlatmak” mecaz anlamlı bir deyim olup birinin yükünü, kaygısını veya zorluğunu hafifletmek anlamını taşır.',
  },
  {
    id: 'br-tr-5',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: 'Aşağıdaki atasözlerinden hangisi “birlikte hareket etmenin gücü” ile ilgilidir?',
    options: [
      'Bir elin nesi var, iki elin sesi var.',
      'Sakla samanı, gelir zamanı.',
      'Ağaç yaşken eğilir.',
      'Gülme komşuna, gelir başına.',
    ],
    correctIndex: 0,
    explanation:
      '“Bir elin nesi var, iki elin sesi var.” atasözü iş birliği ve dayanışmanın başarının anahtarı olduğunu vurgular.',
  },
  {
    id: 'br-tr-6',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: '“Göz” sözcüğü aşağıdaki cümlelerin hangisinde “bir eşyanın veya yapının bölümü” anlamında kullanılmıştır?',
    options: [
      'Doktor hastanın sağ gözünü kontrol etti.',
      'Masanın üst gözünden makası çıkardı.',
      'Çocukların gözleri sevinçle parlıyordu.',
      'Bu olayda herkesin gözü onun üzerindeydi.',
    ],
    correctIndex: 1,
    explanation:
      '“Masanın üst gözü” ifadesinde sözcük, çekmece/bölme anlamında (yan anlam) kullanılmıştır.',
  },
  {
    id: 'br-tr-7',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    stem: 'Aşağıdaki altı çizili sözcük ikililerinden hangisi eş anlamlı (anlamdaş) değildir?',
    options: [
      'Yıl – Sene',
      'Kırmızı – Al',
      'Geniş – Dar',
      'Hekim – Doktor',
    ],
    correctIndex: 2,
    explanation:
      '“Geniş” ve “dar” eş anlamlı değil, zıt (karşıt) anlamlı sözcüklerdir.',
  },
  {
    id: 'br-tr-8',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    stem: '“Bu şehirdeki eski konaklar, geçmişin sessiz tanıkları gibi dimdik ayakta duruyor.”\nCümlede geçen “geçmişin sessiz tanıkları” söz öbeği konakların hangi özelliğini anlatmaktadır?',
    options: [
      'Yeni inşa edildiklerini',
      'Tarihe ve eski zamanlara şahitlik ettiklerini',
      'Çok yüksek katlı olduklarını',
      'Tamamen terk edildiklerini',
    ],
    correctIndex: 1,
    explanation:
      'Yazar, konakları tarihî olaylara ve geçmiş yaşantılara tanıklık eden yapılara benzetmektedir.',
  },
  {
    id: 'br-tr-9',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Zor',
    stem: 'Aşağıdaki cümlelerin hangisinde “tutmak” sözcüğü “bir görüşü veya tarafı desteklemek” anlamında kullanılmıştır?',
    options: [
      'Kardeşi yağmurda şemsiyeyi sımsıkı tuttu.',
      'Bu maçta hangi takımı tutuyorsun?',
      'Köyün çıkışında yeni bir dükkân tutmuşlar.',
      'Bu sözü aklımda uzun süre tuttum.',
    ],
    correctIndex: 1,
    explanation:
      '“Takımı tutmak” ifadesi bir tarafı benimsemek ve desteklemek anlamındadır.',
  },
  {
    id: 'br-tr-10',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Zor',
    stem: '“Konuşmacı, dinleyicileri sıkmamak için düşüncelerini birkaç cümlede damıtarak aktardı.”\nBu cümledeki “damıtarak aktarmak” söz öbeğinin kattığı anlam aşağıdakilerden hangisidir?',
    options: [
      'Sözleri tekrar tekrar uzatarak anlatmak',
      'Düşüncelerin en özlü ve seçkin hâlini vermek',
      'Konudan tamamen uzaklaşmak',
      'Ses tonunu yükselterek konuşmak',
    ],
    correctIndex: 1,
    explanation:
      '“Damıtmak” burada mecaz anlamıyla düşünceleri gereksiz ayrıntılardan arındırıp özlü ve yoğun biçimde ifade etmek demektir.',
  },
  // --- tr-2: Cümlede Anlam ve İlişkiler (10 soru) ---
  {
    id: 'br-tr-11',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde neden-sonuç ilişkisi vardır?',
    options: [
      'İngilizce öğrenmek için her gün kelime ezberliyor.',
      'Kar yağışı arttığından uçak seferleri iptal edildi.',
      'Zamanında çıkarsan otobüse yetişirsin.',
      'Düzenli spor yapmak sağlığı korur.',
    ],
    correctIndex: 1,
    explanation:
      'Uçak seferlerinin iptal edilmesi gerçekleşmiş bir sonuç, “kar yağışının artması” ise bunun nedenidir.',
  },
  {
    id: 'br-tr-12',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisi amaç-sonuç cümlesidir?',
    options: [
      'Elektrik kesilince ödevini tamamlayamadı.',
      'Tiyatro biletini önceden almak üzere gişeye uğradı.',
      'Çok okursan anlama hızın artar.',
      'Bu romanı bir günde bitirdim.',
    ],
    correctIndex: 1,
    explanation:
      '“Biletini önceden almak üzere” ifadesi gişeye uğrama eyleminin hedefini (amacını) belirtir.',
  },
  {
    id: 'br-tr-13',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde koşul-sonuç (şart) ilişkisi bulunmaktadır?',
    options: [
      'Ödevlerini eksiksiz yaparsan akşam filme gidebiliriz.',
      'Geç yattığı için sabah zor uyandı.',
      'Daha sağlıklı olmak amacıyla yürüyüş yapıyor.',
      'Konser salonu tamamen dolmuştu.',
    ],
    correctIndex: 0,
    explanation:
      'Filme gitme eylemi “ödevlerin eksiksiz yapılması” şartına bağlanmıştır (-sa/-se).',
  },
  {
    id: 'br-tr-14',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisi kanıtlanabilirlik açısından diğerlerinden farklıdır?',
    options: [
      'Türkiye’nin en uzun nehri Kızılırmak’tır.',
      'Roman, 1940 yılında yayımlanmıştır.',
      'Bu tablo müzenin en büyüleyici eseridir.',
      'Okulumuzdaki kütüphanede 1200 kitap vardır.',
    ],
    correctIndex: 2,
    explanation:
      '“En büyüleyici eser” ifadesi kişisel beğeniye dayalı öznel yargıdır; diğer üç seçenek kanıtlanabilir nesnel yargılardır.',
  },
  {
    id: 'br-tr-15',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: '“Ali’nin bu kez de derse geç kalmayacağını umuyordum.” cümlesinden aşağıdaki örtülü anlamlardan hangisi kesinlikle çıkarılır?',
    options: [
      'Ali daha önce de derse geç kalmıştır.',
      'Ali sınıfın en çalışkan öğrencisidir.',
      'Öğretmen derse geç gelmiştir.',
      'Ali okulu hiç sevmemektedir.',
    ],
    correctIndex: 0,
    explanation:
      '“Bu kez de” ifadesi, söz konusu durumun geçmişte de yaşandığını örtülü olarak bildirir.',
  },
  {
    id: 'br-tr-16',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: '“Yazar, yeni kitabında da önceki eserlerindeki akıcı üslubunu koruyarak sade bir dil kullanmış.”\nBu cümlede aşağıdaki anlam özelliklerinden hangisi ağır basmaktadır?',
    options: [
      'Aşama bildiren cümle',
      'Sitem cümlesi',
      'Karşılaştırma ve değerlendirme',
      'Pişmanlık cümlesi',
    ],
    correctIndex: 2,
    explanation:
      'Yeni kitap ile önceki eserler üslup yönünden karşılaştırılmış ve yazarın dili hakkında değerlendirme yapılmıştır.',
  },
  {
    id: 'br-tr-17',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: 'Aşağıdaki cümlelerin hangisinde “pişmanlık” anlamı vardır?',
    options: [
      'Keşke sınava bir hafta daha erken çalışmaya başlasaydım.',
      'Sana söylediğim gibi yağmur yağacakmış.',
      'Doğum günümü kutlamaya sen de gelmedin.',
      'Yarın müzeye gitmek için izin alabiliriz.',
    ],
    correctIndex: 0,
    explanation:
      'Kişinin kendi geçmişteki bir hatasından veya eksikliğinden duyduğu üzüntü pişmanlıktır.',
  },
  {
    id: 'br-tr-18',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    stem: 'Aşağıdaki cümlelerin hangisinde “tahmin” anlamı bulunmaktadır?',
    options: [
      'Uçağın 20 dakika içinde piste ineceğini sanıyorum.',
      'Lütfen sınıfta sessiz olun.',
      'Bu sabah erkenden kütüphaneye gittim.',
      'Keşke o kitabı kaybetmeseydim.',
    ],
    correctIndex: 0,
    explanation:
      '“İneceğini sanıyorum” ifadesi akla ve deneyimlere dayalı bir olasılık/tahmin yargısıdır.',
  },
  {
    id: 'br-tr-19',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Zor',
    stem: 'Aşağıdaki cümlelerin hangisinde “yakınma (şikâyet)” anlamı vardır?',
    options: [
      'Ne kadar güzel bir sonbahar sabahı!',
      'Son günlerde kimse verdiği sözü vaktinde tutmuyor.',
      'Dün akşamki maç oldukça heyecanlı geçti.',
      'Kardeşimle birlikte yeni bir satranç takımı aldık.',
    ],
    correctIndex: 1,
    explanation:
      'Bir durumdan duyulan memnuniyetsizliğin üçüncü kişilere veya genele anlatılması yakınma cümlesidir.',
  },
  {
    id: 'br-tr-20',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Zor',
    stem: '“Günden güne artan hava kirliliği şehir yaşamını giderek daha fazla zorlaştırıyor.”\nBu cümledeki anlam özelliği aşağıdakilerden hangisidir?',
    options: [
      'Önyargı',
      'Varsayım',
      'Aşamalı durum',
      'Hayal ürünü',
    ],
    correctIndex: 2,
    explanation:
      '“Günden güne” ve “giderek” ifadeleri durumun zamanla kademeli değiştiğini (aşamalı durum) gösterir.',
  },

  // ===================== T.C. İNKILAP TARİHİ (20 Soru: 10 ink-1 + 10 ink-2) =====================
  {
    id: 'br-ink-1',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    stem: 'Sanayi İnkılabı sonucunda Avrupa devletlerinde ham madde ve pazar ihtiyacının artması aşağıdaki gelişmelerden hangisine yol açmıştır?',
    options: [
      'Derebeyliğin güçlenmesine',
      'Sömürgeciliğin hızlanmasına',
      'Osmanlı ticaretinin büyümesine',
      'Feodal düzenin yaygınlaşmasına',
    ],
    correctIndex: 1,
    explanation:
      'Fabrikalar için ham madde ve üretilen mallar için pazar arayışı sömürgecilik yarışını ve devletler arası bloklaşmayı tetiklemiştir.',
  },
  {
    id: 'br-ink-2',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    stem: 'Osmanlı Devleti’nin 19. yüzyılda dağılmaktan kurtulmak için tüm vatandaşları din, dil, ırk ayrımı gözetmeden eşit sayan fikir akımı hangisidir?',
    options: ['Osmanlıcılık', 'Türkçülük', 'İslamcılık', 'Batıcılık'],
    correctIndex: 0,
    explanation:
      'Osmanlıcılık, imparatorluk sınırları içindeki herkesin eşit Osmanlı vatandaşı kabul edilerek devletin bütünlüğünü korumayı amaçlamıştır.',
  },
  {
    id: 'br-ink-3',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    stem: 'Mustafa Kemal’in doğup büyüdüğü Selanik’in aşağıdaki özelliklerinden hangisi onun farklı kültür ve fikirleri erken yaşta tanımasında etkili olmuştur?',
    options: [
      'Sadece tarımla geçinen kapalı bir kent olması',
      'Çok uluslu yapısı, limanı ve Avrupa’ya açık basın ortamı',
      'Denizden uzak yüksek bir dağ şehri olması',
      'Ülkenin resmî başkenti olması',
    ],
    correctIndex: 1,
    explanation:
      'Selanik’in kozmopolit yapısı, ticaret ve basın hayatı Mustafa Kemal’in hoşgörülü, yenilikçi ve geniş ufuklu yetişmesini sağlamıştır.',
  },
  {
    id: 'br-ink-4',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    stem: 'Mustafa Kemal’in öğrenim gördüğü aşağıdaki okullardan hangisi onda tarih ve edebiyat sevgisi ile vatan bilincinin güçlendiği lise dönemine aittir?',
    options: [
      'Mahalle Mektebi',
      'Şemsi Efendi Okulu',
      'Manastır Askerî İdadisi',
      'Harp Akademisi',
    ],
    correctIndex: 2,
    explanation:
      'Manastır Askerî İdadisi’nde (lise) Tarih öğretmeni Kolağası Mehmet Tevfik Bey ve Namık Kemal’in eserleri Mustafa Kemal’i derinden etkilemiştir.',
  },
  {
    id: 'br-ink-5',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    stem: 'Mustafa Kemal’in vatan sevgisi, ulusal bilinç ve özgürlük düşüncesinin gelişmesinde aşağıdaki Türk yazar ve şairlerden hangisi özellikle etkili olmuştur?',
    options: [
      'Namık Kemal',
      'Evliya Çelebi',
      'Kâtip Çelebi',
      'Yunus Emre',
    ],
    correctIndex: 0,
    explanation:
      'Namık Kemal’in vatan ve hürriyet temalı eserleri Mustafa Kemal’in “Türk milletinin hislerinin babası” olarak andığı başlıca etkilerdendir.',
  },
  {
    id: 'br-ink-6',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    stem: 'Mustafa Kemal’in 1905 yılında kurmay yüzbaşı olarak ilk görev yerine atandığı ve Vatan ve Hürriyet Cemiyeti’ni kurduğu şehir hangisidir?',
    options: ['Sofya', 'Şam', 'İzmir', 'Erzurum'],
    correctIndex: 1,
    explanation:
      'İlk görev yeri olan Şam’da (5. Ordu) ülke sorunlarına çözüm aramak amacıyla Vatan ve Hürriyet Cemiyeti’ni kurmuştur.',
  },
  {
    id: 'br-ink-7',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    stem: 'Mustafa Kemal’in 1909 yılında İstanbul’da meşrutiyet karşıtı isyanı bastıran hangi ordunun kurmay başkanı olarak görev yapmıştır?',
    options: ['Hareket Ordusu', 'Kuvâ-yı İnzibatiye', 'Yıldırım Orduları', 'Doğu Ordusu'],
    correctIndex: 0,
    explanation:
      '31 Mart Olayı’nı bastırmak üzere Selanik’ten İstanbul’a gelen Hareket Ordusu’nun kurmay başkanı olarak görev yapmıştır.',
  },
  {
    id: 'br-ink-8',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    stem: 'Mustafa Kemal’in Trablusgarp Savaşı’nda yerli halkı İtalyan işgaline karşı örgütleyip Derne ve Tobruk’ta başarı kazanması öncelikle hangi kişilik özelliğini gösterir?',
    options: ['Teşkilatçılık', 'Sanatseverlik', 'İleri düzey dil bilme', 'Çekingenlik'],
    correctIndex: 0,
    explanation:
      'Az imkânla yerli halkı tek çatı altında toplayıp direnişe geçirmesi onun teşkilatçı ve lider kimliğini ortaya koyar.',
  },
  {
    id: 'br-ink-9',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Zor',
    stem: 'Mustafa Kemal’in Sofya’da askerî ataşe olarak görev yaptığı yıllarda aşağıdakilerden hangisi onun devlet yönetimi ve demokrasi kültürünü yakından gözlemlemesini sağlamıştır?',
    options: [
      'Bulgar parlamentosunun toplantılarını izlemesi',
      'Trablusgarp’a gizlice gitmesi',
      'Çanakkale’de savunma hattı kurması',
      'Amasya’da genelge yayımlaması',
    ],
    correctIndex: 0,
    explanation:
      'Sofya’daki görevinde Bulgaristan parlamentosunu izlemesi ve Batılı diplomatlarla görüşmesi parlamenter sistem bilgisini pekiştirmiştir.',
  },
  {
    id: 'br-ink-10',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Zor',
    stem: 'Osmanlı Devleti’nin 1881 yılında Düyûn-u Umûmiye İdaresi’nin kurulmasına razı olması aşağıdaki alanlardan hangisinde bağımsızlığının zedelendiğini gösterir?',
    options: ['Ekonomi (Maliye)', 'Eğitim', 'Spor', 'Tarım makineleri'],
    correctIndex: 0,
    explanation:
      'Düyûn-u Umûmiye (Genel Borçlar İdaresi) ile Osmanlı’nın bazı vergi gelirleri alacaklı Avrupa devletlerinin denetimine geçmiştir.',
  },
  // --- ink-2: Millî Uyanış (10 soru) ---
  {
    id: 'br-ink-11',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    stem: 'I. Dünya Savaşı öncesinde İttifak Devletleri grubunda aşağıdaki ülkelerden hangisi yer almamıştır?',
    options: ['Almanya', 'Avusturya-Macaristan', 'Fransa', 'Osmanlı Devleti'],
    correctIndex: 2,
    explanation:
      'Fransa, İngiltere ve Rusya ile birlikte İtilaf Devletleri bloğunda yer almıştır.',
  },
  {
    id: 'br-ink-12',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    stem: 'Osmanlı Devleti’nin I. Dünya Savaşı’nda savunma cephesi olarak zafer kazandığı ve Çarlık Rusyası’nın çöküşünü hızlandıran cephe hangisidir?',
    options: ['Kafkas Cephesi', 'Kanal Cephesi', 'Çanakkale Cephesi', 'Hicaz-Yemen Cephesi'],
    correctIndex: 2,
    explanation:
      'Çanakkale Zaferi ile İtilaf Devletleri Rusya’ya yardım ulaştıramamış, savaşın süresi uzamıştır.',
  },
  {
    id: 'br-ink-13',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    stem: 'Mondros Ateşkes Antlaşması’nın “İtilaf Devletleri güvenliklerini tehdit eden bir durumda herhangi bir stratejik noktayı işgal edebilecektir.” hükmü hangi maddede yer almaktadır?',
    options: ['5. madde', '7. madde', '12. madde', '24. madde'],
    correctIndex: 1,
    explanation:
      '7. madde işgallere hukuki zemin hazırlamak amacıyla konulan en ağır maddedir.',
  },
  {
    id: 'br-ink-14',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: 'Aşağıdaki cemiyetlerden hangisi Anadolu’da düşman işgaline karşı direniş örgütleyen millî cemiyetlerden biridir?',
    options: [
      'Wilson Prensipleri Cemiyeti',
      'İngiliz Muhipleri Cemiyeti',
      'Kilikyalılar Cemiyeti',
      'Mavri Mira Cemiyeti',
    ],
    correctIndex: 2,
    explanation:
      'Adı yabancı görünse de Kilikyalılar Cemiyeti, Adana ve Çukurova yöresini Fransız ve Ermeni işgaline karşı savunan millî cemiyettir.',
  },
  {
    id: 'br-ink-15',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: 'Mondros sonrasında ordunun dağıtılması ve İstanbul Hükûmeti’nin işgallere sessiz kalması üzerine halk tarafından kurulan düzensiz direniş birliklerine ne ad verilir?',
    options: ['Kuvâ-yı Millîye', 'Meşrutiyet', 'Nizam-ı Cedit', 'Lonca Teşkilatı'],
    correctIndex: 0,
    explanation:
      'Kuvâ-yı Millîye, düzenli ordu kurulana kadar düşman ilerleyişini yavaşlatan bölgesel halk direniş kuvvetleridir.',
  },
  {
    id: 'br-ink-16',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: '“Millî sınırlar içinde vatan bir bütündür, parçalanamaz.” kararı ilk kez hangi kongrede kabul edilmiştir?',
    options: ['Balıkesir Kongresi', 'Erzurum Kongresi', 'Pozantı Kongresi', 'Alaşehir Kongresi'],
    correctIndex: 1,
    explanation:
      'Toplanış bakımından bölgesel olan Erzurum Kongresi’nde alınan bu karar ulusal nitelik taşır ve vatan bütünlüğünü ilk kez vurgular.',
  },
  {
    id: 'br-ink-17',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    stem: 'Sivas Kongresi’nde “Manda ve himaye kesin olarak reddedilmiştir.” kararının alınması hangi temel ilkeden taviz verilmeyeceğini kanıtlar?',
    options: ['Tam bağımsızlık', 'Bölgesel kalkınma', 'Saltanatın devamı', 'Ekonomik ayrıcalıklar'],
    correctIndex: 0,
    explanation:
      'Başka bir devletin koruması altına girmenin (manda ve himaye) reddi, kayıtsız şartsız tam bağımsızlığın ilanıdır.',
  },
  {
    id: 'br-ink-18',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Zor',
    stem: 'Son Osmanlı Mebusan Meclisi’nde kabul edilen Misak-ı Millî’de “kapitülasyonların kaldırılması” ile doğrudan aşağıdakilerden hangisi hedeflenmiştir?',
    options: [
      'Askerî seferberlik',
      'Ekonomik bağımsızlık',
      'Saltanatın güçlendirilmesi',
      'Eğitim birliği',
    ],
    correctIndex: 1,
    explanation:
      'Siyasi, adli ve mali gelişmemizi engelleyen kapitülasyonların kaldırılması tam ekonomik bağımsızlığın şartıdır.',
  },
  {
    id: 'br-ink-19',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Zor',
    stem: '23 Nisan 1920’de açılan TBMM’nin yasama, yürütme ve yargı yetkilerini kendinde toplaması (güçler birliği) aşağıdakilerden hangisinin bir gereğidir?',
    options: [
      'Savaş ortamında hızlı karar alıp uygulama ihtiyacının',
      'Padişaha olan bağlılığın',
      'Yabancı devletlerden yardım beklemenin',
      'Ekonomik gelirlerin fazlalığının',
    ],
    correctIndex: 0,
    explanation:
      'Olağanüstü savaş koşullarında zaman kaybetmeden karar almak ve uygulamak için güçler birliği benimsenmiştir.',
  },
  {
    id: 'br-ink-20',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Zor',
    stem: 'Sevr Antlaşması’nın hukuken geçersiz (ölü doğmuş) sayılmasının temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Osmanlı Mebusan Meclisi tarafından onaylanmamış olması',
      'Sadece doğu sınırlarını düzenlemesi',
      'İngiltere’nin imzalamayı reddetmesi',
      'TBMM tarafından desteklenmesi',
    ],
    correctIndex: 0,
    explanation:
      'Kanun-i Esasi’ye göre antlaşmaların geçerliliği için meclis onayı şarttır; Mebusan Meclisi kapatıldığı için Sevr onaylanamamıştır.',
  },

  // ===================== DİN KÜLTÜRÜ (20 Soru: 10 din-1 + 10 din-2) =====================
  {
    id: 'br-din-1',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    stem: 'Allah’ın (c.c.) evrende olmuş ve olacak her şeyi bir ölçü, plan ve düzen içinde önceden bilip takdir etmesine ne denir?',
    options: ['Kader', 'Kaza', 'Tevekkül', 'İnfak'],
    correctIndex: 0,
    explanation:
      'Kader plan ve ölçü; kaza ise kaderdeki takdirin yeri ve zamanı gelince gerçekleşmesidir.',
  },
  {
    id: 'br-din-2',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    stem: 'Bitkilerin güneş ışığı yardımıyla fotosentez yaparak büyümesi ve canlıların üremesi evrendeki hangi yasa kapsamındadır?',
    options: ['Fiziksel yasa', 'Biyolojik yasa', 'Toplumsal yasa', 'Hukuksal yasa'],
    correctIndex: 1,
    explanation:
      'Canlıların doğumu, gelişmesi, beslenmesi ve üremesiyle ilgili tüm yasalar biyolojik yasalardır.',
  },
  {
    id: 'br-din-3',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    stem: 'Adaletin ve güvenin hâkim olduğu toplumların huzur ve refah içinde yaşaması hangi evrensel yasa ile ilgilidir?',
    options: ['Biyolojik yasa', 'Fiziksel yasa', 'Toplumsal yasa', 'Kimyasal yasa'],
    correctIndex: 2,
    explanation:
      'İnsanlar arası ilişkileri ve toplumların yükseliş/çöküş nedenlerini düzenleyen kurallar toplumsal yasalardır.',
  },
  {
    id: 'br-din-4',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    stem: 'İnsanın iyi ile kötüyü seçme özgürlüğüne sahip sınırlı iradesi aşağıdaki kavramlardan hangisiyle ifade edilir?',
    options: ['Külli irade', 'Cüzi irade', 'Sünnetullah', 'Ecel'],
    correctIndex: 1,
    explanation:
      'İnsana verilen sınırlı seçme özgürlüğü cüzi iradedir; insan bu alandaki tercihlerinden sorumludur.',
  },
  {
    id: 'br-din-5',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    stem: 'Aşağıdakilerden hangisi İslam’a göre DOĞRU bir tevekkül örneğidir?',
    options: [
      'Çiftçinin tohum ekmeden bol ürün bekleyip dua etmesi',
      'Öğrencinin ders çalışmayıp “kaderimde varsa kazanırım” demesi',
      'Sürücünün aracının bakımını yaptırıp kemerini taktıktan sonra Allah’a güvenmesi',
      'Hastanın ilaç kullanmayı reddedip yalnızca beklemesi',
    ],
    correctIndex: 2,
    explanation:
      'Doğru tevekkül, elden gelen tüm tedbir ve çabayı gösterdikten sonra sonucu Allah’a emanet etmektir.',
  },
  {
    id: 'br-din-6',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    stem: '“İnsan için ancak çalıştığının karşılığı vardır.” (Necm, 39) ayeti aşağıdaki kavram çiftlerinden hangisini doğrudan vurgular?',
    options: ['Emek ve rızık', 'Ömür ve ecel', 'Fitre ve zekât', 'Hac ve umre'],
    correctIndex: 0,
    explanation:
      'Bu ayet helal rızkın ve başarının insanın kendi emeği ile çalışmasına bağlı olduğunu bildirir.',
  },
  {
    id: 'br-din-7',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    stem: 'Doğumdan ölüme kadar geçen süreye “ömür”, ömrün sona erdiği ana ise ________ denir. Boşluğa hangi kavram gelmelidir?',
    options: ['Rızık', 'Ecel', 'Nisap', 'Kısmet'],
    correctIndex: 1,
    explanation:
      'Ecel, Allah tarafından belirlenen yaşam süresinin bittiği anı ifade eder.',
  },
  {
    id: 'br-din-8',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    stem: 'Aşağıdakilerden hangisi insanın kendi cüzi iradesiyle yaptığı ve sorumlu olduğu bir durumdur?',
    options: [
      'Doğduğu şehir',
      'Göz rengi',
      'Arkadaşına dürüst davranıp davranmamak',
      'Doğduğu aile',
    ],
    correctIndex: 2,
    explanation:
      'Dürüst davranmak insanın kendi tercihidir; doğum yeri, aile ve göz rengi ise külli iradeyle ilgilidir.',
  },
  {
    id: 'br-din-9',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Zor',
    stem: 'Ayetel Kürsi’de yer alan ve Allah’ın “her şeyi ayakta tutan, gözeten ve koruyan” anlamına gelen ismi aşağıdakilerden hangisidir?',
    options: ['el-Kayyûm', 'el-Hâlık', 'er-Rezzâk', 'es-Semî'],
    correctIndex: 0,
    explanation:
      '“el-Hayy” daima diri olan, “el-Kayyûm” ise evreni ve tüm canlıları koruyup yöneten anlamına gelir.',
  },
  {
    id: 'br-din-10',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Zor',
    stem: 'Hz. Musa’nın (a.s.) Firavun’un sarayında büyüyüp tevhit mücadelesinde kardeşi Hz. Harun’la (a.s.) birlikte hareket etmesi bize hangi temel mesajı verir?',
    options: [
      'Zulme karşı susmak gerektiğini',
      'İlahi korumanın ve birlikteliğin gücünü',
      'İnsanların yalnız mücadele etmesi gerektiğini',
      'Bilgiye ihtiyaç olmadığını',
    ],
    correctIndex: 1,
    explanation:
      'Hz. Musa’nın kıssası, Allah’ın takdir ettiği planın bozulamayacağını ve hakkı savunmada dayanışmanın önemini gösterir.',
  },
  // --- din-2: Zekât ve Sadaka (10 soru) ---
  {
    id: 'br-din-11',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    stem: 'İslam’a göre bir Müslüman’ın Allah rızası için malından ihtiyaç sahiplerine harcama yapmasını ifade eden en kapsamlı kavram hangisidir?',
    options: ['İnfak', 'Ecel', 'Kaza', 'Tefekkür'],
    correctIndex: 0,
    explanation:
      'İnfak, farz veya gönüllü tüm maddi yardımlaşma ve hayır harcamalarını kapsayan çatı kavramdır.',
  },
  {
    id: 'br-din-12',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    stem: 'Altın, nakit para ve ticaret mallarından verilen zekâtın oranı aşağıdakilerden hangisidir?',
    options: ['1/10 (%10)', '1/20 (%5)', '1/30', '1/40 (%2,5)'],
    correctIndex: 3,
    explanation:
      'Altın, gümüş, para ve ticaret mallarının kırkta biri (1/40 = %2,5) zekât olarak verilir.',
  },
  {
    id: 'br-din-13',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    stem: 'Bir kişinin dinen zengin sayılıp zekât verebilmesi için sahip olması gereken asgari mal miktarına ne ad verilir?',
    options: ['Nisap', 'Fitre', 'Öşür', 'Fidye'],
    correctIndex: 0,
    explanation:
      'Nisap, temel ihtiyaçlar ve borçlar dışında en az 85 gram altın (veya karşılığı) zenginlik ölçüsüdür.',
  },
  {
    id: 'br-din-14',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    stem: 'Aşağıdakilerden hangisine zekât VERİLMEZ?',
    options: ['Yoksul komşuya', 'İhtiyaç sahibi öğrenciye', 'Kişinin kendi anne ve babasına', 'Borçlu kimseye'],
    correctIndex: 2,
    explanation:
      'Kişi anne, baba, dede, nine, eş, çocuk ve torunlarına zaten bakmakla yükümlü olduğu için onlara zekât veremez.',
  },
  {
    id: 'br-din-15',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    stem: 'Ramazan ayında bayram namazından önce ailedeki her birey için verilen vacip sadaka aşağıdakilerden hangisidir?',
    options: ['Öşür', 'Fıtır sadakası (Fitre)', 'Sadaka-i cariye', 'Kurban'],
    correctIndex: 1,
    explanation:
      'Fıtır sadakası (fitre), Ramazan’da bayram öncesinde yoksulların bayram sevincine ortak olması için verilen yardımdır.',
  },
  {
    id: 'br-din-16',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    stem: 'Yağmur suyuyla sulanan ve ekstra sulama masrafı yapılmayan toprak ürünlerinde zekât (öşür) oranı nedir?',
    options: ['1/10 (%10)', '1/20 (%5)', '1/40 (%2,5)', '1/5 (%20)'],
    correctIndex: 0,
    explanation:
      'Sulama masrafı yoksa onda bir (1/10), sulama/emek masrafı varsa yirmide bir (1/20) öşür verilir.',
  },
  {
    id: 'br-din-17',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    stem: 'Aşağıdakilerden hangisi maddi bir harcama gerektirmeyen manevi bir sadakadır?',
    options: [
      'Birine gülümsemek ve güzel söz söylemek',
      'Koyun zekâtı vermek',
      'Fıtır sadakası vermek',
      'Okul kütüphanesine kitap bağışlamak',
    ],
    correctIndex: 0,
    explanation:
      'Hz. Muhammed “Kardeşine gülümsemen de bir sadakadır.” buyurarak iyiliklerin maddi boyutla sınırlı olmadığını vurgulamıştır.',
  },
  {
    id: 'br-din-18',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    stem: '200 gram altını olan ve nisap şartlarını taşıyan bir Müslüman’ın vermesi gereken zekât miktarı kaç gram altın değerindedir?',
    options: ['2 gram', '4 gram', '5 gram', '10 gram'],
    correctIndex: 2,
    explanation:
      'Altında zekât oranı 1/40’tır: 200 ÷ 40 = 5 gram altın değerinde zekât verilir.',
  },
  {
    id: 'br-din-19',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Zor',
    stem: 'Maûn Suresi’nde aşağıdakilerden hangisi sert bir biçimde eleştirilen davranışlardan biridir?',
    options: [
      'İlim öğrenmeye çalışmak',
      'Yetimi itip kakmak ve gösteriş için ibadet etmek',
      'Komşulara selam vermek',
      'Misafire ikramda bulunmak',
    ],
    correctIndex: 1,
    explanation:
      'Maûn Suresi, samimiyetten uzak gösteriş (riya) ibadetini, yetimi gözetmemeyi ve küçük yardımları esirgemeyi eleştirir.',
  },
  {
    id: 'br-din-20',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Zor',
    stem: 'Hz. Şuayb’ın (a.s.) Medyen halkına yönelik öğütleri günümüzde en çok hangi alandaki ahlak ilkeleriyle örtüşmektedir?',
    options: [
      'Ticarette ölçü ve tartıda dürüstlük',
      'Spor müsabakası kuralları',
      'Gemi inşa teknikleri',
      'Tarım takvimi hazırlama',
    ],
    correctIndex: 0,
    explanation:
      'Hz. Şuayb (a.s.), halkını ölçü ve tartıda hile yapmamaya, insanların mallarını eksiltmemeye ve adalete çağırmıştır.',
  },

  // ===================== İNGİLİZCE (20 Soru: 10 eng-1 + 10 eng-2) =====================
  {
    id: 'br-eng-1',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Temel',
    stem: '“Ali is a very _______ friend. He always tells the truth and never tells lies.”\nChoose the best word to complete the sentence.',
    options: ['honest', 'stubborn', 'selfish', 'jealous'],
    correctIndex: 0,
    explanation:
      'Doğruyu söyleyen ve yalan söylemeyen kişi “honest” (dürüst) olarak tanımlanır.',
  },
  {
    id: 'br-eng-2',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Temel',
    stem: 'Deniz: “Would you like to come over for a movie night?”\nMert: “_______! I love watching films with friends.”\nChoose the best response.',
    options: [
      'No, thanks',
      'That sounds awesome',
      'Sorry, I’m busy',
      'I can’t stand movies',
    ],
    correctIndex: 1,
    explanation:
      'Mert arkadaşlarıyla film izlemeyi sevdiğini belirttiği için olumlu kabul ifadesi “That sounds awesome” uygundur.',
  },
  {
    id: 'br-eng-3',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Temel',
    stem: 'Which phrase means “to support and help a friend in difficult times”?',
    options: ['count on', 'back up', 'pick up', 'argue with'],
    correctIndex: 1,
    explanation:
      '“back up” birini desteklemek/arkasında durmak; “count on” ise birine güvenmek anlamına gelir.',
  },
  {
    id: 'br-eng-4',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    stem: '“I can’t join your birthday party because I have to look after my little sister.”\nWhat is the speaker doing in this sentence?',
    options: [
      'Accepting an invitation',
      'Refusing and giving an excuse',
      'Making an offer',
      'Asking for a favor',
    ],
    correctIndex: 1,
    explanation:
      'Katılamayacağını söyleyip “because…” ile neden belirttiği için reddetme ve mazeret bildirme (refusing and giving an excuse) vardır.',
  },
  {
    id: 'br-eng-5',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    stem: '“Ece and I have lots of things in common, so we _______ really well.”',
    options: ['get on', 'fall out', 'tell lies', 'forget'],
    correctIndex: 0,
    explanation:
      'Ortak noktaları çok olduğu için iyi anlaşırlar: “get on well” (iyi geçinmek).',
  },
  {
    id: 'br-eng-6',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    stem: 'Which of the following is NOT a positive personality trait of a true friend?',
    options: ['generous', 'reliable', 'mean', 'understanding'],
    correctIndex: 2,
    explanation:
      '“mean” (kaba, cimri, kötü niyetli) olumsuz bir özelliktir; diğerleri olumlu kişilik sıfatlarıdır.',
  },
  {
    id: 'br-eng-7',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    stem: '“_______ going for a picnic this Sunday morning?”\nChoose the grammatically correct option.',
    options: ['Shall we', 'Why don’t we', 'How about', 'Would you like'],
    correctIndex: 2,
    explanation:
      '“going” (-ing) yapısıyla kullanılan öneri kalıbı “How about / What about” şeklindedir.',
  },
  {
    id: 'br-eng-8',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Zor',
    stem: 'Read the card: “Saturday, 7 p.m. · At Star Café · RSVP by Friday.”\nWhat does “RSVP” ask guests to do?',
    options: [
      'Bring expensive gifts',
      'Reply and say whether they will attend',
      'Arrive two hours late',
      'Cook dinner for everyone',
    ],
    correctIndex: 1,
    explanation:
      'Davetiyelerdeki “RSVP” kısaltması katılıp katılmayacağını önceden bildirmeyi (reply/respond) ister.',
  },
  {
    id: 'br-eng-9',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Zor',
    stem: '“My brother never changes his mind even when he is wrong. He is very _______.”',
    options: ['calm', 'stubborn', 'cheerful', 'tactful'],
    correctIndex: 1,
    explanation:
      'Haksız olsa bile fikrini değiştirmeyen kişi “stubborn” (inatçı) olarak adlandırılır.',
  },
  {
    id: 'br-eng-10',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Zor',
    stem: '“A true friend always keeps your secrets and never shares them with others.”\nWhich adjective matches this definition?',
    options: ['trustworthy', 'careless', 'shy', 'lazy'],
    correctIndex: 0,
    explanation:
      'Sırları saklayan ve başkalarına anlatmayan kişi “trustworthy” (güvenilir) biridir.',
  },
  // --- eng-2: Unit 2 — Teen Life (10 soru) ---
  {
    id: 'br-eng-11',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Temel',
    stem: '“I _______ reading adventure books to playing online games.”',
    options: ['prefer', 'love', 'hate', 'enjoy'],
    correctIndex: 0,
    explanation:
      '“prefer + V-ing + to + V-ing” kalıbı iki etkinlik arasında tercih bildirir.',
  },
  {
    id: 'br-eng-12',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Temel',
    stem: '“Sinem goes to the swimming pool on Mondays, Wednesdays, and Fridays.”\nHow often does she go swimming?',
    options: ['Once a week', 'Twice a week', 'Three times a week', 'Never'],
    correctIndex: 2,
    explanation:
      'Pazartesi, Çarşamba ve Cuma olmak üzere haftada 3 kez (three times a week) gider.',
  },
  {
    id: 'br-eng-13',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Temel',
    stem: '“To me, heavy metal is too loud and _______. I prefer relaxing jazz music.”',
    options: ['impressive', 'unbearable', 'terrific', 'harmonic'],
    correctIndex: 1,
    explanation:
      'Caz müziği tercih ettiğini ve heavy metali fazla gürültülü bulduğunu söylediği için olumsuz sıfat olan “unbearable” (katlanılmaz) uygundur.',
  },
  {
    id: 'br-eng-14',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    stem: '“Before going to school, Kerem gets dressed, _______ breakfast, and brushes his teeth.”',
    options: ['does', 'has', 'goes', 'plays'],
    correctIndex: 1,
    explanation:
      'Kahvaltı yapmak ifadesi İngilizcede “have/has breakfast” kalıbıyla kullanılır.',
  },
  {
    id: 'br-eng-15',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    stem: 'Which sentence correctly expresses a dislike?',
    options: [
      'I am crazy about sci-fi novels.',
      'I am fond of playing chess.',
      'I can’t stand waking up very early.',
      'I am keen on camping in nature.',
    ],
    correctIndex: 2,
    explanation:
      '“can’t stand” (dayanamamak/hiç sevmemek) hoşlanmama bildirir; diğer üçü güçlü beğeni ifadeleridir.',
  },
  {
    id: 'br-eng-16',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    stem: '“_______ do you usually spend your weekends?”\n“I usually go trekking with my cousins in the forest.”',
    options: ['Who', 'How', 'When', 'Where'],
    correctIndex: 1,
    explanation:
      'Hafta sonlarını “nasıl” geçirdiği sorulduğu için “How” soru sözcüğü kullanılmalıdır.',
  },
  {
    id: 'br-eng-17',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    stem: 'Order the frequency adverbs from MOST frequent to LEAST frequent:\n(1) rarely  (2) always  (3) usually  (4) never',
    options: ['2 – 3 – 1 – 4', '3 – 2 – 4 – 1', '2 – 1 – 3 – 4', '4 – 1 – 3 – 2'],
    correctIndex: 0,
    explanation:
      'always (%100) → usually (%80) → rarely (%10) → never (%0).',
  },
  {
    id: 'br-eng-18',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Zor',
    stem: '“My classmates follow the latest fashion trends closely, so they always wear _______ clothes.”',
    options: ['trendy', 'boring', 'ridiculous', 'awful'],
    correctIndex: 0,
    explanation:
      'Modayı yakından takip eden kişiler “trendy” (modaya uygun, şık) kıyafetler giyer.',
  },
  {
    id: 'br-eng-19',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Zor',
    stem: '“In our book club, we read one novel every month and meet to _______ the characters.”',
    options: ['discuss', 'ignore', 'sleep', 'cancel'],
    correctIndex: 0,
    explanation:
      'Kitap kulübünde karakterler üzerine sohbet edilip tartışılır: “discuss”.',
  },
  {
    id: 'br-eng-20',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Zor',
    stem: 'Read: “Emir sleeps in a tent, cooks over a campfire, and hikes in the mountains every summer.”\nWhat is Emir’s favorite hobby?',
    options: ['Cycling', 'Camping', 'Bowling', 'Skating'],
    correctIndex: 1,
    explanation:
      'Çadırda uyumak (tent), kamp ateşi (campfire) ve dağ yürüyüşü (hike) kamp yapmanın (camping) göstergeleridir.',
  },
];
