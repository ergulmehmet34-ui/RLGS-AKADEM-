import { WrittenExamConfig } from './writtenExams';

/**
 * 7. Sınıf 1. Dönem 2. Yazılı Örnekleri — Türkiye Yüzyılı Maarif Modeli (2026–2027)
 * Sözel Dersler:
 * - Türkçe: T.O.7 / T.Y.7 (Hayat Boyu Gelişim, Bir Hilal Uğruna, İletişim ve Sosyal İlişkiler)
 * - Sosyal Bilgiler: SB.7.1 (Birlikte Yaşamak), SB.7.2 (Evimiz Dünya), SB.7.3 (Ortak Mirasımız)
 * - Din Kültürü: DKAB.7.1 (Melek ve Ahiret İnancı), DKAB.7.2 (Hac, Umre ve Kurban)
 * - İngilizce: ENG.7.1–7.4 (School Life, Classroom Life, Personal Life & Well-Being, Family Life & Home)
 */
export const GRADE7_WRITTEN_SOZEL: WrittenExamConfig[] = [
  // =========================================================================
  // 1. TÜRKÇE (7. Sınıf — TYMM)
  // =========================================================================
  {
    id: 'g7-turkce-1-2',
    routeName: 'grade7-turkce-written-exam-1-2',
    hash: '#/7-sinif-turkce-1-donem-2-yazili',
    storageKey: 'rlgs_g7_turkce_tymm_1_2_v2',
    subjectSlug: 'turkce',
    subjectLabel: '7. Sınıf Türkçe · TYMM · 1. Dönem 2. Yazılı',
    examTitle: '7. Sınıf Türkçe 1. Dönem 2. Yazılı Örneği (Maarif Modeli)',
    shortFooterLabel: '7. Sınıf Türkçe 1. Dönem 2. Yazılı',
    bannerMeta: 'Maarif Modeli (TYMM) · 3 Senaryo · 100 Puan',
    bannerDescription:
      'Hayat Boyu Gelişim, Bir Hilal Uğruna ve İletişim ve Sosyal İlişkiler temalarında okuma anlama (T.O.7), derin çıkarım, metin çözümleme ve yazma (T.Y.7).',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Metinden gerekçelerle ve yazım-noktalamaya dikkat ederek cevabını buraya yaz...',
    noteLine:
      '2026–2027 Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmıştır.',
    backRoute: { name: 'grade7-hub' },
    backLabel: '7. Sınıf Sınav Merkezine Dön',
    classPlaceholder: 'Örn: 7/A',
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
        subtitle: '6 Soru · 100 Puan · Temel Tema Kapsamı',
        description:
          'Hayat Boyu Gelişim ve Bir Hilal Uğruna temalarına dayalı söz varlığı, yüzey/derin anlam çıkarımı, metin yapısı ve yazma süreci.',
        questions: [
          {
            id: 'g7-tr-tymm-s1-q1',
            order: 1,
            outcomeCode: 'T.O.7.4',
            unitLabel: 'Hayat Boyu Gelişim · Söz Varlığı',
            points: 15,
            stem: '“Defne, ilk denemesinde başarısız olunca pes etmedi; eksiklerini not alıp ‘küllerinden doğar gibi’ yeniden çalışmaya başladı.”\nBu cümledeki “küllerinden doğar gibi” söz öbeğinin bağlama göre anlamını açıklayınız.',
            sampleAnswer:
              'Yaşanan bir başarısızlıktan veya zorluktan sonra umudu kaybetmeyip daha güçlü ve kararlı bir şekilde yeniden ayağa kalkmak, yeni bir başlangıç yapmak anlamına gelir.',
            rubricKeywords: ['başarısızlık sonrası güçlenme', 'yeniden başlama', 'pes etmeme'],
          },
          {
            id: 'g7-tr-tymm-s1-q2',
            order: 2,
            outcomeCode: 'T.O.7.5',
            unitLabel: 'Bir Hilal Uğruna · Yüzey Anlam',
            points: 15,
            stem: '“1915’te Çanakkale’de ülkenin dört bir yanından gelen gençler, ellerindeki imkânlar kısıtlı olmasına rağmen cepheyi terk etmedi ve dayanışma içinde direndi.”\nMetne göre gençlerin sergilediği iki somut davranışı yazınız.',
            sampleAnswer:
              '1) Kısıtlı imkânlara rağmen cepheyi terk etmemişlerdir.\n2) Ülkenin dört bir yanından gelerek dayanışma içinde direnmişlerdir.',
            rubricKeywords: ['cepheyi terk etmeme', 'dayanışma içinde direnme'],
          },
          {
            id: 'g7-tr-tymm-s1-q3',
            order: 3,
            outcomeCode: 'T.O.7.7',
            unitLabel: 'Derin Anlam · Basit Çıkarım',
            points: 15,
            stem: '“Bir işi ertelemek onu kolaylaştırmaz; yalnızca zihnimizde büyüyen bir yüke dönüştürür. Bugün atılan küçük bir adım, yarının büyük endişesini azaltır.”\nBu metinden çıkarılabilecek örtük mesajı tek bir cümleyle yazınız.',
            sampleAnswer:
              'İşleri ertelemek yerine vakit kaybetmeden küçük de olsa adım atmak hem zihinsel yükü hem de gelecekteki kaygıyı azaltır.',
            rubricKeywords: ['ertelememek', 'hemen başlamak', 'kaygıyı azaltma'],
          },
          {
            id: 'g7-tr-tymm-s1-q4',
            order: 4,
            outcomeCode: 'T.O.7.14',
            unitLabel: 'Bilgilendirici Metin Yapısı',
            points: 15,
            stem: '“Zamanı verimli kullanmanın ilk adımı hedefleri netleştirmektir. Örneğin günlük görevleri öncelik sırasına koymak gereksiz dağınıklığı önler. Sonuç olarak planlı çalışan bireyler hem dinlenmeye hem öğrenmeye fırsat bulur.”\nMetnin giriş, gelişme ve sonuç işlevlerini kısaca belirtiniz.',
            sampleAnswer:
              '• Giriş: Zaman yönetiminin ilk adımını (hedef belirleme) tanıtır.\n• Gelişme: Örnek vererek (öncelik sırası) düşünceyi somutlaştırır.\n• Sonuç: Planlı çalışmanın sağladığı dengeyi özetleyerek metni bağlar.',
            rubricKeywords: ['giriş: tanıtım', 'gelişme: örnek/açıklama', 'sonuç: özet'],
          },
          {
            id: 'g7-tr-tymm-s1-q5',
            order: 5,
            outcomeCode: 'T.O.7.15',
            unitLabel: 'Anahtar Kelimeler ve Başlık',
            points: 15,
            stem: 'Yukarıdaki 4. soru metni için en az üç anahtar kelime belirleyiniz ve metnin içeriğini yansıtan özgün bir başlık öneriniz.',
            sampleAnswer:
              'Anahtar kelimeler: zaman yönetimi, hedef, öncelik sırası, planlı çalışma.\nBaşlık önerisi: “Planlı Çalışmanın Gücü” veya “Zamanı Doğru Yönetmek”.',
            rubricKeywords: ['3 anahtar kelime', 'içeriğe uygun başlık'],
          },
          {
            id: 'g7-tr-tymm-s1-q6',
            order: 6,
            outcomeCode: 'T.Y.7.1 / T.Y.7.3',
            unitLabel: 'Yazma Süreci ve İçerik Planlama',
            points: 25,
            stem: '“Hayat Boyu Gelişim” temasına uygun olarak, kendi öğrenme alışkanlıklarından birini nasıl geliştirmek istediğini anlatan giriş–gelişme–sonuç bütünlüklü kısa bir paragraf (en az 5 cümle) yazınız. Yazım ve noktalama kurallarına dikkat ediniz.',
            sampleAnswer:
              'Gelişim, her gün kendine yeni bir şey katabilmektir. Ben de bu dönem okuma alışkanlığımı daha düzenli hâle getirmek istiyorum. Bunun için her akşam yatmadan önce 20 dakika telefonumu bir kenara bırakıp kitap okuyacağım. Okuduğum bölümlerden kısa notlar alarak öğrendiklerimi kalıcılaştırmayı hedefliyorum. Bu küçük alışkanlığın yıl sonunda hem düşünme hızımı hem de ifade gücümü artıracağına inanıyorum.',
            rubricKeywords: ['giriş–gelişme–sonuç', 'somut plan', 'yazım–noktalama', 'en az 5 cümle'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · İletişim & Derin Çıkarım',
        description:
          'İletişim ve Sosyal İlişkiler teması odaklı üst düzey çıkarımlar, metnin işlevsel dil özellikleri ve amaç–gerekçe değerlendirmesi.',
        questions: [
          {
            id: 'g7-tr-tymm-s2-q1',
            order: 1,
            outcomeCode: 'T.O.7.4',
            unitLabel: 'İletişim · Söz Varlığı ve Deyimler',
            points: 15,
            stem: '“Aynı fikirde olmasak bile karşıdakine ‘kulak vermek’, sağlıklı bir sohbetin ilk basamağıdır; ancak ‘sözünü kesip kestirip atmak’ köprüleri yıkar.”\nBu cümledeki “kulak vermek” ve “köprüleri yıkmak” ifadelerinin anlamlarını bağlamdan hareketle yazınız.',
            sampleAnswer:
              '• Kulak vermek: Karşısındakini dikkat ve önem vererek dinlemek.\n• Köprüleri yıkmak: İletişim ve uzlaşma bağlarını tamamen koparmak.',
            rubricKeywords: ['dikkatle dinlemek', 'iletişim bağını koparmak'],
          },
          {
            id: 'g7-tr-tymm-s2-q2',
            order: 2,
            outcomeCode: 'T.O.7.7',
            unitLabel: 'Cümlede Anlam ve İlişki',
            points: 15,
            stem: 'Aşağıdaki cümlelerde kurulan anlam ilişkisini (neden–sonuç, amaç–sonuç) ve yargı türünü (öznel/nesnel) gerekçesiyle belirtiniz.\na) “Arkadaşının kalbini kırmamak için ses tonunu yumuşattı.”\nb) “Okulumuzdaki münazara etkinliği 45 dakika sürdü.”',
            sampleAnswer:
              'a) Amaç–sonuç (henüz gerçekleşmemiş bir hedef vardır: kalbini kırmamak).\nb) Nesnel yargı (ölçülüp doğrulanabilen bir süre verisi içerir).',
            rubricKeywords: ['amaç–sonuç', 'nesnel yargı', 'gerekçe'],
          },
          {
            id: 'g7-tr-tymm-s2-q3',
            order: 3,
            outcomeCode: 'T.O.7.8',
            unitLabel: 'Üst Düzey Çıkarım ve Yazarın Bakış Açısı',
            points: 20,
            stem: '“Gerçek vatan sevgisi, yalnızca bayramlarda yüksek sesle söylenen sözlerde değil; işini dürüst yapan bir ustanın emeğinde, ağacını koruyan bir çocuğun hassasiyetinde de gizlidir.”\nYazarın bu cümledeki temel savını ve okura vermek istediği sorumluluk bilincini açıklayınız.',
            sampleAnswer:
              'Yazar, vatan sevgisinin sadece sözde kalmayıp günlük yaşamda dürüst çalışmak, doğayı korumak ve sorumluluklarını yerine getirmek gibi somut davranışlarla gösterilmesi gerektiğini savunmaktadır.',
            rubricKeywords: ['sözden çok davranış', 'dürüst emek', 'günlük sorumluluk'],
          },
          {
            id: 'g7-tr-tymm-s2-q4',
            order: 4,
            outcomeCode: 'T.O.7.5',
            unitLabel: 'İşlevsel Dil ve Yazım–Noktalama',
            points: 15,
            stem: '“İletişim kurarken şunlara dikkat etmeliyiz ( ) göz teması kurmak ( ) açık konuşmak ve dinlemek ( ) Sende bu kuralları uyguluyor musun ( )”\nParantezleri uygun noktalama işaretleriyle doldurup yazım yanlışını düzeltiniz.',
            sampleAnswer:
              '“İletişim kurarken şunlara dikkat etmeliyiz: göz teması kurmak, açık konuşmak ve dinlemek. Sen de bu kuralları uyguluyor musun?”\nYazım düzeltmesi: “Sende” değil “Sen de” (bağlaç ayrı yazılır).',
            rubricKeywords: [': , . ?', 'Sen de'],
          },
          {
            id: 'g7-tr-tymm-s2-q5',
            order: 5,
            outcomeCode: 'T.O.7.14',
            unitLabel: 'Metin İçi Kanıt ve Örneklendirme',
            points: 15,
            stem: 'Bir bilgilendirici metinde sayısal veri kullanılmasının okur açısından sağladığı iki faydayı yazınız.',
            sampleAnswer:
              '1) Öne sürülen düşünceleri somutlaştırarak metnin inandırıcılığını ve güvenilirliğini artırır.\n2) Konuya nesnel bir bakış açısı kazandırır.',
            rubricKeywords: ['inandırıcılık', 'nesnellik / somutluk'],
          },
          {
            id: 'g7-tr-tymm-s2-q6',
            order: 6,
            outcomeCode: 'T.Y.7.3',
            unitLabel: 'İkna Edici / Açıklayıcı Yazma',
            points: 20,
            stem: 'Sınıf içinde yanlış anlaşılmaları önlemek için iki somut iletişim önerisi sunan ve gerekçelendiren kısa bir bilgilendirici yazı (en az 4 cümle) yazınız.',
            sampleAnswer:
              'Sınıf içinde yanlış anlaşılmaları önlemenin ilk yolu karşımızdakini sözünü kesmeden dinlemektir. Böylece arkadaşımızın ne demek istediğini eksik veya yanlış yorumlamayız. İkinci olarak suçlayıcı ifadeler yerine kendi duygularımızı anlatan ben dilini kullanabiliriz. Empati ve açık iletişim sayesinde sınıf ortamı çok daha huzurlu hâle gelir.',
            rubricKeywords: ['2 somut öneri', 'gerekçe', 'bütünlüklü anlatım'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · İşlevsel Çözümleme',
        description:
          'Üç temanın bütünleştirilmiş metin analizi, fiilde kipin bağlamsal anlamı (anlam kayması), söz sanatları ve özetleme.',
        questions: [
          {
            id: 'g7-tr-tymm-s3-q1',
            order: 1,
            outcomeCode: 'T.O.7.7',
            unitLabel: 'Metinde Söz Sanatları',
            points: 15,
            stem: '“Rüzgâr, bayrağın uçlarını okşayarak eski kahramanlık türkülerini fısıldıyordu.” cümlesinde kullanılan söz sanatını tespit edip metne kattığı anlatım zenginliğini açıklayınız.',
            sampleAnswer:
              'Kişileştirme (teşhis) sanatı kullanılmıştır (rüzgâra okşamak ve fısıldamak gibi insani özellikler yüklenmiştir). Bu sanat anlatımı canlı, duygusal ve etkileyici kılar.',
            rubricKeywords: ['kişileştirme', 'insani özellik', 'anlatım zenginliği'],
          },
          {
            id: 'g7-tr-tymm-s3-q2',
            order: 2,
            outcomeCode: 'T.O.7.8',
            unitLabel: 'Metin Çözümleme ve Özetleme',
            points: 20,
            stem: '“Geleneksel değerlerimizi korurken çağın gerektirdiği bilimsel ve teknolojik becerileri kazanmak zorundayız. Köklerinden kopan bir ağaç nasıl kurursa kültüründen kopan toplum da yönünü kaybeder; ancak yapraklarını güneşe uzatmayan ağaç da büyüyemez.”\nBu metaforik metni kendi cümlelerinizle 2 cümlede özetleyiniz.',
            sampleAnswer:
              'Toplumlar hem kültürel köklerini ve değerlerini korumalı hem de bilim ile teknolojide çağa ayak uydurmalıdır. Geçmişle bağını koruyup geleceğe açık olmak gelişimin temel şartıdır.',
            rubricKeywords: ['kültürel değerleri koruma', 'çağa / bilime uyum', 'özet'],
          },
          {
            id: 'g7-tr-tymm-s3-q3',
            order: 3,
            outcomeCode: 'T.O.7.4',
            unitLabel: 'Metin İçinde Kip ve Anlam Kayması',
            points: 15,
            stem: 'Bir hikâyeden alınan “Yarın sabah ilk trenle kasabaya gidiyorum.” ve “Nasreddin Hoca bir gün pazara gider.” cümlelerindeki fiillerin biçimsel kipi ile bağlamdaki gerçek zaman anlamını karşılaştırınız.',
            sampleAnswer:
              '• “gidiyorum”: Biçimsel olarak şimdiki zaman (−yor), bağlamda gelecek zaman (gideceğim) anlamındadır.\n• “gider”: Biçimsel olarak geniş zaman (−er), bağlamda geçmiş zaman (gitmiş/gitti) anlamındadır.',
            rubricKeywords: ['şimdiki → gelecek', 'geniş → geçmiş'],
          },
          {
            id: 'g7-tr-tymm-s3-q4',
            order: 4,
            outcomeCode: 'T.O.7.5',
            unitLabel: 'Örtülü Anlam ve Bilgi Çıkarma',
            points: 15,
            stem: '“Müzenin dijital sergisi de bu ay öğrencilerin ücretsiz ziyaretine açıldı.” cümlesinden açıkça yazmadığı hâlde ulaşılabilecek örtülü anlamı yazınız.',
            sampleAnswer:
              '“de” bağlacından dolayı müzedeki diğer sergilerin/bölümlerin daha önce zaten ücretsiz ziyarete açıldığı anlaşılmaktadır.',
            rubricKeywords: ['de bağlacı', 'başka sergilerin de açıldığı'],
          },
          {
            id: 'g7-tr-tymm-s3-q5',
            order: 5,
            outcomeCode: 'T.O.7.15',
            unitLabel: 'Metin Türü ve Amaç',
            points: 15,
            stem: 'Bir bilgilendirici metin ile bir öyküleyici metnin yazılış amacı ve anlatım özellikleri bakımından iki farkını yazınız.',
            sampleAnswer:
              '1) Bilgilendirici metin bilgi ve fikir vermeyi, öyküleyici metin ise bir olayı okura yaşatıp estetik tat vermeyi amaçlar.\n2) Bilgilendirici metinde genellikle gerçek ve nesnel anlatım; öyküleyici metinde olay, kişi, yer ve zaman unsurları ile kurgusal anlatım öne çıkar.',
            rubricKeywords: ['bilgi / olay', 'nesnel / kurgusal'],
          },
          {
            id: 'g7-tr-tymm-s3-q6',
            order: 6,
            outcomeCode: 'T.Y.7.1',
            unitLabel: 'Yazma Sürecini Yönetme (Düzeltme)',
            points: 20,
            stem: 'Yazma sürecinde taslak metni teslim etmeden önce öğrencinin kontrol etmesi gereken dört temel unsuru yazınız.',
            sampleAnswer:
              '1) Konu ve amaç dışına çıkılıp çıkılmadığı (içerik bütünlüğü).\n2) Paragraflar arası geçiş ve akıcılık.\n3) Yazım kuralları ve noktalama işaretlerinin doğruluğu.\n4) Kelime seçimi ve gereksiz tekrarların giderilmesi.',
            rubricKeywords: ['içerik/bütünlük', 'akıcılık', 'yazım–noktalama', 'kelime seçimi'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. SOSYAL BİLGİLER (7. Sınıf — TYMM)
  // =========================================================================
  {
    id: 'g7-sosyal-1-2',
    routeName: 'grade7-sosyal-written-exam-1-2',
    hash: '#/7-sinif-sosyal-1-donem-2-yazili',
    storageKey: 'rlgs_g7_sosyal_tymm_1_2_v2',
    subjectSlug: 'sosyal-bilgiler',
    subjectLabel: '7. Sınıf Sosyal Bilgiler · TYMM · 1. Dönem 2. Yazılı',
    examTitle: '7. Sınıf Sosyal Bilgiler 1. Dönem 2. Yazılı Örneği (Maarif Modeli)',
    shortFooterLabel: '7. Sınıf Sosyal Bilgiler 1. Dönem 2. Yazılı',
    bannerMeta: 'Maarif Modeli (TYMM) · 3 Senaryo · 100 Puan',
    bannerDescription:
      'Birlikte Yaşamak (SB.7.1: iletişim, özel gereksinimli bireylerde fırsat eşitliği, millî meseleler), Evimiz Dünya (SB.7.2: küreselleşme ve Türkiye’nin rolü) ile Ortak Mirasımız (SB.7.3: Osmanlı).',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Tarihsel/toplumsal kanıt ve gerekçelerle cevabını buraya yaz...',
    noteLine:
      '2026–2027 Türkiye Yüzyılı Maarif Modeli öğrenme alanlarına göre hazırlanmıştır.',
    backRoute: { name: 'grade7-hub' },
    backLabel: '7. Sınıf Sınav Merkezine Dön',
    classPlaceholder: 'Örn: 7/A',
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
        subtitle: '6 Soru · 100 Puan · Temel Öğrenme Alanları',
        description:
          'Birlikte Yaşamak (SB.7.1), Evimiz Dünya (SB.7.2) ve Ortak Mirasımız (SB.7.3) öğrenme çıktılarından dengeli Maarif Modeli yazılısı.',
        questions: [
          {
            id: 'g7-sos-tymm-s1-q1',
            order: 1,
            outcomeCode: 'SB.7.1.1',
            unitLabel: 'Birlikte Yaşamak · Etkili İletişim',
            points: 15,
            stem: 'Bir grup çalışmasında “Sürekli sözümü kesiyorsun, kimseyi dinlemiyorsun!” ifadesinin iletişimi nasıl olumsuz etkilediğini açıklayınız ve aynı düşünceyi “ben dili” ile yeniden yazınız.',
            sampleAnswer:
              'Sen dili suçlayıcı olduğundan karşıdaki kişide savunma ve kırgınlık yaratır.\nBen dili: “Sözüm kesildiğinde düşüncemi tam anlatamadığım için üzülüyorum ve kendimi dinlenmemiş hissediyorum.”',
            rubricKeywords: ['suçlayıcı / savunma', 'ben dili', 'duygu ifadesi'],
          },
          {
            id: 'g7-sos-tymm-s1-q2',
            order: 2,
            outcomeCode: 'SB.7.1.2',
            unitLabel: 'Birlikte Yaşamak · Fırsat Eşitliği',
            points: 15,
            stem: 'Okulunuzda ve mahallenizde özel gereksinimli bireylerin sosyal hayata eşit katılımını desteklemek için iki somut çözüm önerisi yazınız.',
            sampleAnswer:
              '1) Okul ve kamu binalarında rampa, asansör, hissedilebilir yürüme yüzeyi ve Braille alfabeli yönlendirme levhaları oluşturmak.\n2) Etkinlik, spor ve dijital içeriklerde sesli betimleme ve işaret dili desteği sunmak.',
            rubricKeywords: ['erişilebilirlik / rampa', 'Braille / işaret dili', 'fırsat eşitliği'],
          },
          {
            id: 'g7-sos-tymm-s1-q3',
            order: 3,
            outcomeCode: 'SB.7.1.3',
            unitLabel: 'Birlikte Yaşamak · Millî Meseleler',
            points: 15,
            stem: 'Doğal afetler veya ulusal dayanışma gerektiren dönemlerde Türk toplumunun sergilediği tutumlara iki örnek verip bunun toplumsal birlik üzerindeki etkisini açıklayınız.',
            sampleAnswer:
              'Örnekler: Gönüllü arama-kurtarma/yardım kampanyalarına katılmak ve temel ihtiyaçları afet bölgelerine ulaştırmak.\nEtkisi: Toplumsal güven, kardeşlik ve krizlere karşı direnç güçlenir.',
            rubricKeywords: ['yardımlaşma / gönüllülük', 'birlik ve beraberlik'],
          },
          {
            id: 'g7-sos-tymm-s1-q4',
            order: 4,
            outcomeCode: 'SB.7.2.1',
            unitLabel: 'Evimiz Dünya · Küreselleşme',
            points: 15,
            stem: 'Küreselleşmenin insan ve toplum hayatına getirdiği bir olumlu ve bir olumsuz değişimi örnekleyerek yorumlayınız.',
            sampleAnswer:
              'Olumlu: Bilgi, bilim ve teknolojiye erişimin hızlanması; farklı kültürleri tanıma imkânının artması.\nOlumsuz: Yerel kültürlerin/dillerin tekdüzeleşme riski ve tüketim alışkanlıklarının kontrolsüz artması.',
            rubricKeywords: ['bilgi/teknoloji erişimi', 'yerel kültür kaybı / tüketim'],
          },
          {
            id: 'g7-sos-tymm-s1-q5',
            order: 5,
            outcomeCode: 'SB.7.2.2',
            unitLabel: 'Evimiz Dünya · Türkiye’nin Küresel Rolü',
            points: 20,
            stem: 'Türkiye’nin bölgesel ve küresel sorunların (gıda krizi, insani yardım, iklim değişikliği gibi) çözümünde üstlendiği aktif rollere iki örnek yazınız.',
            sampleAnswer:
              '1) Uluslararası insani yardım ve arabuluculuk faaliyetleri (ör. Kızılay/AFAD ile afet bölgelerine yardım ulaştırılması, barış ve tahıl koridoru girişimleri).\n2) İklim değişikliğiyle mücadelede yenilenebilir enerji yatırımları ve uluslararası çevre anlaşmalarına katılım.',
            rubricKeywords: ['insani yardım / arabuluculuk', 'yenilenebilir enerji / iklim'],
          },
          {
            id: 'g7-sos-tymm-s1-q6',
            order: 6,
            outcomeCode: 'SB.7.3.1',
            unitLabel: 'Ortak Mirasımız · Osmanlı Politikaları',
            points: 20,
            stem: 'Osmanlı Devleti’nin bir beylikten cihan devleti hâline gelmesini sağlayan “istimalet (hoşgörü)” ve “iskân (yerleştirme)” politikalarını açıklayınız.',
            sampleAnswer:
              '• İstimalet: Fethedilen yerlerdeki halkın inancına ve kültürüne saygı gösterip adil yönetim kurarak devlete bağlılığı artırma politikasıdır.\n• İskân: Rumeli’de fethedilen topraklara Anadolu’dan Türkmen aileleri yerleştirerek kalıcılık ve üretim güvenliği sağlama politikasıdır.',
            rubricKeywords: ['hoşgörü / adil yönetim', 'Türkmen yerleştirme', 'kalıcılık'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · Ortak Mirasımız Odaklı',
        description:
          'Osmanlı’daki yeniliklerde değişim ve süreklilik, kültürel miras kanıtları ile küreselleşme ve iletişim sorgulamaları.',
        questions: [
          {
            id: 'g7-sos-tymm-s2-q1',
            order: 1,
            outcomeCode: 'SB.7.1.1',
            unitLabel: 'Birlikte Yaşamak · Empati ve Dijital İletişim',
            points: 15,
            stem: 'Sosyal medya veya mesajlaşma gruplarında yaşanan yanlış anlaşılmaların en yaygın iki nedenini ve çözümünü yazınız.',
            sampleAnswer:
              'Nedenler: Yüz yüze iletişimdeki mimik/jest ve ses tonunun eksikliği ile mesajların acele/düşünmeden yazılması.\nÇözüm: Açık ve nazik dil kullanmak, yargılamadan önce karşıdakinin kastını sormak.',
            rubricKeywords: ['jest-mimik eksikliği', 'acele yorum', 'nazik/açık dil'],
          },
          {
            id: 'g7-sos-tymm-s2-q2',
            order: 2,
            outcomeCode: 'SB.7.2.1',
            unitLabel: 'Evimiz Dünya · Kültürel Etkileşim',
            points: 15,
            stem: 'Küreselleşen dünyada millî kültürümüzü korumanın önemini iki cümleyle yorumlayınız.',
            sampleAnswer:
              'Millî kültür, bir toplumun kimliğini, tarihî bağlarını ve ortak değerlerini yaşatan en güçlü unsurdur. Küresel yeniliklere açık olurken kendi dilimizi ve geleneklerimizi korumak gelecek kuşaklara güçlü bir kimlik aktarır.',
            rubricKeywords: ['kimlik', 'dil ve gelenekler', 'denge'],
          },
          {
            id: 'g7-sos-tymm-s2-q3',
            order: 3,
            outcomeCode: 'SB.7.3.1',
            unitLabel: 'Ortak Mirasımız · İstanbul’un Fethi',
            points: 20,
            stem: 'İstanbul’un Fethi’nin (1453) Osmanlı’nın cihan devleti olma sürecine ve dünya tarihine etkilerinden birer tane yazınız.',
            sampleAnswer:
              'Osmanlı açısından: Rumeli ve Anadolu toprak bütünlüğü sağlandı, devlet imparatorluk seviyesine yükseldi ve İstanbul başkent oldu.\nDünya tarihi açısından: Orta Çağ kapanıp Yeni Çağ başladı; ticaret yollarındaki değişim Coğrafi Keşiflere zemin hazırladı.',
            rubricKeywords: ['toprak bütünlüğü / başkent', 'Orta Çağ → Yeni Çağ', 'Coğrafi Keşifler'],
          },
          {
            id: 'g7-sos-tymm-s2-q4',
            order: 4,
            outcomeCode: 'SB.7.3.2',
            unitLabel: 'Ortak Mirasımız · Değişim ve Süreklilik',
            points: 20,
            stem: 'Lale Devri’nde (1718–1730) gerçekleştirilen yeniliklerden üç tanesini yazınız ve bu dönemin bilim/kültür hayatındaki değişimini yorumlayınız.',
            sampleAnswer:
              'Yenilikler: İlk Türk matbaası (İbrahim Müteferrika), çiçek aşısının uygulanması, Tulumbacılar Ocağı’nın kurulması (ayrıca Avrupa’da geçici elçilikler).\nYorum: İlk kez Batı’daki gelişmeler yakından takip edilmiş, kültürel ve bilimsel alanda yenileşme hızlanmıştır.',
            rubricKeywords: ['matbaa', 'çiçek aşısı', 'tulumbacılar', 'Batı etkileşimi'],
          },
          {
            id: 'g7-sos-tymm-s2-q5',
            order: 5,
            outcomeCode: 'SB.7.3.3',
            unitLabel: 'Ortak Mirasımız · Vakıf ve Medeniyet',
            points: 15,
            stem: 'Osmanlı kültür ve medeniyetinde vakıfların, imarethanelerin ve kervansarayların toplumsal hayata sağladığı iki katkıyı yazınız.',
            sampleAnswer:
              '1) Eğitim, sağlık, yol ve beslenme gibi temel ihtiyaçları ücretsiz karşılayarak sosyal devleti desteklemişlerdir.\n2) Ticaret güvenliğini sağlayıp insanlar arasında dayanışma ve misafirperverliği geliştirmişlerdir.',
            rubricKeywords: ['ücretsiz kamu hizmeti', 'dayanışma / ticaret güvenliği'],
          },
          {
            id: 'g7-sos-tymm-s2-q6',
            order: 6,
            outcomeCode: 'SB.7.3.3',
            unitLabel: 'Tarihsel Kanıt Kullanımı',
            points: 15,
            stem: 'Osmanlı toplum yapısını ve günlük yaşamını araştıran bir tarihçinin başvurabileceği iki tarihsel kanıt/kaynak türü yazınız.',
            sampleAnswer:
              'Seyahatnameler (ör. Evliya Çelebi), şer’iyye sicilleri (mahkeme kayıtları), fermanlar, vakfiyeler, minyatürler ve mimari eserler.',
            rubricKeywords: ['seyahatname / sicil', 'vakfiye / minyatür / mimari'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Sorgulama & Karşılaştırma',
        description:
          'İletişim-sorumluluk, küresel farkındalık, Divan-ı Hümayun ve Osmanlı’da Avrupa gelişmeleri karşısındaki değişimler.',
        questions: [
          {
            id: 'g7-sos-tymm-s3-q1',
            order: 1,
            outcomeCode: 'SB.7.1.2',
            unitLabel: 'Birlikte Yaşamak · Kapsayıcı Toplum',
            points: 15,
            stem: 'Özel gereksinimli bireylerin eğitimde “fırsat eşitliğinden” yararlanması neden hem birey hem toplum için önemlidir?',
            sampleAnswer:
              'Her bireyin potansiyelini gerçekleştirmesi temel haktır. Fırsat eşitliği sayesinde bu bireyler bağımsız yaşayabilir, yeteneklerini topluma kazandırabilir ve toplumsal adalet güçlenir.',
            rubricKeywords: ['temel hak', 'potansiyeli geliştirme', 'toplumsal adalet'],
          },
          {
            id: 'g7-sos-tymm-s3-q2',
            order: 2,
            outcomeCode: 'SB.7.1.3',
            unitLabel: 'Millî Değerler ve Ortak Tutum',
            points: 15,
            stem: 'Bir millî bayramda veya uluslararası spor/bilim başarısında toplumun ortak sevinç duymasının birlik duygusuna katkısını yazınız.',
            sampleAnswer:
              'Ortak başarı ve anma günleri bireyleri aynı duygu etrafında kenetler; aidiyet duygusunu, öz güveni ve toplumsal dayanışmayı artırır.',
            rubricKeywords: ['aidiyet duygusu', 'ortak sevinç', 'dayanışma'],
          },
          {
            id: 'g7-sos-tymm-s3-q3',
            order: 3,
            outcomeCode: 'SB.7.2.2',
            unitLabel: 'Küresel Sorunlara Ortak Çözüm',
            points: 15,
            stem: 'Dünya çapında etkili olan iklim krizi ve su kıtlığına karşı birey olarak okulda veya evde yapabileceğin iki davranışı yazınız.',
            sampleAnswer:
              '1) Gereksiz elektrik/su tüketimini azaltmak ve tasarruflu kullanım alışkanlığı edinmek.\n2) Atıkları ayrıştırıp geri dönüşüme kazandırmak ve plastik kullanımını azaltmak.',
            rubricKeywords: ['enerji/su tasarrufu', 'geri dönüşüm / sıfır atık'],
          },
          {
            id: 'g7-sos-tymm-s3-q4',
            order: 4,
            outcomeCode: 'SB.7.3.1',
            unitLabel: 'Ortak Mirasımız · Devlet Yönetimi',
            points: 20,
            stem: 'Osmanlı’da devlet işlerinin görüşüldüğü Divan-ı Hümayun’un üyelerinden “Kazasker” ve “Defterdar”ın görevlerini yazınız.',
            sampleAnswer:
              '• Kazasker: Adalet ve eğitim işlerinden (kadı ve müderris atamalarından) sorumludur.\n• Defterdar: Devletin gelir-gider, bütçe ve maliye işlerinden sorumludur.',
            rubricKeywords: ['kazasker: adalet/eğitim', 'defterdar: maliye/bütçe'],
          },
          {
            id: 'g7-sos-tymm-s3-q5',
            order: 5,
            outcomeCode: 'SB.7.3.2',
            unitLabel: 'Osmanlı’da Reform ve Değişim',
            points: 20,
            stem: 'Coğrafi Keşifler, Rönesans ve Reform’un Avrupa’da yarattığı değişimlerin Osmanlı Devleti’ni nasıl etkilediğini iki madde hâlinde açıklayınız.',
            sampleAnswer:
              '1) Coğrafi Keşifler yeni ticaret yolları doğurduğu için Osmanlı’nın İpek ve Baharat yollarından aldığı gümrük gelirleri azaldı.\n2) Avrupa’da bilimsel ve teknik gelişmelerin hızlanması, Osmanlı’yı ilerleyen dönemlerde eğitim, askerî ve idari alanlarda yenilik (ıslahat) yapmaya yöneltti.',
            rubricKeywords: ['gümrük geliri azalması', 'ıslahat ihtiyacı'],
          },
          {
            id: 'g7-sos-tymm-s3-q6',
            order: 6,
            outcomeCode: 'SB.7.3.3',
            unitLabel: 'Ortak Mirasımız · Mimari ve Sanat',
            points: 15,
            stem: 'Osmanlı sanat ve mimarisinden iki örnek vererek bu eserlerin ortak kültürel değerini kısaca açıklayınız.',
            sampleAnswer:
              'Örnekler: Mimar Sinan’ın Süleymaniye ve Selimiye Camileri, ebru ve hat sanatı.\nDeğeri: Estetik incelik, dayanıklılık ve tarihî birikimimizi yansıtan, günümüzde de korunan evrensel kültür miraslarıdır.',
            rubricKeywords: ['Selimiye/Süleymaniye veya ebru/hat', 'kültürel miras'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. DİN KÜLTÜRÜ (7. Sınıf — TYMM)
  // =========================================================================
  {
    id: 'g7-din-1-2',
    routeName: 'grade7-din-written-exam-1-2',
    hash: '#/7-sinif-din-1-donem-2-yazili',
    storageKey: 'rlgs_g7_din_tymm_1_2_v2',
    subjectSlug: 'din-kulturu',
    subjectLabel: '7. Sınıf Din Kültürü · TYMM · 1. Dönem 2. Yazılı',
    examTitle: '7. Sınıf Din Kültürü 1. Dönem 2. Yazılı Örneği (Maarif Modeli)',
    shortFooterLabel: '7. Sınıf Din Kültürü 1. Dönem 2. Yazılı',
    bannerMeta: 'Maarif Modeli (TYMM) · 3 Senaryo · 100 Puan',
    bannerDescription:
      'Melek ve Ahiret İnancı (DKAB.7.1: Nâs suresi dâhil) ile Hac, Umre ve Kurban (DKAB.7.2: kültürümüze yansımaları ve Kâfirûn suresi dâhil).',
    suggestedMinutes: 40,
    answerPlaceholder:
      'Kavramların anlamlarını, sure mesajlarını ve kültürel örnekleri buraya yaz...',
    noteLine:
      '2026–2027 Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmıştır.',
    backRoute: { name: 'grade7-hub' },
    backLabel: '7. Sınıf Sınav Merkezine Dön',
    classPlaceholder: 'Örn: 7/A',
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
        subtitle: '6 Soru · 100 Puan · Temel Kapsam',
        description:
          'Melekleri sınıflandırma, ahiret aşamaları, Nâs suresi, hac-umre farkı, kurban ve Kâfirûn suresi öğrenme çıktıları.',
        questions: [
          {
            id: 'g7-din-tymm-s1-q1',
            order: 1,
            outcomeCode: 'DKAB.7.1.1',
            unitLabel: 'Melek ve Ahiret İnancı · Melekler',
            points: 20,
            stem: 'Dört büyük meleği ve görevlerini sınıflandırarak yazınız.',
            sampleAnswer:
              '• Cebrail: Allah’tan peygamberlere vahiy getirir.\n• Mikail: Doğa olaylarının düzeni ve rızıkların dağıtımıyla görevlidir.\n• İsrafil: Kıyamet ve yeniden diriliş için sura üfler.\n• Azrail: Ömrü sona eren canlıların ruhunu alır.',
            rubricKeywords: ['Cebrail-vahiy', 'Mikail-doğa', 'İsrafil-sur', 'Azrail-ruh'],
          },
          {
            id: 'g7-din-tymm-s1-q2',
            order: 2,
            outcomeCode: 'DKAB.7.1.2',
            unitLabel: 'Ahiret Hayatının Aşamaları',
            points: 15,
            stem: '“Kıyamet, Ba’s, Haşir, Mizan” kavramlarını gerçekleşme sırasına göre dizip kısaca açıklayınız.',
            sampleAnswer:
              'Sıra: Kıyamet (dünya hayatının sonu) → Ba’s (yeniden diriliş) → Haşir (hesap için toplanma) → Mizan (amellerin tartıldığı ilahi adalet terazisi).',
            rubricKeywords: ['sıralama doğru', 'diriliş', 'toplanma', 'terazi'],
          },
          {
            id: 'g7-din-tymm-s1-q3',
            order: 3,
            outcomeCode: 'DKAB.7.1.4',
            unitLabel: 'Nâs Suresi ve Anlamı',
            points: 15,
            stem: 'Nâs suresinin temel mesajını ve insana kazandırdığı güven duygusunu yorumlayınız.',
            sampleAnswer:
              'Nâs suresi, insanlardan ve cinlerden gelen gizli kötülüklere ve vesveselere karşı tüm varlıkların Rabbi, hükümdarı ve ilahı olan Allah’a sığınmayı öğütler.',
            rubricKeywords: ['Allah’a sığınma', 'vesvese', 'kötülüklerden korunma'],
          },
          {
            id: 'g7-din-tymm-s1-q4',
            order: 4,
            outcomeCode: 'DKAB.7.2.1',
            unitLabel: 'Hac ve Umre İbadetleri',
            points: 20,
            stem: 'Haccın üç farzını yazınız ve hac ile umre arasındaki iki temel farkı belirtiniz.',
            sampleAnswer:
              'Farzları: İhrama girmek, Arafat’ta vakfe yapmak, ziyaret tavafı yapmak.\nFarklar: Hac farzdır ve zilhicce ayında belirli günlerde yapılır; umre sünnettir ve hac günleri dışında yılın her zamanı yapılabilir. Hacda vakfe ve kurban vardır, umrede yoktur.',
            rubricKeywords: ['ihram/vakfe/tavaf', 'farz / sünnet', 'zaman farkı'],
          },
          {
            id: 'g7-din-tymm-s1-q5',
            order: 5,
            outcomeCode: 'DKAB.7.2.2',
            unitLabel: 'Kurban İbadetini Yapılandırma',
            points: 15,
            stem: 'Kurban ibadetinin bireysel ve toplumsal faydalarından birer tane yazınız.',
            sampleAnswer:
              'Bireysel: Allah’a yakınlaşma, şükür ve teslimiyet bilinci kazandırır.\nToplumsal: İhtiyaç sahipleriyle paylaşma yoluyla kardeşlik ve dayanışmayı güçlendirir.',
            rubricKeywords: ['yakınlaşma/şükür', 'paylaşma/dayanışma'],
          },
          {
            id: 'g7-din-tymm-s1-q6',
            order: 6,
            outcomeCode: 'DKAB.7.2.4',
            unitLabel: 'Kâfirûn Suresi ve Anlamı',
            points: 15,
            stem: 'Kâfirûn suresinde geçen “Sizin dininiz size, benim dinim banadır.” ayetinin inanç özgürlüğü ve tevhit açısından anlamını açıklayınız.',
            sampleAnswer:
              'Bu sure, Müslümanların inançlarında taviz vermeyip yalnızca Allah’a kulluk ettiğini bildirirken inanç konusunda zorlama yapılmayacağını ve herkesin kendi tercihinin sorumluluğunu taşıdığını vurgular.',
            rubricKeywords: ['tevhit / taviz vermeme', 'zorlama olmaması', 'inanç özgürlüğü'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · Ahlak & Kültür Yansımaları',
        description:
          'Melek-ahiret inancının davranışlara etkisi, sa’y ve tavaf kavramları ile hac ve kurbanın Türk kültüründeki yeri.',
        questions: [
          {
            id: 'g7-din-tymm-s2-q1',
            order: 1,
            outcomeCode: 'DKAB.7.1.1',
            unitLabel: 'Diğer Melekler',
            points: 15,
            stem: '“Kirâmen Kâtibîn” ve “Münker–Nekir” meleklerinin görevlerini yazınız.',
            sampleAnswer:
              '• Kirâmen Kâtibîn: İnsanın yaptığı iyilik ve kötülükleri kaydeden yazıcı meleklerdir.\n• Münker–Nekir: Vefattan sonra kabirde insana sorular soran meleklerdir.',
            rubricKeywords: ['yazıcı melekler', 'amel defteri', 'kabir soruları'],
          },
          {
            id: 'g7-din-tymm-s2-q2',
            order: 2,
            outcomeCode: 'DKAB.7.1.3',
            unitLabel: 'Davranışa Etkisi',
            points: 20,
            stem: 'Meleklerin her davranışı kaydettiğine ve ahirette hesap vereceğine inanan bir gencin okul ve arkadaşlık yaşamında sergileyeceği iki tutumu açıklayınız.',
            sampleAnswer:
              'Kimsenin görmediği durumlarda bile dürüst davranır (sınavda kopya çekmez, yalan söylemez), kul hakkına dikkat eder ve yardıma ihtiyacı olanlara destek olur.',
            rubricKeywords: ['dürüstlük', 'kul hakkı', 'öz denetim'],
          },
          {
            id: 'g7-din-tymm-s2-q3',
            order: 3,
            outcomeCode: 'DKAB.7.2.1',
            unitLabel: 'Sa’y ve Tavaf',
            points: 15,
            stem: 'Hac ve umrede yapılan “sa’y” ve “tavaf” ibadetlerinin ne olduğunu kısaca yazınız.',
            sampleAnswer:
              '• Tavaf: Kâbe’nin etrafında Hacerülesved hizasından başlayıp 7 kez (7 şavt) dönmektir.\n• Sa’y: Safa ve Merve tepeleri arasında 7 kez gidip gelmektir (Hz. Hacer’in su arayışını simgeler).',
            rubricKeywords: ['Kâbe 7 şavt', 'Safa-Merve 7 kez'],
          },
          {
            id: 'g7-din-tymm-s2-q4',
            order: 4,
            outcomeCode: 'DKAB.7.2.2',
            unitLabel: 'Kurban Hükümleri',
            points: 15,
            stem: 'Kurban edilebilen hayvan türlerini ve bir büyükbaş hayvana en fazla kaç kişinin ortak olabileceğini yazınız.',
            sampleAnswer:
              'Küçükbaş: Koyun ve keçi (1 kişi için). Büyükbaş: Sığır, manda ve deve (en fazla 7 kişi ortak olabilir).',
            rubricKeywords: ['koyun/keçi', 'sığır/manda/deve', 'en fazla 7'],
          },
          {
            id: 'g7-din-tymm-s2-q5',
            order: 5,
            outcomeCode: 'DKAB.7.2.3',
            unitLabel: 'Kültürümüze Yansımaları',
            points: 20,
            stem: 'Hac ve kurban ibadetlerinin Türk-İslam kültüründeki yansımalarına üç örnek veriniz.',
            sampleAnswer:
              '1) Hac yoluna çıkanların dua ve uğurlama merasimleriyle yolcu edilmesi, dönüşte zemzem ve hurma ikram edilmesi.\n2) Kurban Bayramı’nda bayramlaşma, büyükleri ziyaret etme ve kurban etinin komşu ile ihtiyaç sahiplerine dağıtılması.\n3) Edebiyatımızda “hacı”, “kurban”, “bayram” temalı deyim, şiir ve ilahilerin yer alması.',
            rubricKeywords: ['uğurlama/zemzem', 'bayramlaşma/paylaşım', 'edebiyat/deyim'],
          },
          {
            id: 'g7-din-tymm-s2-q6',
            order: 6,
            outcomeCode: 'DKAB.7.2.4',
            unitLabel: 'Kâfirûn Suresi',
            points: 15,
            stem: 'Kâfirûn suresinin indiriliş ortamı ve Müslümanlara öğrettiği temel ilke nedir?',
            sampleAnswer:
              'Müşriklerin ibadetlerde uzlaşma teklifini kesin biçimde reddeden bu sure, tevhit inancında kararlı olmayı ve Allah’a hiçbir şeyi ortak koşmamayı öğretir.',
            rubricKeywords: ['tevhit kararlılığı', 'şirkten uzak durma'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Kavram & Analiz',
        description:
          'Görülen-görülmeyen varlıklar, berzah/sırat, ihramın eşitlik mesajı, kurban etinin paylaşımı ve Nâs–Kâfirûn karşılaştırması.',
        questions: [
          {
            id: 'g7-din-tymm-s3-q1',
            order: 1,
            outcomeCode: 'DKAB.7.1.1',
            unitLabel: 'Meleklerin Özellikleri',
            points: 15,
            stem: 'Melekleri insanlardan ayıran üç temel özelliği yazınız.',
            sampleAnswer:
              '1) Nurdan yaratılmışlardır ve duyu organlarıyla görülmezler.\n2) Yemez, içmez, uyumaz ve yorulmazlar.\n3) Günah işlemezler; Allah’ın emirlerine daima itaat ederler.',
            rubricKeywords: ['nurdan/görünmez', 'biyolojik ihtiyaç yok', 'itaat/günahsız'],
          },
          {
            id: 'g7-din-tymm-s3-q2',
            order: 2,
            outcomeCode: 'DKAB.7.1.2',
            unitLabel: 'Berzah ve Mahşer',
            points: 15,
            stem: '“Berzah (kabir) âlemi” ve “Mahşer” kavramlarını açıklayınız.',
            sampleAnswer:
              'Berzah: Ölüm ile kıyamet/yeniden diriliş arasındaki ara dönemdir.\nMahşer: Kıyametten sonra yeniden dirilen insanların hesap için toplanacağı alandır.',
            rubricKeywords: ['ölüm-diriliş arası', 'toplanma yeri'],
          },
          {
            id: 'g7-din-tymm-s3-q3',
            order: 3,
            outcomeCode: 'DKAB.7.1.4',
            unitLabel: 'Nâs ve Kâfirûn Karşılaştırması',
            points: 20,
            stem: 'Nâs suresi ile Kâfirûn suresinin ana konularını karşılaştırarak birer cümleyle özetleyiniz.',
            sampleAnswer:
              '• Nâs suresi: İnsanın iç ve dış kötülüklerden, vesveselerden korunmak için Allah’a sığınmasını konu alır.\n• Kâfirûn suresi: Tevhit inancında kararlılık göstermeyi ve yalnızca Allah’a ibadet etmeyi konu alır.',
            rubricKeywords: ['Nâs: Allah’a sığınma', 'Kâfirûn: tevhit'],
          },
          {
            id: 'g7-din-tymm-s3-q4',
            order: 4,
            outcomeCode: 'DKAB.7.2.1',
            unitLabel: 'İhram ve Eşitlik Bilinci',
            points: 15,
            stem: 'Hac ibadetinde milyonlarca insanın aynı tip beyaz ihrama girmesinin toplumsal mesajı nedir?',
            sampleAnswer:
              'Mal, makam, renk veya millet farkı gözetilmeksizin tüm insanların Allah katında eşit ve kardeş olduğunu simgeler.',
            rubricKeywords: ['eşitlik', 'kardeşlik', 'ayrım olmaması'],
          },
          {
            id: 'g7-din-tymm-s3-q5',
            order: 5,
            outcomeCode: 'DKAB.7.2.2',
            unitLabel: 'Kurban Paylaşımı',
            points: 15,
            stem: 'Kurban etinin İslam geleneğine göre üçe bölünerek nasıl paylaşılması tavsiye edilir?',
            sampleAnswer:
              'Bir bölümü ev halkına ayrılır; bir bölümü akraba, komşu ve misafirlere ikram edilir; bir bölümü ihtiyaç sahiplerine dağıtılır.',
            rubricKeywords: ['aile', 'komşu/akraba', 'ihtiyaç sahipleri'],
          },
          {
            id: 'g7-din-tymm-s3-q6',
            order: 6,
            outcomeCode: 'DKAB.7.2.3',
            unitLabel: 'İslam Düşüncesinde Ortak Değerler',
            points: 20,
            stem: 'Kültürümüzde Kurban Bayramı’nda sürdürülen dayanışma ve paylaşma geleneğinin toplumsal barışa etkisini iki örnekle açıklayınız.',
            sampleAnswer:
              '1) Dargınların barışması ve akraba ziyaretlerinin artması aile ve komşuluk bağlarını güçlendirir.\n2) Maddi durumu zayıf ailelerin de bayram sevincine ortak olması toplumdaki gelir uçurumu duygusunu azaltır.',
            rubricKeywords: ['barışma / ziyaret', 'ihtiyaç sahipleriyle dayanışma'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. İNGİLİZCE (7. Sınıf — TYMM, A2.3)
  // =========================================================================
  {
    id: 'g7-ingilizce-1-2',
    routeName: 'grade7-ingilizce-written-exam-1-2',
    hash: '#/7-sinif-ingilizce-1-donem-2-yazili',
    storageKey: 'rlgs_g7_ingilizce_tymm_1_2_v2',
    subjectSlug: 'ingilizce',
    subjectLabel: '7. Sınıf İngilizce · TYMM (A2.3) · 1. Dönem 2. Yazılı',
    examTitle: '7. Sınıf İngilizce 1. Dönem 2. Yazılı Örneği (Maarif Modeli)',
    shortFooterLabel: '7. Sınıf İngilizce 1. Dönem 2. Yazılı',
    bannerMeta: 'Maarif Modeli (TYMM) · 3 Senaryo · 100 Puan',
    bannerDescription:
      'Theme 1 School Life & Education, Theme 2 Classroom Life & Learning, Theme 3 Personal Life & Well-Being ve Theme 4 Family Life & Home (ENG.7.1–7.4).',
    suggestedMinutes: 40,
    answerPlaceholder: 'Write your answer in English in complete sentences...',
    noteLine:
      '2026–2027 Türkiye Yüzyılı Maarif Modeli (A2.3) temalarına göre hazırlanmıştır.',
    backRoute: { name: 'grade7-hub' },
    backLabel: '7. Sınıf Sınav Merkezine Dön',
    classPlaceholder: 'Örn: 7/A',
    theme: {
      bannerBg: 'bg-violet-50/70',
      bannerBorder: 'border-violet-200',
      bannerLabel: 'text-violet-800',
      bannerButton: 'bg-[#6D28D9] hover:bg-violet-800',
      scenarioWrap: 'border-violet-200 bg-violet-50/60',
      scenarioLabel: 'text-violet-800',
      scenarioText: 'text-violet-950',
      scenarioSelectorBorder: 'border-violet-200',
      scenarioActiveBtn: 'bg-[#6D28D9] text-white',
      scenarioHoverBtn: 'hover:bg-violet-50',
      headerEyebrow: 'text-[#6D28D9]',
      outcomeText: 'text-violet-800',
      revealBtn: 'border-violet-300 bg-violet-50 text-violet-900 hover:bg-violet-100',
      sampleBox: 'border-violet-200 bg-violet-50/70 text-violet-950',
      sampleTitle: 'text-violet-900',
      sampleIcon: 'text-violet-700',
      sampleDivider: 'border-violet-200/80',
      sampleMeta: 'text-violet-900',
    },
    scenarios: [
      {
        id: 'senaryo-1',
        label: 'Senaryo 1',
        subtitle: '6 Soru · 100 Puan · Themes 1–4 Balanced',
        description:
          'School Life & Education, Classroom Life & Learning, Personal Life & Well-Being, and Family Life & Home (TYMM A2.3).',
        questions: [
          {
            id: 'g7-eng-tymm-s1-q1',
            order: 1,
            outcomeCode: 'ENG.7.1.W1',
            unitLabel: 'Theme 1 · School Life & Education',
            points: 15,
            stem: 'Write TWO sentences about extra-curricular activities or school clubs at your school (mention what you join and when).',
            sampleAnswer:
              'I join the robotics club after school on Wednesdays. My classmates also organize a science fair and national day celebrations every year.',
            rubricKeywords: ['club / extra-curricular activity', 'day/time', 'full sentences'],
          },
          {
            id: 'g7-eng-tymm-s1-q2',
            order: 2,
            outcomeCode: 'ENG.7.2.R1',
            unitLabel: 'Theme 2 · Classroom Life & Learning',
            points: 15,
            stem: 'Write these numbers and ordinal numbers in words:\na) 650\nb) 800\nc) 55th\nd) 90th',
            sampleAnswer:
              'a) six hundred and fifty\nb) eight hundred\nc) fifty-fifth\nd) ninetieth',
            rubricKeywords: ['six hundred and fifty', 'eight hundred', 'fifty-fifth', 'ninetieth'],
          },
          {
            id: 'g7-eng-tymm-s1-q3',
            order: 3,
            outcomeCode: 'ENG.7.2.W1',
            unitLabel: 'Theme 2 · Digital Learning Tools',
            points: 15,
            stem: 'Name TWO technological tools used in your classroom and explain in one sentence how each helps you learn.',
            sampleAnswer:
              'We use a smartboard to watch visual explanations and solve interactive exercises together. We also use tablets to search for reliable information and practice vocabulary.',
            rubricKeywords: ['smartboard / tablet / projector', 'learning benefit'],
          },
          {
            id: 'g7-eng-tymm-s1-q4',
            order: 4,
            outcomeCode: 'ENG.7.3.W1',
            unitLabel: 'Theme 3 · Personal Life & Well-Being',
            points: 20,
            stem: 'A friend says: “I have a sore throat and a terrible headache.”\nGive TWO pieces of health advice using “should / shouldn’t” and write ONE sentence about keeping a healthy routine.',
            sampleAnswer:
              'You should drink warm herbal tea and rest at home. You shouldn’t drink cold water or stay up late. To stay healthy, I sleep eight hours every night and drink plenty of water.',
            rubricKeywords: ['should', 'shouldn’t', 'healthy routine'],
          },
          {
            id: 'g7-eng-tymm-s1-q5',
            order: 5,
            outcomeCode: 'ENG.7.3.R1',
            unitLabel: 'Theme 3 · Social Media & Well-Being',
            points: 15,
            stem: 'Write ONE advantage and ONE disadvantage of social media for teenagers.',
            sampleAnswer:
              'Advantage: Teenagers can share educational content and stay in touch with friends quickly.\nDisadvantage: Spending too much time on social media can harm sleep and reduce focus on studies.',
            rubricKeywords: ['1 advantage', '1 disadvantage'],
          },
          {
            id: 'g7-eng-tymm-s1-q6',
            order: 6,
            outcomeCode: 'ENG.7.4.W1',
            unitLabel: 'Theme 4 · Family Life & Home',
            points: 20,
            stem: 'Explain what “generation gap” means in one sentence and write TWO ideas to solve communication problems between parents and teenagers.',
            sampleAnswer:
              'A generation gap is the difference in opinions, habits, or technology use between older and younger family members.\nSolutions: 1) Spend quality time together with shared hobbies like cooking or watching films. 2) Listen to each other calmly and respectfully.',
            rubricKeywords: ['difference in opinions/habits', 'shared hobbies', 'listen respectfully'],
          },
        ],
      },
      {
        id: 'senaryo-2',
        label: 'Senaryo 2',
        subtitle: '6 Soru · 100 Puan · Reading & Communication',
        description:
          'National days & school competitions, study strategies, body parts/illnesses, and family hobbies.',
        questions: [
          {
            id: 'g7-eng-tymm-s2-q1',
            order: 1,
            outcomeCode: 'ENG.7.1.R1',
            unitLabel: 'Theme 1 · National Days & Celebrations',
            points: 15,
            stem: 'Read the notice and answer:\n“Our school celebrates Republic Day on 29th October. Students recite poems, sing songs, and prepare an exhibition in the school hall.”\na) When is Republic Day?\nb) Write TWO activities students do on that day.',
            sampleAnswer:
              'a) It is on 29th October.\nb) They recite poems and sing songs (or prepare an exhibition).',
            rubricKeywords: ['29th October', 'recite poems / sing songs / exhibition'],
          },
          {
            id: 'g7-eng-tymm-s2-q2',
            order: 2,
            outcomeCode: 'ENG.7.1.W1',
            unitLabel: 'Theme 1 · School Competitions',
            points: 15,
            stem: 'Write TWO sentences about a competition you would like to join at school (e.g., quiz show, chess, basketball, debate) and explain why.',
            sampleAnswer:
              'I would like to join the school chess tournament because I enjoy strategic thinking. It is also a great way to make new friends and improve my focus.',
            rubricKeywords: ['competition name', 'because + reason'],
          },
          {
            id: 'g7-eng-tymm-s2-q3',
            order: 3,
            outcomeCode: 'ENG.7.2.W1',
            unitLabel: 'Theme 2 · Learning Strategies',
            points: 20,
            stem: 'Write THREE classroom habits or study tips that help you learn English faster.',
            sampleAnswer:
              '1) Taking short notes and keeping a vocabulary notebook.\n2) Working in pairs or groups to practice speaking.\n3) Reviewing lessons every day and asking questions when something is unclear.',
            rubricKeywords: ['3 practical study tips', 'clear English'],
          },
          {
            id: 'g7-eng-tymm-s2-q4',
            order: 4,
            outcomeCode: 'ENG.7.3.R1',
            unitLabel: 'Theme 3 · Body Parts & Illnesses',
            points: 15,
            stem: 'Match each illness to the related body part (tooth / stomach / ear):\n1) toothache\n2) stomachache\n3) earache',
            sampleAnswer:
              '1) tooth\n2) stomach\n3) ear',
            rubricKeywords: ['tooth', 'stomach', 'ear'],
          },
          {
            id: 'g7-eng-tymm-s2-q5',
            order: 5,
            outcomeCode: 'ENG.7.4.R1',
            unitLabel: 'Theme 4 · Family Hobbies',
            points: 15,
            stem: 'Write a short paragraph (3 sentences) describing what hobbies your family members enjoy doing at home at weekends.',
            sampleAnswer:
              'My father loves cooking traditional meals for our family on Saturdays. My mother enjoys reading novels and listening to classical music in the living room. Together, we like watching documentaries and playing board games.',
            rubricKeywords: ['3 sentences', 'family members + hobbies'],
          },
          {
            id: 'g7-eng-tymm-s2-q6',
            order: 6,
            outcomeCode: 'ENG.7.4.W1',
            unitLabel: 'Theme 4 · Home Responsibilities',
            points: 20,
            stem: 'Why is sharing hobbies and responsibilities important for a happy family life? Write at least 3 sentences.',
            sampleAnswer:
              'Sharing responsibilities makes home life fair and organized for everyone. When family members help each other, nobody feels too tired or stressed. Doing hobbies together also strengthens love and understanding inside the family.',
            rubricKeywords: ['fair / organized', 'less stress', 'stronger bond'],
          },
        ],
      },
      {
        id: 'senaryo-3',
        label: 'Senaryo 3',
        subtitle: '6 Soru · 100 Puan · Functional Writing & Dialogue',
        description:
          'Balanced assessment integrating school events, classroom numbers, digital well-being, and bridging the generation gap.',
        questions: [
          {
            id: 'g7-eng-tymm-s3-q1',
            order: 1,
            outcomeCode: 'ENG.7.1.R1',
            unitLabel: 'Theme 1 · School Life Dialogue',
            points: 15,
            stem: 'Complete the dialogue with TWO logical sentences:\nA: Are you coming to the school art exhibition on Friday?\nB: _______________________\nA: Great! Let’s meet at the main gate at 2 p.m.',
            sampleAnswer:
              'B: Yes, I’d love to! I really enjoy seeing my friends’ paintings.',
            rubricKeywords: ['accepting invitation', 'relevant reason'],
          },
          {
            id: 'g7-eng-tymm-s3-q2',
            order: 2,
            outcomeCode: 'ENG.7.2.R1',
            unitLabel: 'Theme 2 · Numbers in School Life',
            points: 15,
            stem: 'Write the digits for these expressions:\na) nine hundred and twenty\nb) seventy-second\nc) five hundred and five',
            sampleAnswer:
              'a) 920\nb) 72nd\nc) 505',
            rubricKeywords: ['920', '72nd', '505'],
          },
          {
            id: 'g7-eng-tymm-s3-q3',
            order: 3,
            outcomeCode: 'ENG.7.2.W1',
            unitLabel: 'Theme 2 · Classroom Rules & Teamwork',
            points: 15,
            stem: 'Write TWO sentences describing how students should communicate during group projects in class.',
            sampleAnswer:
              'Students should listen carefully to each member’s ideas and share tasks fairly. They shouldn’t interrupt others and should always speak politely.',
            rubricKeywords: ['should / shouldn’t', 'teamwork'],
          },
          {
            id: 'g7-eng-tymm-s3-q4',
            order: 4,
            outcomeCode: 'ENG.7.3.W1',
            unitLabel: 'Theme 3 · Digital Well-Being',
            points: 20,
            stem: 'Write a short plan (3 sentences) to reduce screen time and improve your well-being during school days.',
            sampleAnswer:
              'First, I will turn off unnecessary notifications while doing my homework. Second, I will spend at least 30 minutes outside walking or doing sports every afternoon. Finally, I will avoid using my phone one hour before bedtime.',
            rubricKeywords: ['turn off notifications', 'outdoor activity / exercise', 'before sleep'],
          },
          {
            id: 'g7-eng-tymm-s3-q5',
            order: 5,
            outcomeCode: 'ENG.7.4.R1',
            unitLabel: 'Theme 4 · Reading: Generation Gap',
            points: 15,
            stem: 'Read and answer:\n“Ali prefers playing online games with his friends, while his grandfather prefers reading newspapers and playing chess at home.”\nWrite ONE difference between Ali and his grandfather, and suggest ONE activity they can both enjoy.',
            sampleAnswer:
              'Difference: Ali likes online games, whereas his grandfather prefers reading newspapers and playing chess.\nShared activity: They can play chess together or watch a documentary about history.',
            rubricKeywords: ['difference stated', 'shared activity'],
          },
          {
            id: 'g7-eng-tymm-s3-q6',
            order: 6,
            outcomeCode: 'ENG.7.4.W1',
            unitLabel: 'Theme 4 · Family Invitation Card',
            points: 20,
            stem: 'Write a short invitation message (3–4 sentences) inviting your cousin to a family dinner and movie night at your home this Saturday.',
            sampleAnswer:
              'Hi Emre, we are having a family dinner and movie night at our home this Saturday at 7 p.m. My dad is cooking our favorite pasta, and we will watch a comedy film together. Please come and join us! Let me know by Friday.',
            rubricKeywords: ['event', 'day/time/place', 'friendly invitation'],
          },
        ],
      },
    ],
  },
];
