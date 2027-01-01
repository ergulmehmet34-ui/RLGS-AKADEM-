import { SubjectInfo } from '../types/lgs';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_rlgs_study_1797709343068.jpg';

export const SUBJECTS: SubjectInfo[] = [
  {
    slug: 'turkce',
    name: 'Türkçe',
    shortName: 'Türkçe',
    session: 'sozel',
    sessionLabel: 'Sözel Bölüm',
    questionCount: 20,
    coefficient: 4,
    description:
      'Anlam bilgisi, paragraf yorumlama, sözel mantık, fiilimsiler, cümlenin ögeleri ve yazım-noktalama kuralları.',
    accentHex: '#BE123C',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    image: '/src/assets/images/subject_turkce_1797709341579.jpg',
    units: [
      {
        id: 'tr-1',
        order: 1,
        title: 'Sözcükte ve Söz Öbeklerinde Anlam',
        durationMinutes: 45,
        summary:
          'Gerçek, mecaz, terim anlam ayrımları ile deyim, atasözü ve cümle içi bağlam ilişkilerini kavrama.',
        keyPoints: [
          'Bir sözcüğün anlamı daima içinde bulunduğu cümlenin bağlamına göre belirlenir.',
          'Mecaz anlam, sözcüğün gerçek anlamından tamamen uzaklaşarak yeni bir kavramı karşılamasıdır.',
          'Terim anlam, bir bilim, sanat, spor veya meslek dalına özgü özel kavramları ifade eder.',
          'Eş sesli ve çok anlamlı sözcüklerde sözcüğün cümledeki görevine dikkat edilmelidir.',
        ],
        example: {
          question:
            '“Soğuk bakışları toplantıdaki herkesi tedirgin etti.” cümlesindeki “soğuk” sözcüğü hangi anlamda kullanılmıştır?',
          solution:
            '“Soğuk” sözcüğü ısı derecesi olan temel anlamından uzaklaşarak “ilgisiz, samimiyetsiz” anlamında kullanılmıştır.',
          answer: 'Mecaz anlam',
        },
      },
      {
        id: 'tr-2',
        order: 2,
        title: 'Cümlede Anlam ve İlişkiler',
        durationMinutes: 50,
        summary:
          'Neden-sonuç, amaç-sonuç, koşul-sonuç, öznel-nesnel yargılar ve örtülü anlam çözümlemeleri.',
        keyPoints: [
          'Neden-sonuç cümlelerinde eylem gerçekleşmiştir ve sebebi vardır (“için”, “-dığından”, “diye”).',
          'Amaç-sonuç cümlelerinde eylemin hangi hedefle yapıldığı belirtilir; hedef henüz gerçekleşmemiş olabilir (“amacıyla”, “mek için”).',
          'Koşul-sonuç cümlelerinde bir durumun gerçekleşmesi başka bir şartın varlığına bağlıdır (“-sa/-se”).',
          'Öznel yargılar kişiden kişiye değişirken nesnel yargılar kanıtlanabilir niteliktedir.',
        ],
        example: {
          question:
            '“Erken uyanabilmek için alarmı üç kez kurdu.” cümlesindeki anlam ilişkisi nedir?',
          solution:
            '“Erken uyanabilmek” henüz gerçekleşip gerçekleşmediği bilinmeyen bir hedeftir. “-mak için” ifadesi amacı bildirir.',
          answer: 'Amaç-sonuç ilişkisi',
        },
      },
      {
        id: 'tr-3',
        order: 3,
        title: 'Paragrafta Anlam, Ana Düşünce ve Yapı',
        durationMinutes: 65,
        summary:
          'Ana fikir, yardımcı fikir, konu, başlık, paragraf tamamlama ve düşünceyi geliştirme yolları.',
        keyPoints: [
          'Ana düşünce, yazarın okuyucuya vermek istediği temel mesajdır; genellikle giriş veya sonuç cümlelerinde yoğunlaşır.',
          'Paragrafta akışı bozan cümle, konunun yönünün veya anlatım odağının aniden değiştiği cümledir.',
          '“Tanımlama” (Bu nedir?), “örneklendirme”, “karşılaştırma” ve “tanık gösterme” en sık sorulan düşünceyi geliştirme yollarıdır.',
          'Yardımcı fikir sorularında önce seçenekler taranarak metinle eşleştirme yöntemi zaman kazandırır.',
        ],
        example: {
          question:
            'Bir paragrafta yazar kendi görüşünü desteklemek için ünlü bir bilim insanının doğrudan alıntılanan sözüne yer veriyorsa hangi yöntemi kullanmıştır?',
          solution:
            'Sadece isim vermek örneklendirmedir; bir kişinin adını ve sözünü birlikte kullanmak tanık göstermedir.',
          answer: 'Tanık gösterme',
        },
      },
      {
        id: 'tr-4',
        order: 4,
        title: 'Fiilimsiler (Eylemsiler)',
        durationMinutes: 55,
        summary:
          'İsim-fiil, sıfat-fiil ve zarf-fiil ekleri, kalıcı isim farkı ve yan cümlecik oluşumu.',
        keyPoints: [
          'İsim-fiil (ad-eylem) ekleri: -ma, -ış, -mak (“mayışmak”).',
          'Sıfat-fiil (ortaç) ekleri: -an, -ası, -mez, -ar, -dik, -ecek, -miş (“anası mezar dikecekmiş”).',
          'Zarf-fiil (bağ-fiil) ekleri: -ken, -alı, -asiye, -ip, -arak, -dıkça, -meden, -ince, -maksızın vb.',
          'Kalıcı isimler olumsuzluk eki (-ma/-me) alamaz; örneğin “dondurma” yiyecek adı olduğunda fiilimsi değildir.',
        ],
        formulas: [
          { label: 'İsim-Fiil', expression: '-ma / -me, -ış / -iş / -uş / -üş, -mak / -mek' },
          { label: 'Sıfat-Fiil', expression: '-an, -ası, -mez, -ar, -dik, -ecek, -miş' },
          { label: 'Zarf-Fiil', expression: '-ip, -arak, -inca, -dıkça, -ken, -meden, -alı' },
        ],
        example: {
          question:
            '“Koşarak gelen çocuk, parktaki kaydırağı görünce gülümsedi.” cümlesindeki fiilimsileri türleriyle bulunuz.',
          solution:
            '“koş-arak” (durum bildiren zarf-fiil), “gel-en” (ismin önüne gelmiş sıfat-fiil), “gör-ünce” (zaman bildiren zarf-fiil). “Kaydırak” ise kalıcı isimdir.',
          answer: '2 zarf-fiil, 1 sıfat-fiil',
        },
      },
      {
        id: 'tr-5',
        order: 5,
        title: 'Cümlenin Ögeleri ve Fiilde Çatı',
        durationMinutes: 60,
        summary:
          'Temel ögeler (yüklem, özne), yardımcı ögeler (nesne, yer tamlayıcısı, zarf tamlayıcısı) ve çatı özellikleri.',
        keyPoints: [
          'Ögeler bulunurken her zaman ilk önce yüklem, ardından özne (“kim/ne?”) bulunur.',
          'Söz öbekleri (tamlamalar, deyimler, birleşik fiiller) öge ayrımında kesinlikle bölünmez.',
          'Belirtili nesne “neyi/kimi?”, belirtisiz nesne özne bulunduktan sonra “ne?” sorusuna yanıt verir.',
          'İsim cümlelerinde fiilde çatı özelliği aranmaz.',
        ],
        example: {
          question:
            '“Öğrenciler kütüphanedeki kitapları özenle düzenledi.” cümlesinin öge dizilişini yazınız.',
          solution:
            'Yüklem: düzenledi. Özne: Öğrenciler (kim?). Belirtili Nesne: kütüphanedeki kitapları (neyi?). Zarf Tamlayıcısı: özenle (nasıl?).',
          answer: 'Özne / Belirtili Nesne / Zarf Tamlayıcısı / Yüklem',
        },
      },
      {
        id: 'tr-6',
        order: 6,
        title: 'Yazım Kuralları, Noktalama ve Sözel Mantık',
        durationMinutes: 50,
        summary:
          'Büyük harflerin kullanımı, de/ki/mi yazımı, noktalama işaretleri ve tablo kurarak sözel mantık çözümü.',
        keyPoints: [
          'Bağlaç olan “de/da” ve “ki” ayrı yazılır; ek olan “-de/-da” ve “-ki” bitişik yazılır.',
          'Soru eki “mı/mi/mu/mü” her zaman kendinden önceki sözcükten ayrı yazılır.',
          'Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar (19 Mayıs 1919 Pazartesi).',
          'Sözel mantık sorularında kesin verilen bilgileri tabloya ilk yerleştirmek çözüm süresini yarıya indirir.',
        ],
        example: {
          question:
            '“Evde ki kitapların hepsini dün okudum mu bilmiyorum.” cümlesindeki yazım yanlışını düzeltiniz.',
          solution:
            'Bulunma durumu ekinden sonra gelen “ki” sıfat yapan ektir ve bitişik yazılmalıdır: “Evdeki”.',
          answer: '“Evde ki” yerine “Evdeki” yazılmalıdır.',
        },
      },
      {
        id: 'tr-7',
        order: 7,
        title: 'Cümle Türleri',
        durationMinutes: 50,
        summary:
          'Yüklemin türüne (fiil–isim), yüklemin yerine (kurallı–devrik–eksiltili), anlamına (olumlu–olumsuz–soru–ünlem) ve yapısına (basit–birleşik–sıralı–bağlı) göre cümle çözümleme.',
        keyPoints: [
          'Fiilimsi (-mak/-mek, -an/-en vb.) yüklem olduğunda cümle isim cümlesi sayılır.',
          'Sesteş köklerde yüklemin cümledeki anlamına bakılır (ör. “gül-” çiçek mi eylem mi?).',
          'Biçimce olumsuz–anlamca olumlu (“yok değil”, “destek vermiyor değilim”) ve biçimce olumlu–anlamca olumsuz (“ne aradı ne sordu”) yapılara dikkat edilir.',
          'Tek yüklemli cümlede fiilimsi varsa birleşik, yoksa basit; birden çok yüklem virgül/noktalı virgülle ayrılıyorsa sıralı, bağlaçla bağlanıyorsa bağlı cümle olur.',
        ],
        example: {
          question:
            '“Okula giderken cüzdanını evde unuttuğunu fark etti.” cümlesini 4 eksende inceleyiniz.',
          solution:
            'Yüklem “fark etti” birleşik fiildir ve sondadır (kurallı). Anlam olumludur. “giderken” ve “unuttuğunu” fiilimsileri bulunduğundan yapısı birleşiktir.',
          answer: 'Fiil · Kurallı · Olumlu · Fiilimsi bulunan (Birleşik)',
        },
      },
      {
        id: 'tr-8',
        order: 8,
        title: 'Anlatım Bozuklukları',
        durationMinutes: 50,
        summary:
          'Anlama dayalı (gereksiz sözcük, çelişme, yanlış anlam/yer, deyim ve belirsizlik) ile yapıya dayalı (özne–yüklem, öge eksikliği, çatı, ek ve tamlama) anlatım bozuklukları.',
        keyPoints: [
          'Cümleden çıkarıldığında anlam değişmeyen sözcük gereksizdir (“gizli sır”, “geri iade etti”).',
          'Kesinlik ve olasılık bildiren ifadeler aynı cümlede çelişki yaratır (“galiba... kesinlikle”).',
          'Aynı cümlede etken ve edilgen fiil/fiilimsi birlikte kullanılamaz (çatı uyuşmazlığı).',
          'Sıralı ve bağlı cümlelerde her yükleme öge soruları ayrı ayrı sorularak eksik nesne veya tümleç bulunur.',
        ],
        example: {
          question:
            '“Bütün odalar temizlenip pencereleri hemen açtı.” cümlesindeki anlatım bozukluğunu gideriniz.',
          solution:
            'Fiilimsi edilgen (“temizlenip”) olduğu hâlde yüklem etken (“açtı”) kullanılmıştır. İkisi de edilgen yapılarak çatı uyuşmazlığı giderilir.',
          answer: '“Bütün odalar temizlenip pencereler hemen açıldı.”',
        },
      },
    ],
  },
  {
    slug: 'matematik',
    name: 'Matematik',
    shortName: 'Matematik',
    session: 'sayisal',
    sessionLabel: 'Sayısal Bölüm',
    questionCount: 20,
    coefficient: 4,
    description:
      'Çarpanlar ve katlar, üslü-kareköklü ifadeler, veri analizi, olasılık, cebirsel ifadeler, doğrusal denklemler ve geometri.',
    accentHex: '#0F2D59',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-900',
    image: '/src/assets/images/subject_matematik_1797709340615.jpg',
    units: [
      {
        id: 'mat-1',
        order: 1,
        title: 'Çarpanlar ve Katlar (EBOB - EKOK)',
        durationMinutes: 60,
        summary:
          'Pozitif tam sayı çarpanları, asal çarpanlara ayırma, aralarında asallık ve EBOB-EKOK problemleri.',
        keyPoints: [
          'Bütünden parçaya gidiliyorsa (kesme, bölme, paylaştırma) EBOB kullanılır.',
          'Parçadan bütüne gidiliyorsa (buluşma, nöbet, periyodik tekrar, kare oluşturma) EKOK kullanılır.',
          '1 sayısı asal değildir; en küçük ve tek çift asal sayı 2’dir.',
          'İki doğal sayının çarpımı, EBOB’ları ile EKOK’larının çarpımına eşittir.',
        ],
        formulas: [
          { label: 'Temel Özdeşlik', expression: 'EBOB(a, b) × EKOK(a, b) = a × b' },
          { label: 'Aralarında Asal', expression: 'EBOB(a, b) = 1 ise EKOK(a, b) = a × b' },
        ],
        example: {
          question:
            'Boyutları 24 m ve 36 m olan dikdörtgen bahçenin çevresine köşelere de gelmek şartıyla eşit aralıklarla en az kaç ağaç dikilir?',
          solution:
            'En az ağaç için aralık en büyük olmalı: EBOB(24, 36) = 12 m. Çevre = 2 × (24 + 36) = 120 m. Ağaç sayısı = 120 ÷ 12 = 10.',
          answer: '10 ağaç',
        },
      },
      {
        id: 'mat-2',
        order: 2,
        title: 'Üslü İfadeler ve Bilimsel Gösterim',
        durationMinutes: 55,
        summary:
          'Tam sayıların negatif ve pozitif kuvvetleri, üslü sayılarla dört işlem, 10’un kuvvetleri ve bilimsel gösterim.',
        keyPoints: [
          'Çarpma işleminde tabanlar eşitse üsler toplanır; bölme işleminde payın üssünden paydanın üssü çıkarılır.',
          'Negatif üs, sayının işaretini değiştirmez; çarpma işlemine göre tersini alır.',
          'Bilimsel gösterimde a × 10ⁿ ifadesi için 1 ≤ |a| < 10 şartı sağlanmalıdır.',
          'Parantez dışı çift kuvvet negatif tabanı pozitif yapar; parantezsiz ifadede sonuç negatiftir.',
        ],
        formulas: [
          { label: 'Çarpma & Bölme', expression: 'aᵐ · aⁿ = aᵐ⁺ⁿ   |   aᵐ ÷ aⁿ = aᵐ⁻ⁿ' },
          { label: 'Üssün Üssü', expression: '(aᵐ)ⁿ = aᵐ·ⁿ' },
          { label: 'Bilimsel Gösterim', expression: 'a × 10ⁿ  (1 ≤ |a| < 10, n ∈ ℤ)' },
        ],
        example: {
          question:
            '0,00045 sayısının bilimsel gösterimini yazınız.',
          solution:
            'Virgülü 4 basamak sağa kaydırarak 1 ile 10 arasında olan 4,5 sayısını elde ederiz. Sağa kaydırma negatif kuvvet getirir.',
          answer: '4,5 × 10⁻⁴',
        },
      },
      {
        id: 'mat-3',
        order: 3,
        title: 'Kareköklü İfadeler',
        durationMinutes: 65,
        summary:
          'Tam kare sayılar, yaklaşık değer bulma, a√b gösterimi, dört işlem ve irrasyonel sayılar.',
        keyPoints: [
          'Karekök içinde toplama ve çıkarma ayrı ayrı yapılamaz; önce tam kare çarpan kök dışına çıkarılır.',
          'Toplama-çıkarma yalnızca kök içi aynı olan ifadelerin katsayıları arasında yapılır.',
          'Bir kareköklü sayıyı doğal sayı yapan çarpan, o sayının en sade kök içi ifadesini içeren sayıdır.',
          'π sayısı ve kök dışına tam çıkamayan √2, √3 gibi sayılar irrasyoneldir.',
        ],
        formulas: [
          { label: 'Kök Dışına Çıkarma', expression: '√(a² · b) = a√b   (a ≥ 0)' },
          { label: 'Çarpma', expression: 'a√x · b√y = (a·b)√(x·y)' },
        ],
        example: {
          question:
            '√72 + √18 işleminin en sade sonucunu bulunuz.',
          solution:
            '√72 = √(36 × 2) = 6√2 ve √18 = √(9 × 2) = 3√2. Katsayılar toplanır: 6√2 + 3√2 = 9√2.',
          answer: '9√2',
        },
      },
      {
        id: 'mat-4',
        order: 4,
        title: 'Veri Analizi ve Basit Olayların Olasılığı',
        durationMinutes: 50,
        summary:
          'Çizgi, sütun ve daire grafikleri arasında dönüşüm yapma; olasılık hesabı ve eş olasılıklı olaylar.',
        keyPoints: [
          'Daire grafiğinde tüm verilerin toplamı daima 360° merkez açıya karşılık gelir.',
          'Bir olayın olma olasılığı 0 (imkânsız) ile 1 (kesin) arasında değer alır.',
          'Bir olayın olma ve olmama olasılıklarının toplamı 1’dir.',
        ],
        formulas: [
          { label: 'Olasılık', expression: 'P(A) = İstenilen Olasi Durum / Tüm Olasi Durumlar' },
          { label: 'Daire Grafiği', expression: 'Merkez Açı = (Parça / Bütün) × 360°' },
        ],
        example: {
          question:
            'İçinde 5 kırmızı, 3 mavi ve 4 yeşil top bulunan bir torbadan rastgele çekilen bir topun mavi olma olasılığı nedir?',
          solution:
            'Toplam top sayısı = 5 + 3 + 4 = 12. Mavi top sayısı = 3. Olasılık = 3 / 12 = 1 / 4.',
          answer: '1/4',
        },
      },
      {
        id: 'mat-5',
        order: 5,
        title: 'Cebirsel İfadeler ve Özdeşlikler',
        durationMinutes: 60,
        summary:
          'Çarpma işlemleri, tam kare özdeşlikleri, iki kare farkı ve çarpanlara ayırma yöntemleri.',
        keyPoints: [
          'İki terimin toplamının ve farkının karesi her zaman üç terimli sonuç verir.',
          'İki kare farkı özdeşliği geometrik alan sorularında en hızlı çözüm aracıdır.',
          'Ortak çarpan parantezine alma işlemi daima ilk kontrol edilmesi gereken adımdır.',
        ],
        formulas: [
          { label: 'Tam Kare (Toplam)', expression: '(a + b)² = a² + 2ab + b²' },
          { label: 'Tam Kare (Fark)', expression: '(a − b)² = a² − 2ab + b²' },
          { label: 'İki Kare Farkı', expression: 'a² − b² = (a − b)(a + b)' },
        ],
        example: {
          question:
            '103² − 97² işleminin sonucunu özdeşlik kullanarak hesaplayınız.',
          solution:
            'İki kare farkı: (103 − 97)(103 + 97) = 6 × 200 = 1200.',
          answer: '1200',
        },
      },
      {
        id: 'mat-6',
        order: 6,
        title: 'Doğrusal Denklemler ve Eğim',
        durationMinutes: 55,
        summary:
          'Birinci dereceden bir bilinmeyenli denklemler, koordinat sistemi, doğrusal ilişki ve eğim hesabı.',
        keyPoints: [
          'Doğrusal ilişkide y = ax + b formülünde a sayısı değişim oranını (eğimi) belirler.',
          'Eğim = Dikey Uzunluk / Yatay Uzunluk; rampa ve merdiven sorularında yön işareti pozitif kabul edilir.',
          'x eksenine paralel doğruların eğimi 0, y eksenine paralel doğruların eğimi tanımsızdır.',
        ],
        formulas: [
          { label: 'Doğru Denklemi', expression: 'y = mx + n   (m: eğim)' },
          { label: 'Eğim', expression: 'm = Dikey Değişim / Yatay Değişim' },
        ],
        example: {
          question:
            '3x − 2y + 8 = 0 doğrusunun eğimi kaçtır?',
          solution:
            'y yalnız bırakılır: 2y = 3x + 8 → y = (3/2)x + 4. x’in katsayısı eğimdir.',
          answer: '3/2',
        },
      },
      {
        id: 'mat-7',
        order: 7,
        title: 'Üçgenler, Eşlik ve Benzerlik',
        durationMinutes: 65,
        summary:
          'Yardımcı elemanlar, üçgen eşitsizliği, açı–kenar bağıntıları, tek üçgen çizimi, Pisagor bağıntısı, eşlik ve benzerlik.',
        keyPoints: [
          'Bir üçgende herhangi bir kenarın uzunluğu, diğer iki kenarın farkından büyük ve toplamından küçüktür: |b − c| < a < b + c.',
          'Dik üçgende dik kenarların kareleri toplamı hipotenüsün karesine eşittir: a² + b² = c².',
          'Benzerlik oranı k olan üçgenlerde çevre oranı k, alan oranı k² olur; k = 1 ise üçgenler eştir (≅).',
        ],
        formulas: [
          { label: 'Üçgen Eşitsizliği', expression: '|b − c| < a < b + c' },
          { label: 'Pisagor Bağıntısı', expression: 'a² + b² = c²' },
          { label: 'Benzerlik & Alan Oranı', expression: 'Çevre₁/Çevre₂ = k   ·   Alan₁/Alan₂ = k²' },
        ],
        example: {
          question:
            'Benzerlik oranı 2/3 olan iki üçgenden küçüğünün alanı 24 cm² ise büyüğünün alanı kaç cm²’dir?',
          solution:
            'Alan oranı k² = (2/3)² = 4/9’dur. 24 / A = 4/9 ⇒ A = (24 × 9) / 4 = 54 cm².',
          answer: '54 cm²',
        },
      },
      {
        id: 'mat-8',
        order: 8,
        title: 'Dönüşüm Geometrisi ve Geometrik Cisimler',
        durationMinutes: 65,
        summary:
          'Öteleme ve yansıma dönüşümleri, dik prizmalar, dik dairesel silindir, dik piramit ve dik dairesel koni.',
        keyPoints: [
          'Öteleme ve yansıma şeklin boyutunu, açılarını ve alanını korur; yansımada şeklin yönü değişir.',
          'n-gen dik prizmada 2n köşe, 3n ayrıt ve n + 2 yüz; n-gen dik piramitte n + 1 köşe, 2n ayrıt ve n + 1 yüz bulunur.',
          'Silindirde V = πr²h; aynı taban ve yükseklikteki koni ile piramitte hacim bunun üçte biridir.',
        ],
        formulas: [
          { label: 'Öteleme / Yansıma', expression: '(x+a, y+b)   ·   x: (x,−y)   ·   y: (−x,y)' },
          { label: 'Silindir Yüzey & Hacim', expression: 'YA = 2πr² + 2πrh   ·   V = πr²h' },
          { label: 'Koni Açınım & Hacim', expression: 'α/360° = r/l   ·   V = πr²h / 3' },
        ],
        example: {
          question:
            'Taban yarıçapı 6 cm ve yüksekliği 8 cm olan dik dairesel koninin yan yüz açınımındaki merkez açı kaç derecedir?',
          solution:
            'Ana doğru l = √(6² + 8²) = 10 cm bulunur. α/360° = r/l = 6/10 ⇒ α = 216°.',
          answer: '216°',
        },
      },
    ],
  },
  {
    slug: 'fen-bilimleri',
    name: 'Fen Bilimleri',
    shortName: 'Fen Bilimleri',
    session: 'sayisal',
    sessionLabel: 'Sayısal Bölüm',
    questionCount: 20,
    coefficient: 4,
    description:
      'Mevsimler ve iklim, DNA ve genetik kod, basınç, madde ve endüstri, basit makineler ve enerji dönüşümleri.',
    accentHex: '#047857',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    image: '/src/assets/images/subject_fen_1797709342207.jpg',
    units: [
      {
        id: 'fen-1',
        order: 1,
        title: 'Mevsimler ve İklim',
        durationMinutes: 45,
        summary:
          'Dünya’nın eksen eğikliği (23°27’), mevsim başlangıç tarihleri, gece-gündüz süreleri ve iklim-hava olayı farkı.',
        keyPoints: [
          'Mevsimlerin oluşumunun temel nedeni Dünya’nın 23°27’ eksen eğikliği ve Güneş etrafındaki dolanımıdır.',
          '21 Haziran’da Kuzey Yarım Küre’de yaz başlar ve en uzun gündüz yaşanır.',
          '21 Mart ve 23 Eylül ekinoks tarihlerinde tüm dünyada gece-gündüz süreleri eşittir (12 saat).',
          'İklim uzun yıllar (30-40 yıl) ortalamasıdır ve kesindir; hava olayları kısa sürelidir ve tahmindir.',
        ],
        example: {
          question:
            '21 Aralık tarihinde Güneş ışınları öğle vakti hangi dönenceye dik açı ile düşer?',
          solution:
            '21 Aralık’ta Güney Yarım Küre’de yaz mevsimi başlar; ışınlar Oğlak Dönencesi’ne dik gelir.',
          answer: 'Oğlak Dönencesi',
        },
      },
      {
        id: 'fen-2',
        order: 2,
        title: 'DNA ve Genetik Kod',
        durationMinutes: 60,
        summary:
          'Nükleotid yapısı, DNA eşlenmesi, kalıtım çaprazlamaları, mutasyon, modifikasyon, adaptasyon ve biyoteknoloji.',
        keyPoints: [
          'Büyükten küçüğe sıralama: Kromozom > DNA > Gen > Nükleotid (KeDiGeNi).',
          'DNA’da her zaman Adenin (A) = Timin (T) ve Guanin (G) = Sitozin (C) eşleşmesi vardır.',
          'Mutasyon gen yapısını değiştirir (kalıtsal olabilir); modifikasyon sadece gen işleyişini değiştirir (kalıtsal değildir).',
          'Adaptasyon canlıların ortama uyum sağlayarak yaşama ve üreme şansını artıran kalıtsal özellikleridir.',
        ],
        formulas: [
          { label: 'Nükleotid Eşitliği', expression: 'Toplam Nükleotid = Şeker = Fosfat = A + T + G + C' },
        ],
        example: {
          question:
            'Melez (Aa) iki bezelyenin çaprazlanmasından saf çekinik (aa) birey oluşma olasılığı yüzde kaçtır?',
          solution:
            'Aa × Aa çaprazlamasında oluşabilecek genotipler: AA, Aa, Aa, aa. Çekinik (aa) olasılığı 1/4 = %25’tir.',
          answer: '%25',
        },
      },
      {
        id: 'fen-3',
        order: 3,
        title: 'Basınç (Katı, Sıvı ve Gaz)',
        durationMinutes: 55,
        summary:
          'Katı basıncının ağırlık ve yüzey alanı ile ilişkisi, sıvı basıncı, Pascal prensibi ve açık hava basıncı.',
        keyPoints: [
          'Katı basıncı ağırlık ile doğru, temas yüzey alanı ile ters orantılıdır (P = G / S).',
          'Sıvı basıncı yalnızca derinlik (h) ve sıvının yoğunluğuna (d) bağlıdır; kabın şekline bağlı değildir.',
          'Pascal Prensibi: Kapalı kaplardaki sıvılar üzerlerine uygulanan basıncı her yöne aynen iletir.',
          'Deniz seviyesinden yükseklere çıkıldıkça açık hava basıncı azalır.',
        ],
        formulas: [
          { label: 'Katı Basıncı', expression: 'P = G / S  (Newton / m² = Pascal)' },
          { label: 'Sıvı Basıncı', expression: 'P = h · d · g' },
        ],
        example: {
          question:
            'Ağırlığı 60 N olan bir kutu 0,2 m² yüzeyi üzerinde durmaktadır. Zemine uyguladığı basınç kaç Pascal’dır?',
          solution:
            'P = G / S = 60 / 0,2 = 300 Pa.',
          answer: '300 Pa',
        },
      },
      {
        id: 'fen-4',
        order: 4,
        title: 'Madde ve Endüstri',
        durationMinutes: 60,
        summary:
          'Periyodik sistem, fiziksel ve kimyasal değişimler, kimyasal tepkimeler, asitler ve bazlar.',
        keyPoints: [
          'Periyodik sistemde elementler artan atom numaralarına (proton sayılarına) göre sıralanır.',
          'Aynı gruptaki elementler genellikle benzer kimyasal özellik gösterir (1A grubundaki hidrojen istisnadır).',
          'Kimyasal tepkimelerde toplam kütle, atom sayısı ve atom cinsi her zaman korunur.',
          'pH < 7 asit (mavi turnusolu kırmızıya çevirir), pH > 7 baz (kırmızı turnusolu maviye çevirir).',
        ],
        example: {
          question:
            'pH değeri 3 olan bir sıvıya kırmızı turnusol kâğıdı batırılırsa nasıl bir renk değişimi olur?',
          solution:
            'pH 3 asidik bir çözeltidir. Asitler kırmızı turnusol kâğıdının rengini değiştirmez.',
          answer: 'Kırmızı kalır (değişim olmaz)',
        },
      },
      {
        id: 'fen-5',
        order: 5,
        title: 'Basit Makineler',
        durationMinutes: 50,
        summary:
          'Makaralar, kaldıraçlar, eğik düzlem, çıkrık ve dişli çarklarda kuvvet kazancı ve iş kolaylığı.',
        keyPoints: [
          'Hiçbir basit makine işten veya enerjiden kazanç sağlamaz; sadece iş kolaylığı sağlar.',
          'Kuvvetten kazanç varsa aynı oranda yoldan kayıp vardır.',
          'Eğik düzlemde rampa boyu arttıkça kuvvet kazancı artar; uygulanan kuvvet azalır.',
          'Sabit makara kuvvetin yönünü değiştirir; hareketli makara 2 kat kuvvet kazancı sağlar.',
        ],
        formulas: [
          { label: 'Kaldıraç Dengesi', expression: 'Kuvvet × Kuvvet Kolu = Yük × Yük Kolu' },
          { label: 'Kuvvet Kazancı', expression: 'KK = Yük (P) / Kuvvet (F)' },
        ],
        example: {
          question:
            'Bir kaldıraçta yük kolu 20 cm, kuvvet kolu 80 cm ise 200 N ağırlığındaki yükü dengelemek için en az kaç N kuvvet gerekir?',
          solution:
            'F × 80 = 200 × 20 → F = 4000 / 80 = 50 N.',
          answer: '50 N',
        },
      },
      {
        id: 'fen-6',
        order: 6,
        title: 'Enerji Dönüşümleri ve Çevre Bilimi',
        durationMinutes: 55,
        summary:
          'Besin zinciri ve enerji akışı, madde döngüleri (su, oksijen, karbon, azot), çevre sorunları ve sürdürülebilir kalkınma.',
        keyPoints: [
          'Her besin zinciri güneş enerjisini kimyasal enerjiye çeviren bir üretici canlıyla başlar.',
          'Ekoloji piramidinde yukarı çıkıldıkça aktarılan enerji (%10 kuralı), biyokütle ve genellikle birey sayısı azalır.',
          'Su, oksijen, karbon ve azot döngüleri doğadaki madde dengesini korur; azot bağlanmasında yıldırım ve baklagil bakterileri görevlidir.',
          'Sera etkisi, ozon tabakasının incelmesi ve asit yağmurlarını azaltmak için yenilenebilir enerji ve geri dönüşüm kritik önem taşır.',
        ],
        formulas: [
          { label: 'Enerji Aktarım Oranı', expression: 'Üst Basamak Enerjisi = Alt Basamak × 0,10 (%10)' },
        ],
        example: {
          question:
            'Üreticide 10.000 J enerji bulunan bir besin zincirinde 2. tüketiciye (3. basamak) kaç J enerji aktarılır?',
          solution:
            'Üretici: 10.000 J → 1. tüketici: 1.000 J → 2. tüketici: 100 J.',
          answer: '100 J',
        },
      },
      {
        id: 'fen-7',
        order: 7,
        title: 'Elektrik Yükleri ve Elektrik Enerjisi',
        durationMinutes: 55,
        summary:
          'Elektrik yükleri ve elektriklenme; yüklü cisimler, elektroskop ve topraklama; elektrik enerjisinin dönüşümü, güç santralleri ve sigorta güvenliği.',
        keyPoints: [
          'Aynı cins yükler birbirini iter; zıt cins yükler ile yüklü–nötr cisimler birbirini çeker.',
          'Elektriklenmede yalnızca negatif yükler (elektronlar) hareket eder; protonlar çekirdekte sabittir.',
          'Elektroskop cismin yüklü olup olmadığını gösterir; topraklama fazla yükün toprağa akışını sağlar.',
          'Elektrik motoru elektriği harekete, jeneratör hareketi elektriğe çevirir; sigorta aşırı akımda devreyi keser.',
        ],
        formulas: [
          { label: 'Özdeş Küre Paylaşımı', expression: 'q_son = (q₁ + q₂) ÷ 2' },
          { label: 'Enerji Tüketimi', expression: 'E (kWh) = [Güç (W) × Süre (sa)] ÷ 1000' },
        ],
        example: {
          question:
            '+8q ve −2q yüklü özdeş iki iletken küre birbirine dokundurulup ayrılırsa her birinin son yükü kaç olur?',
          solution:
            'Toplam yük +8q + (−2q) = +6q. Özdeş küreler eşit paylaştığında +6q ÷ 2 = +3q.',
          answer: '+3q ve +3q',
        },
      },
    ],
  },
  {
    slug: 'inkilap-tarihi',
    name: 'T.C. İnkılap Tarihi ve Atatürkçülük',
    shortName: 'İnkılap Tarihi',
    session: 'sozel',
    sessionLabel: 'Sözel Bölüm',
    questionCount: 10,
    coefficient: 1,
    description:
      'Bir Kahraman Doğuyor, Millî Uyanış, Kurtuluş Savaşı cepheleri, Atatürk ilkeleri ve Cumhuriyet dönemi dış politika.',
    accentHex: '#C2410C',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-800',
    image: '/src/assets/images/subject_inkilap_1797709345149.jpg',
    units: [
      {
        id: 'ink-1',
        order: 1,
        title: 'Bir Kahraman Doğuyor',
        durationMinutes: 35,
        summary:
          'Uyanan Avrupa ve sarsılan Osmanlı, Mustafa Kemal’in eğitim hayatı, askerlik dönemi ve fikir dünyasını etkileyen şehirler.',
        keyPoints: [
          'Fransız İhtilali’nin yaydığı milliyetçilik akımı çok uluslu Osmanlı Devleti’ni olumsuz etkiledi.',
          'Mustafa Kemal’in öğrenim gördüğü şehirler: Selanik, Manastır, İstanbul.',
          'İlk görev yeri Şam (5. Ordu) olup burada Vatan ve Hürriyet Cemiyeti’ni kurmuştur.',
          'Trablusgarp Savaşı’nda emperyalizme karşı ilk askerî mücadelesini vermiştir.',
        ],
        example: {
          question:
            'Mustafa Kemal’in tarih sahnesine ilk kez çıktığı ve meşrutiyeti koruduğu olay hangisidir?',
          solution:
            'Hareket Ordusu Kurmay Başkanı olarak bastırılmasında görev aldığı olay 31 Mart Vakası’dır (1909).',
          answer: '31 Mart Vakası',
        },
      },
      {
        id: 'ink-2',
        order: 2,
        title: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
        durationMinutes: 45,
        summary:
          'I. Dünya Savaşı, Mondros Ateşkes Antlaşması, cemiyetler, genelgeler, kongreler ve TBMM’nin açılışı.',
        keyPoints: [
          'Amasya Genelgesi’nde Millî Mücadele’nin amacı, gerekçesi ve yöntemi ilk kez belirlenmiştir.',
          'Erzurum Kongresi’nde “Millî sınırlar içinde vatan bir bütündür, parçalanamaz” kararı alınmıştır.',
          'Sivas Kongresi ile tüm millî cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti çatısı altında birleştirildi.',
          'TBMM 23 Nisan 1920’de açılmış ve güçler birliği ilkesini benimsemiştir.',
        ],
        example: {
          question:
            'Manda ve himayenin kesin olarak reddedildiği kongre hangisidir?',
          solution:
            'Manda ve himaye ilk kez Erzurum Kongresi’nde, kesin olarak ise Sivas Kongresi’nde reddedilmiştir.',
          answer: 'Sivas Kongresi',
        },
      },
      {
        id: 'ink-3',
        order: 3,
        title: 'Millî Bir Destan: Ya İstiklal Ya Ölüm',
        durationMinutes: 45,
        summary:
          'Doğu, Güney ve Batı cepheleri, Sakarya Meydan Muharebesi, Büyük Taarruz ve Lozan Barış Antlaşması.',
        keyPoints: [
          'Gümrü Antlaşması, TBMM’nin uluslararası alandaki ilk askerî ve siyasi başarısıdır (Doğu Cephesi).',
          'I. İnönü Zaferi sonrası Teşkilat-ı Esasiye, İstiklal Marşı, Londra Konferansı ve Moskova Antlaşması yaşandı.',
          'Sakarya Zaferi ile Türk ordusu savunmadan taarruza geçiş eşiğine ulaştı ve Mustafa Kemal’e Gazilik unvanı verildi.',
          'Lozan Barış Antlaşması (24 Temmuz 1923) ile yeni Türk devletinin tam bağımsızlığı dünyaya kabul ettirildi.',
        ],
        example: {
          question:
            'Eğitim-öğretim faaliyetlerinin savaş ortamında sürdüğünü gösteren Maarif Kongresi hangi savaş sırasında toplanmıştır?',
          solution:
            'Mustafa Kemal, Kütahya-Eskişehir Savaşları sürerken Ankara’da Maarif Kongresi’ni toplamıştır.',
          answer: 'Kütahya-Eskişehir Savaşları',
        },
      },
      {
        id: 'ink-4',
        order: 4,
        title: 'Atatürkçülük ve Çağdaşlaşan Türkiye',
        durationMinutes: 45,
        summary:
          'Altı Atatürk ilkesi (Cumhuriyetçilik, Milliyetçilik, Halkçılık, Devletçilik, Laiklik, İnkılapçılık) ve temel inkılaplar.',
        keyPoints: [
          'Cumhuriyetçilik millî egemenlik ve seçme-seçilme hakkı ile doğrudan ilgilidir.',
          'Halkçılık eşitlik, ayrıcalıksız toplum ve sosyal devlet anlayışını esas alır.',
          'Laiklik akılcılık, bilimsellik ve din-vicdan özgürlüğünü güvence altına alır.',
          'Tevhid-i Tedrisat Kanunu (1924) ile eğitim-öğretim birleştirilmiştir.',
        ],
        example: {
          question:
            'Soyadı Kanunu’nun kabulü öncelikle hangi iki Atatürk ilkesiyle doğrudan ilişkilidir?',
          solution:
            'Ayrıcalık belirten unvanların kaldırılması Halkçılık, Türkçe soyadı alınması Milliyetçilik ilkesidir.',
          answer: 'Halkçılık ve Milliyetçilik',
        },
      },
      {
        id: 'ink-5',
        order: 5,
        title: 'Demokratikleşme Çabaları',
        durationMinutes: 45,
        summary:
          'Çok partili hayata geçiş denemeleri (CHF, TCF, SCF), Şeyh Said İsyanı, İzmir Suikast Girişimi, Menemen Olayı ve kadınlara siyasi hakların verilmesi.',
        keyPoints: [
          'Cumhuriyet Halk Fırkası (1923) ilk siyasi partidir ve ekonomide devletçiliği savunmuştur.',
          'Terakkiperver Cumhuriyet Fırkası (1924) ilk muhalefet partisidir; Şeyh Said İsyanı sonrası Takrir-i Sükûn Kanunu kapsamında kapatılmıştır.',
          'Serbest Cumhuriyet Fırkası (1930) Fethi Okyar tarafından kurulmuş, rejim karşıtlarının sızması üzerine kurucusunca feshedilmiştir.',
          'Kadınlara siyasi haklar 1930’da belediye, 1933’te muhtarlık, 1934’te milletvekili seçme–seçilme hakkı olarak tanınmıştır.',
        ],
        example: {
          question:
            'Terakkiperver Cumhuriyet Fırkası ile Serbest Cumhuriyet Fırkası’nın ortak ekonomik anlayışı nedir?',
          solution:
            'Her iki muhalefet partisi de CHF’nin devletçilik ilkesine karşılık serbest piyasa ekonomisini (liberalizm) benimsemiştir.',
          answer: 'Liberalizm (Serbest piyasa ekonomisi)',
        },
      },
      {
        id: 'ink-6',
        order: 6,
        title: 'Atatürk Dönemi Türk Dış Politikası',
        durationMinutes: 45,
        summary:
          '“Yurtta sulh, cihanda sulh” ilkesi doğrultusunda Lozan sonrası sorunlar (Yabancı Okullar, Musul, Dış Borçlar, Mübadele), Milletler Cemiyeti, Balkan Antantı, Montrö, Sadabat Paktı ve Hatay.',
        keyPoints: [
          'Yabancı Okullar sorunu iç mesele sayılarak dış müdahale reddedildi (tam bağımsızlık).',
          '1934 Balkan Antantı ile batı, 1937 Sadabat Paktı ile doğu sınırları güvence altına alındı.',
          '1936 Montrö Boğazlar Sözleşmesi ile Uluslararası Boğazlar Komisyonu kaldırıldı ve tam egemenlik sağlandı.',
          'Hatay 1938’de bağımsız devlet oldu; 30 Haziran 1939’da (Atatürk’ün vefatından sonra) anavatana katıldı.',
        ],
        example: {
          question:
            'Uluslararası Boğazlar Komisyonu hangi sözleşmeyle kaldırılmıştır?',
          solution:
            'Lozan’da kurulan komisyon, 20 Temmuz 1936’da imzalanan Montrö Boğazlar Sözleşmesi ile kaldırılmış ve Boğazların egemenliği Türkiye’ye geçmiştir.',
          answer: 'Montrö Boğazlar Sözleşmesi (1936)',
        },
      },
      {
        id: 'ink-7',
        order: 7,
        title: 'Atatürk’ün Ölümü ve Sonrası',
        durationMinutes: 45,
        summary:
          '10 Kasım 1938’den Anıtkabir’e, Atatürk’ün eserleri (Nutuk, Geometri), II. Dünya Savaşı’nda Türkiye’nin denge politikası ve 1945–1950 çok partili hayata geçiş süreci.',
        keyPoints: [
          'Atatürk’ün naaşı 1938’de Etnografya Müzesi’ne konuldu, 10 Kasım 1953’te Anıtkabir’e nakledildi.',
          'II. Dünya Savaşı’nda (1939–1945) Türkiye aktif tarafsızlık/denge politikası izleyerek savaş dışı kaldı.',
          '23 Şubat 1945’te Almanya ve Japonya’ya sembolik savaş ilan edilerek Birleşmiş Milletler kurucu üyeliğine gidildi.',
          '1945’te Millî Kalkınma Partisi, 1946’da Demokrat Parti kuruldu; 1950 seçimleriyle iktidar barışçıl biçimde el değiştirdi.',
        ],
        example: {
          question:
            'Türkiye, II. Dünya Savaşı’nın sonunda Birleşmiş Milletler’in kurucu üyeleri arasında yer almak için hangi adımı attı?',
          solution:
            'Yalta Konferansı kararları gereği 23 Şubat 1945’te Almanya ve Japonya’ya sembolik olarak savaş ilan ederek San Francisco Konferansı’na katıldı.',
          answer: '23 Şubat 1945’te Almanya ve Japonya’ya savaş ilanı',
        },
      },
    ],
  },
  {
    slug: 'din-kulturu',
    name: 'Din Kültürü ve Ahlak Bilgisi',
    shortName: 'Din Kültürü',
    session: 'sozel',
    sessionLabel: 'Sözel Bölüm',
    questionCount: 10,
    coefficient: 1,
    description:
      'Kader ve kaza inancı, zekât ve sadaka ibadeti, dinin temel gayesi, Hz. Muhammed’in örnekliği ve Kur’an’ın özellikleri.',
    accentHex: '#A16207',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-800',
    image: '/src/assets/images/subject_din_cover_1797843992659.jpg',
    units: [
      {
        id: 'din-1',
        order: 1,
        title: 'Kader ve Kaza İnancı',
        durationMinutes: 30,
        summary:
          'Evrensel yasalar (fiziksel, biyolojik, toplumsal), külli-cüzi irade, emek-rızık ve tevekkül kavramları.',
        keyPoints: [
          'Fiziksel yasalar madde ve enerji ile ilgilidir (yer çekimi, suyun kaldırma kuvveti).',
          'Biyolojik yasalar canlıların yapısı, üremesi ve gelişimi ile ilgilidir.',
          'Toplumsal yasalar insanlar arası ilişkiler, adalet, göç ve yardımlaşma kurallarıdır.',
          'Tevekkül, insanın elinden gelen tüm tedbiri aldıktan sonra sonucunu Allah’a bırakmasıdır.',
        ],
        example: {
          question:
            'Bir çiftçinin tarlasını zamanında sürüp tohum ektikten sonra bol ürün için dua etmesi hangi kavramı örneklendirir?',
          solution:
            'Önce tedbir ve çaba, ardından Allah’a güvenme tevekkül anlayışının doğrudan karşılığıdır.',
          answer: 'Tevekkül',
        },
      },
      {
        id: 'din-2',
        order: 2,
        title: 'Zekât ve Sadaka',
        durationMinutes: 30,
        summary:
          'Zekâtın farz olma şartları, nisap miktarı, verileceği yerler, fıtır sadakası ve sadaka-i cariye.',
        keyPoints: [
          'Zekât, nisap miktarına (80,18 gr altın veya eşdeğeri) sahip ve akıllı-ergin Müslümanlara farzdır.',
          'Altın, nakit para ve ticaret mallarının zekât oranı 1/40 (%2,5) şeklindedir.',
          'Sadaka-i cariye, kişinin ölümünden sonra da sevabı devam eden kalıcı hayır işleridir (okul, çeşme, ağaç dikmek).',
          'Zekât anne, baba, dede, nine, çocuk, torun ve eşe verilmez.',
        ],
        example: {
          question:
            'Zekât vermesi gereken bir kişinin 400.000 TL birikimi için vermesi gereken zekât tutarı kaç TL’dir?',
          solution:
            'Para için zekât oranı 1/40’tır: 400.000 ÷ 40 = 10.000 TL.',
          answer: '10.000 TL',
        },
      },
      {
        id: 'din-3',
        order: 3,
        title: 'Din ve Hayat',
        durationMinutes: 30,
        summary:
          'İslam’ın korunmasını esas aldığı beş temel değer (Zarurat-ı Hamse): can, nesil, akıl, mal ve din.',
        keyPoints: [
          'Canın korunması: İş güvenliği, sağlıklı yaşam ve yaşama hakkının güvence altına alınması.',
          'Aklın korunması: Eğitim hakkı ve zararlı alışkanlıklardan uzak durulması.',
          'Malın korunması: Hırsızlık, faiz ve haksız kazancın yasaklanması; helal emeğin teşviki.',
          'Din ve neslin korunması: İnanç özgürlüğü ve aile kurumunun güçlendirilmesi.',
        ],
        example: {
          question:
            'İslam’ın zararlı alışkanlıkları yasaklaması beş temel değerden öncelikle hangisinin korunmasına yöneliktir?',
          solution:
            'Sağlıklı düşünme yetisine zarar veren maddelerin yasaklanması aklın korunması ilkesidir.',
          answer: 'Aklın korunması',
        },
      },
      {
        id: 'din-4',
        order: 4,
        title: 'Hz. Muhammed’in Örnekliği',
        durationMinutes: 30,
        summary:
          'Doğruluk ve güvenilirlik (Muhammedü’l-Emin), merhamet, istişareye önem verme, adalet ve hakkaniyet.',
        keyPoints: [
          'İstişare, önemli kararlar öncesinde konunun uzmanlarına danışarak ortak akıl oluşturmaktır.',
          'Hz. Muhammed, gençlik yıllarında haksızlığı önlemek amacıyla Hilfü’l-Fudûl cemiyetine katılmıştır.',
          'Bedir ve Hendek savaşlarında arkadaşlarının görüşlerine başvurması istişareye verdiği önemi gösterir.',
        ],
        example: {
          question:
            'Hz. Muhammed’in Hendek Savaşı öncesinde şehrin savunması için Selman-ı Farisi’nin hendek kazma önerisini kabul etmesi hangi özelliğini gösterir?',
          solution:
            'Başkalarının fikirlerini dinleyip karar sürecine katması istişareye verdiği önemi yansıtır.',
          answer: 'İstişareye önem vermesi',
        },
      },
      {
        id: 'din-5',
        order: 5,
        title: 'Kur’an-ı Kerim ve Özellikleri',
        durationMinutes: 30,
        summary:
          'İslam’ın temel kaynakları, Kur’an-ı Kerim’in ana konuları, temel özellikleri, isimleri ve Hz. Nuh (a.s.) kıssası.',
        keyPoints: [
          'İslam’ın ana kaynağı Kur’an-ı Kerim, onun açıklayıcısı ve ikinci kaynağı Hz. Muhammed’in (s.a.v.) Sünnetidir.',
          'Kur’an-ı Kerim’in ana konuları inanç, ibadet, ahlak, sosyal hayat (muamelat) ve kıssalardır.',
          'Kur’an 114 sure ve 30 cüzden oluşur; 610–632 yılları arasında yaklaşık 23 yılda indirilmiştir.',
        ],
        example: {
          question:
            'Kur’an-ı Kerim’in doğru ile yanlışı, iyi ile kötüyü birbirinden ayıran ölçüt anlamına gelen ismi nedir?',
          solution:
            'Hak ile batılı, doğru ile yanlışı ayırt edici anlamını taşıyan isim El-Furkan’dır.',
          answer: 'El-Furkan',
        },
      },
    ],
  },
  {
    slug: 'ingilizce',
    name: 'İngilizce',
    shortName: 'İngilizce',
    session: 'sozel',
    sessionLabel: 'Sözel Bölüm',
    questionCount: 10,
    coefficient: 1,
    description:
      'Okuduğunu anlama, diyalog tamamlama, günlük yaşam kalıpları, davet/kabul/reddetme ifadeleri ve temel kelime bilgisi.',
    accentHex: '#6D28D9',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    image: '/src/assets/images/subject_ingilizce_1797843561904.jpg',
    units: [
      {
        id: 'eng-1',
        order: 1,
        title: 'Unit 1 — Friendship',
        durationMinutes: 30,
        summary:
          'Arkadaşlık özellikleri, davet etme (making invitations), kabul etme (accepting) ve mazeret bildirerek reddetme (refusing).',
        keyPoints: [
          'Davet kalıpları: “Would you like to...?”, “Shall we...?”, “How about / What about + V-ing?”.',
          'Kabul ifadeleri: “Sure, that sounds awesome!”, “I’d love to.”, “Count me in!”.',
          'Red ifadeleri: “I’m sorry, I can’t.”, “I’d love to, but I’m busy.”, “Maybe another time.”',
          'Anahtar kelimeler: honest, reliable, supportive, stubborn, jealous, back up.',
        ],
        example: {
          question:
            'A: “Would you like to join our slumber party tonight?” B: “_______ I must study for the math exam.” boşluğa en uygun ifade hangisidir?',
          solution:
            'İkinci cümlede bir mazeret verildiği için davet kibar bir biçimde reddedilmelidir.',
          answer: 'I’d love to, but I can’t.',
        },
      },
      {
        id: 'eng-2',
        order: 2,
        title: 'Unit 2 — Teen Life',
        durationMinutes: 30,
        summary:
          'Gençlerin günlük rutinleri, tercih bildirme (prefer), müzik/spor beğenileri ve sıklık zarfları.',
        keyPoints: [
          'Tercih kalıbı: “prefer + noun/V-ing + to + noun/V-ing”.',
          'Beğeni/beğenmeme: fond of, keen on, crazy about, can’t stand, unbearable.',
          'Sıklık zarfları: always, usually, often, sometimes, rarely, never.',
        ],
        example: {
          question:
            '“I prefer listening to jazz music _______ listening to heavy metal.” cümlesindeki boşluğa ne gelmelidir?',
          solution:
            '“prefer” yapısında iki seçeneği karşılaştırırken “to” edatı kullanılır.',
          answer: 'to',
        },
      },
      {
        id: 'eng-3',
        order: 3,
        title: 'Unit 3 — In the Kitchen',
        durationMinutes: 30,
        summary:
          'Yemek tarifleri, pişirme yöntemleri, sıra bildiren bağlaçlar (first, next, then, finally) ve tat sıfatları.',
        keyPoints: [
          'Pişirme yöntemleri: boil (haşlamak), fry (kızartmak), bake (fırında pişirmek), grill (ızgara yapmak), steam (buharda pişirmek).',
          'Sıralama ifadeleri: First → Second → Next → Then → After that → Finally.',
          'Tat sıfatları: sweet, sour, salty, spicy, bitter, delicious.',
        ],
        example: {
          question:
            'Fırında kek pişirmek için hangi fiil kullanılır?',
          solution:
            'Hamur işi ve kekleri fırında pişirmek için “bake” fiili tercih edilir.',
          answer: 'bake',
        },
      },
      {
        id: 'eng-4',
        order: 4,
        title: 'Unit 4 & 5 — On the Phone & The Internet',
        durationMinutes: 35,
        summary:
          'Telefon konuşma kalıpları, mesaj bırakma, çevrimiçi güvenlik ve internet kullanım alışkanlıkları.',
        keyPoints: [
          'Telefon ifadeleri: “Hold on a moment”, “Put me through”, “Could I leave a message?”, “It’s a bad line.”',
          'İnternet güvenliği: Never share your password or personal address with strangers.',
          'Sık kelimeler: attach, download, upload, confirm, register, offline.',
        ],
        example: {
          question:
            'Telefonda karşıdaki kişinin hatta beklemesini istemek için hangi ifade kullanılır?',
          solution:
            '“Bir saniye bekleyin” anlamında “Hold on a minute, please.” kalıbı kullanılır.',
          answer: 'Hold on a minute, please.',
        },
      },
      {
        id: 'eng-5',
        order: 5,
        title: 'Unit 6 — Adventures',
        durationMinutes: 35,
        summary:
          'Ekstrem sporlar (air, water, land), koruyucu ekipmanlar, betimleme sıfatları ve prefer / would rather / comparative yapıları.',
        keyPoints: [
          'Hava sporları: skydiving, paragliding, hang-gliding. Su: rafting, scuba diving, kayaking. Kara: caving, rock climbing.',
          'Ekipmanlar: helmet (kask), rope (ip), harness (emniyet kemeri), life jacket (can yeleği), paddle (kürek), torch (el feneri).',
          '“prefer + V-ing/isim + to + V-ing/isim” ile “would rather + V₁ + than + V₁” farkına dikkat edilir.',
          'Karşılaştırma: kısa sıfat + -er than (safer than); uzun sıfat → more/less + sıfat + than (more exciting than).',
        ],
        example: {
          question:
            '“I prefer ____ (go) rafting ____ exploring caves.” boşluklarını tamamlayınız.',
          solution:
            '“prefer” kalıbından sonra fiil -ing alır ve karşılaştırma edatı “to” kullanılır.',
          answer: 'going / to',
        },
      },
      {
        id: 'eng-6',
        order: 6,
        title: 'Unit 7 — Tourism',
        durationMinutes: 35,
        summary:
          'Tatil türleri, turistik yerler, konaklama seçenekleri, iklim ve Present Perfect vs. Past Simple kalıpları.',
        keyPoints: [
          'Konaklama türleri: five-star hotel, all-inclusive resort, boutique hotel, bed and breakfast, guesthouse, hostel.',
          'Deneyim sorularında “Have you ever + V₃?”; belirli geçmiş zamanda Past Simple (V₂) kullanılır.',
          'Süre için “for”, başlangıç noktası için “since”; olumsuz ve soru cümle sonunda “yet” kullanılır.',
          'Yer betimleme sıfatları: breathtaking, fascinating, magnificent, historic, ancient, peaceful, crowded.',
        ],
        example: {
          question:
            '“Have you ever visited Ephesus?” — “Yes, I ____ there last summer.” boşluğu tamamlayınız.',
          solution:
            '“last summer” belirli bir geçmiş zaman verdiği için Past Simple (V₂) kullanılır.',
          answer: 'went',
        },
      },
      {
        id: 'eng-7',
        order: 7,
        title: 'Unit 8 — Chores',
        durationMinutes: 35,
        summary:
          'Günlük ev işleri, fiil eşdizimleri (do/make/take out), okul ve kütüphane kuralları ile must / have to / responsible for kalıpları.',
        keyPoints: [
          'Eşdizimler: do the laundry/dishes/ironing, make the bed, take out the garbage, load/empty the dishwasher.',
          '“mustn’t” kesin yasak bildirir; “don’t / doesn’t have to” ise zorunluluk olmadığını (gerek olmadığını) anlatır.',
          '“be responsible for + V-ing” ve “be in charge of + V-ing” sorumluluk bildiren kalıplardır.',
          'Kütüphane/sınıf kuralları: be quiet, return books on time, raise your hand, arrive on time.',
        ],
        example: {
          question:
            '“My brother is responsible for ____ (take) out the garbage.” boşluğunu tamamlayınız.',
          solution:
            '“responsible for” edatından sonra fiil -ing eki alır.',
          answer: 'taking',
        },
      },
      {
        id: 'eng-8',
        order: 8,
        title: 'Unit 9 — Science',
        durationMinutes: 35,
        summary:
          'Laboratuvar kelimeleri, invention (icat) ve discovery (keşif) ayrımı, ünlü bilim insanları ile Present Continuous / Past Simple kalıpları.',
        keyPoints: [
          'Invention: insan eliyle yeni bir araç yapmak (telephone, light bulb, compass). Discovery: doğada var olanı bulmak (gravity, radium, penicillin).',
          'Ekipmanlar: microscope, telescope, test tube, safety goggles, fossil, vaccine.',
          'Bilim insanları: Aziz Sancar (DNA onarımı, 2015 Nobel), Marie Curie (radyum), Louis Pasteur (kuduz aşısı), Isaac Newton (yer çekimi).',
          '“now / right now / at the moment” → am/is/are + V-ing; geçmiş yıl (“in 1928”) → Past Simple (V₂).',
        ],
        example: {
          question:
            '“Alexander Graham Bell ____ (invent/discover) the telephone in 1876.” doğru fiili seçiniz.',
          solution:
            'Telefon daha önce var olmayan bir cihaz olduğu için “invented” kullanılır.',
          answer: 'invented',
        },
      },
      {
        id: 'eng-9',
        order: 9,
        title: 'Unit 10 — Natural Forces',
        durationMinutes: 35,
        summary:
          'Doğal afetler, çevre sorunları, geri dönüşüm ve önlem önerileri ile will (tahmin) / should (tavsiye) / because–so kalıpları.',
        keyPoints: [
          'Afetler: earthquake, flood, drought, avalanche, landslide, hurricane, tornado, tsunami, volcanic eruption, forest fire.',
          'Çevre sorunları: global warming, deforestation, water shortage, melting glaciers, air/water pollution.',
          'Gelecek tahmini için “will / won’t + V₁”, tavsiye ve önlem için “should / shouldn’t + V₁” kullanılır.',
          'Sebep için “because”, sonuç için “so / as a result” bağlaçlarına dikkat edilir.',
        ],
        example: {
          question:
            '“There was no rain for months, ____ farmers lost their crops.” boşluğunu doldurunuz.',
          solution:
            'İkinci bölüm bir sonuç bildirdiği için “so” (bu yüzden) kullanılır.',
          answer: 'so',
        },
      },
    ],
  },
];

export function getSubjectBySlug(slug: string): SubjectInfo | undefined {
  return SUBJECTS.find((subject) => subject.slug === slug);
}

export const SUBJECT_ACCENT_TEXT_CLASSES: Record<SubjectInfo['slug'], string> = {
  turkce: 'text-[#BE123C] dark:text-rose-400',
  matematik: 'text-[#0F2D59] dark:text-sky-300',
  'fen-bilimleri': 'text-[#047857] dark:text-emerald-400',
  'inkilap-tarihi': 'text-[#C2410C] dark:text-orange-400',
  'din-kulturu': 'text-[#A16207] dark:text-amber-400',
  ingilizce: 'text-[#6D28D9] dark:text-violet-400',
};

export function getSubjectAccentTextClass(slug: SubjectInfo['slug']): string {
  return SUBJECT_ACCENT_TEXT_CLASSES[slug];
}

export const TOTAL_UNIT_COUNT = SUBJECTS.reduce(
  (sum, subject) => sum + subject.units.length,
  0
);
