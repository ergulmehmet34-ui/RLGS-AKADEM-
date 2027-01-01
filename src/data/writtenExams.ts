import { PageRoute, SubjectSlug } from '../types/lgs';

export type WrittenExamRouteName =
  | 'turkce-written-exam-1-2'
  | 'matematik-written-exam-1-2'
  | 'inkilap-written-exam-1-2'
  | 'din-written-exam-1-2'
  | 'ingilizce-written-exam-1-2';

export type Grade7WrittenExamRouteName =
  | 'grade7-turkce-written-exam-1-2'
  | 'grade7-matematik-written-exam-1-2'
  | 'grade7-fen-written-exam-1-2'
  | 'grade7-sosyal-written-exam-1-2'
  | 'grade7-din-written-exam-1-2'
  | 'grade7-ingilizce-written-exam-1-2';

export interface WrittenQuestion {
  id: string;
  order: number;
  outcomeCode: string;
  unitLabel: string;
  points: number;
  stem: string;
  sampleAnswer: string;
  rubricKeywords: string[];
}

export interface WrittenScenarioConfig {
  id: 'senaryo-1' | 'senaryo-2' | 'senaryo-3';
  label: string;
  subtitle: string;
  description: string;
  questions: WrittenQuestion[];
}

export interface WrittenExamTheme {
  bannerBg: string;
  bannerBorder: string;
  bannerLabel: string;
  bannerButton: string;
  scenarioWrap: string;
  scenarioLabel: string;
  scenarioText: string;
  scenarioSelectorBorder: string;
  scenarioActiveBtn: string;
  scenarioHoverBtn: string;
  headerEyebrow: string;
  outcomeText: string;
  revealBtn: string;
  sampleBox: string;
  sampleTitle: string;
  sampleIcon: string;
  sampleDivider: string;
  sampleMeta: string;
}

export interface WrittenExamConfig {
  id: string;
  routeName: WrittenExamRouteName | Grade7WrittenExamRouteName;
  hash: string;
  storageKey: string;
  subjectSlug: SubjectSlug | 'sosyal-bilgiler';
  subjectLabel: string;
  examTitle: string;
  shortFooterLabel: string;
  bannerMeta: string;
  bannerDescription: string;
  suggestedMinutes: number;
  answerPlaceholder: string;
  noteLine?: string;
  backRoute?: PageRoute;
  backLabel?: string;
  classPlaceholder?: string;
  theme: WrittenExamTheme;
  scenarios: WrittenScenarioConfig[];
}

export const WRITTEN_EXAMS_1_2: WrittenExamConfig[] = [
  // =========================================================================
  // 1. TÜRKÇE
  // =========================================================================
  {
    id: 'turkce-1-2',
    routeName: 'turkce-written-exam-1-2',
    hash: '#/turkce-1-donem-2-yazili',
    storageKey: 'rlgs_turkce_yazili_1_2_draft_v1',
    subjectSlug: 'turkce',
    subjectLabel: '8. Sınıf Türkçe · 1. Dönem 2. Yazılı',
    examTitle: 'Türkçe 1. Dönem 2. Yazılı Örneği',
    shortFooterLabel: 'Türkçe 1. Dönem 2. Yazılı',
    bannerMeta: 'Açık Uçlu Yazılı · 3 Farklı MEB Senaryosu · 100 Puan',
    bannerDescription:
      'Okuma-anlama, sözcükte/cümlede anlam, paragraf, fiilimsiler, cümlenin ögeleri, yazım-noktalama ve kısa yazma becerilerini ölçen açık uçlu sorular.',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Açık uçlu cevabını yazım ve noktalama kurallarına dikkat ederek buraya yaz...',
    theme: {
      bannerBg: 'bg-blue-50/70',
      bannerBorder: 'border-blue-200',
      bannerLabel: 'text-blue-800',
      bannerButton: 'bg-[#1D4ED8] hover:bg-blue-800',
      scenarioWrap: 'border-blue-200 bg-blue-50/60',
      scenarioLabel: 'text-blue-800',
      scenarioText: 'text-blue-950',
      scenarioSelectorBorder: 'border-blue-200',
      scenarioActiveBtn: 'bg-[#1D4ED8] text-white',
      scenarioHoverBtn: 'hover:bg-blue-50',
      headerEyebrow: 'text-[#1D4ED8]',
      outcomeText: 'text-blue-800',
      revealBtn: 'border-blue-300 bg-blue-50 text-blue-900 hover:bg-blue-100',
      sampleBox: 'border-blue-200 bg-blue-50/70 text-blue-950',
      sampleTitle: 'text-blue-900',
      sampleIcon: 'text-blue-700',
      sampleDivider: 'border-blue-200/80',
      sampleMeta: 'text-blue-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '7 Soru · 100 Puan · Temel Kapsam',
        description:
          'Sözcükte ve cümlede anlam, paragrafın ana düşüncesi, fiilimsiler, cümlenin ögeleri ve yazım-noktalama kazanımlarına dayalı dengeli açık uçlu yazılı.',
        questions: [
          {
            id: 'tr-s1-q1',
            order: 1,
            outcomeCode: 'T.8.3.5',
            unitLabel: 'Sözcükte ve Söz Öbeklerinde Anlam',
            points: 15,
            stem:
              '“Küçük kasabanın soğuk kış akşamlarında, sobanın başında toplanan çocuklar dedelerinin anlattığı sıcak hikâyelerle ısınırdı.”\nBu cümledeki “soğuk” ve “sıcak” sözcüklerinin gerçek anlamda mı yoksa mecaz anlamda mı kullanıldığını gerekçeleriyle yazınız.',
            sampleAnswer:
              '• “Soğuk” sözcüğü ısı derecesinin düşüklüğünü ifade ettiği için gerçek anlamda kullanılmıştır.\n• “Sıcak” sözcüğü ısı anlamından uzaklaşarak “samimi, içten, sevgi dolu” anlamını kazandığı için mecaz anlamda kullanılmıştır.',
            rubricKeywords: ['soğuk: gerçek anlam', 'sıcak: mecaz anlam', 'samimi / içten'],
          },
          {
            id: 'tr-s1-q2',
            order: 2,
            outcomeCode: 'T.8.3.23',
            unitLabel: 'Cümlede Anlam İlişkileri',
            points: 15,
            stem:
              'Aşağıdaki cümlelerde bulunan anlam ilişkilerini (neden-sonuç, amaç-sonuç, koşul-sonuç) belirleyip gerekçesiyle yazınız.\na) Sınava daha iyi hazırlanabilmek için telefonunu başka odaya bıraktı.\nb) Yağmur şiddetlenince sahadaki maç ertelendi.\nc) Planlı çalışırsan hedeflerine daha rahat ulaşırsın.',
            sampleAnswer:
              'a) Amaç-sonuç: Telefonu bırakma eylemi “daha iyi hazırlanabilmek” hedefiyle yapılmıştır.\nb) Neden-sonuç: Maçın ertelenmesi gerçekleşmiş ve sebebi “yağmurun şiddetlenmesi”dir.\nc) Koşul-sonuç: Hedeflere ulaşmak “planlı çalışma” şartına bağlanmıştır.',
            rubricKeywords: ['a) amaç-sonuç', 'b) neden-sonuç', 'c) koşul-sonuç'],
          },
          {
            id: 'tr-s1-q3',
            order: 3,
            outcomeCode: 'T.8.3.17',
            unitLabel: 'Paragrafta Ana Düşünce',
            points: 15,
            stem:
              '“Birçok insan büyük başarıların aniden gelen bir şansla kazanıldığını düşünür. Oysa tarih boyunca kalıcı eserler bırakan bilim insanları ve sanatçılar, defalarca başarısız olmalarına rağmen vazgeçmeden her gün küçük adımlar atmış kişilerdir. Dağın zirvesine çıkaran şey son adım değil, yorulmadan atılan yüzlerce adımdır.”\nBu metnin konusunu ve ana düşüncesini birer cümleyle yazınız.',
            sampleAnswer:
              'Konu: Kalıcı başarıya ulaşmada sabırlı ve düzenli çalışmanın rolü.\nAna düşünce: Büyük ve kalıcı başarılar şansla değil, vazgeçmeden sürdürülen küçük ve istikrarlı çabalarla kazanılır.',
            rubricKeywords: ['konu: başarının kaynağı', 'ana düşünce: sabır / istikrarlı çalışma'],
          },
          {
            id: 'tr-s1-q4',
            order: 4,
            outcomeCode: 'T.8.3.9',
            unitLabel: 'Fiilimsiler (Eylemsiler)',
            points: 15,
            stem:
              '“Okumayı seven öğrenciler, kütüphaneye girince dikkatle seçtikleri kitapları masaya bıraktı.”\nBu cümlede geçen fiilimsileri bularak her birinin türünü (isim-fiil, sıfat-fiil, zarf-fiil) yazınız.',
            sampleAnswer:
              '• okumayı: isim-fiil (-ma)\n• seven: sıfat-fiil (-en)\n• girince: zarf-fiil (-ince)\n• seçtikleri: sıfat-fiil (-tik / -dik)',
            rubricKeywords: ['okumayı: isim-fiil', 'seven: sıfat-fiil', 'girince: zarf-fiil', 'seçtikleri: sıfat-fiil'],
          },
          {
            id: 'tr-s1-q5',
            order: 5,
            outcomeCode: 'T.8.3.10',
            unitLabel: 'Cümlenin Ögeleri',
            points: 15,
            stem:
              '“Sabahın erken saatlerinde martılar sahildeki teknelerin üzerinde neşeyle uçuşuyordu.”\nBu cümleyi ögelerine ayırarak her ögenin adını açıkça yazınız.',
            sampleAnswer:
              '• Yüklem: uçuşuyordu\n• Özne: martılar (Kim/Ne uçuşuyordu?)\n• Zarf Tamlayıcısı: Sabahın erken saatlerinde (Ne zaman?)\n• Yer Tamlayıcısı (Dolaylı Tümleç): sahildeki teknelerin üzerinde (Nerede?)\n• Zarf Tamlayıcısı: neşeyle (Nasıl?)',
            rubricKeywords: ['yüklem: uçuşuyordu', 'özne: martılar', 'yer tamlayıcısı', 'zarf tamlayıcısı'],
          },
          {
            id: 'tr-s1-q6',
            order: 6,
            outcomeCode: 'T.8.4.16',
            unitLabel: 'Yazım ve Noktalama Kuralları',
            points: 10,
            stem:
              'Aşağıdaki cümlede yapılan yazım ve noktalama hatalarını düzelterek cümleyi doğru biçimde yeniden yazınız.\n“Okuldaki tören saat 09.30’da başlıyacak ama hiç kimse geç kalmamalı; çünkü müdür beyde konuşma yapacak.”',
            sampleAnswer:
              '“Okuldaki tören saat 09.30’da başlayacak ama hiç kimse geç kalmamalı çünkü Müdür Bey de konuşma yapacak.”\n(Düzeltilenler: “başlıyacak” → “başlayacak”, unvan “Müdür Bey” büyük harfle, bağlaç olan “de” ayrı, “çünkü” bağlacından önce noktalı virgül kullanılmaz.)',
            rubricKeywords: ['başlayacak', 'Müdür Bey', 'de ayrı', 'noktalı virgül kalkar'],
          },
          {
            id: 'tr-s1-q7',
            order: 7,
            outcomeCode: 'T.8.4.1',
            unitLabel: 'Yazma · Bilgilendirici/Düşünce Yazısı',
            points: 15,
            stem:
              '“Kitap okumak insanın empati becerisini geliştirir.” düşüncesini destekleyen, en az 4 cümleden oluşan ve içinde en az bir karşılaştırma veya örneklendirme bulunduran kısa bir paragraf yazınız.',
            sampleAnswer:
              'Örnek yanıt: Kitap okumak, okurun hiç yaşamadığı hayatlara ve duygulara pencere açar. Örneğin tarihî bir romandaki karakterin korkularını ve umutlarını okurken onun gözünden dünyayı görmeye başlarız. Oysa yalnızca kısa ekran mesajlarıyla yetinildiğinde başkalarının duygularını derinlemesine anlama fırsatı azalır. Bu nedenle düzenli kitap okuyan bireyler, çevresindeki insanlarla daha sağlıklı iletişim kurabilir.',
            rubricKeywords: ['empati düşüncesi', 'en az 4 cümle', 'örneklendirme veya karşılaştırma', 'anlam bütünlüğü'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '8 Soru · 100 Puan · Genişletilmiş Kapsam',
        description:
          'Deyimler, öznel-nesnel yargılar, düşünceyi geliştirme yolları, fiilimsi-kalıcı isim farkı, öge sırası, yazım kuralları ve hikâye edici metin özelliklerini ölçen senaryo.',
        questions: [
          {
            id: 'tr-s2-q1',
            order: 1,
            outcomeCode: 'T.8.3.6',
            unitLabel: 'Deyimler ve Söz Grupları',
            points: 10,
            stem:
              '“Projeyi bitirmek için gece gündüz demeden çalıştı ve sonunda alnının akıyla teslim etti.”\nBu cümledeki “alnının akıyla” deyiminin anlamını açıklayınız ve aynı deyimi farklı bir cümlede kullanınız.',
            sampleAnswer:
              'Anlamı: Bir işi utanılacak bir duruma düşmeden, yüz akıyla ve başarıyla tamamlamak.\nÖrnek cümle: Tüm zorluklara rağmen bu önemli görevi de alnının akıyla tamamladı.',
            rubricKeywords: ['utanmadan / başarıyla', 'uygun örnek cümle'],
          },
          {
            id: 'tr-s2-q2',
            order: 2,
            outcomeCode: 'T.8.3.26',
            unitLabel: 'Öznel ve Nesnel Yargılar',
            points: 10,
            stem:
              '“Mimar Sinan’ın en etkileyici eseri olan Selimiye Camii, Edirne’de 1575 yılında tamamlanmıştır.”\nBu cümlede hem öznel hem nesnel yargı vardır. Hangilerinin öznel, hangilerinin nesnel olduğunu belirterek açıklayınız.',
            sampleAnswer:
              '• Öznel yargı: “en etkileyici eseri olan” (kişiden kişiye değişen beğeni ifadesi).\n• Nesnel yargı: “Selimiye Camii’nin Edirne’de olması ve 1575 yılında tamamlanması” (kanıtlanabilir gerçekler).',
            rubricKeywords: ['en etkileyici: öznel', 'Edirne / 1575: nesnel'],
          },
          {
            id: 'tr-s2-q3',
            order: 3,
            outcomeCode: 'T.8.3.29',
            unitLabel: 'Düşünceyi Geliştirme Yolları',
            points: 15,
            stem:
              '“Biyografi, tanınmış kişilerin yaşam öyküsünü anlatan öğretici bir metin türüdür. Tıpkı otobiyografi gibi gerçeklere dayanır ancak biyografiyi yazar başkasının yaşamını araştırarak kaleme alır. Einstein’ın ‘Hayal gücü bilgiden daha önemlidir.’ sözünü aktaran bir biyografi, bilginin yanında merakın da değerini gösterir.”\nBu parçada kullanılan iki düşünceyi geliştirme yolunu örnek cümlelerle belirleyiniz.',
            sampleAnswer:
              '1) Tanımlama: “Biyografi, tanınmış kişilerin yaşam öyküsünü anlatan öğretici bir metin türüdür.”\n2) Karşılaştırma: Biyografi ile otobiyografi karşılaştırılmıştır.\n3) Tanık gösterme: Einstein’ın sözü doğrudan alıntılanmıştır. (İkisi tam puan için yeterlidir.)',
            rubricKeywords: ['tanımlama', 'karşılaştırma', 'tanık gösterme'],
          },
          {
            id: 'tr-s2-q4',
            order: 4,
            outcomeCode: 'T.8.3.9',
            unitLabel: 'Fiilimsi ve Kalıcı İsim',
            points: 15,
            stem:
              '“Çocukların bahçede oynarken dondurma yemesi, yaz günlerinin en güzel anılarındandır.”\nBu cümledeki “dondurma” ve “yemesi” sözcüklerinden hangisi fiilimsi, hangisi kalıcı isimdir? Olumsuzluk eki (-ma/-me) testiyle açıklayınız.',
            sampleAnswer:
              '• “dondurma” sözcüğü kalıcı isimdir; bir yiyeceğin adı olmuştur ve “dondurmama” şeklinde fiilimsi olumsuzluğu almaz.\n• “yemesi” sözcüğü isim-fiildir; eylem anlamını korur ve “yememesi” şeklinde olumsuzluk eki alabilir.',
            rubricKeywords: ['dondurma: kalıcı isim', 'yemesi: isim-fiil', 'olumsuzluk testi'],
          },
          {
            id: 'tr-s2-q5',
            order: 5,
            outcomeCode: 'T.8.3.10',
            unitLabel: 'Cümlenin Ögeleri',
            points: 15,
            stem:
              '“İçinde yer tamlayıcısı, belirtili nesne, özne ve yüklem” sırasına uygun özgün bir cümle kurunuz ve ögelerini altına yazınız.',
            sampleAnswer:
              'Örnek cümle: “Masadaki defteri öğrenci çantasına koydu.” değil; istenen sıraya göre:\n“Sınıfta (yer tamlayıcısı) / yeni kitabı (belirtili nesne) / Zeynep (özne) / tanıttı (yüklem).”',
            rubricKeywords: ['yer tamlayıcısı başta', 'belirtili nesne', 'özne', 'yüklem sonda'],
          },
          {
            id: 'tr-s2-q6',
            order: 6,
            outcomeCode: 'T.8.3.13',
            unitLabel: 'Metnin Dil ve Anlatım Özellikleri (Söz Sanatları)',
            points: 10,
            stem:
              '“Rüzgâr, yaprakların kulağına sonbaharın geldiğini fısıldıyordu.”\nBu cümlede kullanılan söz sanatını yazınız ve hangi özelliğiyle ortaya çıktığını açıklayınız.',
            sampleAnswer:
              'Söz sanatı: Kişileştirme (teşhis).\nAçıklama: İnsana özgü bir eylem olan “kulağına fısıldamak”, insan dışındaki bir varlık olan “rüzgâr”a aktarılmıştır.',
            rubricKeywords: ['kişileştirme / teşhis', 'rüzgâr', 'fısıldamak'],
          },
          {
            id: 'tr-s2-q7',
            order: 7,
            outcomeCode: 'T.8.4.16',
            unitLabel: 'Noktalama İşaretleri',
            points: 10,
            stem:
              'Aşağıdaki cümlede yay ayraçlarla belirtilen yerlere sırasıyla gelmesi gereken noktalama işaretlerini yazınız.\n“Pazardan üç çeşit meyve aldım ( ) elma ( ) armut ve çilek ( ) Peki siz ne aldınız ( )”',
            sampleAnswer:
              'Sırasıyla: İki nokta (:), virgül (,), nokta (.), soru işareti (?).\n“Pazardan üç çeşit meyve aldım: elma, armut ve çilek. Peki siz ne aldınız?”',
            rubricKeywords: [': (iki nokta)', ', (virgül)', '. (nokta)', '? (soru işareti)'],
          },
          {
            id: 'tr-s2-q8',
            order: 8,
            outcomeCode: 'T.8.3.18',
            unitLabel: 'Metinden Çıkarım Yapma ve Görüş Yazma',
            points: 15,
            stem:
              'Teknolojinin günlük hayatta bilinçli kullanımının öğrenci başarısına etkisini açıklayan, giriş-gelişme-sonuç bütünlüğüne sahip kısa bir paragraf (en az 4 cümle) yazınız.',
            sampleAnswer:
              'Örnek yanıt: Teknoloji doğru kullanıldığında öğrenmeyi hızlandıran güçlü bir araçtır. Örneğin öğrenciler çevrim içi konu özetleri ve etkileşimli testlerle eksiklerini kısa sürede fark edebilir. Ancak süre sınırı konulmadığında dikkat dağınıklığına yol açabilir. Bu nedenle teknolojiye belirli bir çalışma planı içinde yer vermek başarıyı artırır.',
            rubricKeywords: ['olumlu ve dikkat edilmesi gereken yön', 'en az 4 cümle', 'sonuç yargısı'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Anlama ve Yorum Odaklı',
        description:
          'Metin yapısı, anlatım biçimleri, fiilimsilerin cümleye kattığı anlam, sözel mantık çıkarımı ve yazım kurallarını kapsayan üst düzey senaryo.',
        questions: [
          {
            id: 'tr-s3-q1',
            order: 1,
            outcomeCode: 'T.8.3.21',
            unitLabel: 'Paragrafta Yapı',
            points: 15,
            stem:
              '“(I) Gökyüzündeki bulutlar su buharının yoğunlaşmasıyla oluşur. (II) Hava soğudukça buhar küçük su damlacıklarına dönüşür. (III) Ben çocukken bulutları şekillerine göre hayvanlara benzetirdim. (IV) Bu damlacıklar birleşip ağırlaştığında yağmur olarak yeryüzüne iner.”\nBu parçada düşüncenin akışını bozan cümleyi numaralandırarak belirleyiniz ve nedenini açıklayınız.',
            sampleAnswer:
              'Akışı bozan cümle: (III) numaralı cümledir.\nNedeni: Paragrafın diğer cümlelerinde bulutların ve yağmurun oluşumu nesnel ve bilimsel olarak anlatılırken, III. cümlede yazarın kişisel çocukluk anısına geçilmiştir.',
            rubricKeywords: ['III numaralı cümle', 'bilimsel / nesnel anlatım', 'kişisel anı'],
          },
          {
            id: 'tr-s3-q2',
            order: 2,
            outcomeCode: 'T.8.3.27',
            unitLabel: 'Metnin Başlığı ve Yardımcı Düşünceler',
            points: 15,
            stem:
              '“Geri dönüşüm yalnızca doğayı korumakla kalmaz, ülke ekonomisine de büyük katkı sağlar. Kullanılmış kâğıt, cam ve plastiklerin yeniden işlenmesiyle ham madde ihtiyacı azalır ve enerji tasarrufu elde edilir. Bir ton atık kâğıdın geri dönüştürülmesiyle onlarca ağaç kesilmekten kurtulur.”\nBu metne uygun bir başlık öneriniz ve metinden çıkarılabilecek iki yardımcı düşünce yazınız.',
            sampleAnswer:
              'Başlık önerisi: Geri Dönüşümün Gücü (veya Doğa ve Ekonomi İçin Geri Dönüşüm).\nYardımcı düşünceler: 1) Geri dönüşüm ham madde ihtiyacını ve enerji tüketimini azaltır. 2) Atık kâğıtların dönüşümü ağaçların korunmasını sağlar.',
            rubricKeywords: ['uygun başlık', 'ekonomi / enerji tasarrufu', 'ağaçların korunması'],
          },
          {
            id: 'tr-s3-q3',
            order: 3,
            outcomeCode: 'T.8.3.9',
            unitLabel: 'Fiilimsiler (Örnek Kurma)',
            points: 15,
            stem:
              'İçinde bir tane isim-fiil, bir tane sıfat-fiil ve bir tane zarf-fiil bulunan tek bir cümle kurunuz; her fiilimsinin altını çizip türünü belirtiniz.',
            sampleAnswer:
              'Örnek cümle: “Yeni _açılan_ (sıfat-fiil) sergiyi _gezmek_ (isim-fiil) için erkenden _hazırlanıp_ (zarf-fiil) evden çıktık.”',
            rubricKeywords: ['1 isim-fiil', '1 sıfat-fiil', '1 zarf-fiil', 'türler doğru'],
          },
          {
            id: 'tr-s3-q4',
            order: 4,
            outcomeCode: 'T.8.3.10',
            unitLabel: 'Cümlenin Ögeleri · Söz Öbekleri',
            points: 20,
            stem:
              '“Okulumuzun deneyimli rehber öğretmeni, yarın yapılacak toplantı için velilere ayrıntılı bir bilgilendirme metni gönderdi.”\nBu cümlenin öznesini, yer tamlayıcısını, belirtisiz nesnesini ve yüklemini ayrı ayrı yazınız. (Söz öbeklerini bölmeyiniz.)',
            sampleAnswer:
              '• Yüklem: gönderdi\n• Özne: Okulumuzun deneyimli rehber öğretmeni\n• Zarf Tamlayıcısı (bilgi olarak): yarın yapılacak toplantı için\n• Yer Tamlayıcısı: velilere\n• Belirtisiz Nesne: ayrıntılı bir bilgilendirme metni',
            rubricKeywords: ['özne tam söz öbeği', 'yer tamlayıcısı: velilere', 'belirtisiz nesne', 'yüklem: gönderdi'],
          },
          {
            id: 'tr-s3-q5',
            order: 5,
            outcomeCode: 'T.8.3.32',
            unitLabel: 'Sözel Mantık ve Muhakeme',
            points: 20,
            stem:
              'Ali, Burcu, Cem ve Deniz adlı dört öğrenci bir kitap kulübünde farklı günlerde (Pazartesi, Salı, Çarşamba, Perşembe) sunum yapacaktır.\n• Burcu’nun sunumu Ali’den hemen sonraki gündür.\n• Deniz sunumunu Perşembe günü yapacaktır.\n• Cem’in sunumu Pazartesi günü değildir.\nBuna göre dört öğrencinin sunum günlerini tek tek yazınız.',
            sampleAnswer:
              'Deniz = Perşembe. Geriye Pazartesi, Salı, Çarşamba kaldı.\nBurcu, Ali’den hemen sonra olduğundan (Ali, Burcu) ardışık iki gün olmalıdır: ya (Pzt, Sal) ya (Sal, Çar).\nCem Pazartesi değilse, (Ali, Burcu) = (Salı, Çarşamba) olamaz; çünkü o durumda Cem’e Pazartesi kalırdı.\nDolayısıyla: Ali = Pazartesi, Burcu = Salı, Cem = Çarşamba, Deniz = Perşembe.',
            rubricKeywords: ['Ali: Pazartesi', 'Burcu: Salı', 'Cem: Çarşamba', 'Deniz: Perşembe'],
          },
          {
            id: 'tr-s3-q6',
            order: 6,
            outcomeCode: 'T.8.4.16',
            unitLabel: 'Yazım Kuralları (ki / de / Büyük Harf)',
            points: 15,
            stem:
              'Aşağıdaki cümlelerde geçen “ki” ve “de”lerin yazımının doğru olup olmadığını belirtiniz; yanlış olanları düzeltilmiş hâliyle yazınız.\na) Masadaki kitap benimki kadar kalın değildi.\nb) Anladım ki düzenli çalışmadan başarı gelmiyor.\nc) Bende bu hafta sonu kütüphaneye gideceğim.',
            sampleAnswer:
              'a) Doğru (“Masadaki” sıfat yapan -ki ve “benimki” ilgi zamiri -ki bitişik yazılır).\nb) Doğru (“ki” bağlacı ayrı yazılır).\nc) Yanlış → Doğrusu: “Ben de bu hafta sonu kütüphaneye gideceğim.” (“de” bağlaçtır, ayrı yazılır.)',
            rubricKeywords: ['a) doğru', 'b) doğru', 'c) Ben de (ayrı)'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. MATEMATİK
  // =========================================================================
  {
    id: 'matematik-1-2',
    routeName: 'matematik-written-exam-1-2',
    hash: '#/matematik-1-donem-2-yazili',
    storageKey: 'rlgs_matematik_yazili_1_2_draft_v1',
    subjectSlug: 'matematik',
    subjectLabel: '8. Sınıf Matematik · 1. Dönem 2. Yazılı',
    examTitle: 'Matematik 1. Dönem 2. Yazılı Örneği',
    shortFooterLabel: 'Matematik 1. Dönem 2. Yazılı',
    bannerMeta: 'Açık Uçlu Yazılı · 3 Farklı MEB Senaryosu · 100 Puan',
    bannerDescription:
      'Çarpanlar ve katlar (EBOB-EKOK), üslü ifadeler, kareköklü ifadeler, veri analizi ve basit olayların olma olasılığı konularında işlem basamaklı açık uçlu sorular.',
    suggestedMinutes: 40,
    answerPlaceholder:
      'İşlem basamaklarını ve bulduğun sonucu açıkça buraya yaz...',
    theme: {
      bannerBg: 'bg-slate-100/80',
      bannerBorder: 'border-slate-300',
      bannerLabel: 'text-[#0F2D59]',
      bannerButton: 'bg-[#0F2D59] hover:bg-[#193d73]',
      scenarioWrap: 'border-slate-300 bg-slate-100/70',
      scenarioLabel: 'text-[#0F2D59]',
      scenarioText: 'text-slate-900',
      scenarioSelectorBorder: 'border-slate-300',
      scenarioActiveBtn: 'bg-[#0F2D59] text-white',
      scenarioHoverBtn: 'hover:bg-slate-100',
      headerEyebrow: 'text-[#0F2D59]',
      outcomeText: 'text-[#0F2D59]',
      revealBtn: 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100',
      sampleBox: 'border-slate-300 bg-slate-50 text-slate-900',
      sampleTitle: 'text-[#0F2D59]',
      sampleIcon: 'text-[#0F2D59]',
      sampleDivider: 'border-slate-200',
      sampleMeta: 'text-slate-800',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '7 Soru · 100 Puan · Temel Kapsam',
        description:
          'EBOB-EKOK, üslü ifade işlemleri, bilimsel gösterim, kareköklü sayılar, daire grafiği ve olasılık kazanımlarını ölçen dengeli işlem yazılısı.',
        questions: [
          {
            id: 'mat-s1-q1',
            order: 1,
            outcomeCode: 'M.8.1.1.2',
            unitLabel: 'Çarpanlar ve Katlar · EBOB / EKOK',
            points: 15,
            stem:
              'Uzunlukları 36 cm ve 48 cm olan iki tahta çıta, hiç parça artmayacak şekilde eşit uzunlukta en büyük parçalara ayrılacaktır.\na) Bir parçanın uzunluğu kaç cm olur?\nb) Toplam kaç parça çıta elde edilir? İşlemlerinizi gösteriniz.',
            sampleAnswer:
              'a) Parça uzunluğu EBOB(36, 48) değeridir.\n36 = 2² · 3², 48 = 2⁴ · 3 → EBOB(36, 48) = 2² · 3 = 12 cm.\nb) Parça sayıları: 36 / 12 = 3 parça ve 48 / 12 = 4 parça.\nToplam: 3 + 4 = 7 parça elde edilir.',
            rubricKeywords: ['EBOB(36, 48) = 12 cm', '3 + 4 = 7 parça'],
          },
          {
            id: 'mat-s1-q2',
            order: 2,
            outcomeCode: 'M.8.1.2.2',
            unitLabel: 'Üslü İfadeler · İşlemler',
            points: 15,
            stem:
              'Aşağıdaki üslü ifade işleminin sonucunu 2 tabanında bulunuz (işlem adımlarını gösteriniz):\n(8³ · 4⁻²) / 2⁵',
            sampleAnswer:
              'Tüm sayıları 2 tabanında yazalım:\n8³ = (2³)³ = 2⁹\n4⁻² = (2²)⁻² = 2⁻⁴\nPay: 2⁹ · 2⁻⁴ = 2⁹⁺⁽⁻⁴⁾ = 2⁵\nBölüm: 2⁵ / 2⁵ = 2⁰ = 1 (2 tabanında 2⁰).',
            rubricKeywords: ['2⁹', '2⁻⁴', '2⁵ / 2⁵', '2⁰ = 1'],
          },
          {
            id: 'mat-s1-q3',
            order: 3,
            outcomeCode: 'M.8.1.2.5',
            unitLabel: 'Bilimsel Gösterim',
            points: 10,
            stem:
              'Dünya ile Güneş arasındaki ortalama mesafe yaklaşık 150 000 000 km’dir. Bu mesafeyi metre (m) cinsinden bilimsel gösterimle ifade ediniz. (1 km = 10³ m)',
            sampleAnswer:
              '150 000 000 km = 1,5 · 10⁸ km.\nMetreye çevirirsek: 1,5 · 10⁸ · 10³ = 1,5 · 10¹¹ m.',
            rubricKeywords: ['1,5 · 10⁸ km', '1,5 · 10¹¹ m'],
          },
          {
            id: 'mat-s1-q4',
            order: 4,
            outcomeCode: 'M.8.1.3.3',
            unitLabel: 'Kareköklü İfadeler · a√b ve Tahmin',
            points: 15,
            stem:
              'a) √72 sayısını a√b biçiminde (a en büyük tam sayı olacak şekilde) yazınız.\nb) √50 sayısının hangi iki ardışık tam sayı arasında olduğunu ve hangisine daha yakın olduğunu bulunuz.',
            sampleAnswer:
              'a) √72 = √(36 · 2) = 6√2.\nb) √49 < √50 < √64 → 7 ile 8 arasındadır.\n50 sayısı 49’a (1 birim) 64’e göre (14 birim) çok daha yakın olduğu için 7’ye daha yakındır.',
            rubricKeywords: ['6√2', '7 ile 8 arası', '7’ye yakın'],
          },
          {
            id: 'mat-s1-q5',
            order: 5,
            outcomeCode: 'M.8.1.3.4',
            unitLabel: 'Kareköklü İfadelerle İşlemler',
            points: 15,
            stem:
              'Kısa kenarı √12 cm, uzun kenarı √27 cm olan bir dikdörtgenin çevresini ve alanını hesaplayınız.',
            sampleAnswer:
              'Önce sadeleştirelim: √12 = 2√3 cm, √27 = 3√3 cm.\nÇevre = 2 · (2√3 + 3√3) = 2 · 5√3 = 10√3 cm.\nAlan = 2√3 · 3√3 = 6 · 3 = 18 cm².',
            rubricKeywords: ['2√3 ve 3√3', 'çevre: 10√3 cm', 'alan: 18 cm²'],
          },
          {
            id: 'mat-s1-q6',
            order: 6,
            outcomeCode: 'M.8.4.1.2',
            unitLabel: 'Veri Analizi · Daire Grafiği',
            points: 15,
            stem:
              'Bir çiftlikteki toplam 180 hayvanın 90’ı tavuk, 60’ı koyun ve 30’u inektir. Bu dağılım daire grafiğiyle gösterildiğinde her bir hayvan türüne ait merkez açıyı hesaplayınız.',
            sampleAnswer:
              'Toplam 180 hayvan = 360° → 1 hayvan = 2°.\n• Tavuk: 90 · 2° = 180°\n• Koyun: 60 · 2° = 120°\n• İnek: 30 · 2° = 60°\n(Kontrol: 180° + 120° + 60° = 360°)',
            rubricKeywords: ['tavuk 180°', 'koyun 120°', 'inek 60°'],
          },
          {
            id: 'mat-s1-q7',
            order: 7,
            outcomeCode: 'M.8.5.1.2',
            unitLabel: 'Basit Olayların Olma Olasılığı',
            points: 15,
            stem:
              'Bir torbada özdeş 5 mavi, 3 kırmızı ve 4 sarı bilye vardır. Rastgele çekilen bir bilyenin:\na) Kırmızı olma olasılığı kaçtır?\nb) Sarı olmama olasılığı kaçtır? En sade hâlleriyle yazınız.',
            sampleAnswer:
              'Toplam bilye: 5 + 3 + 4 = 12.\na) P(Kırmızı) = 3 / 12 = 1 / 4.\nb) Sarı olmayanlar: 5 + 3 = 8 → P(Sarı değil) = 8 / 12 = 2 / 3.',
            rubricKeywords: ['toplam 12', 'a) 1/4', 'b) 2/3'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '7 Soru · 100 Puan · Genişletilmiş Kapsam',
        description:
          'Aralarında asal sayılar, ondalık çözümleme, irrasyonel sayılar, kareköklü bölme, sütun-daire grafiği dönüşümü ve olasılık yorumu içeren MEB senaryosu.',
        questions: [
          {
            id: 'mat-s2-q1',
            order: 1,
            outcomeCode: 'M.8.1.1.3',
            unitLabel: 'Aralarında Asal Sayılar ve EKOK',
            points: 15,
            stem:
              'İki farklı otomatik zil sırasıyla 12 dakikada bir ve 18 dakikada bir çalmaktadır. İkisi birlikte ilk kez saat 08.30’da çaldığına göre ikinci kez saat kaçta birlikte çalarlar?',
            sampleAnswer:
              'EKOK(12, 18) hesaplanır: 12 = 2² · 3, 18 = 2 · 3² → EKOK = 2² · 3² = 36 dakika.\n08.30 + 36 dakika = 09.06’da ikinci kez birlikte çalarlar.',
            rubricKeywords: ['EKOK(12, 18) = 36 dk', '09.06'],
          },
          {
            id: 'mat-s2-q2',
            order: 2,
            outcomeCode: 'M.8.1.2.3',
            unitLabel: 'Ondalık İfadelerin Çözümlenmesi',
            points: 10,
            stem:
              '304,52 ondalık gösterimini 10’un tam sayı kuvvetlerini kullanarak çözümleyiniz.',
            sampleAnswer:
              '304,52 = 3 · 10² + 4 · 10⁰ + 5 · 10⁻¹ + 2 · 10⁻².\n(İstenirse 0 · 10¹ terimi de belirtilebilir.)',
            rubricKeywords: ['3 · 10²', '4 · 10⁰', '5 · 10⁻¹', '2 · 10⁻²'],
          },
          {
            id: 'mat-s2-q3',
            order: 3,
            outcomeCode: 'M.8.1.2.2',
            unitLabel: 'Üslü İfadeler · Doğru Basamak Bulma',
            points: 15,
            stem:
              '2⁸ · 5⁶ çarpımının sonucunun kaç basamaklı bir doğal sayı olduğunu işlemlerle bulunuz.',
            sampleAnswer:
              '2⁸ · 5⁶ = 2² · 2⁶ · 5⁶ = 4 · (2 · 5)⁶ = 4 · 10⁶.\n4 sayısının sağında 6 tane sıfır vardır → Toplam 1 + 6 = 7 basamaklıdır.',
            rubricKeywords: ['4 · 10⁶', '7 basamaklı'],
          },
          {
            id: 'mat-s2-q4',
            order: 4,
            outcomeCode: 'M.8.1.3.7',
            unitLabel: 'Rasyonel ve İrrasyonel Sayılar',
            points: 15,
            stem:
              'Aşağıdaki sayıları “rasyonel” ve “irrasyonel” olarak sınıflandırıp her grup için bir gerekçe yazınız:\n√36,  π,  √15,  0,25',
            sampleAnswer:
              'Rasyonel sayılar: √36 (= 6) ve 0,25 (= 1/4). Gerekçe: a/b (b ≠ 0) şeklinde yazılabilirler.\nİrrasyonel sayılar: π ve √15. Gerekçe: Kök dışına tam çıkamadıkları veya devretmeyen sonsuz ondalık açılıma sahip oldukları için a/b şeklinde yazılamazlar.',
            rubricKeywords: ['√36, 0,25 rasyonel', 'π, √15 irrasyonel', 'a/b gerekçesi'],
          },
          {
            id: 'mat-s2-q5',
            order: 5,
            outcomeCode: 'M.8.1.3.5',
            unitLabel: 'Kareköklü Bölme ve Tam Sayı Yapma',
            points: 15,
            stem:
              'Alanı 80 cm² olan dikdörtgenin kenar uzunluklarından biri √20 cm’dir. Diğer kenar uzunluğunu bularak bu kenarı √5 ile çarptığımızda doğal sayı olup olmadığını açıklayınız.',
            sampleAnswer:
              'Diğer kenar = Alan / Bilinen kenar = 80 / √20 = 80 / (2√5) = 40 / √5.\nPay ve paydayı √5 ile çarparsak: (40√5) / 5 = 8√5 cm.\nBu kenarı √5 ile çarparsak: 8√5 · √5 = 8 · 5 = 40 → Doğal sayı olur.',
            rubricKeywords: ['8√5 cm', '8√5 · √5 = 40', 'doğal sayı olur'],
          },
          {
            id: 'mat-s2-q6',
            order: 6,
            outcomeCode: 'M.8.4.1.2',
            unitLabel: 'Veri Analizi · Daire Grafiği Okuma',
            points: 15,
            stem:
              'Bir öğrencinin haftalık çözdüğü soruların dağılımı daire grafiğinde Türkçe 120°, Matematik 150° ve Fen Bilimleri 90° olarak gösterilmiştir. Fen Bilimleri’nden 60 soru çözdüğüne göre toplam ve Matematik soru sayısını bulunuz.',
            sampleAnswer:
              '90° → 60 soru ise her 30° → 20 soru.\n• Toplam (360° = 4 · 90°): 4 · 60 = 240 soru.\n• Matematik (150° = 5 · 30°): 5 · 20 = 100 soru.',
            rubricKeywords: ['toplam 240 soru', 'matematik 100 soru'],
          },
          {
            id: 'mat-s2-q7',
            order: 7,
            outcomeCode: 'M.8.5.1.3',
            unitLabel: 'Olasılık Hesabı · Kesin/İmkânsız ve Karşılaştırma',
            points: 15,
            stem:
              '1’den 20’ye kadar (20 dâhil) numaralandırılmış özdeş kartlar bir kutuya atılıyor. Rastgele çekilen bir kartın üzerindeki sayının asal sayı olma olasılığı ile 3’ün katı olma olasılığını hesaplayıp hangisinin daha fazla olduğunu yazınız.',
            sampleAnswer:
              'Asal sayılar (1–20): 2, 3, 5, 7, 11, 13, 17, 19 → 8 tane. P(Asal) = 8/20 = 2/5.\n3’ün katları (1–20): 3, 6, 9, 12, 15, 18 → 6 tane. P(3’ün katı) = 6/20 = 3/10.\n8/20 > 6/20 olduğundan asal sayı gelme olasılığı daha fazladır.',
            rubricKeywords: ['P(Asal) = 8/20 = 2/5', 'P(3’ün katı) = 6/20 = 3/10', 'asal daha fazla'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Problem Çözme Odaklı',
        description:
          'Günlük hayat problemleri, alan-çevre karekök uygulamaları, çoklu veri yorumlama ve koşullu olasılık kurgusunu ölçen açık uçlu senaryo.',
        questions: [
          {
            id: 'mat-s3-q1',
            order: 1,
            outcomeCode: 'M.8.1.1.3',
            unitLabel: 'EBOB · Aralarında Asal Problem',
            points: 15,
            stem:
              'Alanı 48 cm² olan bir dikdörtgenin kenar uzunlukları santimetre cinsinden birer tam sayı ve aralarında asaldır. Bu dikdörtgenin çevresinin alabileceği farklı değerleri bulunuz.',
            sampleAnswer:
              '48’in tam sayı çarpan çiftleri: (1, 48), (2, 24), (3, 16), (4, 12), (6, 8).\nAralarında asal olan çiftler: (1, 48) ve (3, 16).\n• 1 ve 48 için çevre = 2 · (1 + 48) = 98 cm.\n• 3 ve 16 için çevre = 2 · (3 + 16) = 38 cm.',
            rubricKeywords: ['(1, 48) ve (3, 16)', '98 cm', '38 cm'],
          },
          {
            id: 'mat-s3-q2',
            order: 2,
            outcomeCode: 'M.8.1.2.4',
            unitLabel: 'Üslü İfadeler · Gerçek Hayat Problemi',
            points: 15,
            stem:
              'Bir laboratuvardaki bakteri sayısı her 1 saatte 2 katına çıkmaktadır. Başlangıçta 2⁵ tane bakteri bulunduğuna göre 7 saat sonra kaç tane bakteri olur? Sonucu 4 tabanında üslü ifade olarak yazınız.',
            sampleAnswer:
              '7 saat sonra: 2⁵ · 2⁷ = 2¹² bakteri.\n4 tabanında: 2¹² = (2²)⁶ = 4⁶.',
            rubricKeywords: ['2¹²', '4⁶'],
          },
          {
            id: 'mat-s3-q3',
            order: 3,
            outcomeCode: 'M.8.1.3.4',
            unitLabel: 'Kareköklü Alan Problemi',
            points: 20,
            stem:
              'Alanları sırasıyla 75 cm², 48 cm² ve 12 cm² olan üç karesel bölge birer kenarları boyunca yan yana bitişik yerleştirilmiştir. Oluşan şeklin alt taban toplam uzunluğunu cm cinsinden en sade köklü biçimde hesaplayınız.',
            sampleAnswer:
              'Karelerin birer kenarları:\n• √75 = 5√3 cm\n• √48 = 4√3 cm\n• √12 = 2√3 cm\nToplam taban uzunluğu = 5√3 + 4√3 + 2√3 = 11√3 cm.',
            rubricKeywords: ['5√3', '4√3', '2√3', '11√3 cm'],
          },
          {
            id: 'mat-s3-q4',
            order: 4,
            outcomeCode: 'M.8.1.3.6',
            unitLabel: 'Kareköklü Sayılarda Sıralama',
            points: 15,
            stem:
              'a = 3√5, b = 2√11 ve c = 4√3 sayılarını kök içine alarak küçükten büyüğe doğru sıralayınız.',
            sampleAnswer:
              '• a = 3√5 = √(9 · 5) = √45\n• b = 2√11 = √(4 · 11) = √44\n• c = 4√3 = √(16 · 3) = √48\nSıralama: b < a < c (2√11 < 3√5 < 4√3).',
            rubricKeywords: ['√45, √44, √48', 'b < a < c'],
          },
          {
            id: 'mat-s3-q5',
            order: 5,
            outcomeCode: 'M.8.4.1.2',
            unitLabel: 'Veri Analizi · Ortalama ve Grafik Yorumu',
            points: 15,
            stem:
              'Bir öğrencinin 5 günlük kitap okuma sayfa sayıları sırasıyla Pazartesi 40, Salı 55, Çarşamba 45, Perşembe 60 ve Cuma 50’dir.\na) Günlük ortalama okuduğu sayfa sayısını bulunuz.\nb) Bu veri setinde daire grafiği çizilseydi Perşembe gününe kaç derecelik merkez açı düşerdi?',
            sampleAnswer:
              'a) Toplam = 40 + 55 + 45 + 60 + 50 = 250 sayfa. Ortalama = 250 / 5 = 50 sayfa.\nb) Perşembe = 60 / 250 · 360° = (6 · 360°) / 25 = 2160° / 25 = 86,4°.',
            rubricKeywords: ['toplam 250', 'ortalama 50', '86,4°'],
          },
          {
            id: 'mat-s3-q6',
            order: 6,
            outcomeCode: 'M.8.5.1.4',
            unitLabel: 'Olasılık · Renk Sayısı Hesaplama',
            points: 20,
            stem:
              'Bir kutuda yalnızca yeşil ve turuncu renkli özdeş toplar vardır. Kutuda 14 tane yeşil top olup rastgele çekilen bir topun turuncu olma olasılığı 2/9’dur. Buna göre kutuda kaç tane turuncu top vardır? İşlem basamaklarını yazınız.',
            sampleAnswer:
              'P(Turuncu) = 2/9 ise P(Yeşil) = 1 − 2/9 = 7/9 olur.\nYeşil toplar 7 kata karşılık gelir: 7k = 14 → k = 2.\nTuruncu toplar 2 kata karşılık gelir: 2k = 2 · 2 = 4 tane turuncu top vardır.',
            rubricKeywords: ['P(Yeşil) = 7/9', 'k = 2', '4 turuncu top'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. T.C. İNKILAP TARİHİ VE ATATÜRKÇÜLÜK
  // =========================================================================
  {
    id: 'inkilap-1-2',
    routeName: 'inkilap-written-exam-1-2',
    hash: '#/inkilap-tarihi-1-donem-2-yazili',
    storageKey: 'rlgs_inkilap_yazili_1_2_draft_v1',
    subjectSlug: 'inkilap-tarihi',
    subjectLabel: '8. Sınıf T.C. İnkılap Tarihi · 1. Dönem 2. Yazılı',
    examTitle: 'İnkılap Tarihi 1. Dönem 2. Yazılı Örneği',
    shortFooterLabel: 'İnkılap 1. Dönem 2. Yazılı',
    bannerMeta: 'Açık Uçlu Yazılı · 3 Farklı MEB Senaryosu · 100 Puan',
    bannerDescription:
      'Bir Kahraman Doğuyor, Millî Uyanış (I. Dünya Savaşı, Cemiyetler, Kongreler, TBMM) ve Millî Bir Destan (Kurtuluş Savaşı cepheleri) konularına uygun açık uçlu sorular.',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Tarihî olayları neden-sonuç ilişkisi kurarak buraya yaz...',
    theme: {
      bannerBg: 'bg-amber-50/70',
      bannerBorder: 'border-amber-200',
      bannerLabel: 'text-amber-800',
      bannerButton: 'bg-[#B45309] hover:bg-amber-800',
      scenarioWrap: 'border-amber-200 bg-amber-50/60',
      scenarioLabel: 'text-amber-800',
      scenarioText: 'text-amber-950',
      scenarioSelectorBorder: 'border-amber-200',
      scenarioActiveBtn: 'bg-[#B45309] text-white',
      scenarioHoverBtn: 'hover:bg-amber-50',
      headerEyebrow: 'text-[#B45309]',
      outcomeText: 'text-amber-800',
      revealBtn: 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100',
      sampleBox: 'border-amber-200 bg-amber-50/70 text-amber-950',
      sampleTitle: 'text-amber-900',
      sampleIcon: 'text-amber-700',
      sampleDivider: 'border-amber-200/80',
      sampleMeta: 'text-amber-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '7 Soru · 100 Puan · Temel Kapsam',
        description:
          'Mustafa Kemal’in fikir hayatı, I. Dünya Savaşı cepheleri, Mondros Ateşkesi, cemiyetler, kongreler ve TBMM’nin açılışı üzerine kurulu MEB senaryosu.',
        questions: [
          {
            id: 'ink-s1-q1',
            order: 1,
            outcomeCode: 'İTA.8.1.3',
            unitLabel: '1. Ünite · Mustafa Kemal’in Fikir Hayatı',
            points: 15,
            stem:
              'Mustafa Kemal’in fikir hayatının gelişmesinde etkili olan Selanik ve İstanbul şehirlerinin birer temel özelliğini yazınız.',
            sampleAnswer:
              '• Selanik: Çok uluslu yapısı, gelişmiş limanı, basın-yayın özgürlüğü ve Avrupa’dan gelen fikirlere açık olması sayesinde farklı görüşleri tanımasına katkı sağlamıştır.\n• İstanbul (Harp Okulu/Akademisi): Devletin başkenti olması, siyasi gelişmelerin merkezi oluşu ve gazete-dergi çıkararak arkadaşlarıyla ülke sorunlarını tartışma ortamı sunmuştur.',
            rubricKeywords: ['Selanik: çok uluslu / Avrupa’ya açık', 'İstanbul: siyasi merkez / Harp Okulu'],
          },
          {
            id: 'ink-s1-q2',
            order: 2,
            outcomeCode: 'İTA.8.2.2',
            unitLabel: '2. Ünite · I. Dünya Savaşı Cepheleri',
            points: 15,
            stem:
              'Çanakkale Cephesi’nde kazanılan zaferin hem Türk tarihi hem de dünya tarihi açısından birer önemli sonucunu yazınız.',
            sampleAnswer:
              '• Türk tarihi açısından: Mustafa Kemal’in “Anafartalar Kahramanı” olarak yurt içinde tanınmasını ve Millî Mücadele liderliğine giden yolu açmasını sağlamıştır.\n• Dünya tarihi açısından: I. Dünya Savaşı’nın süresi uzamış, Rusya’ya yardım ulaştırılamadığı için Çarlık Rusyası yıkılmıştır.',
            rubricKeywords: ['Mustafa Kemal’in tanınması', 'savaşın uzaması / Çarlık Rusyası’nın yıkılması'],
          },
          {
            id: 'ink-s1-q3',
            order: 3,
            outcomeCode: 'İTA.8.2.3',
            unitLabel: '2. Ünite · Mondros Ateşkes Antlaşması',
            points: 15,
            stem:
              'Mondros Ateşkes Antlaşması’nın 7. maddesini kısaca özetleyerek İtilaf Devletleri’nin bu madde ile neyi amaçladığını yazınız.',
            sampleAnswer:
              '7. madde: İtilaf Devletleri, güvenliklerini tehdit eden bir durum ortaya çıkarsa herhangi bir stratejik noktayı işgal edebilecektir.\nAmacı: Yapılacak haksız işgallere hukuki (yasal) bir dayanak/gerekçe hazırlamak ve Anadolu’yu kolayca işgal edebilmektir.',
            rubricKeywords: ['güvenlik tehdidi / stratejik nokta', 'işgallere hukuki dayanak'],
          },
          {
            id: 'ink-s1-q4',
            order: 4,
            outcomeCode: 'İTA.8.2.4',
            unitLabel: '2. Ünite · Millî Cemiyetler ve Kuvâ-yı Millîye',
            points: 15,
            stem:
              'Kuvâ-yı Millîye birliklerinin kurulmasının iki nedenini ve bu birliklerin Millî Mücadele’ye sağladığı bir katkıyı açıklayınız.',
            sampleAnswer:
              'Nedenleri: 1) Mondros sonrası Osmanlı ordusunun terhis edilmesi. 2) İşgaller karşısında İstanbul Hükûmeti’nin sessiz ve yetersiz kalması.\nKatkısı: Düzenli ordu kurulana kadar düşman ilerleyişini yavaşlatmış, halkta millî bilinci ve direniş ruhunu canlı tutmuştur.',
            rubricKeywords: ['ordunun terhis edilmesi', 'hükûmetin sessiz kalması', 'düşmanı yavaşlatma / millî bilinç'],
          },
          {
            id: 'ink-s1-q5',
            order: 5,
            outcomeCode: 'İTA.8.2.5',
            unitLabel: '2. Ünite · Amasya Genelgesi ve Kongreler',
            points: 15,
            stem:
              'Amasya Genelgesi’nde yer alan “Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.” maddesi hangi iki temel ilkeyi vurgulamaktadır? Açıklayınız.',
            sampleAnswer:
              '1) “Milletin bağımsızlığını” → Ulusal (Millî) Bağımsızlık: Yurdun düşmandan kurtarılması.\n2) “Milletin azim ve kararı” → Ulusal (Millî) Egemenlik: Kurtuluş yöntemini ve geleceği halkın belirleyeceği (ileride Cumhuriyet’in kurulacağına işaret).',
            rubricKeywords: ['millî bağımsızlık', 'millî egemenlik'],
          },
          {
            id: 'ink-s1-q6',
            order: 6,
            outcomeCode: 'İTA.8.2.6',
            unitLabel: '2. Ünite · Misak-ı Millî',
            points: 10,
            stem:
              'Son Osmanlı Mebusan Meclisi’nde kabul edilen Misak-ı Millî’de “kapitülasyonların kaldırılması” maddesiyle hangi alanda bağımsızlık hedeflenmiştir? Kısaca açıklayınız.',
            sampleAnswer:
              'Ekonomik bağımsızlık (tam bağımsızlık) hedeflenmiştir. Siyasi, adli ve mali gelişmemizi engelleyen ayrıcalıkların kaldırılmasıyla devletin kendi ekonomisini bağımsız yönetmesi amaçlanmıştır.',
            rubricKeywords: ['ekonomik bağımsızlık', 'mali / adli gelişme'],
          },
          {
            id: 'ink-s1-q7',
            order: 7,
            outcomeCode: 'İTA.8.2.7',
            unitLabel: '2. Ünite · Büyük Millet Meclisinin Açılışı',
            points: 15,
            stem:
              '23 Nisan 1920’de açılan TBMM’nin “yasama, yürütme ve yargı yetkilerini kendinde toplaması” (Güçler Birliği) neden benimsenmiştir? Bu durumun olağanüstü koşullarla ilişkisini açıklayınız.',
            sampleAnswer:
              'Savaş ve işgal koşullarında hızlı karar almak ve alınan kararları vakit kaybetmeden uygulamak için güçler birliği ilkesi benimsenmiştir. Olağanüstü dönemin acil ihtiyaçları nedeniyle demokratik güçler ayrılığı yerine etkinlik öncelikli görülmüştür.',
            rubricKeywords: ['hızlı karar alma', 'etkin uygulama', 'savaş / olağanüstü koşullar'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '7 Soru · 100 Puan · Genişletilmiş Kapsam',
        description:
          'Avrupa’daki gelişmeler, Mustafa Kemal’in askerlik görevleri, Sivas Kongresi, TBMM’ye karşı ayaklanmalar ve Kurtuluş Savaşı Doğu-Güney-Batı cephelerini kapsayan senaryo.',
        questions: [
          {
            id: 'ink-s2-q1',
            order: 1,
            outcomeCode: 'İTA.8.1.1',
            unitLabel: '1. Ünite · Avrupa’daki Gelişmeler ve Osmanlı',
            points: 10,
            stem:
              'Fransız İhtilali’nin yaydığı milliyetçilik akımının çok uluslu Osmanlı Devleti’ni nasıl etkilediğini kısaca yazınız.',
            sampleAnswer:
              'Osmanlı bünyesindeki azınlıklar (Sırplar, Yunanlar, Bulgarlar vb.) milliyetçilik akımının etkisiyle bağımsızlık için ayaklanmış ve Osmanlı Devleti toprak kaybederek parçalanma sürecine girmiştir.',
            rubricKeywords: ['azınlık isyanları', 'bağımsızlık', 'toprak kaybı / parçalanma'],
          },
          {
            id: 'ink-s2-q2',
            order: 2,
            outcomeCode: 'İTA.8.1.4',
            unitLabel: '1. Ünite · Askerlik Hayatı',
            points: 10,
            stem:
              'Mustafa Kemal’in Trablusgarp Savaşı’nda yerli halkı örgütleyerek İtalyanlara karşı başarı kazanması onun hangi iki kişilik özelliğini gösterir?',
            sampleAnswer:
              'Teşkilatçılık (örgütleyicilik) ve vatanseverlik (aynı zamanda liderlik, kararlılık ve askerî deha). İkisi yeterlidir.',
            rubricKeywords: ['teşkilatçılık / örgütleyicilik', 'vatanseverlik / liderlik'],
          },
          {
            id: 'ink-s2-q3',
            order: 3,
            outcomeCode: 'İTA.8.2.5',
            unitLabel: '2. Ünite · Erzurum ve Sivas Kongreleri',
            points: 15,
            stem:
              'Sivas Kongresi’nde alınan “Manda ve himaye kesin olarak reddedilmiştir.” ve “Tüm millî cemiyetler tek çatı altında birleştirilmiştir.” kararlarının önemini ayrı ayrı açıklayınız.',
            sampleAnswer:
              '• Manda ve himayenin reddi: Tam bağımsızlıktan asla taviz verilmeyeceği kesin olarak ilan edilmiştir.\n• Cemiyetlerin birleştirilmesi: Bölgesel kurtuluş yerine ulusal (bütüncül) kurtuluş hedeflenmiş ve Millî Mücadele tek merkezden yönetilebilir hâle gelmiştir.',
            rubricKeywords: ['tam bağımsızlık', 'ulusal / tek merkezden yönetim'],
          },
          {
            id: 'ink-s2-q4',
            order: 4,
            outcomeCode: 'İTA.8.2.8',
            unitLabel: '2. Ünite · Sevr Antlaşması',
            points: 15,
            stem:
              'Sevr Antlaşması’nın hukuken geçersiz (ölü doğmuş) sayılmasının iki temel nedenini yazınız.',
            sampleAnswer:
              '1) Kanun-i Esasi’ye göre antlaşmaların geçerli olması için Mebusan Meclisi tarafından onaylanması gerekiyordu; oysa Mebusan Meclisi kapatıldığı için onaylanmamıştır.\n2) Türk milleti ve TBMM bu antlaşmayı tanımamış ve Kurtuluş Savaşı ile geçersiz kılmıştır.',
            rubricKeywords: ['Mebusan Meclisi onayı yok', 'TBMM tanımadı'],
          },
          {
            id: 'ink-s2-q5',
            order: 5,
            outcomeCode: 'İTA.8.3.1',
            unitLabel: '3. Ünite · Doğu Cephesi',
            points: 15,
            stem:
              'Doğu Cephesi’nde imzalanan Gümrü Antlaşması’nın (3 Aralık 1920) TBMM açısından iki önemli sonucunu yazınız.',
            sampleAnswer:
              '1) TBMM’nin uluslararası alanda imzaladığı ilk siyasi antlaşma ve ilk askerî/diplomatik zaferdir.\n2) Ermenistan, Misak-ı Millî’yi tanımış ve Sevr Antlaşması’ndaki hak iddialarından vazgeçmiştir. (Ayrıca buradaki birlikler Batı Cephesi’ne kaydırılmıştır.)',
            rubricKeywords: ['ilk siyasi/uluslararası başarı', 'Ermenistan / Sevr’den vazgeçme', 'birliklerin Batı’ya kaydırılması'],
          },
          {
            id: 'ink-s2-q6',
            order: 6,
            outcomeCode: 'İTA.8.3.2',
            unitLabel: '3. Ünite · Batı Cephesi · I. İnönü Zaferi',
            points: 15,
            stem:
              'I. İnönü Muharebesi’nin kazanılmasının ardından yaşanan iki iç ve bir dış siyasi gelişmeyi yazınız.',
            sampleAnswer:
              'İç gelişmeler: 1) Teşkilat-ı Esasiye (1921 Anayasası) kabul edildi. 2) İstiklal Marşı kabul edildi.\nDış gelişmeler: Londra Konferansı düzenlendi, Afganistan ile Dostluk Antlaşması ve Sovyet Rusya ile Moskova Antlaşması imzalandı. (Birini yazmak yeterlidir.)',
            rubricKeywords: ['Teşkilat-ı Esasiye', 'İstiklal Marşı', 'Londra / Moskova / Afganistan'],
          },
          {
            id: 'ink-s2-q7',
            order: 7,
            outcomeCode: 'İTA.8.3.3',
            unitLabel: '3. Ünite · Tekâlif-i Millîye ve Millî Birlik',
            points: 20,
            stem:
              'Kütahya-Eskişehir Savaşları sonrası Başkomutanlık yetkisini alan Mustafa Kemal’in yayımladığı Tekâlif-i Millîye Emirleri’nin amacını ve Türk halkının bu emirlere yaklaşımını değerlendiriniz.',
            sampleAnswer:
              'Amacı: Büyük kayıplar veren ve Sakarya Nehri doğusuna çekilen Türk ordusunun yiyecek, giyecek, silah ve ulaşım gibi acil ihtiyaçlarını karşılayarak topyekûn mücadeleyi sağlamaktır.\nHalkın yaklaşımı: Yoksulluğa rağmen büyük fedakârlık ve dayanışma göstererek ordusunun yanında yer almıştır.',
            rubricKeywords: ['ordunun ihtiyaçları', 'topyekûn mücadele', 'fedakârlık / dayanışma'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Yorum ve Analiz Odaklı',
        description:
          'Tarihî belgelerden çıkarım yapma, cemiyetlerin amaç karşılaştırması, Maarif Kongresi, Sakarya–Büyük Taarruz ve Lozan Barış Antlaşması kazanımlarını ölçen senaryo.',
        questions: [
          {
            id: 'ink-s3-q1',
            order: 1,
            outcomeCode: 'İTA.8.2.4',
            unitLabel: '2. Ünite · Cemiyetler Karşılaştırması',
            points: 15,
            stem:
              'Millî varlığa düşman cemiyetler (örneğin Wilson Prensipleri Cemiyeti) ile Millî Cemiyetler (örneğin Müdafaa-i Hukuk Cemiyetleri) arasındaki temel amaç farkını birer örnekle açıklayınız.',
            sampleAnswer:
              '• Millî Cemiyetler: Vatanın bütünlüğünü ve tam bağımsızlığını halkın kendi gücüyle savunmayı amaçlamıştır (örnek: Trakya-Paşaeli veya Doğu Anadolu Müdafaa-i Hukuk Cemiyeti).\n• Millî varlığa düşman cemiyetler: Kurtuluşu yabancı bir devletin himayesinde (manda) veya teslimiyette aramışlardır (örnek: Wilson Prensipleri veya İngiliz Muhipleri Cemiyeti).',
            rubricKeywords: ['tam bağımsızlık', 'manda / teslimiyet', 'uygun örnekler'],
          },
          {
            id: 'ink-s3-q2',
            order: 2,
            outcomeCode: 'İTA.8.3.1',
            unitLabel: '3. Ünite · Güney Cephesi',
            points: 15,
            stem:
              'Güney Cephesi’nin diğer cephelerden (özellikle Batı Cephesi’nden) en önemli farkı nedir? Hangi antlaşmayla kapanmıştır?',
            sampleAnswer:
              'Farkı: Güney Cephesi’nde düzenli ordu değil, bölge halkından oluşan Kuvâ-yı Millîye birlikleri (Maraş, Urfa, Antep direnişleri) savaşmıştır.\nKapanışı: Sakarya Zaferi sonrası Fransa ile imzalanan 1921 Ankara Antlaşması ile kapanmıştır.',
            rubricKeywords: ['Kuvâ-yı Millîye / düzenli ordu yok', '1921 Ankara Antlaşması'],
          },
          {
            id: 'ink-s3-q3',
            order: 3,
            outcomeCode: 'İTA.8.3.3',
            unitLabel: '3. Ünite · Maarif Kongresi',
            points: 15,
            stem:
              'Mustafa Kemal’in Kütahya-Eskişehir Muharebeleri’nin en kritik günlerinde (Temmuz 1921) Ankara’da Maarif (Eğitim) Kongresi’ni toplaması onun hangi bakış açısını ve hedefini gösterir?',
            sampleAnswer:
              'Savaş ortamında bile eğitime ve çağdaşlaşmaya verdiği büyük önemi gösterir. Askerî zaferlerin kalıcı olması için bilgisizlikle de savaşılması ve cumhuriyet sonrası millî eğitim sisteminin temellerinin atılması hedeflenmiştir.',
            rubricKeywords: ['eğitime verilen önem', 'cehaletle savaş', 'millî eğitim temeli'],
          },
          {
            id: 'ink-s3-q4',
            order: 4,
            outcomeCode: 'İTA.8.3.4',
            unitLabel: '3. Ünite · Sakarya Meydan Muharebesi',
            points: 15,
            stem:
              'Sakarya Meydan Muharebesi’ndeki “Hatt-ı müdafaa yoktur, sath-ı müdafaa vardır. O satıh bütün vatandır.” emri hangi savaş anlayışını ifade etmektedir? Bu zaferin bir dış sonucunu yazınız.',
            sampleAnswer:
              'Topyekûn savunma ve geniş alan savunması anlayışını ifade eder; tek bir çizgi değil, vatanın her karışı savunulacaktır.\nDış sonuçları: Fransa ile Ankara Antlaşması ve Kafkas cumhuriyetleriyle Kars Antlaşması imzalanmıştır (biri yeterlidir).',
            rubricKeywords: ['topyekûn savunma / geniş alan', 'Ankara veya Kars Antlaşması'],
          },
          {
            id: 'ink-s3-q5',
            order: 5,
            outcomeCode: 'İTA.8.3.5',
            unitLabel: '3. Ünite · Mudanya Ateşkes Antlaşması',
            points: 20,
            stem:
              'Mudanya Ateşkes Antlaşması’nda Doğu Trakya, İstanbul ve Boğazların savaş yapılmadan TBMM’ye bırakılması hangi açıdan diplomatik bir zaferdir? Ayrıca İstanbul’un TBMM yönetimine verilmesi Osmanlı Devleti açısından ne anlama gelir?',
            sampleAnswer:
              '• Diplomatik zafer: Büyük Taarruz sonrası yeni bir kan dökülmeden, masa başında önemli topraklar ve stratejik bölgeler kurtarılmıştır.\n• Osmanlı açısından: Başkent İstanbul’un TBMM yönetimine bırakılmasıyla Osmanlı Devleti hukuken sona ermiş (yok sayılmış) oldu.',
            rubricKeywords: ['savaş yapılmadan kurtarılma', 'Osmanlı’nın hukuken sona ermesi'],
          },
          {
            id: 'ink-s3-q6',
            order: 6,
            outcomeCode: 'İTA.8.3.6',
            unitLabel: '3. Ünite · Lozan Barış Antlaşması',
            points: 20,
            stem:
              'Lozan Barış Antlaşması’nda Türkiye’nin tam bağımsızlığını doğrudan güvence altına alan iki maddeyi yazarak kısaca açıklayınız.',
            sampleAnswer:
              '1) Kapitülasyonların tamamen kaldırılması: Türkiye’nin ekonomik ve mali bağımsızlığını engelleyen yabancı ayrıcalıklar sona ermiştir.\n2) Azınlıkların Türk vatandaşı sayılması: Yabancı devletlerin iç işlerimize karışma bahanesi ortadan kaldırılmıştır.\n(Düyûn-u Umûmiye’nin kaldırılması / yabancı okulların MEB’e bağlanması da kabul edilir.)',
            rubricKeywords: ['kapitülasyonların kaldırılması', 'azınlıkların Türk vatandaşı sayılması', 'ekonomik/siyasi bağımsızlık'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
  // =========================================================================
  {
    id: 'din-1-2',
    routeName: 'din-written-exam-1-2',
    hash: '#/din-kulturu-1-donem-2-yazili',
    storageKey: 'rlgs_din_yazili_1_2_draft_v1',
    subjectSlug: 'din-kulturu',
    subjectLabel: '8. Sınıf Din Kültürü · 1. Dönem 2. Yazılı',
    examTitle: 'Din Kültürü 1. Dönem 2. Yazılı Örneği',
    shortFooterLabel: 'Din 1. Dönem 2. Yazılı',
    bannerMeta: 'Açık Uçlu Yazılı · 3 Farklı MEB Senaryosu · 100 Puan',
    bannerDescription:
      'Kader ve Kaza İnancı, Evrensel Yasalar, İrade-Sorumluluk, Tevekkül, Zekât ve Sadaka ibadeti ile Maûn Suresi mesajlarını ölçen açık uçlu sorular.',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Kavramları İslam inancı ve günlük hayat örnekleriyle açıklayarak yaz...',
    theme: {
      bannerBg: 'bg-teal-50/70',
      bannerBorder: 'border-teal-200',
      bannerLabel: 'text-teal-800',
      bannerButton: 'bg-[#0F766E] hover:bg-teal-800',
      scenarioWrap: 'border-teal-200 bg-teal-50/60',
      scenarioLabel: 'text-teal-800',
      scenarioText: 'text-teal-950',
      scenarioSelectorBorder: 'border-teal-200',
      scenarioActiveBtn: 'bg-[#0F766E] text-white',
      scenarioHoverBtn: 'hover:bg-teal-50',
      headerEyebrow: 'text-[#0F766E]',
      outcomeText: 'text-teal-800',
      revealBtn: 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100',
      sampleBox: 'border-teal-200 bg-teal-50/70 text-teal-950',
      sampleTitle: 'text-teal-900',
      sampleIcon: 'text-teal-700',
      sampleDivider: 'border-teal-200/80',
      sampleMeta: 'text-teal-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '7 Soru · 100 Puan · Temel Kapsam',
        description:
          'Kader-kaza, evrensel yasalar, tevekkül, zekât oranları, sadaka türleri ve Din ve Hayat ünitesinin temel ilkelerine dayalı dengeli açık uçlu yazılı.',
        questions: [
          {
            id: 'din-s1-q1',
            order: 1,
            outcomeCode: '8.1.1',
            unitLabel: '1. Ünite · Kader ve Kaza',
            points: 15,
            stem:
              'Kader ve kaza kavramlarını tanımlayarak günlük hayattan her biri için birer örnek veriniz.',
            sampleAnswer:
              '• Kader: Allah’ın (c.c.) evrende olmuş ve olacak her şeyi bir ölçü ve düzen içinde önceden bilmesi ve takdir etmesidir. Örnek: Suyun 100 °C’de kaynamasının bir yasa olması.\n• Kaza: Kaderde takdir edilen olayların yeri ve zamanı geldiğinde gerçekleşmesidir. Örnek: Ocaktaki suyun 100 °C’ye ulaşınca kaynaması.',
            rubricKeywords: ['kader: ölçü/plan', 'kaza: gerçekleşmesi', 'iki örnek'],
          },
          {
            id: 'din-s1-q2',
            order: 2,
            outcomeCode: '8.1.2',
            unitLabel: '1. Ünite · Evrensel Yasalar',
            points: 15,
            stem:
              'Allah’ın evrene koyduğu üç evrensel yasayı (Sünnetullah) yazınız ve her birine birer örnek veriniz.',
            sampleAnswer:
              '1) Fiziksel yasalar: Madde ve enerjinin yapısıyla ilgilidir (Örnek: Yer çekimi, gece-gündüzün oluşumu).\n2) Biyolojik yasalar: Canlıların doğması, gelişmesi ve üremesiyle ilgilidir (Örnek: Bitkilerin fotosentez yapması, insanın gelişimi).\n3) Toplumsal yasalar: Toplumların sağlıklı devamını düzenler (Örnek: Adaletin ve sevginin olduğu toplumda huzurun artması).',
            rubricKeywords: ['fiziksel', 'biyolojik', 'toplumsal', 'birer örnek'],
          },
          {
            id: 'din-s1-q3',
            order: 3,
            outcomeCode: '8.1.3',
            unitLabel: '1. Ünite · İrade ve Sorumluluk',
            points: 10,
            stem:
              'Külli irade ile cüzi irade arasındaki farkı açıklayarak insanın hangi iradesinden dolayı sorumlu tutulduğunu gerekçesiyle yazınız.',
            sampleAnswer:
              'Külli irade, Allah’ın sınırsız ve mutlak iradesidir (doğacağımız yer, ailemiz). Cüzi irade ise insana verilen sınırlı seçme özgürlüğüdür (ders çalışmak, dürüst olmak).\nİnsan yalnızca kendi seçimiyle hareket edebildiği cüzi iradesinden dolayı sorumludur.',
            rubricKeywords: ['külli: Allah’ın sınırsız iradesi', 'cüzi: insanın sınırlı seçimi', 'cüzi iradeden sorumlu'],
          },
          {
            id: 'din-s1-q4',
            order: 4,
            outcomeCode: '8.1.4',
            unitLabel: '1. Ünite · Tevekkül',
            points: 15,
            stem:
              'LGS’ye hazırlanan bir öğrencinin doğru tevekkül anlayışı nasıl olmalıdır? Yanlış tevekkül anlayışıyla karşılaştırarak açıklayınız.',
            sampleAnswer:
              'Doğru tevekkül: Öğrencinin düzenli ders çalışması, test çözmesi, uykusuna ve sağlığına dikkat etmesi yani elinden gelen tüm çabayı gösterdikten sonra sonucu Allah’a bırakmasıdır.\nYanlış tevekkül: Hiç çalışmadan “Kaderimde varsa kazanırım.” diyerek emek harcamayı terk etmektir.',
            rubricKeywords: ['önce emek/çalışma', 'sonra Allah’a güvenme', 'yanlış: tembellik/tedbirsizlik'],
          },
          {
            id: 'din-s1-q5',
            order: 5,
            outcomeCode: '8.2.2',
            unitLabel: '2. Ünite · Zekât İbadeti',
            points: 15,
            stem:
              'Zekât ibadetinin bireysel ve toplumsal faydalarından iki tanesini yazarak altın, para ve ticaret mallarından hangi oranda zekât verildiğini belirtiniz.',
            sampleAnswer:
              'Faydaları: 1) Bireyi cimrilikten arındırır, paylaşma bilinci kazandırır. 2) Zengin ile fakir arasındaki bağı güçlendirir, toplumsal dayanışmayı ve kardeşliği artırır.\nAltın, para ve ticaret mallarından zekât oranı: 1/40 (%2,5).',
            rubricKeywords: ['cimrilikten arınma / dayanışma', '1/40 (%2,5)'],
          },
          {
            id: 'din-s1-q6',
            order: 6,
            outcomeCode: '8.2.3',
            unitLabel: '2. Ünite · Sadaka ve Sadaka-i Cariye',
            points: 15,
            stem:
              'Sadaka-i cariye kavramını tanımlayınız ve günlük hayattan üç örnek veriniz.',
            sampleAnswer:
              'Tanımı: İnsanın vefatından sonra da sevabı ve faydası kesintisiz devam eden kalıcı hayır ve iyiliklerdir.\nÖrnekler: 1) Okul, hastane veya çeşme yaptırmak. 2) Faydalı bir kitap/eser bırakmak. 3) Ağaç dikmek veya hayırlı evlat yetiştirmek.',
            rubricKeywords: ['öldükten sonra sevabı süren', 'okul/çeşme/eser/ağaç'],
          },
          {
            id: 'din-s1-q7',
            order: 7,
            outcomeCode: '8.3.2',
            unitLabel: '3. Ünite · Dinin Temel Gayesi',
            points: 15,
            stem:
              'İslam dininin korumayı amaçladığı beş temel haktan (Zaruriyyat-ı Hamse) üç tanesini yazıp her biri için bir koruma örneği belirtiniz.',
            sampleAnswer:
              '1) Canın korunması: İnsan öldürmenin yasaklanması, trafik kurallarına uyulması.\n2) Aklın korunması: Alkollü içki ve uyuşturucu gibi zararlı alışkanlıkların yasaklanması.\n3) Malın korunması: Hırsızlığın ve haksız kazancın yasaklanması. (Neslin ve dinin korunması da geçerlidir.)',
            rubricKeywords: ['can/akıl/mal/nesil/din (3 tanesi)', 'her biri için örnek'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '7 Soru · 100 Puan · Genişletilmiş Kapsam',
        description:
          'Ayetel Kürsi, emek-rızık ilişkisi, Hz. Musa, nisap ve zekât verilemeyen kimseler ile Maûn Suresi’ni kapsayan genişletilmiş yazılı senaryosu.',
        questions: [
          {
            id: 'din-s2-q1',
            order: 1,
            outcomeCode: '8.1.5',
            unitLabel: '1. Ünite · Hz. Musa’nın Hayatı',
            points: 15,
            stem:
              'Hz. Musa’nın (a.s.) Firavun’un sarayında yetişmesi ve daha sonra tevhit mücadelesi vermesi bize kader ve ilahi koruma hakkında hangi mesajları verir?',
            sampleAnswer:
              'Allah’ın takdir ettiği planı hiçbir güç bozamaz; Firavun tüm tedbirleri almasına rağmen Hz. Musa kendi sarayında büyümüştür. Ayrıca haksızlığa ve zulme karşı hakkı savunmanın ve sabrın önemi vurgulanır.',
            rubricKeywords: ['Allah’ın planı / koruma', 'zulme karşı durma / sabır'],
          },
          {
            id: 'din-s2-q2',
            order: 2,
            outcomeCode: '8.1.6',
            unitLabel: '1. Ünite · Ayetel Kürsi',
            points: 15,
            stem:
              'Ayetel Kürsi’de Allah’ın (c.c.) sıfatları ve özellikleri hakkında vurgulanan üç temel mesajı yazınız.',
            sampleAnswer:
              '1) Allah’tan başka ilah yoktur, birdir (tevhit).\n2) O diridir (el-Hayy) ve her şeyi ayakta tutup koruyandır (el-Kayyûm).\n3) Göklerde ve yerde ne varsa O’nundur; O’nun bilgisi ve kudreti sonsuzdur, hiçbir şey O’nu yormaz.',
            rubricKeywords: ['tevhit', 'Hayy / Kayyûm (diri/koruyucu)', 'sonsuz bilgi ve kudret'],
          },
          {
            id: 'din-s2-q3',
            order: 3,
            outcomeCode: '8.1.4',
            unitLabel: '1. Ünite · Emek ve Rızık',
            points: 10,
            stem:
              '“İnsan için ancak çalıştığının karşılığı vardır.” (Necm, 39) ayetini emek ve rızık ilişkisi açısından yorumlayınız.',
            sampleAnswer:
              'İslam’da rızkı veren Allah olsa da insanın helal rızık elde etmek için emek harcaması ve alın teri dökmesi gerekir. Başarı ve kazanç, çabanın sonucudur.',
            rubricKeywords: ['çaba / alın teri', 'helal rızık'],
          },
          {
            id: 'din-s2-q4',
            order: 4,
            outcomeCode: '8.2.2',
            unitLabel: '2. Ünite · Zekât Kimlere Verilmez?',
            points: 15,
            stem:
              'Zekât ibadetinin verilemeyeceği kimselerden (usûl, fürû vb.) üç grubu yazarak kısaca nedenini açıklayınız.',
            sampleAnswer:
              '1) Anne, baba, dede ve ninelere (usûl).\n2) Çocuklara ve torunlara (fürû).\n3) Eşine.\nNedeni: Kişi zaten bu yakınlarına bakmakla ve onların ihtiyaçlarını karşılamakla yükümlüdür.',
            rubricKeywords: ['anne-baba/dede', 'çocuk/torun', 'eş', 'bakmakla yükümlülük'],
          },
          {
            id: 'din-s2-q5',
            order: 5,
            outcomeCode: '8.2.2',
            unitLabel: '2. Ünite · Zekât Oranları Hesaplama',
            points: 15,
            stem:
              'Zekât verebilecek zenginliğe (nisap miktarına) ulaşmış bir kişinin:\na) 160 gram altını varsa kaç gram altın değerinde zekât vermelidir?\nb) Toprak ürünlerinde (sulama masrafı yoksa) zekât (öşür) oranı nedir?',
            sampleAnswer:
              'a) Altında zekât oranı 1/40’tır: 160 / 40 = 4 gram altın değerinde zekât verir.\nb) Yağmur suyuyla sulanan (masrafsız) toprak ürünlerinde öşür oranı 1/10 (%10)’dur.',
            rubricKeywords: ['4 gram', '1/10 (%10)'],
          },
          {
            id: 'din-s2-q6',
            order: 6,
            outcomeCode: '8.2.1',
            unitLabel: '2. Ünite · İnfak, Fitre ve Zekât Farkı',
            points: 15,
            stem:
              'Zekât ile sadaka arasındaki üç temel farkı karşılaştırmalı olarak yazınız.',
            sampleAnswer:
              '1) Zekât farzdır; sadaka (fıtır sadakası hariç) sünnettir.\n2) Zekât sadece maddi olarak verilir; sadaka maddi olabileceği gibi güler yüz, güzel söz gibi manevi de olabilir.\n3) Zekâtta nisap miktarı zenginlik şartı ve yılda bir kez verilme şartı vardır; sadakada böyle bir sınır yoktur.',
            rubricKeywords: ['farz / sünnet', 'maddi / maddi-manevi', 'nisap şartı var / yok'],
          },
          {
            id: 'din-s2-q7',
            order: 7,
            outcomeCode: '8.2.5',
            unitLabel: '2. Ünite · Maûn Suresi',
            points: 15,
            stem:
              'Maûn Suresi’nde eleştirilen insan davranışlarından üç tanesini yazarak surenin temel mesajını açıklayınız.',
            sampleAnswer:
              'Eleştirilen davranışlar: 1) Yetimi itip kakmak. 2) Yoksulu doyurmaya teşvik etmemek. 3) Gösteriş için ibadet etmek (riya) ve küçük bir yardımı bile esirgemek.\nTemel mesaj: Gerçek iman ve ibadet, insanı merhamete, samimiyete ve yardımlaşmaya yöneltmelidir.',
            rubricKeywords: ['yetimi itip kakma', 'gösteriş / riya', 'yardımlaşmaya engel olma'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Kavram ve Ayet Yorumu',
        description:
          'Yanlış kader anlayışları, ecel-ömür, Hz. Şuayb’ın ticari ahlak öğütleri, yardımlaşmanın psikolojik-sosyal etkisi ve Din-Birey ilişkisini ölçen senaryo.',
        questions: [
          {
            id: 'din-s3-q1',
            order: 1,
            outcomeCode: '8.1.4',
            unitLabel: '1. Ünite · Yanlış Kader Anlayışı',
            points: 15,
            stem:
              '“Depreme dayanıksız bina yapıp yıkılınca ‘kaderimizde varmış’ demek” ifadesini İslam’ın kader ve sorumluluk anlayışı açısından eleştiriniz.',
            sampleAnswer:
              'Bu ifade yanlış kader anlayışıdır. İslam’da tedbir almak, bilimin ve fiziğin kurallarına uygun sağlam bina yapmak insanın görevidir. İhmal ve sorumsuzluktan doğan sonuçları kadere yüklemek sorumluluktan kaçmaktır.',
            rubricKeywords: ['yanlış kader anlayışı', 'tedbir / fiziksel yasa', 'sorumluluktan kaçmama'],
          },
          {
            id: 'din-s3-q2',
            order: 2,
            outcomeCode: '8.1.4',
            unitLabel: '1. Ünite · Ömür, Ecel ve Sağlık',
            points: 15,
            stem:
              'Ömür ve ecel kavramlarını kısaca tanımlayınız. Ecelin Allah’ın takdirinde olması insanın sağlığına dikkat etmesine engel midir? Açıklayınız.',
            sampleAnswer:
              'Ömür, doğumla ölüm arasında geçen zaman; ecel ise ömrün sona erdiği andır.\nEngel değildir; çünkü insan sağlıklı beslenmek, tedavi olmak ve kendini tehlikelerden korumakla sorumludur.',
            rubricKeywords: ['ömür: yaşam süresi', 'ecel: ölüm anı', 'sağlığı koruma sorumluluğu'],
          },
          {
            id: 'din-s3-q3',
            order: 3,
            outcomeCode: '8.2.4',
            unitLabel: '2. Ünite · Hz. Şuayb (a.s.)',
            points: 20,
            stem:
              'Hz. Şuayb’ın (a.s.) Medyen halkına yönelik tebliğinde öne çıkan iki temel ahlaki ilkeyi yazınız ve bu ilkelerin günümüz ticaret hayatındaki önemini açıklayınız.',
            sampleAnswer:
              '1) Ölçü ve tartıda hile yapmamak, dürüst olmak.\n2) İnsanların mallarını eksiltmemek ve yeryüzünde bozgunculuk çıkarmamak.\nGünümüzde güvene dayalı alışveriş, tüketici haklarının korunması ve toplumsal huzur için bu ilkeler vazgeçilmezdir.',
            rubricKeywords: ['ölçü-tartıda dürüstlük', 'hile yapmamak', 'güven / tüketici hakkı'],
          },
          {
            id: 'din-s3-q4',
            order: 4,
            outcomeCode: '8.2.3',
            unitLabel: '2. Ünite · Zekât ve Sadaka Adabı',
            points: 15,
            stem:
              'Yardım yaparken ihtiyaç sahibinin onurunu korumak için nelere dikkat edilmelidir? İki örnek yazınız.',
            sampleAnswer:
              '1) Yapılan yardımı başa kakmamak ve gösterişten kaçınmak.\n2) Mümkün olduğunca gizli vermek ve rencide edici söz/tavırlardan uzak durmak.',
            rubricKeywords: ['başa kakmama / gösterişsiz', 'gizli verme / rencide etmeme'],
          },
          {
            id: 'din-s3-q5',
            order: 5,
            outcomeCode: '8.2.1',
            unitLabel: '2. Ünite · İnfak Bilinci',
            points: 15,
            stem:
              'Fıtır sadakası (fitre) nedir? Ne zaman verilir ve miktarı neye göre belirlenir?',
            sampleAnswer:
              'Ramazan ayında bayram namazından önce, kişinin kendisi ve bakmakla yükümlü olduğu her aile bireyi adına ihtiyaç sahiplerine verdiği vacip sadakadır. Miktarı bir kişinin bir günlük normal gıda ihtiyacına göre belirlenir.',
            rubricKeywords: ['Ramazan / bayram öncesi', 'vacip', 'bir günlük gıda ihtiyacı'],
          },
          {
            id: 'din-s3-q6',
            order: 6,
            outcomeCode: '8.3.1',
            unitLabel: '3. Ünite · Din, Birey ve Toplum',
            points: 20,
            stem:
              'Din inancının bireyin zor zamanlarla baş etmesine ve toplumda birlik-beraberliğin güçlenmesine katkısını ikişer cümleyle açıklayınız.',
            sampleAnswer:
              'Birey açısından: İnanç, kişiye hayatın anlamını fark ettirir, umut ve iç huzur vererek üzüntü veya kayıp karşısında dayanma gücü kazandırır.\nToplum açısından: Paylaşma, adalet, saygı ve yardımlaşmayı emrettiği için insanlar arasında güven ve kardeşlik bağlarını güçlendirir.',
            rubricKeywords: ['umut / iç huzur', 'güven / kardeşlik / dayanışma'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. İNGİLİZCE
  // =========================================================================
  {
    id: 'ingilizce-1-2',
    routeName: 'ingilizce-written-exam-1-2',
    hash: '#/ingilizce-1-donem-2-yazili',
    storageKey: 'rlgs_ingilizce_yazili_1_2_draft_v1',
    subjectSlug: 'ingilizce',
    subjectLabel: '8. Sınıf İngilizce · 1. Dönem 2. Yazılı',
    examTitle: 'İngilizce 1. Dönem 2. Yazılı Örneği',
    shortFooterLabel: 'İngilizce 1. Dönem 2. Yazılı',
    bannerMeta: 'Açık Uçlu Yazılı · 3 Farklı MEB Senaryosu · 100 Puan',
    bannerDescription:
      'Friendship, Teen Life, In the Kitchen, On the Phone ve The Internet ünitelerinde okuma-anlama, diyalog tamamlama ve kısa İngilizce yazma becerilerini ölçen açık uçlu sorular.',
    suggestedMinutes: 40,
    answerPlaceholder: 'Write your open-ended English answer here...',
    noteLine: 'Sorular İngilizce olup tam cümleyle yanıtlanması önerilir.',
    theme: {
      bannerBg: 'bg-indigo-50/70',
      bannerBorder: 'border-indigo-200',
      bannerLabel: 'text-indigo-800',
      bannerButton: 'bg-[#4338CA] hover:bg-indigo-800',
      scenarioWrap: 'border-indigo-200 bg-indigo-50/60',
      scenarioLabel: 'text-indigo-800',
      scenarioText: 'text-indigo-950',
      scenarioSelectorBorder: 'border-indigo-200',
      scenarioActiveBtn: 'bg-[#4338CA] text-white',
      scenarioHoverBtn: 'hover:bg-indigo-50',
      headerEyebrow: 'text-[#4338CA]',
      outcomeText: 'text-indigo-800',
      revealBtn: 'border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100',
      sampleBox: 'border-indigo-200 bg-indigo-50/70 text-indigo-950',
      sampleTitle: 'text-indigo-900',
      sampleIcon: 'text-indigo-700',
      sampleDivider: 'border-indigo-200/80',
      sampleMeta: 'text-indigo-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '6 Soru · 100 Puan · Units 1–4',
        description:
          'Friendship, Teen Life, In the Kitchen ve On the Phone ünitelerini kapsayan temel okuma, diyalog ve kısa yazma yazılısı.',
        questions: [
          {
            id: 'eng-s1-q1',
            order: 1,
            outcomeCode: 'E8.1.R1',
            unitLabel: 'Unit 1 · Friendship',
            points: 15,
            stem:
              'Read the invitation note and answer the questions in full sentences:\n“Hi Deniz, we are having a slumber party at my house on Saturday evening at 7 p.m. There will be pizza, games, and movies. Hope you can join us! — Ece”\na) What kind of event is it?\nb) When does the event take place?\nc) Write ONE sentence to refuse this invitation politely and give an excuse.',
            sampleAnswer:
              'a) It is a slumber party.\nb) It takes place on Saturday evening at 7 p.m.\nc) I’m sorry, I can’t join you because I have to visit my grandparents. (Any polite refusal + excuse.)',
            rubricKeywords: ['slumber party', 'Saturday evening at 7 p.m.', 'polite refusal + excuse'],
          },
          {
            id: 'eng-s1-q2',
            order: 2,
            outcomeCode: 'E8.1.W1',
            unitLabel: 'Unit 1 · Personality Traits',
            points: 15,
            stem:
              'What makes a good friend? Write THREE personality adjectives (e.g., honest) and explain each one in a short sentence.',
            sampleAnswer:
              '1) Honest: A good friend always tells the truth.\n2) Supportive: A good friend backs me up when I need help.\n3) Reliable: I can trust a good friend and share my secrets with him/her.',
            rubricKeywords: ['3 positive adjectives', '3 short explanation sentences'],
          },
          {
            id: 'eng-s1-q3',
            order: 3,
            outcomeCode: 'E8.2.W1',
            unitLabel: 'Unit 2 · Teen Life',
            points: 20,
            stem:
              'Write 3 sentences about your free-time preferences using “prefer … to …”, “fond of”, and a frequency adverb (always / usually / sometimes / rarely).',
            sampleAnswer:
              '1) I prefer reading detective books to watching TV.\n2) I am fond of listening to pop music in the evening.\n3) I usually go cycling with my friends on Sundays.',
            rubricKeywords: ['prefer X to Y', 'fond of + V-ing', 'frequency adverb'],
          },
          {
            id: 'eng-s1-q4',
            order: 4,
            outcomeCode: 'E8.3.R1',
            unitLabel: 'Unit 3 · In the Kitchen',
            points: 20,
            stem:
              'Put the scrambled steps for making an omelette in the correct order and write them using sequence words (First, Then, Next, Finally):\n• Pour the mixture into the pan and fry it.\n• Serve it hot with some cheese.\n• Crack two eggs into a bowl.\n• Whisk the eggs with a pinch of salt.',
            sampleAnswer:
              'First, crack two eggs into a bowl.\nThen, whisk the eggs with a pinch of salt.\nNext, pour the mixture into the pan and fry it.\nFinally, serve it hot with some cheese.',
            rubricKeywords: ['First: crack', 'Then: whisk', 'Next: pour/fry', 'Finally: serve'],
          },
          {
            id: 'eng-s1-q5',
            order: 5,
            outcomeCode: 'E8.4.W1',
            unitLabel: 'Unit 4 · On the Phone',
            points: 15,
            stem:
              'Complete the phone conversation with suitable sentences:\nA: Hello, this is Emre. May I speak to Mert?\nB: ____________________________ (He is not at home.)\nA: ____________________________ (Leave a message.)\nB: Sure, I’ll tell him.',
            sampleAnswer:
              'B: I’m sorry, he is out right now. Would you like to leave a message?\nA: Could you tell him to call me back this evening, please?',
            rubricKeywords: ['he is out / not available', 'leave a message / call me back'],
          },
          {
            id: 'eng-s1-q6',
            order: 6,
            outcomeCode: 'E8.4.R1',
            unitLabel: 'Unit 4 · Smartphone Habits',
            points: 15,
            stem:
              'Write THREE different reasons why teenagers use smartphones in daily life (e.g., “to keep in touch with friends”).',
            sampleAnswer:
              '1) To keep in touch with friends and family.\n2) To practice foreign languages and study online.\n3) To check social media, listen to music, or find directions on maps.',
            rubricKeywords: ['3 distinct daily purposes', 'correct infinitive / verb form'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · Units 1–5 (With Internet)',
        description:
          'Units 1–5’i kapsayan, İnternet güvenliği ve alışkanlıklarını da içeren dengeli MEB açık uçlu yazılı örneği.',
        questions: [
          {
            id: 'eng-s2-q1',
            order: 1,
            outcomeCode: 'E8.1.R2',
            unitLabel: 'Unit 1 · Friendship',
            points: 15,
            stem:
              'Read the short text and answer the questions:\n“Kerem is my best friend because he never tells lies and always shares his snacks. However, he sometimes forgets our plans and comes late.”\na) Write one positive trait of Kerem.\nb) Write one negative trait of Kerem.',
            sampleAnswer:
              'a) He is honest (and generous/sharing).\nb) He is not punctual (he is sometimes late / forgetful).',
            rubricKeywords: ['positive: honest/generous', 'negative: late/not punctual'],
          },
          {
            id: 'eng-s2-q2',
            order: 2,
            outcomeCode: 'E8.2.R1',
            unitLabel: 'Unit 2 · Teen Life',
            points: 15,
            stem:
              'Read: “Selin wakes up at 7 a.m. She thinks rock music is unbearable, so she always listens to classical music while doing homework. On weekends, she attends a swimming course.”\na) What kind of music does Selin dislike?\nb) What does she do on weekends?',
            sampleAnswer:
              'a) She dislikes rock music (she thinks it is unbearable).\nb) She attends a swimming course on weekends.',
            rubricKeywords: ['rock music', 'attends a swimming course'],
          },
          {
            id: 'eng-s2-q3',
            order: 3,
            outcomeCode: 'E8.3.W1',
            unitLabel: 'Unit 3 · In the Kitchen',
            points: 15,
            stem:
              'Name THREE kitchen tools (e.g., grater) and write what each tool is used for in one short sentence.',
            sampleAnswer:
              '1) Knife: We use a knife to slice or chop vegetables.\n2) Bowl: We use a bowl to mix ingredients.\n3) Saucepan: We use a saucepan to boil water or cook soup.',
            rubricKeywords: ['3 kitchen tools', 'correct verb/purpose for each'],
          },
          {
            id: 'eng-s2-q4',
            order: 4,
            outcomeCode: 'E8.4.W1',
            unitLabel: 'Unit 4 · On the Phone',
            points: 15,
            stem:
              'Explain the difference between a “customer service call” and a “friendly phone call” by writing one typical phrase for each.',
            sampleAnswer:
              '• Customer service call (formal): “How can I help you?” / “Please hold on a moment, I’ll put you through.”\n• Friendly call (informal): “What’s up?” / “Are you doing anything tonight?”',
            rubricKeywords: ['formal phrase', 'informal phrase'],
          },
          {
            id: 'eng-s2-q5',
            order: 5,
            outcomeCode: 'E8.5.R1',
            unitLabel: 'Unit 5 · The Internet',
            points: 20,
            stem:
              'Write FOUR Internet safety rules for teenagers using “should” or “shouldn’t” (e.g., “You shouldn’t share your password.”).',
            sampleAnswer:
              '1) You should create strong passwords.\n2) You shouldn’t share your personal information (address, phone number) with strangers.\n3) You shouldn’t open suspicious links or attachments.\n4) You should ask an adult for help if you see cyberbullying.',
            rubricKeywords: ['4 safety rules', 'correct should/shouldn’t usage'],
          },
          {
            id: 'eng-s2-q6',
            order: 6,
            outcomeCode: 'E8.5.W1',
            unitLabel: 'Unit 5 · Online Habits',
            points: 20,
            stem:
              'Write a short paragraph (4–5 sentences) answering: “How often do you use the Internet, what device do you use, and what do you usually do online?”',
            sampleAnswer:
              'Sample answer: I usually use the Internet for about one hour a day after school. I mostly use my laptop or smartphone to go online. I generally watch educational videos and solve practice tests for my lessons. Sometimes I chat with my friends or listen to music before dinner.',
            rubricKeywords: ['frequency', 'device', 'online activities', '4–5 sentences'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '5 Soru · 100 Puan · Reading & Writing Focus',
        description:
          'Uzun okuma çıkarımı, yemek tarifi yazma, telefon iletişim analizi ve İnternet avantaj/dezavantaj paragrafı içeren ileri düzey açık uçlu senaryo.',
        questions: [
          {
            id: 'eng-s3-q1',
            order: 1,
            outcomeCode: 'E8.2.R2',
            unitLabel: 'Unit 1–2 · Reading Comprehension',
            points: 20,
            stem:
              'Read the text and answer in full sentences:\n“Arda is a busy 8th grader. He gets up early on weekdays, goes to school, and plays basketball on Tuesdays and Thursdays. He isn’t interested in computer games because he thinks they are a waste of time. On Saturday evenings, he invites his close friends over to watch science-fiction movies.”\na) How often does Arda play basketball?\nb) Why doesn’t he like computer games?\nc) What type of movie does he watch with his friends?',
            sampleAnswer:
              'a) He plays basketball twice a week (on Tuesdays and Thursdays).\nb) Because he thinks they are a waste of time.\nc) He watches science-fiction movies with his friends.',
            rubricKeywords: ['twice a week', 'waste of time', 'science-fiction movies'],
          },
          {
            id: 'eng-s3-q2',
            order: 2,
            outcomeCode: 'E8.3.W2',
            unitLabel: 'Unit 3 · Writing a Short Recipe',
            points: 25,
            stem:
              'Write a short recipe for a simple dish or salad (your choice). Include:\n1) Name of the dish\n2) At least 4 ingredients\n3) At least 4 steps using sequencing words (First, Second, Next, Finally).',
            sampleAnswer:
              'Dish: Simple Tomato Salad\nIngredients: 2 tomatoes, 1 cucumber, olive oil, salt, lemon juice.\nSteps: First, wash the tomatoes and the cucumber. Second, chop them into small cubes in a bowl. Next, add olive oil, lemon juice, and a pinch of salt. Finally, mix everything well and serve fresh.',
            rubricKeywords: ['dish name', '4+ ingredients', '4+ sequenced steps'],
          },
          {
            id: 'eng-s3-q3',
            order: 3,
            outcomeCode: 'E8.1.W2',
            unitLabel: 'Unit 1 · Writing an Invitation Card',
            points: 15,
            stem:
              'Write a short birthday invitation message to your friend. Include the event type, date/day, time, and place.',
            sampleAnswer:
              'Sample: Hi Ali, I’m organizing a birthday party this Sunday from 2 p.m. to 5 p.m. at City Café. There will be cake and music. I hope you can come. Please let me know! — Mert',
            rubricKeywords: ['event type', 'date/day', 'time', 'place'],
          },
          {
            id: 'eng-s3-q4',
            order: 4,
            outcomeCode: 'E8.4.R1',
            unitLabel: 'Unit 4 · Phone Expressions',
            points: 15,
            stem:
              'Match/explain what these 3 phone expressions mean in your own words:\n1) “Hold on, please.”\n2) “It’s a bad line.”\n3) “I’ll put you through.”',
            sampleAnswer:
              '1) “Hold on, please.” means wait on the phone for a short time.\n2) “It’s a bad line.” means the sound/connection is weak and I cannot hear you clearly.\n3) “I’ll put you through.” means I will connect you to the person you want to speak to.',
            rubricKeywords: ['wait', 'weak connection / can’t hear', 'connect'],
          },
          {
            id: 'eng-s3-q5',
            order: 5,
            outcomeCode: 'E8.5.W2',
            unitLabel: 'Unit 5 · Pros & Cons of the Internet',
            points: 25,
            stem:
              'Write ONE advantage and ONE disadvantage of the Internet for students, and explain each in at least 2 sentences.',
            sampleAnswer:
              'Advantage: The Internet helps students learn faster and easier. They can reach information, online dictionaries, and interactive exercises anytime they need.\nDisadvantage: Spending too much time online can cause eye problems and distract students from studying. It may also lead to less face-to-face communication with family and friends.',
            rubricKeywords: ['clear advantage + explanation', 'clear disadvantage + explanation', '4+ sentences'],
          },
        ],
      },
    ],
  },
];

export function getWrittenExamByRoute(
  routeName: WrittenExamRouteName
): WrittenExamConfig {
  const found = WRITTEN_EXAMS_1_2.find((e) => e.routeName === routeName);
  return found ?? WRITTEN_EXAMS_1_2[0];
}
