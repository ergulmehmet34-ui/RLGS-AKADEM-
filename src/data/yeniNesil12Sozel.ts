import { QuizQuestion } from '../types/lgs';

/**
 * 1. ve 2. Ünite Yeni Nesil Genel Deneme — Sözel Bölüm (50 Soru)
 * Türkçe: 20 soru (10 tr-1 + 10 tr-2)
 * İnkılap Tarihi: 10 soru (5 ink-1 + 5 ink-2)
 * Din Kültürü: 10 soru (5 din-1 + 5 din-2)
 * İngilizce: 10 soru (5 eng-1 + 5 eng-2)
 */
export const YENI_NESIL_12_SOZEL: QuizQuestion[] = [
  // ===================== TÜRKÇE (tr-1: 10 soru) =====================
  {
    id: 'yn-tr-1',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    context:
      'Bir sözlük editörü, “çözmek” sözcüğünün farklı cümlelerdeki anlamlarını aşağıdaki bağlam kartlarında incelemiştir.',
    visual: {
      kind: 'card-row',
      title: '“Çözmek” Sözcüğünün Bağlam Kartları',
      cards: [
        { label: 'I. Kart', value: 'Sert düğümü sabırla çözdü.', sub: 'Bağı açmak' },
        { label: 'II. Kart', value: 'Buzları ılık suyla çözdü.', sub: 'Katıyı sıvıya döndürmek' },
        { label: 'III. Kart', value: 'Sorunun sırrını çabuk çözdü.', sub: 'Kavrayıp sonuca ulaşmak', highlight: true },
        { label: 'IV. Kart', value: 'Kamyonun brandasını çözdüler.', sub: 'Bağlı örtüyü çıkarmak' },
      ],
    },
    stem: 'Buna göre numaralanmış kartlardan hangisinde “çözmek” sözcüğü mecaz anlamıyla kullanılmıştır?',
    options: ['I. Kart', 'II. Kart', 'III. Kart', 'IV. Kart'],
    correctIndex: 2,
    explanation:
      'I ve IV. kartlarda bağlı bir şeyi açmak, II. kartta buzun erimesi gerçek anlamdır. III. karttaki “sorunun sırrını çözmek” ifadesinde ise soyut bir meseleyi kavrayıp sonuca bağlamak kastedildiğinden mecaz anlam vardır.',
  },
  {
    id: 'yn-tr-2',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    context:
      'Bir edebiyat dergisinin son sayısında yayımlanan kitap tanıtım yazısından alınan ifade aşağıda gösterilmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Dergi Alıntısı — Kitap Değerlendirmesi',
      author: 'Edebiyat Atölyesi',
      text: '“Yazar bu romanda sözcüklerin sırtındaki gereksiz yükleri indirmiş; okura yalnızca hikâyenin kalp atışını dinletecek kadar yalın bir dil kurmuş.”',
    },
    stem: 'Bu parçada geçen “sözcüklerin sırtındaki gereksiz yükleri indirmek” sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
    options: [
      'Ağır ve süslü anlatımdan uzaklaşıp sadeleşmek',
      'Romanda geçen kişi sayısını azaltmak',
      'Yabancı kökenli kelimelerle derinlik oluşturmak',
      'Olayları kronolojik sıraya göre anlatmak',
    ],
    correctIndex: 0,
    explanation:
      '“Sözcüklerin sırtındaki gereksiz yükleri indirmek” ifadesi, devamındaki “yalın bir dil kurmuş” ipucuyla birlikte düşünüldüğünde anlatımdaki gereksiz süs ve ağırlıktan arınmayı (sadeleşmeyi) ifade eder.',
  },
  {
    id: 'yn-tr-3',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    context:
      'Türkçe dersinde öğrenciler “kök, perde, açı, ses” sözcüklerinin kullanıldığı örnek cümleleri tabloya yerleştirmiştir.',
    visual: {
      kind: 'table',
      title: 'Sözcük Kullanım Tablosu',
      headers: ['Sözcük', 'Örnek Cümle'],
      rows: [
        ['1. Kök', 'Fırtınada yaşlı çınarın kökleri toprağın üstüne çıkmıştı.'],
        ['2. Perde', 'Tiyatronun ikinci perdesi alkışlar eşliğinde başladı.'],
        ['3. Açı', 'Olaya bir de onun gözünden, farklı bir açıdan bakalım.'],
        ['4. Ses', 'Sabahleyin bahçeden kuş sesleri yükseliyordu.'],
      ],
    },
    stem: 'Tablonun ilk sütununda verilen sözcüklerden hangisi örnek cümlesinde terim anlamlı olarak kullanılmıştır?',
    options: ['1. satırdaki “kök”', '2. satırdaki “perde”', '3. satırdaki “açı”', '4. satırdaki “ses”'],
    correctIndex: 1,
    explanation:
      '“Perde” sözcüğü burada tiyatro sanatına özgü “oyunun bölümlerinden her biri” anlamında terim olarak kullanılmıştır. 1 ve 4 gerçek, 3 ise (“farklı bir açıdan bakmak”) mecaz anlamdır.',
  },
  {
    id: 'yn-tr-4',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    context:
      'Bir belediye kütüphanesinde düzenlenen okuma kulübünde öğrencilere dört farklı deyimin anlamı eşleştirme kartları olarak verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Deyim – Anlam Eşleştirme Kartı',
      headers: ['Deyim', 'Öğrencinin Yazdığı Anlam'],
      rows: [
        ['Kulak kabartmak', 'Belli etmeden gizlice dinlemek'],
        ['Göz boyamak', 'Gösterişle veya hileyle karşısındakini yanıltmak'],
        ['Ağız aramak', 'Birini övüp gönlünü hoş etmeye çalışmak'],
        ['Burun kıvırmak', 'Önem vermemek, beğenmeyip küçümsemek'],
      ],
    },
    stem: 'Tablodaki eşleştirmelerden hangisinde bir bilgi yanlışı yapılmıştır?',
    options: ['Kulak kabartmak', 'Göz boyamak', 'Ağız aramak', 'Burun kıvırmak'],
    correctIndex: 2,
    explanation:
      '“Ağız aramak” deyimi birini övmek değil, karşısındakinin niyetini veya bir konuyla ilgili bildiklerini öğrenmek için dolaylı sorular sormak anlamındadır. Diğer eşleştirmeler doğrudur.',
  },
  {
    id: 'yn-tr-5',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Zor',
    context:
      'Aşağıdaki sınıf içi mesajlaşmada bir grup proje çalışmasında yaşanan anlaşmazlık aktarılmıştır.',
    visual: {
      kind: 'chat',
      title: '8-B Proje Grubu Sohbeti',
      messages: [
        { sender: 'Kerem', text: 'Sunumun grafiklerini dün gece tamamladım, kontrol eder misiniz?', time: '18:10', align: 'left' },
        { sender: 'Zeynep', text: 'Eline sağlık! Ben de metinleri kısalttım ama Mert hâlâ kaynakçayı atmadı.', time: '18:12', align: 'right' },
        { sender: 'Mert', text: 'Kusura bakmayın, dün çok yoğun bir gündü. Bugün kesin bitiririm.', time: '18:14', align: 'left' },
        { sender: 'Zeynep', text: 'Geçen hafta da böyle dedin ama yarın teslim var, artık iş başa düştü.', time: '18:15', align: 'right' },
      ],
    },
    stem: 'Zeynep’in son mesajında kullandığı “iş başa düştü” sözüyle vurgulanmak istenen anlam aşağıdakilerden hangisidir?',
    options: [
      'Beklenen destek gelmediğinden görevi kendisinin üstlenmek zorunda kalması',
      'Proje konusunun beklenenden daha kolay olması',
      'Kaynakça hazırlamanın sunumdan daha önemsiz görülmesi',
      'Mert’in teklifini kabul edip yarını beklemeye karar vermesi',
    ],
    correctIndex: 0,
    explanation:
      '“İş başa düşmek”, bir işin yapılması için başkasından yardım gelmediğinde veya güvenilemediğinde o işi bizzat kendisinin yapmak zorunda kalmasını anlatır.',
  },
  {
    id: 'yn-tr-6',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    context:
      'Bir ilçedeki gençlik merkezinin yaz dönemi atölye tercihlerine göre katılımcı dağılımı aşağıdaki grafikte gösterilmiştir.',
    visual: {
      kind: 'bar-chart',
      title: 'Yaz Dönemi Atölye Katılım Sayıları (Kişi)',
      unit: 'kişi',
      labels: ['Robotik', 'Yaratıcı Yazarlık', 'Fotoğrafçılık', 'Bağlama'],
      series: [{ name: 'Katılımcı', color: '#2563EB', values: [120, 85, 65, 90] }],
    },
    stem: 'Bu grafiği yorumlayan bir konuşmacının aşağıdaki sözcüklerden hangisini kuracağı cümlede kullanması grafikteki veriyle çelişir?',
    options: [
      'Robotik atölyesi diğerlerine kıyasla açık ara öndedir.',
      'Bağlama atölyesi, yaratıcı yazarlıktan biraz daha fazla ilgi görmüştür.',
      'Fotoğrafçılık atölyesi katılımcı sayısında son sırada yer almaktadır.',
      'Yaratıcı yazarlık ile fotoğrafçılık atölyeleri eşit ilgi toplamıştır.',
    ],
    correctIndex: 3,
    explanation:
      'Grafiğe göre yaratıcı yazarlık 85 kişi, fotoğrafçılık ise 65 kişidir. Dolayısıyla “eşit ilgi toplamıştır” ifadesi verilerle çelişir.',
  },
  {
    id: 'yn-tr-7',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Zor',
    context:
      'Bir eleştirmen, genç bir ressamın sergisi hakkında aşağıdaki değerlendirme notunu paylaşmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'Sergi Değerlendirme Notu',
      author: 'Sanat Gazetesi',
      text: '“Genç ressam, ustalarının izinden yürürken onların gölgesinde kalmıyor; fırçasını kendi toprağının renkleriyle buluşturarak özgün bir pencere açıyor.”',
    },
    stem: 'Bu alıntıda geçen “onların gölgesinde kalmamak” ve “özgün bir pencere açmak” söz öbeklerinin metne kattığı ortak anlam aşağıdakilerden hangisidir?',
    options: [
      'Eski ustaların tekniklerini birebir kopyalamak',
      'Kendi sanat anlayışını ortaya koyup taklitten kaçınmak',
      'Sergilerde yalnızca doğa temalı eserlere yer vermek',
      'Ustalarının eserlerini eleştirerek onlarla yarışmak',
    ],
    correctIndex: 1,
    explanation:
      '“Gölgesinde kalmamak” başkalarının etkisinde ezilip yok olmamayı, “özgün bir pencere açmak” ise kendine has yeni bir bakış açısı geliştirmeyi vurgular. Ortak anlam taklitten uzak, özgün olmaktır.',
  },
  {
    id: 'yn-tr-8',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    context:
      'Bir Türkçe etkinliğinde “çetin” sözcüğünün anlam özellikleri aşağıdaki kartlarda özetlenmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Sözcük İnceleme Kartı',
      cards: [
        { label: 'Sözcük', value: 'Çetin', sub: 'Sıfat görevinde' },
        { label: 'Örnek Cümle', value: 'Çetin bir kış yaşadık.', sub: 'Günlük kullanım' },
        { label: 'Anlam İpucu', value: 'Üstesinden gelmesi güç', sub: 'Sert, zorlu', highlight: true },
        { label: 'Zıt Anlamı', value: 'Kolay / yumuşak', sub: 'Karşıt kavram' },
      ],
    },
    stem: 'Kartta verilen cümledeki “çetin” sözcüğünün yerine aşağıdakilerden hangisi getirilirse cümlenin anlamı korunur?',
    options: ['Zorlu', 'Uzun', 'Soğuk', 'Sessiz'],
    correctIndex: 0,
    explanation:
      '“Çetin” sözcüğü “karşı konması, aşılması güç; sert, zorlu” anlamına gelir. Bu nedenle “zorlu” sözcüğü cümlenin anlamını birebir korur.',
  },
  {
    id: 'yn-tr-9',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Orta',
    context:
      'Bir okulun çevre kulübü, geri dönüşüm panosu için dört atasözünü amaçlarına göre sınıflandırmıştır.',
    visual: {
      kind: 'table',
      title: 'Atasözleri ve İletileri',
      headers: ['Atasözü', 'Temel İleti'],
      rows: [
        ['I. Damlaya damlaya göl olur.', 'Küçük birikimler zamanla büyük sonuçlar doğurur.'],
        ['II. Sakla samanı, gelir zamanı.', 'Bugün gereksiz sanılan şey ileride işe yarayabilir.'],
        ['III. Bir elin nesi var, iki elin sesi var.', 'İş birliği ve dayanışma başarıyı artırır.'],
        ['IV. Ağaç yaşken eğilir.', 'Tasarruflu olmak için erken yaşta birikim yapılmalıdır.'],
      ],
    },
    stem: 'Tablodaki atasözlerinden hangisinin temel iletisi yanlış açıklanmıştır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 3,
    explanation:
      '“Ağaç yaşken eğilir” atasözü tasarrufu değil, eğitimin ve davranış kazandırmanın küçük yaşlarda daha kolay olduğunu anlatır.',
  },
  {
    id: 'yn-tr-10',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Zor',
    context:
      'Bir dil araştırmacısı “yüz” eş sesli sözcüğünün üç farklı anlamını ve bir deyim içindeki kullanımını aşağıdaki tabloda toplamıştır.',
    visual: {
      kind: 'table',
      title: '“Yüz” Sözcüğünün Anlam Tablosu',
      headers: ['Örnek Cümle', 'Anlam Özellikleri'],
      rows: [
        ['1. Hava ısınınca çocuklar koyda saatlerce yüzdü.', 'Suda ilerlemek (fiil)'],
        ['2. Bu yüzle toplantıya çıkması herkesi şaşırttı.', 'Utanma duygusu / çehre (mecaz)'],
        ['3. Küpün her yüzünü eşit şekilde boyadı.', 'Geometrik cismin yüzeylerinden biri'],
        ['4. Öğretmen sınava yüz öğrencinin katılacağını belirtti.', '99’dan sonra gelen sayı'],
      ],
    },
    stem: 'Bu tabloya göre aşağıdakilerden hangisi söylenemez?',
    options: [
      '1 ve 4. cümlelerde “yüz” sözcüğü gerçek anlamda kullanılmıştır.',
      '2. cümlede sözcüğün mecazlı bir kullanımı söz konusudur.',
      '3. cümlede “yüz” sözcüğü matematik alanına ait terim anlam taşımaktadır.',
      'Tüm cümlelerde “yüz” sözcüğü isim görevinde kullanılmıştır.',
    ],
    correctIndex: 3,
    explanation:
      '1. cümledeki “yüzdü” sözcüğü isim değil çekimli fiildir. Diğer üç yargı tablo ile tamamen uyumludur.',
  },

  // ===================== TÜRKÇE (tr-2: 10 soru) =====================
  {
    id: 'yn-tr-11',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Bir fen öğretmeni laboratuvar raporuna yazılan dört öğrenci cümlesini anlam ilişkilerine göre gruplandırmak istemektedir.',
    visual: {
      kind: 'card-row',
      title: 'Laboratuvar Raporu Cümleleri',
      cards: [
        { label: 'I', value: 'Sıcaklık arttığı için gaz genleşti.', sub: 'Sebep–sonuç' },
        { label: 'II', value: 'Ölçüm hatasını önlemek için tartıyı sıfırladık.', sub: 'Amaç–sonuç', highlight: true },
        { label: 'III', value: 'Cam şişe çatladığından deneyi yeniledik.', sub: 'Sebep–sonuç' },
        { label: 'IV', value: 'Yeterince ışık almadığı için bitki soldu.', sub: 'Sebep–sonuç' },
      ],
    },
    stem: 'Numaralanmış cümlelerden hangisi anlam ilişkisi bakımından diğerlerinden farklıdır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 1,
    explanation:
      'I, III ve IV. cümlelerde ilk eylem gerçekleşmiştir (neden–sonuç). II. cümlede ise “ölçüm hatasını önlemek” henüz gerçekleşmemiş bir hedeftir; bu nedenle amaç–sonuç cümlesidir.',
  },
  {
    id: 'yn-tr-12',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Bir okul gazetesindeki haber metninde aşağıdaki cümleler numaralandırılmıştır.',
    visual: {
      kind: 'table',
      title: 'Okul Gazetesi Haber Metni',
      headers: ['No', 'Cümle'],
      rows: [
        ['1', 'Okulumuzun tiyatro kulübü bu yıl ilk oyununu cuma günü sahneledi.'],
        ['2', 'Salondaki 240 koltuğun tamamı veliler ve öğrenciler tarafından dolduruldu.'],
        ['3', 'Sahne dekorunun renkleri öylesine büyüleyiciydi ki izleyiciler gözlerini alamadı.'],
        ['4', 'Oyun toplam 55 dakika sürdü ve iki perde hâlinde sunuldu.'],
      ],
    },
    stem: 'Numaralanmış cümlelerden hangisi kanıtlanabilirlik açısından diğerlerinden farklıdır?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      '1, 2 ve 4. cümleler ölçülüp doğrulanabilen nesnel yargılardır. 3. cümlede “öylesine büyüleyiciydi” ifadesi kişisel beğeni içerdiğinden öznel yargıdır.',
  },
  {
    id: 'yn-tr-13',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Zor',
    context:
      'Bir belediyenin kültür bülteninde yayımlanan cümle aşağıda verilmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Kültür Bülteni Duyurusu',
      text: '“Bu yaz da ilçemizdeki açık hava sinema gösterimlerinin tamamı ücretsiz olarak düzenlenecektir.”',
    },
    stem: 'Bu cümleden çıkarılabilecek örtülü anlam aşağıdakilerden hangisidir?',
    options: [
      'Açık hava sinemasına yalnızca yetişkinler katılabilecektir.',
      'Daha önceki yaz dönemlerinde de ücretsiz açık hava sineması yapılmıştır.',
      'Gösterimler yalnızca hafta sonları akşam saatlerinde olacaktır.',
      'Sinema salonlarındaki bilet fiyatları kışın düşürülecektir.',
    ],
    correctIndex: 1,
    explanation:
      '“Bu yaz da” ifadesindeki “da” bağlacı, bu etkinliğin daha önceki yazlarda da ücretsiz yapıldığını örtülü olarak bildirir.',
  },
  {
    id: 'yn-tr-14',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Aşağıdaki tabloda dört öğrencinin kurduğu cümleler ve yanlarına yazdıkları duygu/düşünce türleri verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Cümleye Hâkim Olan Duygular',
      headers: ['Öğrenci', 'Cümle', 'Tür'],
      rows: [
        ['Ece', 'Keşke geziye çıkarken kalın bir ceket alsaydım.', 'Varsayım'],
        ['Tuna', 'Sınıfça çalışırsak bu proje mutlaka birinci olur.', 'Ön yargı'],
        ['Beren', 'Eski mahalleye taşındığımız günden beri içimde bir burukluk var.', 'Özlem'],
        ['Kaan', 'Kardeşimin o gürültülü oyunlarına artık hiç aldırmıyorum.', 'Kanıksama'],
      ],
    },
    stem: 'Tablodaki eşleştirmelerden hangisi yanlıştır?',
    options: ['Ece', 'Tuna', 'Beren', 'Kaan'],
    correctIndex: 0,
    explanation:
      'Ece’nin cümlesi bir varsayım değil, geçmişte yaptığı bir ihmalden doğan pişmanlıktır. Tuna’nın cümlesi olumlu ön yargı, Beren’in cümlesi özlem, Kaan’ın cümlesi ise alışıp umursamama anlamıyla kanıksamadır.',
  },
  {
    id: 'yn-tr-15',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Bir meteoroloji istasyonu, son beş günün öğle sıcaklığı değişimini aşağıdaki grafikte yayımlamıştır.',
    visual: {
      kind: 'line-chart',
      title: '5 Günlük Öğle Sıcaklığı Değişimi (°C)',
      unit: '°C',
      labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'],
      series: [{ name: 'Sıcaklık', color: '#B45309', values: [14, 17, 20, 23, 25] }],
    },
    stem: 'Grafikteki değişimi en doğru yansıtan cümle aşağıdakilerden hangisidir?',
    options: [
      'Sıcaklıklar hafta boyunca günden güne artış göstermiştir.',
      'Haftanın ortasında sıcaklıklarda ani bir düşüş yaşanmıştır.',
      'Pazartesi ve cuma günlerinin sıcaklıkları birbirine eşittir.',
      'En sıcak gün perşembe olarak kayıtlara geçmiştir.',
    ],
    correctIndex: 0,
    explanation:
      '14 °C’den başlayıp 17, 20, 23 ve 25 °C’ye ulaşan değerler “aşamalı durum” bildirir: sıcaklıklar günden güne artmıştır.',
  },
  {
    id: 'yn-tr-16',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    context:
      'Bir kütüphane duyuru panosunda dört farklı koşul ve uyarı cümlesi yer almaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Kütüphane Pano Cümleleri',
      cards: [
        { label: 'I', value: 'Ödünç alınan kitapları 15 gün içinde teslim ediniz.', sub: 'Öneri' },
        { label: 'II', value: 'Üyelik kartınızı getirmeniz şartıyla kitap alabilirsiniz.', sub: 'Koşul', highlight: true },
        { label: 'III', value: 'İkinci katta yalnızca sessiz okuma yapılır.', sub: 'Kural' },
        { label: 'IV', value: 'Geçen ay kütüphaneye 320 yeni kitap eklendi.', sub: 'Bilgi' },
      ],
    },
    stem: 'Pano cümlelerinden hangisinde bir eylemin gerçekleşmesi başka bir durumun yerine getirilmesine bağlanmıştır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 1,
    explanation:
      'II numaralı cümlede kitap alabilme eylemi “üyelik kartınızı getirmeniz şartıyla” koşuluna bağlanmıştır.',
  },
  {
    id: 'yn-tr-17',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Zor',
    context:
      'İki arkadaş arasındaki kısa mesajlaşma aşağıda verilmiştir.',
    visual: {
      kind: 'chat',
      title: 'Deniz ve Emre Mesajlaşması',
      messages: [
        { sender: 'Deniz', text: 'Doğum günü partisinde bütün sınıf vardı, beni çağırmayı unutmuşsun.', time: '20:05', align: 'left' },
        { sender: 'Emre', text: 'Çok özür dilerim Deniz, listeyi güncellerken adın atlanmış.', time: '20:07', align: 'right' },
        { sender: 'Deniz', text: 'Keşke mesaj atıp bir haber verseydin, kırıldım.', time: '20:08', align: 'left' },
      ],
    },
    stem: 'Deniz’in son mesajında dile getirdiği duygu aşağıdakilerden hangisidir?',
    options: ['Sitem', 'Küçümseme', 'Beğenme', 'Şaşkınlık'],
    correctIndex: 0,
    explanation:
      'Sitem, bir kimsenin yaptığı davranıştan dolayı duyulan kırgınlığı doğrudan o kişinin kendisine öfkelenmeden dile getirmektir. Deniz doğrudan Emre’ye kırgınlığını söylemiştir.',
  },
  {
    id: 'yn-tr-18',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Bir kitap kulübünde üyeler, okudukları son roman hakkında aşağıdaki yorumları bırakmıştır.',
    visual: {
      kind: 'table',
      title: 'Okur Yorumları',
      headers: ['Okur', 'Yorum'],
      rows: [
        ['I. Okur', 'Yazarın bu eseri, bir önceki romanına göre çok daha sürükleyici bir kurguya sahip.'],
        ['II. Okur', 'Karakterlerin iç dünyası o kadar canlı anlatılmış ki kendimi olayların içinde sandım.'],
        ['III. Okur', 'Roman dört bölümden oluşuyor ve olaylar 1970’li yılların İstanbul’unda geçiyor.'],
        ['IV. Okur', 'Bölüm sonlarını daha kısa tutsaydı okuma temposu artabilirdi.'],
      ],
    },
    stem: 'Hangi okurun yorumunda karşılaştırma yapılmıştır?',
    options: ['I. Okur', 'II. Okur', 'III. Okur', 'IV. Okur'],
    correctIndex: 0,
    explanation:
      'I. okur, yazarın bu eserini “bir önceki romanına göre” değerlendirerek sürükleyicilik bakımından karşılaştırma yapmıştır. IV. okur ise öneri (varsayımsal eleştiri) sunmaktadır.',
  },
  {
    id: 'yn-tr-19',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Bir teknoloji dergisinin anketinde okurlara “En çok hangi araçtan haber okuyorsunuz?” sorusu yöneltilmiştir.',
    visual: {
      kind: 'pie-chart',
      title: 'Okurların Haber Okuma Tercihleri (%)',
      slices: [
        { label: 'Telefon', value: 55, color: '#0F2D59', display: '%55' },
        { label: 'Bilgisayar', value: 25, color: '#2563EB', display: '%25' },
        { label: 'Basılı Dergi', value: 15, color: '#047857', display: '%15' },
        { label: 'Tablet', value: 5, color: '#B45309', display: '%5' },
      ],
    },
    stem: 'Aşağıdaki cümlelerden hangisi grafikteki verilerden kesin olarak çıkarılabilir?',
    options: [
      'Okurların yarısından fazlası haberleri telefon aracılığıyla takip etmektedir.',
      'Bilgisayar okurlarının tamamı yalnızca akşam saatlerinde haber okumaktadır.',
      'Basılı dergi okurları gençlerden oluşmaktadır.',
      'Tablet kullanımı gelecek yıl %15’e yükselecektir.',
    ],
    correctIndex: 0,
    explanation:
      'Telefondan haber okuyanların oranı %55’tir; bu da yarısından (%50’den) fazlasına karşılık gelir. Diğer seçeneklerde grafikte yer almayan tahmin ve genellemeler vardır.',
  },
  {
    id: 'yn-tr-20',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Zor',
    context:
      'Ayşe, Berk, Cem ve Duru adlı dört öğrenci; Pazartesi, Salı, Çarşamba ve Perşembe günlerinden birinde sunum yapacaktır. Her gün yalnızca bir öğrenci sunum yapmaktadır.',
    visual: {
      kind: 'card-row',
      title: 'Sunum Sıralaması İpuçları',
      cards: [
        { label: 'İpucu 1', value: 'Berk → Perşembe', sub: 'Son sunum günü' },
        { label: 'İpucu 2', value: 'Cem, Ayşe’den hemen sonra', sub: 'Ardışık iki gün', highlight: true },
        { label: 'İpucu 3', value: 'Duru ≠ Pazartesi', sub: 'İlk gün değil' },
        { label: 'Günler', value: 'Pzt · Sal · Çar · Per', sub: 'Her gün 1 kişi' },
      ],
    },
    stem: 'Verilen bilgilere göre Çarşamba günü sunum yapacak öğrenci aşağıdakilerden hangisidir?',
    options: ['Ayşe', 'Berk', 'Cem', 'Duru'],
    correctIndex: 3,
    explanation:
      'Berk Perşembe’dedir. Kalan günler Pazartesi, Salı ve Çarşamba’dır. Cem’in Ayşe’den hemen sonra olması için iki ihtimal vardır: (Ayşe=Sal, Cem=Çar → Duru=Pzt, 3. ipucuna aykırı) veya (Ayşe=Pzt, Cem=Sal → Duru=Çar, tüm ipuçlarına uygun). Bu nedenle Çarşamba günü Duru sunum yapar.',
  },

  // ===================== İNKILAP TARİHİ (ink-1: 5 soru) =====================
  {
    id: 'yn-ink-1',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    context:
      '18. ve 19. yüzyıllarda Avrupa’da yaşanan bazı gelişmelerin Osmanlı Devleti üzerindeki etkileri tabloda eşleştirilmiştir.',
    visual: {
      kind: 'table',
      title: 'Avrupa’daki Gelişmeler ve Osmanlı’ya Etkileri',
      headers: ['Gelişme', 'Osmanlı’ya Etkisi'],
      rows: [
        ['Sanayi İnkılabı', 'Avrupalı devletlerin Osmanlı’yı açık pazar ve ham madde kaynağı görmesi'],
        ['Fransız İhtilali', 'Milliyetçilik akımının çok uluslu Osmanlı’da azınlık isyanlarını tetiklemesi'],
        ['Coğrafi Keşifler', 'İpek ve Baharat yollarının eski önemini yitirerek gümrük gelirlerinin azalması'],
        ['Rönesans ve Aydınlanma', 'Duyunu Umumiye İdaresinin kurulması'],
      ],
    },
    stem: 'Tablodaki eşleştirmelerden hangisi tarihsel açıdan yanlıştır?',
    options: ['Sanayi İnkılabı', 'Fransız İhtilali', 'Coğrafi Keşifler', 'Rönesans ve Aydınlanma'],
    correctIndex: 3,
    explanation:
      'Duyunu Umumiye İdaresi, Osmanlı’nın dış borçlarını ödeyememesi üzerine 1881’de kurulmuştur; Rönesans ve Aydınlanma ile doğrudan ilgili değildir.',
  },
  {
    id: 'yn-ink-2',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    context:
      'Mustafa Kemal’in gençlik yıllarında bulunduğu şehirler ve bu şehirlerin onun fikir dünyasına katkıları aşağıda özetlenmiştir.',
    visual: {
      kind: 'card-row',
      title: 'Mustafa Kemal’in Fikir Dünyasını Besleyen Şehirler',
      cards: [
        { label: 'Selanik', value: 'Çok Uluslu Liman', sub: 'Batı basın ve fikirlerine açık' },
        { label: 'Manastır', value: 'Askerî İdadi', sub: 'Tarih bilinci ve vatanseverlik', highlight: true },
        { label: 'İstanbul', value: 'Harp Okulu / Akademi', sub: 'Ülke sorunlarını yakından tanıma' },
        { label: 'Sofya', value: 'Askerî Ataşelik', sub: 'Diplomasi ve Avrupa gözlemi' },
      ],
    },
    stem: 'Yukarıdaki bilgilere göre Mustafa Kemal’in fikir hayatıyla ilgili aşağıdakilerden hangisine ulaşılamaz?',
    options: [
      'Yaşadığı farklı şehirler onun çok yönlü gelişimine katkı sağlamıştır.',
      'Avrupa’daki gelişmeleri takip etmesinde Selanik’in konumu etkili olmuştur.',
      'Diplomatik tecrübesini yalnızca İstanbul’da bulunduğu yıllarda kazanmıştır.',
      'Tarih ve vatanseverlik bilincinin güçlenmesinde Manastır dönemi önemli rol oynamıştır.',
    ],
    correctIndex: 2,
    explanation:
      'Tabloda diplomatik tecrübe ve Avrupa gözlemi Sofya askerî ataşeliği dönemiyle ilişkilendirilmiştir; “yalnızca İstanbul’da” ifadesi yanlıştır.',
  },
  {
    id: 'yn-ink-3',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    context:
      'Osmanlı Devleti’nin dağılmasını önlemek amacıyla 19. ve 20. yüzyıllarda ortaya atılan fikir akımları tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Osmanlı’da Fikir Akımları',
      headers: ['Fikir Akımı', 'Temel Görüşü'],
      rows: [
        ['Osmanlıcılık', 'Din, dil, ırk ayrımı gözetmeksizin tüm vatandaşların eşit sayılması'],
        ['İslamcılık', 'Tüm Müslümanların halifenin etrafında birleşmesi'],
        ['Batıcılık', 'Devletin kurtuluşunun Avrupa bilim ve tekniğini benimsemekle sağlanması'],
        ['Türkçülük', 'Dünyadaki tüm Türklerin dil ve kültür birliğinde kenetlenmesi'],
      ],
    },
    stem: 'Balkan Savaşları sonucunda Osmanlı toprağı olan Balkan uluslarının ayrılması aşağıdaki fikir akımlarından hangisinin geçerliliğini büyük ölçüde yitirdiğini göstermiştir?',
    options: ['Osmanlıcılık', 'Batıcılık', 'Türkçülük', 'İslamcılık'],
    correctIndex: 0,
    explanation:
      'Balkan Savaşları’nda Hristiyan azınlıkların ve ardından Müslüman Arnavutların ayrılması, tüm tebaayı eşit vatandaşlık altında bir arada tutmayı hedefleyen Osmanlıcılık fikrinin geçerliliğini kaybettiğini göstermiştir.',
  },
  {
    id: 'yn-ink-4',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Zor',
    context:
      '1911 yılında İtalya’nın Trablusgarp’a saldırması üzerine Mustafa Kemal ve arkadaşları gizlice bölgeye giderek yerel halkı örgütledi.',
    visual: {
      kind: 'quote-box',
      title: 'Trablusgarp Cephesi Gözlemi',
      author: 'Tarihsel Değerlendirme',
      text: '“Osmanlı Devleti karadan ve denizden yeterli kuvvet gönderemediği hâlde, Mustafa Kemal ‘Gazeteci Şerif’ kimliğiyle Derne ve Tobruk’ta yerel halkı teşkilatlandırarak İtalyanlara karşı başarı kazandı.”',
    },
    stem: 'Bu bilgiden hareketle Mustafa Kemal ile ilgili aşağıdakilerden hangisi söylenemez?',
    options: [
      'Teşkilatçılık özelliğini sergilemiştir.',
      'Kişisel özveri ve vatanseverlikle hareket etmiştir.',
      'İlk askerî başarısını Trablusgarp’ta kazanmıştır.',
      'Düzenli Osmanlı donanmasının başında denizaşırı harekât yönetmiştir.',
    ],
    correctIndex: 3,
    explanation:
      'Metinde Osmanlı’nın denizden yeterli kuvvet gönderemediği açıkça belirtilmektedir; Mustafa Kemal gönüllü subay olarak gizlice gitmiş ve yerel halkı örgütlemiştir.',
  },
  {
    id: 'yn-ink-5',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Orta',
    context:
      '31 Mart Vakası (13 Nisan 1909) sırasında Selanik’te bulunan Hareket Ordusu İstanbul’a yürümüş ve Kurmay Başkanlığını Mustafa Kemal yapmıştır.',
    visual: {
      kind: 'card-row',
      title: '31 Mart Olayı ve Hareket Ordusu',
      cards: [
        { label: 'Tarih', value: '1909', sub: 'II. Meşrutiyet dönemi' },
        { label: 'Ayaklanma', value: 'Meşrutiyet Karşıtı', sub: 'Yönetime tepki' },
        { label: 'Ordu', value: 'Hareket Ordusu', sub: 'Selanik’ten geldi', highlight: true },
        { label: 'Sonuç', value: 'İsyan Bastırıldı', sub: 'Rejim korundu' },
      ],
    },
    stem: 'Mustafa Kemal’in Hareket Ordusu’nda görev alması onun aşağıdaki yönlerinden hangisini doğrudan gösterir?',
    options: [
      'Yenilikçi ve meşrutiyet yönetiminden yana olduğunu',
      'Sömürgeciliğe karşı dünya çapında ittifak kurduğunu',
      'Saltanat makamını aynı gün kaldırdığını',
      'Osmanlı’nın I. Dünya Savaşı’ndan çekilmesini sağladığını',
    ],
    correctIndex: 0,
    explanation:
      '31 Mart Vakası, Meşrutiyet rejimine karşı çıkarılmış bir isyandı. Bu isyanı bastıran Hareket Ordusu’nda görev alması Mustafa Kemal’in yenilikten ve meşrutiyetten yana olduğunu gösterir.',
  },

  // ===================== İNKILAP TARİHİ (ink-2: 5 soru) =====================
  {
    id: 'yn-ink-6',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    context:
      '30 Ekim 1918’de imzalanan Mondros Ateşkes Antlaşması’nın iki kritik maddesi aşağıda karşılaştırılmıştır.',
    visual: {
      kind: 'table',
      title: 'Mondros Ateşkes Antlaşması — Kritik Maddeler',
      headers: ['Madde', 'İçerik'],
      rows: [
        ['7. Madde', 'İtilaf Devletleri, güvenliklerini tehlikede gördükleri herhangi bir stratejik noktayı işgal edebilecektir.'],
        ['24. Madde', 'Vilayet-i Sitte’de (Altı Doğu İli) karışıklık çıkarsa İtilaf Devletleri bu illerin herhangi bir kısmını işgal edebilecektir.'],
      ],
    },
    stem: 'Bu iki maddenin ortak amacı değerlendirildiğinde aşağıdaki yargılardan hangisine ulaşılır?',
    options: [
      'Osmanlı’nın tüm topraklarını işgale hukuki zemin hazırlamak ve Doğu’da Ermeni devletine yol açmak',
      'Osmanlı Devleti’nin deniz ticaretini canlandırmak',
      'Anadolu’daki millî cemiyetleri resmen tanımak',
      'Savaşın yarattığı ekonomik borçları silmek',
    ],
    correctIndex: 0,
    explanation:
      '7. madde her türlü işgale hukuki kılıf oluştururken, 24. madde Doğu Anadolu’da bir Ermeni devleti kurma planına zemin hazırlamıştır.',
  },
  {
    id: 'yn-ink-7',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    context:
      'Millî Mücadele’nin hazırlık döneminde kurulan cemiyetlerden bazıları tabloda gruplandırılmıştır.',
    visual: {
      kind: 'table',
      title: 'Cemiyetler Tablosu',
      headers: ['Cemiyet Adı', 'Faaliyet Türü'],
      rows: [
        ['İzmir Müdafaa-i Hukuk', 'Bölgenin Türk yurdu olduğunu basın ve kongrelerle savunma'],
        ['Kilikyalılar Cemiyeti', 'Çukurova bölgesinin işgaline karşı direniş'],
        ['Mavri Mira Cemiyeti', 'Bizans’ı yeniden canlandırma ve Trakya-Batı Anadolu’yu Yunanistan’a katma'],
        ['Doğu Anadolu Müdafaa-i Hukuk', 'Doğu illerinde Türk nüfusunun çoğunluğunu kanıtlama'],
      ],
    },
    stem: 'Tablodaki cemiyetlerden hangisi millî varlığa düşman (zararlı) bir cemiyettir?',
    options: [
      'İzmir Müdafaa-i Hukuk',
      'Kilikyalılar Cemiyeti',
      'Mavri Mira Cemiyeti',
      'Doğu Anadolu Müdafaa-i Hukuk',
    ],
    correctIndex: 2,
    explanation:
      'Mavri Mira Cemiyeti, Rumlar tarafından Bizans’ı diriltmek amacıyla kurulmuş zararlı bir azınlık cemiyetidir. Diğer üçü yararlı (millî) cemiyettir.',
  },
  {
    id: 'yn-ink-8',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Zor',
    context:
      '22 Haziran 1919’da yayımlanan Amasya Genelgesi’nin en önemli maddelerinden biri aşağıda verilmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Amasya Genelgesi (22 Haziran 1919)',
      text: '“Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.”',
    },
    stem: 'Amasya Genelgesi’nin bu maddesi Millî Mücadele açısından neyi ortaya koymuştur?',
    options: [
      'Mücadelenin yönteminin ve gerekçesinin saltanat fermanına dayandırıldığını',
      'Mücadelenin amacının ve yönteminin doğrudan millet egemenliği bilincine dayandığını',
      'Manda ve himaye fikrinin kesin olarak kabul edildiğini',
      'Yalnızca İstanbul’daki aydınların sürece katılacağını',
    ],
    correctIndex: 1,
    explanation:
      '“Milletin bağımsızlığı” amacı, “milletin azim ve kararı” ise yöntemi ve aynı zamanda ulusal egemenliğe giden ilk işareti ortaya koyar.',
  },
  {
    id: 'yn-ink-9',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    context:
      'Erzurum ve Sivas Kongrelerinin bazı kararları aşağıdaki karşılaştırma tablosunda yer almaktadır.',
    visual: {
      kind: 'table',
      title: 'Erzurum ve Sivas Kongreleri Karşılaştırması',
      headers: ['Özellik', 'Erzurum Kongresi', 'Sivas Kongresi'],
      rows: [
        ['Toplanış Şekli', 'Bölgesel', 'Ulusal'],
        ['Alınan Kararlar', 'Ulusal nitelikte', 'Ulusal nitelikte'],
        ['Manda ve Himaye', 'İlk kez reddedildi', 'Kesin olarak reddedildi'],
        ['Cemiyetler', 'Doğu cemiyetleri birleşti', 'Tüm cemiyetler tek çatı altında birleşti'],
      ],
    },
    stem: 'Tabloya göre Sivas Kongresi’ni Erzurum Kongresi’nden ayıran temel özellik aşağıdakilerden hangisidir?',
    options: [
      'Manda ve himaye fikrini ilk kez gündeme alması',
      'Hem toplanış şekli hem de aldığı kararlar bakımından tüm yurdu kapsaması',
      'Yalnızca Doğu Anadolu delegelerinin katılımıyla toplanması',
      'Millî cemiyetlerin ayrı ayrı çalışmasını kararlaştırması',
    ],
    correctIndex: 1,
    explanation:
      'Erzurum bölgesel toplanıp ulusal kararlar alırken, Sivas Kongresi hem toplanış hem kararlar açısından tamamen ulusaldır; tüm cemiyetleri tek çatı altında birleştirmiştir.',
  },
  {
    id: 'yn-ink-10',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    context:
      '23 Nisan 1920’de açılan Büyük Millet Meclisinin benimsediği ilkeler kartlarda gösterilmiştir.',
    visual: {
      kind: 'card-row',
      title: 'TBMM’nin Temel İlkeleri (24 Nisan Kararları)',
      cards: [
        { label: '1. İlke', value: 'Egemenlik Milletin', sub: 'Üstünde güç yok' },
        { label: '2. İlke', value: 'Geçici Başkan Yok', sub: 'Meclis süreklidir', highlight: true },
        { label: '3. İlke', value: 'Güçler Birliği', sub: 'Hızlı karar alma' },
        { label: '4. İlke', value: 'Meclis Hükûmeti', sub: 'Bakanları meclis seçer' },
      ],
    },
    stem: 'Kartlarda verilen “Güçler Birliği” ilkesinin olağanüstü savaş koşullarında benimsenmesinin temel amacı nedir?',
    options: [
      'Yasama, yürütme ve yargı yetkilerini tek elde toplayarak hızlı ve etkili kararlar alabilmek',
      'Saltanat makamının yetkilerini genişletmek',
      'Savaş süresince vergilerin tamamını kaldırmak',
      'İtilaf Devletleriyle hemen ateşkes imzalamak',
    ],
    correctIndex: 0,
    explanation:
      'Millî Mücadele gibi acil karar alınması gereken olağanüstü bir dönemde yasama ve yürütme (gerekirse yargı) yetkisinin TBMM’de toplanması karar sürecini hızlandırmak içindir.',
  },

  // ===================== DİN KÜLTÜRÜ (din-1: 5 soru) =====================
  {
    id: 'yn-din-1',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context:
      'Din Kültürü dersinde öğrenciler evrendeki yasaları (sünnetullah) örnekleriyle tabloda sınıflandırmıştır.',
    visual: {
      kind: 'table',
      title: 'Evrendeki Yasalar ve Örnekler',
      headers: ['Yasa Türü', 'Örnek Olay'],
      rows: [
        ['Fiziksel Yasa', 'Isınan metallerin genleşmesi ve suyun 100 °C’de kaynaması'],
        ['Biyolojik Yasa', 'Canlıların üremesi ve bitkilerin fotosentez yapması'],
        ['Toplumsal Yasa', 'Adaletin olmadığı toplumlarda huzurun bozulması'],
        ['Biyolojik Yasa', 'Gök cisimlerinin yörüngelerinde düzenli hareket etmesi'],
      ],
    },
    stem: 'Tablonun son satırındaki örnek hangi yasa türüne ait olmalıdır?',
    options: ['Fiziksel Yasa', 'Toplumsal Yasa', 'İradi Yasa', 'Ekonomik Yasa'],
    correctIndex: 0,
    explanation:
      'Gök cisimlerinin yörüngelerindeki düzenli hareketi madde ve enerji ile ilgili olduğundan fiziksel yasa kapsamındadır.',
  },
  {
    id: 'yn-din-2',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki şemada bir insanın hayatındaki bazı durumlar “Külli İrade” ve “Cüzi İrade” bakımından karşılaştırılmıştır.',
    visual: {
      kind: 'card-row',
      title: 'İrade Çeşitleri Örnek Kartları',
      cards: [
        { label: 'I', value: 'Anne–baba seçimi', sub: 'İnsan dışı takdir' },
        { label: 'II', value: 'Sınava düzenli çalışmak', sub: 'Kişinin kendi tercihi', highlight: true },
        { label: 'III', value: 'Doğum yeri ve zamanı', sub: 'İnsan dışı takdir' },
        { label: 'IV', value: 'Göz rengi ve boy yapısı', sub: 'İnsan dışı takdir' },
      ],
    },
    stem: 'Kartlardaki durumlardan hangisi insanın sorumluluğunda olan “cüzi irade” kapsamındadır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 1,
    explanation:
      'Doğum yeri, anne–baba ve genetik özellikler külli irade alanındadır ve insan bunlardan sorumlu değildir. Sınava çalışıp çalışmamak ise insanın seçimi (cüzi irade) olduğu için sorumluluk doğurur.',
  },
  {
    id: 'yn-din-3',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    context:
      'İki çiftçinin hasat dönemine yaklaşırken sergilediği tutumlar aşağıdaki sohbette aktarılmıştır.',
    visual: {
      kind: 'chat',
      title: 'Köy Kooperatifi Grubu',
      messages: [
        { sender: 'Ahmet', text: 'Tarlamı sürüp tohumu ektim, düzenli suladım; artık hayırlısını Allah’tan bekliyorum.', time: '09:15', align: 'left' },
        { sender: 'Hasan', text: 'Ben bu yıl hiç ekmedim, kaderde varsa nasıl olsa bereket yağar.', time: '09:17', align: 'right' },
      ],
    },
    stem: 'İslam’ın tevekkül ve emek–rızık anlayışına göre aşağıdaki değerlendirmelerden hangisi doğrudur?',
    options: [
      'Ahmet doğru tevekkül örneği sergilemiş, Hasan yanlış bir kader anlayışına düşmüştür.',
      'Her iki çiftçi de tevekkül şartlarını eksiksiz yerine getirmiştir.',
      'Hasan çaba göstermeden tevekkül ettiği için daha doğru davranmıştır.',
      'Ahmet sulama yaparak kader anlayışına aykırı hareket etmiştir.',
    ],
    correctIndex: 0,
    explanation:
      'Doğru tevekkül önce gerekli tüm çabayı ve tedbiri alıp ardından sonucu Allah’a bırakmaktır. Ahmet doğru davranırken Hasan çalışmadan bekleyerek yanlış tevekkül sergilemiştir.',
  },
  {
    id: 'yn-din-4',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Orta',
    context:
      'Aşağıdaki alıntıda Kur’an-ı Kerim’den bir ayetin meali verilmiştir.',
    visual: {
      kind: 'quote-box',
      title: 'Ayet-i Kerime (Necm Suresi, 39. Ayet)',
      text: '“İnsan için ancak çalıştığının karşılığı vardır.”',
    },
    stem: 'Bu ayet doğrudan aşağıdaki kader kavramlarından hangisiyle ilişkilidir?',
    options: ['Emek ve rızık', 'Kıyamet ve ahiret', 'Ecel ve ömür', 'Mizaç ve karakter'],
    correctIndex: 0,
    explanation:
      'Necm suresi 39. ayet, rızka ve başarıya ulaşmada insanın kendi emeği ve çabasının esas olduğunu vurgular.',
  },
  {
    id: 'yn-din-5',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Zor',
    context:
      'Bir trafik güvenliği seminerinde kaza oranlarını azaltan önlemler aşağıdaki tabloda sunulmuştur.',
    visual: {
      kind: 'table',
      title: 'Trafik Güvenliği Tedbirleri ve Etkisi',
      headers: ['Alınan Tedbir', 'Sonuç'],
      rows: [
        ['Emniyet kemeri takmak', 'Ağır yaralanma riskinin %50 azalması'],
        ['Hız sınırına uymak', 'Fren mesafesinin kısalıp çarpışma riskinin düşmesi'],
        ['Yorgun araç kullanmamak', 'Dikkat dağınıklığına bağlı kazaların azalması'],
        ['“Ecel geldiyse kemer kurtarmaz” demek', 'Sorumluluğu kadere yükleyip ihmal oluşturma'],
      ],
    },
    stem: 'İslam’ın “sağlık ve hastalık” ile “ömür ve ecel” anlayışı göz önüne alındığında tablodan çıkarılabilecek en doğru yargı hangisidir?',
    options: [
      'İnsan canını korumak için tüm tedbirleri almakla yükümlüdür; ihmali kadere yüklemek yanlıştır.',
      'Kader inancı gereği emniyet kemeri takmanın bir gereği yoktur.',
      'İnsanın alacağı önlemler Allah’ın koyduğu fiziksel yasalarla çelişir.',
      'Trafik kurallarına uymak yalnızca dünyevi bir tercih olup ahlaki sorumluluk doğurmaz.',
    ],
    correctIndex: 0,
    explanation:
      'Allah insanlara akıl ve irade vermiştir. Canı ve sağlığı korumak için tedbir almak zorunludur; ihmali “kader” diyerek gerekçelendirmek İslam’a uygun değildir.',
  },

  // ===================== DİN KÜLTÜRÜ (din-2: 5 soru) =====================
  {
    id: 'yn-din-6',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    context:
      'Nisap miktarından fazla mala sahip ve üzerinden bir kamerî yıl geçmiş dört farklı kişinin sahip olduğu değerler aşağıdaki tabloda verilmiştir.',
    visual: {
      kind: 'table',
      title: 'Zekât Hesap Tablosu (Örnek)',
      headers: ['Kişi', 'Mal Türü ve Miktarı', 'Zekât Oranı'],
      rows: [
        ['Salim Bey', '600 kg buğday (yağmur suyu ile sulanan)', '1/10'],
        ['Nermin Hanım', '240.000 TL nakit birikim', '1/40'],
        ['Kemal Bey', '130 adet koyun (küçükbaş)', 'Tablo hesabı'],
      ],
    },
    stem: 'Buna göre Salim Bey ve Nermin Hanım’ın vermesi gereken zekât miktarları aşağıdakilerin hangisinde doğru verilmiştir?',
    options: [
      '60 kg buğday — 6.000 TL',
      '30 kg buğday — 6.000 TL',
      '60 kg buğday — 12.000 TL',
      '120 kg buğday — 4.000 TL',
    ],
    correctIndex: 0,
    explanation:
      'Yağmur suyuyla sulanan tarım ürünlerinde zekât oranı 1/10’dur: 600 ÷ 10 = 60 kg buğday. Nakit birikimde oran 1/40’tır: 240.000 ÷ 40 = 6.000 TL.',
  },
  {
    id: 'yn-din-7',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    context:
      'Meryem Hanım, zekâtını kime verebileceğini belirlemek için aşağıdaki yakınlık tablosunu incelemektedir.',
    visual: {
      kind: 'card-row',
      title: 'Zekât Verilecek Kişi Adayları',
      cards: [
        { label: 'I', value: 'Dedesi', sub: 'Üst soy (Usul)' },
        { label: 'II', value: 'Torunu', sub: 'Alt soy (Füru)' },
        { label: 'III', value: 'İhtiyaç sahibi dayısı', sub: 'Bakmakla yükümlü değil', highlight: true },
        { label: 'IV', value: 'Oğlu', sub: 'Alt soy (Füru)' },
      ],
    },
    stem: 'İslam’a göre Meryem Hanım yukarıdaki adaylardan hangisine zekâtını verebilir?',
    options: ['I. Dedesi', 'II. Torunu', 'III. İhtiyaç sahibi dayısı', 'IV. Oğlu'],
    correctIndex: 2,
    explanation:
      'Kişi usulüne (anne, baba, dede, nine), füruuna (çocukları, torunları) ve eşine zekât veremez. İhtiyaç sahibi dayı, amca, hala, teyze ve kardeşlere ise zekât verilebilir.',
  },
  {
    id: 'yn-din-8',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    context:
      'Bir hayırseverin yaptığı dört farklı yardım türü aşağıdaki tabloda listelenmiştir.',
    visual: {
      kind: 'table',
      title: 'Yardımlaşma Örnekleri',
      headers: ['No', 'Yapılan Yardım'],
      rows: [
        ['1', 'Bir köy okuluna kalıcı kütüphane yaptırmak'],
        ['2', 'Mahallede susuz kalan bir sokağa hayır çeşmesi açtırmak'],
        ['3', 'Ramazan ayında bayramdan önce aile bireyi sayısınca fitre vermek'],
        ['4', 'Hastaların ücretsiz tedavi olacağı bir sağlık ocağı bağışlamak'],
      ],
    },
    stem: 'Tablodaki yardımlardan hangisi kişi vefat ettikten sonra da sevabı devam eden “sadaka-i cariye” kapsamına girmez?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      'Kütüphane, çeşme ve sağlık ocağı gibi topluma kalıcı fayda sağlayan işler sadaka-i cariyedir. Ramazan ayında verilen fitre ise vacip olan yıllık bir sadaka türüdür; sadaka-i cariye değildir.',
  },
  {
    id: 'yn-din-9',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    context:
      'Dört kişilik bir aile, Ramazan ayı sonunda fıtır sadakası (fitre) verecektir. Diyanet tarafından o yıl için belirlenen en düşük günlük fitre tutarı 180 TL’dir.',
    visual: {
      kind: 'card-row',
      title: 'Fıtır Sadakası Hesap Bilgileri',
      cards: [
        { label: 'Aile Bireyi', value: '4 Kişi', sub: 'Anne, baba, 2 çocuk' },
        { label: 'Kişi Başı En Az', value: '180 TL', sub: '1 günlük gıda bedeli' },
        { label: 'Verilme Zamanı', value: 'Ramazan', sub: 'Bayram namazı öncesi', highlight: true },
        { label: 'Hükmü', value: 'Vacip', sub: 'Hanefi mezhebine göre' },
      ],
    },
    stem: 'Bu ailenin vermesi gereken toplam fıtır sadakası en az kaç TL’dir?',
    options: ['360 TL', '540 TL', '720 TL', '900 TL'],
    correctIndex: 2,
    explanation:
      'Fitre ailedeki her birey için (küçük çocuklar dâhil) verilir. 4 × 180 = 720 TL’dir.',
  },
  {
    id: 'yn-din-10',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Zor',
    context:
      'Zekât ve sadaka ibadetinin toplumsal faydalarını inceleyen bir araştırmacı aşağıdaki alıntıyı paylaşmıştır.',
    visual: {
      kind: 'quote-box',
      title: 'Toplumsal Dayanışma Notu',
      text: '“Zekât ve infak, zengin ile yoksul arasındaki uçurumu kapatır; kıskançlık ve bencilliği azaltarak insanlar arasında güven ve kardeşlik bağlarını güçlendirir.”',
    },
    stem: 'Bu metin aşağıdaki kavramlardan hangisini en iyi destekler?',
    options: [
      'Yardımlaşmanın yalnızca bireysel kazancı artırmak için yapıldığını',
      'Zekâtın toplumsal barış, adalet ve dayanışmayı pekiştirdiğini',
      'Sadakanın sadece maddi gücü yüksek kişilerce verilebileceğini',
      'İnfak ibadetinin sadece kurban bayramında yerine getirildiğini',
    ],
    correctIndex: 1,
    explanation:
      'Alıntıda zengin ile yoksul arasındaki mesafenin azalması, güven ve kardeşliğin güçlenmesi doğrudan zekâtın toplumsal barış ve dayanışma etkisini gösterir.',
  },

  // ===================== İNGİLİZCE (eng-1: 5 soru) =====================
  {
    id: 'yn-eng-1',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    context:
      'Read the WhatsApp chat among classmates planning a bowling tournament on Saturday.',
    visual: {
      kind: 'chat',
      title: 'Class 8-A Group Chat',
      messages: [
        { sender: 'Selin', text: 'Hi guys! Shall we go bowling this Saturday at 3 p.m.?', time: '14:10', align: 'left' },
        { sender: 'Arda', text: 'Awesome! I’d love to join. Count me in.', time: '14:12', align: 'right' },
        { sender: 'Mina', text: 'Sorry, I’d love to, but I have to visit my grandparents.', time: '14:13', align: 'left' },
        { sender: 'Efe', text: 'Why not? Bowling is my favorite activity!', time: '14:15', align: 'right' },
      ],
    },
    stem: 'Who refuses the invitation by giving an excuse?',
    options: ['Selin', 'Arda', 'Mina', 'Efe'],
    correctIndex: 2,
    explanation:
      'Mina daveti reddedip mazeretini bildiriyor (“Sorry, I’d love to, but I have to visit my grandparents”). Arda ve Efe kabul ediyor, Selin ise davet eden kişi.',
  },
  {
    id: 'yn-eng-2',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Temel',
    context:
      'Look at the chart showing what students think is the most important quality of a true friend.',
    visual: {
      kind: 'pie-chart',
      title: 'Most Important Quality of a True Friend (%)',
      slices: [
        { label: 'Honest', value: 45, color: '#0F2D59', display: '%45' },
        { label: 'Supportive', value: 30, color: '#047857', display: '%30' },
        { label: 'Funny', value: 15, color: '#2563EB', display: '%15' },
        { label: 'Generous', value: 10, color: '#B45309', display: '%10' },
      ],
    },
    stem: 'According to the chart, which statement is CORRECT?',
    options: [
      'Most students prefer a friend who always tells the truth.',
      'Being generous is more popular than being funny.',
      'Half of the students think humor is the top quality.',
      'Supportive friends are at the bottom of the list.',
    ],
    correctIndex: 0,
    explanation:
      '“Honest” (dürüst / always tells the truth) %45 ile en yüksek orandadır. Diğer ifadeler grafikteki yüzdelerle çelişmektedir.',
  },
  {
    id: 'yn-eng-3',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    context:
      'Read the invitation card below carefully.',
    visual: {
      kind: 'quote-box',
      title: 'Invitation Card — Graduation Picnic',
      author: 'Organizer: Defne',
      text: '“Dear friends, we are having a picnic at Yıldız Park on Sunday, 18th May, from 11:00 a.m. to 4:00 p.m. Please bring your own drinks. Let me know until Friday!”',
    },
    stem: 'Which question does NOT have an answer on the invitation card?',
    options: [
      'Where is the picnic going to take place?',
      'What time does the event finish?',
      'How much money do guests need to pay?',
      'Who is organizing the event?',
    ],
    correctIndex: 2,
    explanation:
      'Kartta yer (Yıldız Park), bitiş saati (4:00 p.m.) ve organizatör (Defne) yazılıdır; ancak giriş ücreti (fee/price) hakkında hiçbir bilgi yoktur.',
  },
  {
    id: 'yn-eng-4',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Orta',
    context:
      'Look at the table describing four friends’ personal traits.',
    visual: {
      kind: 'table',
      title: 'Personality Traits Table',
      headers: ['Name', 'What they always do'],
      rows: [
        ['Can', 'Never shares his notes or money with anyone.'],
        ['Ela', 'Always keeps her friends’ secrets and backs them up.'],
        ['Bora', 'Gets angry quickly and argues with classmates.'],
        ['Sude', 'Thinks only about herself and ignores others.'],
      ],
    },
    stem: 'Who can you definitely count on when you are in trouble?',
    options: ['Can', 'Ela', 'Bora', 'Sude'],
    correctIndex: 1,
    explanation:
      '“Keep secrets” (sır tutmak) ve “back up” (destek olmak) güvenilir arkadaş özellikleri olduğu için cevap Ela’dır. Can cimri, Bora çabuk sinirlenen, Sude ise bencil biridir.',
  },
  {
    id: 'yn-eng-5',
    subjectSlug: 'ingilizce',
    unitId: 'eng-1',
    difficulty: 'Zor',
    context:
      'Check the weekend event schedule of a youth club.',
    visual: {
      kind: 'table',
      title: 'Youth Club Weekend Events',
      headers: ['Day', 'Morning (10:00)', 'Afternoon (15:00)'],
      rows: [
        ['Saturday', 'Book Fair', 'Sci-Fi Movie Night'],
        ['Sunday', 'Cycling Tour', 'Board Game Party'],
      ],
    },
    stem: 'Tuna loves riding his bike in nature and playing chess with friends. Which day is the best for him?',
    options: [
      'Saturday morning',
      'Saturday afternoon',
      'Only Saturday',
      'Sunday',
    ],
    correctIndex: 3,
    explanation:
      'Bisiklet sürmek (“Cycling Tour”) Pazar sabahı, masa oyunları (“Board Game Party”) ise Pazar öğleden sonradır; bu yüzden Pazar günü Tuna için en uygunudur.',
  },

  // ===================== İNGİLİZCE (eng-2: 5 soru) =====================
  {
    id: 'yn-eng-6',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    context:
      'A school magazine asked 100 teenagers about their favorite music genres.',
    visual: {
      kind: 'bar-chart',
      title: 'Teens’ Favorite Music Types (Number of Students)',
      unit: 'students',
      labels: ['Pop', 'Rock', 'Rap', 'Classical'],
      series: [{ name: 'Students', color: '#2563EB', values: [40, 28, 22, 10] }],
    },
    stem: 'According to the bar chart, which sentence is TRUE?',
    options: [
      'Classical music is the least popular type among teens.',
      'Teens prefer rap to rock music.',
      'More than half of the teens listen to pop music.',
      'Rock music is less popular than classical music.',
    ],
    correctIndex: 0,
    explanation:
      '10 öğrenciyle klasik müzik en az tercih edilen türdür (“the least popular”). Rap (22) rock’tan (28) azdır, pop (40) yarısından (50’den) azdır.',
  },
  {
    id: 'yn-eng-7',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    context:
      'Look at Emir’s weekly after-school activity table.',
    visual: {
      kind: 'table',
      title: 'Emir’s After-School Routine',
      headers: ['Activity', 'Frequency', 'Days'],
      rows: [
        ['Swimming practice', 'Three times a week', 'Mon, Wed, Fri'],
        ['Guitar course', 'Once a week', 'Saturday'],
        ['Reading novels', 'Every day', 'Mon – Sun'],
        ['Playing computer games', 'Never', '—'],
      ],
    },
    stem: 'How often does Emir go to the guitar course?',
    options: ['Every day', 'Three times a week', 'Once a week', 'Never'],
    correctIndex: 2,
    explanation:
      'Tabloda “Guitar course” karşısında “Once a week” (haftada bir kez — Saturday) yazmaktadır.',
  },
  {
    id: 'yn-eng-8',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Zor',
    context:
      'Read the conversation between Lara and Cem about their weekend preferences.',
    visual: {
      kind: 'chat',
      title: 'Weekend Plans',
      messages: [
        { sender: 'Lara', text: 'I prefer trekking in the forest to staying at home. It’s terrific!', time: '16:20', align: 'left' },
        { sender: 'Cem', text: 'Really? I think trekking is unbearable. I’m keen on watching documentaries at home.', time: '16:22', align: 'right' },
      ],
    },
    stem: 'Which statement is CORRECT about Cem?',
    options: [
      'He is fond of outdoor sports like trekking.',
      'He prefers staying at home and watching documentaries.',
      'He thinks trekking in the forest is terrific.',
      'He agrees with Lara about weekend activities.',
    ],
    correctIndex: 1,
    explanation:
      'Cem yürüyüşü dayanılmaz (“unbearable”) bulduğunu ve evde belgesel izlemeye düşkün (“keen on”) olduğunu söylüyor.',
  },
  {
    id: 'yn-eng-9',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Temel',
    context:
      'Read the interview excerpt with a Turkish teenager named Poyraz.',
    visual: {
      kind: 'quote-box',
      title: 'Teen Life Interview',
      author: 'Poyraz, 14',
      text: '“I usually get up at 7 a.m. After school, I have a snack and play basketball. I never miss my team’s training, but I can’t stand waking up late at weekends.”',
    },
    stem: 'Which word best matches the phrase “can’t stand” in the interview?',
    options: ['Enjoy', 'Hate', 'Recommend', 'Choose'],
    correctIndex: 1,
    explanation:
      '“Can’t stand” (tahammül edememek / hiç sevmemek) ifadesi “hate” (nefret etmek) ile eş anlamlı kullanılır.',
  },
  {
    id: 'yn-eng-10',
    subjectSlug: 'ingilizce',
    unitId: 'eng-2',
    difficulty: 'Orta',
    context:
      'Look at the pie chart showing book genre preferences of 8th-grade students.',
    visual: {
      kind: 'pie-chart',
      title: 'Favorite Book Genres — 8th Grade (%)',
      slices: [
        { label: 'Science Fiction', value: 40, color: '#0F2D59', display: '%40' },
        { label: 'Detective', value: 30, color: '#047857', display: '%30' },
        { label: 'Biographical', value: 20, color: '#2563EB', display: '%20' },
        { label: 'Poetry', value: 10, color: '#B45309', display: '%10' },
      ],
    },
    stem: 'Which genre is MORE popular than biographical books but LESS popular than science fiction?',
    options: ['Poetry', 'Detective', 'Science Fiction', 'Biographical'],
    correctIndex: 1,
    explanation:
      'Biyografi %20, bilim kurgu %40’tır. Bu iki değer arasında (%30 ile) bulunan tek tür “Detective” (polisiye) kitaplardır.',
  },
];
