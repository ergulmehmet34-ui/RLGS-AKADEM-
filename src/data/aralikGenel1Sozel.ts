import { QuizQuestion } from '../types/lgs';

/**
 * 8. Sınıf LGS Hazırlık — Genel Deneme 1 (10 Aralık'a Kadar İşlenen Konular)
 * Sözel Bölüm (50 Soru: 20 Türkçe + 10 İnkılap + 10 Din + 10 İngilizce)
 *
 * Not: Orijinal PDF'teki Türkçe Soru 18'de C şıkkı "(.) (;) (,) (!)" iken
 * hem çevrimiçi sınavda hem güncellenen PDF'te "(,) (:) (,) (!)" olarak düzeltilmiştir.
 */
export const ARALIK_GENEL_1_SOZEL: QuizQuestion[] = [
  // ===================== TÜRKÇE (20 Soru) =====================
  {
    id: 'ag1-tr-1',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    context: 'Sözlükte “ince” sözcüğünün bazı anlamları:\n1. Kalınlığı az olan\n2. Ayrıntılı, özenli\n3. Düşünceli, nazik\n4. Tiz, pes olmayan (ses)',
    stem: '“İnce” sözcüğü aşağıdakilerin hangisinde 3. anlamıyla kullanılmıştır?',
    options: [
      'Sandığın kapağındaki ince oymaları saatlerce inceledik.',
      'Yola çıkmadan önce arayıp hâlimizi sorması ince bir davranıştı.',
      'Çalılığın arkasından ince bir ıslık duyuldu.',
      'Kapıyı ince bir çıtayla destekleyip kapattılar.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde “ince bir davranıştı” ifadesi “düşünceli, nazik” anlamında kullanılmıştır.',
  },
  {
    id: 'ag1-tr-2',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    context:
      'Kampın ilk günü Toprak kimseyle konuşmadı, herkes de ona uzak durdu. İkinci gece çadırı rüzgârda devrilince bütün grup koşup yardım etti. O akşam ateşin başında anlattığı komik anılarla herkesi güldürdü. Artık yemeklerde yanına oturmak için yarışılıyordu.',
    stem: 'Bu metinde Toprak ile grup arasında yaşanan değişimi en iyi anlatan deyim hangisidir?',
    options: [
      'Dört elle sarılmak',
      'Küplere binmek',
      'Burnundan kıl aldırmamak',
      'Aradaki buzlar erimek',
    ],
    correctIndex: 3,
    explanation:
      'Başlangıçtaki soğukluğun ve mesafenin yerini samimiyete bırakması “aradaki buzlar erimek” deyimiyle anlatılır.',
  },
  {
    id: 'ag1-tr-3',
    subjectSlug: 'turkce',
    unitId: 'tr-1',
    difficulty: 'Temel',
    context: 'Bir öğrenci, cümlelerdeki söz sanatlarını tabloda eşleştirmiştir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-03.png',
      alt: 'Cümle ve söz sanatı eşleştirme tablosu',
    },
    stem: 'Buna göre hangi numaralı eşleştirme yanlıştır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 1,
    explanation:
      'II. cümlede ağaca “cömertçe sunma” insani özelliği verilmiştir; bu karşıtlık değil kişileştirmedir.',
  },
  {
    id: 'ag1-tr-4',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Orta',
    context:
      'Bir kodlama oyununda cümleler anlam ilişkisine göre renklendirilecektir:\nMavi: neden – sonuç · Yeşil: amaç – sonuç · Kırmızı: koşul – sonuç\n\n1. Yol karla kaplandığı için köye ulaşamadık.\n2. Konuşmacıyı daha iyi duyabilmek için öne geçti.\n3. Erken çıkarsan vapura yetişirsin.\n4. Fırtınadan dolayı bütün seferler iptal edildi.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-04.png',
      alt: 'Anlam ilişkisine göre renklendirme kodlama oyunu',
    },
    stem: 'Buna göre 1’den 4’e doğru renk sıralaması nasıl olmalıdır?',
    options: [
      'Mavi – mavi – kırmızı – yeşil',
      'Yeşil – mavi – kırmızı – mavi',
      'Mavi – yeşil – kırmızı – mavi',
      'Mavi – yeşil – mavi – kırmızı',
    ],
    correctIndex: 2,
    explanation:
      '1: neden-sonuç (mavi), 2: amaç-sonuç (yeşil), 3: koşul-sonuç (kırmızı), 4: neden-sonuç (mavi).',
  },
  {
    id: 'ag1-tr-5',
    subjectSlug: 'turkce',
    unitId: 'tr-2',
    difficulty: 'Temel',
    context:
      '(I) Müze, 1987 yılında eski bir tütün deposunda açılmıştır. (II) Üç katlı binada 1240 eser sergilenmektedir. (III) Avludaki küçük çeşme, şehrin en zarif köşesidir. (IV) Öğrenciler müzeye ücretsiz girebilmektedir.',
    stem: 'Bu metinde numaralanmış cümlelerin hangisi kişisel görüş içermektedir?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'III. cümledeki “en zarif köşesidir” ifadesi kanıtlanamaz, kişisel beğeni (öznel yargı) içerir.',
  },
  {
    id: 'ag1-tr-6',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    context:
      'Eski haritacılar, hakkında hiçbir şey bilmedikleri denizleri boş bırakmak istemez, oraya canavarlar çizermiş. Bugün de çoğumuz bilmediğimiz bir konu açılınca susmak yerine kafamızdan bir şeyler çizip boşluğu dolduruyoruz. Oysa “Bilmiyorum.” demek, haritada dürüst bir boşluk bırakmaktır. Oraya gidip doğru çizgiyi çekme isteği ancak o boşluktan doğar.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-06.png',
      alt: 'Eski haritacıların deniz çizimi görseli',
    },
    stem: 'Bu metinde asıl anlatılmak istenen nedir?',
    options: [
      'Bilmediğini kabul etmek, öğrenmenin ilk adımıdır.',
      'Eski haritalar güvenilir bilgiler içermez.',
      'İnsan, bilmediği konularda hayal gücünü kullanmalıdır.',
      'Her insanın bilgi sahibi olduğu bir alan vardır.',
    ],
    correctIndex: 0,
    explanation:
      '“Doğru çizgiyi çekme isteği ancak o boşluktan (bilmiyorum demekten) doğar” cümlesi, bilmediğini kabul etmenin öğrenmenin ilk adımı olduğunu vurgular.',
  },
  {
    id: 'ag1-tr-7',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Temel',
    context:
      '(I) Deniz fenerleri bir zamanlar gemilerin gecedeki tek yol göstericisiydi. (II) Her fenerin ışığı farklı aralıklarla yanıp söner, kaptanlar bu aralıktan hangi kıyıda olduklarını anlardı. (III) Kıyı kasabalarında yaşayanlar en çok balık yemeklerini sever. (IV) Fener bekçisi bu yüzden ışığın düzenini bir an bile aksatmazdı. (V) Bugün bekçilerin yerini makineler alsa da ışığın dili hâlâ aynıdır.',
    stem: 'Bu metinde numaralanmış cümlelerin hangisi düşüncenin akışını bozmaktadır?',
    options: ['II', 'III', 'IV', 'V'],
    correctIndex: 1,
    explanation:
      'III. cümlede konudan kopulup kıyı kasabalarındaki balık yemeklerinden söz edilmiştir.',
  },
  {
    id: 'ag1-tr-8',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    context:
      'Çömlekçi, çamuru çarkın tam ortasına koymadan işe başlamaz. Çamur azıcık kenarda kalsa kap ilk dönüşlerde belki düzgün görünür; ama çark hızlandıkça yalpalar, sonunda dağılır. Bir işe girişirken de durum farklı değildir: ----',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-08.png',
      alt: 'Çömlekçi çarkı çizimi',
      size: 'compact',
    },
    stem: 'Bu metin düşüncenin akışına göre hangisiyle tamamlanmalıdır?',
    options: [
      'Başarılı olmak için hızlı davranmak gerekir.',
      'Her insan kendi yeteneğine uygun bir iş seçmelidir.',
      'Bir ustanın yanında çalışmayan kimse işini öğrenemez.',
      'Başlangıçtaki küçük kusur, iş ilerledikçe büyüyüp her şeyi bozar.',
    ],
    correctIndex: 3,
    explanation:
      'Çamurun başta biraz kenarda durmasının hızlandıkça kabı dağıtması, başlangıçtaki küçük kusurun ileride her şeyi bozduğu fikriyle doğrudan örtüşür.',
  },
  {
    id: 'ag1-tr-9',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    context:
      '1. Bu merkezlerin en bilineni, kutuplara yakın bir adada, dağın içine kurulmuştur.\n2. İklim değişikliği ve hastalıklar, birçok bitki türünü yok olma tehlikesiyle karşı karşıya bırakmaktadır.\n3. Dağın donmuş toprağı, elektrik kesilse bile tohumların soğuk kalmasını sağlar.\n4. Bilim insanları bu türleri korumak için tohumları özel merkezlerde saklamaktadır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-09.png',
      alt: 'Paragraf sıralama cümle kartları (1–4)',
    },
    stem: 'Buna göre cümlelerin doğru sıralanışı hangisidir?',
    options: ['2 – 1 – 3 – 4', '4 – 2 – 1 – 3', '2 – 4 – 3 – 1', '2 – 4 – 1 – 3'],
    correctIndex: 3,
    explanation:
      '2 (tehlike) → 4 (“bu türleri” korumak için merkezler) → 1 (“bu merkezlerin” en bilineni dağın içine) → 3 (“dağın” donmuş toprağı). Sıra: 2–4–1–3.',
  },
  {
    id: 'ag1-tr-10',
    subjectSlug: 'turkce',
    unitId: 'tr-6',
    difficulty: 'Orta',
    context:
      'Üç sınıfta “Kitabı hangi biçimde okumayı tercih edersin?” sorusu sorulmuş, sonuçlar grafiğe aktarılmıştır. (Her öğrenci tek seçenek işaretlemiştir.)',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-10.png',
      alt: '8-A, 8-B ve 8-C sınıflarında kitap okuma biçimi sütun grafiği',
    },
    stem: 'Bu grafiğe göre aşağıdakilerden hangisi yanlıştır?',
    options: [
      'Ankete katılan öğrenci sayısı üç sınıfta da eşittir.',
      'Ankete katılanların yarısından fazlası basılı kitabı tercih etmiştir.',
      'Sesli kitabı en çok tercih eden sınıf 8-C’dir.',
      '8-B’de basılı kitabı ve e-kitabı tercih edenlerin sayısı aynıdır.',
    ],
    correctIndex: 1,
    explanation:
      'Her sınıfta 25 öğrenci vardır (toplam 75). Basılı kitap = 14 + 10 + 4 = 28 öğrencidir; bu 75’in yarısından (37,5) azdır. B yanlıştır.',
  },
  {
    id: 'ag1-tr-11',
    subjectSlug: 'turkce',
    unitId: 'tr-6',
    difficulty: 'Zor',
    context:
      'Ada, Baran, Ceren, Deniz ve Ege; pazartesiden cumaya kadar her gün bir kişi olacak biçimde sunum yapacaktır.\n• Baran çarşamba günü sunum yapacaktır.\n• Ceren, Ada’nın sunumundan hemen sonraki gün sunum yapacaktır.\n• Ege, Deniz’den önceki bir günde sunum yapacaktır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-11.png',
      alt: 'Pazartesiden cumaya sunum günleri şeması',
    },
    stem: 'Buna göre aşağıdakilerden hangisi kesinlikle yanlıştır?',
    options: [
      'Ceren perşembe günü sunum yapacaktır.',
      'Ada pazartesi günü sunum yapacaktır.',
      'Ege perşembe günü sunum yapacaktır.',
      'Deniz salı günü sunum yapacaktır.',
    ],
    correctIndex: 0,
    explanation:
      'Baran çarşambada olduğu için ardışık (Ada–Ceren) ikilisi ya Pzt–Sal ya da Per–Cum günlerine yerleşir. Ceren hiçbir durumda perşembeye gelemez.',
  },
  {
    id: 'ag1-tr-12',
    subjectSlug: 'turkce',
    unitId: 'tr-6',
    difficulty: 'Temel',
    context:
      'Okulu her gün 15.30’da biten Elif, perşembe günleri kursa gidememektedir. Boş yeri olan bir kursa kaydolmak istemektedir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-12.png',
      alt: 'Kurs gün, başlama saati ve boş yer tablosu',
    },
    stem: 'Buna göre Elif hangi kursa kaydolabilir?',
    options: ['Robotik', 'Satranç', 'Koro', 'Seramik'],
    correctIndex: 3,
    explanation:
      'Robotik dolu, Satranç perşembe, Koro 15.30’dan önce başlıyor. Tüm şartları yalnız Seramik sağlar.',
  },
  {
    id: 'ag1-tr-13',
    subjectSlug: 'turkce',
    unitId: 'tr-4',
    difficulty: 'Orta',
    context: 'Bir cümlede isim-fiil, sıfat-fiil ve zarf-fiilin üçü birden bulunabilir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-13.png',
      alt: 'İsim-fiil, sıfat-fiil ve zarf-fiil kartları',
    },
    stem: 'Aşağıdaki cümlelerin hangisinde fiilimsi türlerinin üçü de vardır?',
    options: [
      'Sergiye gelen ziyaretçiler, tabloları incelemek için sıraya girip bekledi.',
      'Yağmur dinince çocuklar oynamak için sokağa çıktı.',
      'Anlatılan hikâyeyi dinleyen herkes derin bir sessizliğe gömüldü.',
      'Koşarak gelen haberci, soluklanmadan söze başladı.',
    ],
    correctIndex: 0,
    explanation:
      'A’da “gelen” sıfat-fiil, “incelemek” isim-fiil ve “girip” zarf-fiildir. Üç tür de bulunmaktadır.',
  },
  {
    id: 'ag1-tr-14',
    subjectSlug: 'turkce',
    unitId: 'tr-4',
    difficulty: 'Temel',
    context: 'Fiilimsi eki alan bazı sözcükler zamanla kalıcı ad olur ve fiilimsi özelliğini yitirir.',
    stem: 'Buna göre aşağıdaki büyük/vurgulu sözcüklerden hangisi fiilimsi değildir?',
    options: [
      'Sabahları KOŞMAYI alışkanlık hâline getirdi.',
      'Sahneye ÇIKIŞI uzun süre alkışlandı.',
      'Annem akşam yemeği için DOLMA hazırlamış.',
      'Bu bulmacayı ÇÖZMEK hiç kolay değildi.',
    ],
    correctIndex: 2,
    explanation:
      '“Dolma” bir yemeğin kalıcı adı olmuştur; fiilimsi değildir.',
  },
  {
    id: 'ag1-tr-15',
    subjectSlug: 'turkce',
    unitId: 'tr-5',
    difficulty: 'Orta',
    context: '“Köyün yaşlı dokumacısı dün akşam genç çırağına eski bir motif öğretti.”',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-15.png',
      alt: '1–5 numaralı vagonlu tren şeması',
    },
    stem: 'Bu cümlenin ögeleri, cümledeki sırasıyla aşağıdakilerden hangisidir?',
    options: [
      'Özne – yer tamlayıcısı – zarf tamlayıcısı – nesne – yüklem',
      'Özne – zarf tamlayıcısı – yer tamlayıcısı – nesne – yüklem',
      'Özne – zarf tamlayıcısı – nesne – yer tamlayıcısı – yüklem',
      'Nesne – zarf tamlayıcısı – yer tamlayıcısı – özne – yüklem',
    ],
    correctIndex: 1,
    explanation:
      'Köyün yaşlı dokumacısı (Özne) / dün akşam (Zarf tamlayıcısı) / genç çırağına (Yer tamlayıcısı) / eski bir motif (Nesne) / öğretti (Yüklem).',
  },
  {
    id: 'ag1-tr-16',
    subjectSlug: 'turkce',
    unitId: 'tr-5',
    difficulty: 'Temel',
    context: 'Fiil cümlelerinde vurgu, yüklemden hemen önceki öge üzerindedir.',
    stem: 'Buna göre aşağıdaki cümlelerin hangisinde işin yapıldığı yer vurgulanmıştır?',
    options: [
      'Elif dün postaneden mektubu gönderdi.',
      'Elif mektubu postaneden dün gönderdi.',
      'Dün postaneden mektubu Elif gönderdi.',
      'Elif dün mektubu postaneden gönderdi.',
    ],
    correctIndex: 3,
    explanation:
      'D’de yüklemden (gönderdi) hemen önce gelen öge “postaneden” (yer tamlayıcısı) olduğu için yer vurgulanmıştır.',
  },
  {
    id: 'ag1-tr-17',
    subjectSlug: 'turkce',
    unitId: 'tr-6',
    difficulty: 'Temel',
    stem: 'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
    options: [
      'Toplantı 14 Mart Cuma günü saat 10.30’da yapılacak.',
      'Gezi programını dün akşam öğretmenimizde bizimle paylaştı.',
      'Van Gölü’nün suyu sodalı olduğu için içilemez.',
      'Herhangi bir sorunuz olursa bize yazabilirsiniz.',
    ],
    correctIndex: 1,
    explanation:
      'B’deki “öğretmenimizde” sözcüğündeki “de” bağlaçtır; “öğretmenimiz de” biçiminde ayrı yazılmalıdır.',
  },
  {
    id: 'ag1-tr-18',
    subjectSlug: 'turkce',
    unitId: 'tr-6',
    difficulty: 'Orta',
    context:
      'Dedem sandığı açtı ( ) içinden üç şey çıkardı ( ) bir pusula, sararmış bir harita ve küçük bir defter. Sonra bana dönüp gülümsedi ( ) “Haydi, yola çıkıyoruz ( )”',
    stem: 'Bu metinde ayraçla gösterilen yerlere sırasıyla hangi noktalama işaretleri getirilmelidir?',
    options: ['(.) (:) (:) (!)', '(,) (;) (:) (.)', '(,) (:) (,) (!)', '(.) (:) (;) (?)'],
    correctIndex: 2,
    explanation:
      'Küçük harfle devam ettiği için ilk boşluğa virgül (,), açıklama/sıralama öncesi iki nokta (:), alıntı öncesi virgül (,) ve ünlem cümlesi sonuna ünlem (!) getirilir.',
  },
  {
    id: 'ag1-tr-19',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Temel',
    context:
      'Fırının kapısı açılınca sokağa sıcak ekmek kokusu yayıldı. Taş kaldırımda nal sesleri yankılanıyordu. Hatice Nine, avucundaki soğuk bozuklukları sayarken yokuşun başında kırmızı bir uçurtma belirdi.',
    stem: 'Bu metinde aşağıdaki duyulardan hangisiyle ilgili bir ayrıntıya yer verilmemiştir?',
    options: ['Dokunma', 'İşitme', 'Tatma', 'Koklama'],
    correctIndex: 2,
    explanation:
      '“sıcak/soğuk” dokunma, “nal sesleri” işitme, “ekmek kokusu” koklama duyusudur. Tatma duyusuna yer verilmemiştir.',
  },
  {
    id: 'ag1-tr-20',
    subjectSlug: 'turkce',
    unitId: 'tr-3',
    difficulty: 'Orta',
    context:
      '1. metin: Elle not alan öğrenci her söyleneni yazamaz; seçmek, kısaltmak, kendi cümlesini kurmak zorunda kalır. Bu çaba, bilginin zihinde yer etmesini sağlar.\n\n2. metin: Klavyeyle yazarken bir cümleyi defalarca değiştirebilir, paragrafların yerini kaydırabiliriz. Metin, baştan yazma yorgunluğu olmadan olgunlaşır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/tr-20.png',
      alt: '1. metin ve 2. metin karşılaştırma kutuları',
      size: 'wide',
    },
    stem: 'Bu iki metnin ortak iletisi aşağıdakilerden hangisidir?',
    options: [
      'Elle yazmak, klavyeyle yazmaktan daha yararlıdır.',
      'Teknoloji, öğrencilerin yazma isteğini azaltmaktadır.',
      'Kullanılan yazma aracı, yazma ve düşünme sürecini etkiler.',
      'İyi bir metin kısa sürede yazılan metindir.',
    ],
    correctIndex: 2,
    explanation:
      'Her iki metin de el yazısı ve klavye gibi farklı yazma araçlarının düşünme ve yazma biçimini etkilediğini anlatır.',
  },

  // ===================== T.C. İNKILAP TARİHİ VE ATATÜRKÇÜLÜK (10 Soru) =====================
  {
    id: 'ag1-ink-1',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    context:
      'İstanbul, 1913 — “Cami avluları doldu taştı. Kağnılarla gelen aileler Rumeli’deki evlerini, tarlalarını geride bırakmış. Komşumuz, ‘Dün bizim olan şehirler bugün sınırın öbür yanında kaldı.’ diyor.”',
    stem: 'Bu günlükte anlatılan durum, aşağıdaki gelişmelerden hangisinin sonucudur?',
    options: [
      'Trablusgarp Savaşı',
      'II. Meşrutiyet’in ilanı',
      'Balkan Savaşları',
      'Çanakkale Savaşları',
    ],
    correctIndex: 2,
    explanation:
      '1913 yılında Rumeli topraklarının kaybı ve büyük göç dalgası Balkan Savaşları’nın sonucudur.',
  },
  {
    id: 'ag1-ink-2',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    context:
      'K: Askerî idadide okudu. Tarih dersine ilgisi arttı, Namık Kemal’in eserleriyle tanıştı, Balkanlardaki karışıklıkları yakından gördü.\nL: Ataşemiliter olarak görev yaptı. Avrupa’nın siyasi yaşamını ve parlamento çalışmalarını izledi.',
    stem: 'Buna göre K ve L şehirleri hangi seçenekte doğru verilmiştir?',
    options: [
      'K: Manastır, L: Sofya',
      'K: Selanik, L: Şam',
      'K: İstanbul, L: Sofya',
      'K: Manastır, L: Berlin',
    ],
    correctIndex: 0,
    explanation:
      'Mustafa Kemal askerî idadiyi Manastır’da okumuş, ataşemiliterlik görevini Sofya’da yapmıştır.',
  },
  {
    id: 'ag1-ink-3',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-1',
    difficulty: 'Temel',
    context:
      '1911: Resmî bir ordu gönderilemeyen Trablusgarp’a gönüllü olarak gitti, yerli halkı örgütleyip savunma kurdu.\n1915: Çanakkale’de düşman çıkarması başlayınca üst makamdan emir gelmesini beklemeden birliğini Conkbayırı’na yöneltti.',
    stem: 'Bu kesitlerden Mustafa Kemal’in hangi özelliğine ulaşılabilir?',
    options: [
      'Siyasi görevleri askerliğe tercih ettiğine',
      'Yalnız kalabalık ordularla başarı kazandığına',
      'Barış görüşmelerine önem verdiğine',
      'Sorumluluk ve inisiyatif aldığına',
    ],
    correctIndex: 3,
    explanation:
      'Gönüllü harekete geçmesi ve emir beklemeden karar vermesi sorumluluk ve inisiyatif alma özelliğini gösterir.',
  },
  {
    id: 'ag1-ink-4',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    context: 'Bir öğrenci, Birinci Dünya Savaşı’nda Osmanlı Devleti’nin savaştığı cephelerle ilgili tablo hazırlamıştır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ink-04.png',
      alt: 'I. Dünya Savaşı cepheleri tablosu',
    },
    stem: 'Buna göre tabloda kaç numaralı bilgi yanlıştır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 1,
    explanation:
      'Irak Cephesi bir savunma cephesidir; saldırıyı petrol kaynaklarını ele geçirmek ve Rusya’yla birleşmek isteyen İngilizler başlatmıştır.',
  },
  {
    id: 'ag1-ink-5',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    context:
      'Mondros Ateşkes Antlaşması hükümleri:\n• Ordunun terhis edilmesi → savunma\n• Toros tünellerinin işgali → ulaşım\n• Telsiz ve telgrafın denetlenmesi → haberleşme\n• 7. madde → ?',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ink-05.png',
      alt: 'Mondros Ateşkes Antlaşması hükümleri ve etkiledikleri alanlar şeması',
    },
    stem: '“?” yerine yazılacak açıklama hangisi olmalıdır?',
    options: [
      'Azınlıkların Mebusan Meclisinde temsil edilmesi',
      'Osmanlı donanmasının güçlendirilmesi',
      'Kapitülasyonların kaldırılması',
      'İtilaf Devletleri’nin gerekli gördüğü her yeri işgal edebilmesi',
    ],
    correctIndex: 3,
    explanation:
      'Mondros’un 7. maddesi, İtilaf Devletleri’ne güvenliklerini tehlikede gördükleri herhangi bir stratejik noktayı işgal etme yetkisi veriyordu.',
  },
  {
    id: 'ag1-ink-6',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    context:
      'Trakya Paşaeli, Doğu Anadolu Müdafaa-i Hukuk ve İzmir Müdafaa-i Hukuk gibi bölgesel cemiyetler Sivas Kongresi’nde tek çatı altında birleştirilmiştir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ink-06.png',
      alt: 'Bölgesel cemiyetlerin Sivas Kongresi çatısı altında birleşmesi şeması',
    },
    stem: 'Sivas Kongresi’nde bu cemiyetlerin tek çatı altında birleştirilmesiyle öncelikle hangisi amaçlanmıştır?',
    options: [
      'Bölgesel cemiyetlerin birbiriyle yarışmasını sağlamak',
      'İşgalci devletlerle ticareti geliştirmek',
      'Millî Mücadele’yi tek elden ve ulusal düzeyde yürütmek',
      'Yeni bir seçim sistemi oluşturmak',
    ],
    correctIndex: 2,
    explanation:
      'Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti’nin kurulmasıyla dağınık çabalar birleştirilip Millî Mücadele tek elden yönetildi.',
  },
  {
    id: 'ag1-ink-7',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    context:
      'Amasya Genelgesi’nden ifadeler:\n1. Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.\n2. İstanbul Hükûmeti, üstlendiği sorumluluğu yerine getirememektedir.\n3. Sivas’ta millî bir kongre toplanacaktır.\n4. Her ilden halkın güvenini kazanmış üç temsilci yola çıkarılmalıdır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ink-07.png',
      alt: 'Amasya Genelgesi madde kartları (1–4)',
    },
    stem: 'Bu ifadelerden hangileri Millî Mücadele’nin gerekçesini açıklamaktadır?',
    options: ['1 ve 2', '1 ve 3', '2 ve 4', '3 ve 4'],
    correctIndex: 0,
    explanation:
      '1 ve 2. maddeler “neden mücadele ediyoruz?” sorusunun cevabı yani gerekçedir; 3 ve 4 ise yöntemi gösterir.',
  },
  {
    id: 'ag1-ink-8',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Orta',
    context:
      'Mustafa Kemal’in 1919’da izlediği yol:\n1: Samsun · 2: Havza · 3: Amasya · 4: Erzurum · 5: Sivas · 6: Ankara',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ink-08.png',
      alt: 'Mustafa Kemal’in 1919 yılında izlediği yolu gösteren şematik Türkiye haritası',
      size: 'wide',
    },
    stem: 'Numaralanmış şehirlerle ilgili aşağıdaki bilgilerden hangisi yanlıştır?',
    options: [
      '2 numaralı şehirde, işgallere karşı mitingler yapılmasını isteyen genelge yayımlanmıştır.',
      '5 numaralı şehirdeki kongreye yalnız doğu illerinin temsilcileri katılmıştır.',
      '4 numaralı şehirde, millî sınırlar içinde vatanın bölünmez bir bütün olduğu ilk kez kongre kararı olmuştur.',
      '6 numaralı şehir, Temsil Heyetinin merkezi olmuştur.',
    ],
    correctIndex: 1,
    explanation:
      'Yalnız doğu illerinin temsilcileri Erzurum Kongresi’ne (4) katılmıştır; Sivas Kongresi (5) tüm yurdu kapsayan ulusal bir kongredir.',
  },
  {
    id: 'ag1-ink-9',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    context: 'Misakımillî’de yer alan bir karar: “Siyasi, adli ve mali gelişmemizi engelleyen sınırlamalar kaldırılmalıdır.”',
    stem: 'Bu karar aşağıdakilerden hangisine karşı alınmıştır?',
    options: [
      'Azınlıklara tanınan eğitim hakkına',
      'Mebusan Meclisinin yeniden açılmasına',
      'Temsil Heyetinin çalışmalarına',
      'Yabancı devletlere tanınan kapitülasyonlara',
    ],
    correctIndex: 3,
    explanation:
      'Siyasi, adli ve mali alandaki her türlü ayrıcalık ve sınırlama kapitülasyonları ifade eder.',
  },
  {
    id: 'ag1-ink-10',
    subjectSlug: 'inkilap-tarihi',
    unitId: 'ink-2',
    difficulty: 'Temel',
    context:
      '23 Nisan 1920’de açılan Büyük Millet Meclisinde alınan kararlar:\n• Meclisin üstünde bir güç yoktur.\n• Yasama ve yürütme yetkileri Mecliste toplanmıştır.',
    stem: 'I. Millî egemenlik anlayışı benimsenmiştir.\nII. Güçler birliği ilkesi uygulanmıştır.\nIII. Çok partili siyasi hayata geçilmiştir.\nBu kararlara göre hangi yargılara ulaşılabilir?',
    options: ['Yalnız I', 'I ve II', 'II ve III', 'I, II ve III'],
    correctIndex: 1,
    explanation:
      'Meclisin üstünlüğü millî egemenliği (I), yasama ve yürütmenin toplanması güçler birliğini (II) gösterir. Çok partili hayatla ilgili karar yoktur.',
  },

  // ===================== DİN KÜLTÜRÜ VE AHLAK BİLGİSİ (10 Soru) =====================
  {
    id: 'ag1-din-1',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context:
      '1. Su, deniz seviyesinde 100 °C’de kaynar.\n2. Canlılar doğar, büyür ve ölür.\n3. Adaletin gözetilmediği toplumlarda huzur bozulur.',
    stem: 'Bu örnekler sırasıyla hangi yasalarla ilgilidir?',
    options: [
      'Biyolojik – fiziksel – toplumsal',
      'Fiziksel – biyolojik – toplumsal',
      'Fiziksel – toplumsal – biyolojik',
      'Toplumsal – biyolojik – fiziksel',
    ],
    correctIndex: 1,
    explanation:
      'Suyun kaynaması fiziksel, canlıların yaşam döngüsü biyolojik, toplumda adalet ve huzur ise toplumsal yasadır.',
  },
  {
    id: 'ag1-din-2',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context: 'Zehra, insanın iradesiyle ilgili örnekleri gruplandırmıştır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-02.png',
      alt: 'Sorumlu değildir / Sorumludur gruplandırma tablosu',
    },
    stem: 'Buna göre Zehra hangi örneğin yerini değiştirmelidir?',
    options: ['Göz rengi', 'Emanete sahip çıkması', 'Arkadaşını aldatması', 'Doğduğu yer'],
    correctIndex: 2,
    explanation:
      'Arkadaşını aldatmak cüzi iradeyle yapılan bir tercihtir; insan bundan sorumludur.',
  },
  {
    id: 'ag1-din-3',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context:
      'Hz. Peygamber’e bir kişi, devesini bağlamadan mı yoksa bağlayarak mı tevekkül etmesi gerektiğini sormuş; Hz. Peygamber ona önce devesini bağlamasını, sonra tevekkül etmesini öğütlemiştir. (Tirmizî, Kıyâmet, 60)',
    stem: 'Buna göre aşağıdakilerden hangisi doğru bir tevekkül örneğidir?',
    options: [
      'Tarlasını vaktinde süren, tohumunu eken ve sonucu Allah’tan bekleyen çiftçi',
      'Sınava çalışmadan “Kısmetimde ne varsa o olur.” diyen öğrenci',
      'Hastalanınca doktora gitmeyip iyileşmeyi bekleyen kişi',
      'Aracının bakımını yaptırmadan uzun yola çıkan sürücü',
    ],
    correctIndex: 0,
    explanation:
      'Doğru tevekkül, gerekli tedbirleri aldıktan ve elinden geleni yaptıktan sonra sonucu Allah’a bırakmaktır.',
  },
  {
    id: 'ag1-din-4',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context:
      '1. Allah’ın canlılara yeme, içme ve yararlanma için verdiği nimetler\n2. Canlılar için belirlenmiş yaşam süresinin sona erdiği an\n3. Bir amaca ulaşmak için harcanan çaba',
    stem: 'Bu açıklamalar sırasıyla hangi kavramlara aittir?',
    options: [
      'Ecel – ömür – rızık',
      'Emek – ecel – rızık',
      'Rızık – ömür – tevekkül',
      'Rızık – ecel – emek',
    ],
    correctIndex: 3,
    explanation:
      'Nimetler = rızık, yaşam süresinin sona erdiği an = ecel, harcanan çaba = emek.',
  },
  {
    id: 'ag1-din-5',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context: 'Hz. Musa’nın hayatından oluş sırasına göre kesitler:\nNil Nehri’ne bırakılması → Sarayda büyümesi → ? → Firavun’u tevhide çağırması',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-05.png',
      alt: 'Hz. Musa’nın hayatından oluş sırası şeması',
    },
    stem: 'Buna göre “?” ile gösterilen yere hangisi gelmelidir?',
    options: [
      'İsrailoğulları ile denizi geçmesi',
      'Firavun ve ordusunun boğulması',
      'Medyen’e gidip orada çalışması',
      'Kendisine Zebur’un indirilmesi',
    ],
    correctIndex: 2,
    explanation:
      'Saraydan ayrıldıktan sonra Hz. Musa Medyen’e gitmiş, peygamberlik görevi verildikten sonra Mısır’a dönüp Firavun’u tevhide çağırmıştır.',
  },
  {
    id: 'ag1-din-6',
    subjectSlug: 'din-kulturu',
    unitId: 'din-1',
    difficulty: 'Temel',
    context:
      'Ayet el-Kürsi’yi araştıran öğrenciler not almıştır:\n• Ayşe: Allah’tan başka ilah yoktur.\n• Bilal: Zekât verilecek kişiler\n• Cemre: Allah’ı uyku ve uyuklama tutmaz.\n• Davut: Allah’ın ilmi her şeyi kuşatır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-06.png',
      alt: 'Ayşe, Bilal, Cemre ve Davut’un Ayet el-Kürsi notları',
    },
    stem: 'Buna göre hangi öğrencinin notu Ayet el-Kürsi’de yer almaz?',
    options: ['Ayşe', 'Bilal', 'Cemre', 'Davut'],
    correctIndex: 1,
    explanation:
      'Zekât verilecek kişiler Tevbe suresi 60. ayette sayılır; Ayet el-Kürsi’de (Bakara 255) yer almaz.',
  },
  {
    id: 'ag1-din-7',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Orta',
    context: 'Zekât vermekle yükümlü dört kişinin mal varlığı ve hesapladığı zekât miktarı tablodadır.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-07.png',
      alt: 'Salih, Nuran, Yusuf ve Emine zekât hesap tablosu',
    },
    stem: 'Buna göre kim zekâtını yanlış hesaplamıştır?',
    options: ['Yusuf', 'Salih', 'Nuran', 'Emine'],
    correctIndex: 0,
    explanation:
      'Masrafla/ücretli suyla sulanan ürünün zekât oranı 1/20’dir. Yusuf 2000 / 20 = 100 kg buğday vermelidir; 200 kg yanlış hesaplamıştır.',
  },
  {
    id: 'ag1-din-8',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    context:
      'Dinimize göre kişi; bakmakla yükümlü olduğu anne, baba, büyükanne, büyükbaba, eş, çocuk ve torunlarına zekât veremez. Kenan Bey zengindir ve annesi, eşi, oğlu ile kardeşinin hepsi ihtiyaç sahibidir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-08.png',
      alt: 'Kenan Bey’in aile akrabalık şeması',
    },
    stem: 'Buna göre Kenan Bey, bu yakınlarından hangisine zekât verebilir?',
    options: ['Annesine', 'Eşine', 'Oğluna', 'Kardeşine'],
    correctIndex: 3,
    explanation:
      'Bakmakla yükümlü olunmayan ihtiyaç sahibi kardeşe zekât verilebilir.',
  },
  {
    id: 'ag1-din-9',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    context: 'Sadaka-i cariye, kişinin ölümünden sonra da insanların yararlanmaya devam ettiği iyiliktir.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-09.png',
      alt: 'Sadaka-i cariye örnek ikon kutuları',
    },
    stem: 'Buna göre aşağıdakilerden hangisi sadaka olduğu hâlde sadaka-i cariye değildir?',
    options: [
      'Köye çeşme yaptırmak',
      'Okul yapımına destek olmak',
      'Yol soran birine yardımcı olmak',
      'Yol kenarına meyve ağacı dikmek',
    ],
    correctIndex: 2,
    explanation:
      'Yol soran birine yardımcı olmak güzel bir sadakadır ancak süreklilik taşıyan (sadaka-i cariye) bir eser değildir.',
  },
  {
    id: 'ag1-din-10',
    subjectSlug: 'din-kulturu',
    unitId: 'din-2',
    difficulty: 'Temel',
    context:
      '“Mallarını Allah yolunda harcayanların durumu, yedi başak bitiren ve her başağında yüz tane bulunan bir tohuma benzer…” (Bakara suresi, 261. ayetten)',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/din-10.png',
      alt: 'Yedi başaklı bitki çizimi',
      size: 'compact',
    },
    stem: 'Aşağıdakilerden hangisi zekât ve sadakanın bireysel faydalarından biridir?',
    options: [
      'Cimrilik ve bencillik duygularından arındırması',
      'Zengin ile yoksul arasındaki farkı azaltması',
      'Toplumda güven ve dayanışmayı artırması',
      'Yoksulluk nedeniyle işlenen suçları azaltması',
    ],
    correctIndex: 0,
    explanation:
      'Cimrilik ve bencillikten arınmak bireysel; diğer üç seçenek toplumsal faydalardır.',
  },

  // ===================== İNGİLİZCE (10 Soru) =====================
  {
    id: 'ag1-ing-1',
    subjectSlug: 'ingilizce',
    unitId: 'ing-1',
    difficulty: 'Temel',
    context:
      '• Umay: She shares her food and books with everyone.\n• Kaan: He never gets angry and he is always relaxed.\n• Lara: She makes funny jokes all the time.\n• Berk: He always tells the truth and never tells his friends’ secrets.\n\nMira: “I need an honest and trustworthy friend.”',
    stem: 'Who is the best friend for Mira?',
    options: ['Umay', 'Kaan', 'Lara', 'Berk'],
    correctIndex: 3,
    explanation:
      'Doğruyu söyleyen ve sır tutan kişi (honest and trustworthy) Berk’tir.',
  },
  {
    id: 'ag1-ing-2',
    subjectSlug: 'ingilizce',
    unitId: 'ing-1',
    difficulty: 'Temel',
    context:
      'Invitation (Tuna): PICNIC DAY! Saturday, 14.00–17.00, Green Park.\n\nSelin’s diary – Saturday:\n10.00–12.00 swimming · 12.30 lunch with Mum · 15.00 dentist · 19.00 family dinner',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ing-02.png',
      alt: 'PICNIC DAY invitation card and Selin’s Saturday diary',
    },
    stem: 'What does Selin probably say to Tuna?',
    options: [
      '“I’d love to, but I have to see the dentist at that time.”',
      '“Sure, I’m not busy on Saturday afternoon.”',
      '“Sorry, I can’t. I’m going swimming at that time.”',
      '“That sounds great! See you at the park at 15.00.”',
    ],
    correctIndex: 0,
    explanation:
      'Piknik 14.00–17.00 arasında, Selin’in dişçi randevusu 15.00’tedir; bu yüzden nazikçe reddeder.',
  },
  {
    id: 'ag1-ing-3',
    subjectSlug: 'ingilizce',
    unitId: 'ing-1',
    difficulty: 'Temel',
    context:
      'Ozan: Hey Nehir! Are you busy tomorrow evening?\nNehir: No, not at all. Why?\nOzan: My cousins are in town. We’re going bowling. ----\nNehir: Yeah, why not? What time shall we meet?',
    stem: 'Which one completes the dialogue?',
    options: [
      'Who are your cousins?',
      'Did you like the bowling hall?',
      'Would you like to join us?',
      'How often do you go bowling?',
    ],
    correctIndex: 2,
    explanation:
      '“Yeah, why not? What time shall we meet?” cevabı bir davetin kabul edildiğini gösterir: “Would you like to join us?”',
  },
  {
    id: 'ag1-ing-4',
    subjectSlug: 'ingilizce',
    unitId: 'ing-2',
    difficulty: 'Temel',
    context: 'Zoe asked 40 teenagers: “What do you prefer doing in your free time?”',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ing-04.png',
      alt: 'Bar chart: Number of teenagers by free time activity',
    },
    stem: 'According to the chart, which one is correct?',
    options: [
      'Most of the teenagers prefer reading.',
      'More teenagers prefer listening to music than doing sports.',
      'Gaming is more popular than sports.',
      'Reading and gaming are equally popular.',
    ],
    correctIndex: 1,
    explanation:
      'Müzik dinleyenler (14) spor yapanlardan (10) fazladır.',
  },
  {
    id: 'ag1-ing-5',
    subjectSlug: 'ingilizce',
    unitId: 'ing-2',
    difficulty: 'Temel',
    context:
      'Hi, I’m Arda. I usually get up at seven and go to school by bus. After school, I hang out with my friends twice a week. I’m fond of rap music, but I can’t stand rock concerts because they are unbearable. I never play computer games on weekdays. I think blogs are ridiculous, so I would rather read a novel.',
    stem: 'Which one is correct about Arda?',
    options: [
      'He prefers reading novels to reading blogs.',
      'He meets his friends after school every day.',
      'He enjoys going to rock concerts.',
      'He plays computer games on Mondays.',
    ],
    correctIndex: 0,
    explanation:
      '“I would rather read a novel” ifadesi blog okumak yerine roman okumayı tercih ettiğini anlatır.',
  },
  {
    id: 'ag1-ing-6',
    subjectSlug: 'ingilizce',
    unitId: 'ing-3',
    difficulty: 'Temel',
    context:
      'The steps of a potato salad recipe are mixed up:\nI. Finally, put it on a plate and serve it cold.\nII. First, boil the potatoes for twenty minutes.\nIII. After that, add olive oil, salt and lemon, and mix them all.\nIV. Then, peel the potatoes and chop them.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ing-06.png',
      alt: 'Potato salad recipe illustrations and mixed-up steps (I–IV)',
    },
    stem: 'What is the correct order of the steps?',
    options: ['II – III – IV – I', 'IV – II – III – I', 'II – IV – I – III', 'II – IV – III – I'],
    correctIndex: 3,
    explanation:
      'First (II) → Then (IV) → After that (III) → Finally (I). Doğru sıra II – IV – III – I.',
  },
  {
    id: 'ag1-ing-7',
    subjectSlug: 'ingilizce',
    unitId: 'ing-3',
    difficulty: 'Temel',
    context: 'Defne wants to make a banana cake. She is checking the recipe and her kitchen.',
    visual: {
      kind: 'image',
      src: '/assets/aistudio/deneme1/ing-07.png',
      alt: 'Banana cake recipe and ingredients in Defne’s kitchen',
    },
    stem: 'What does Defne need to buy?',
    options: [
      'Some eggs and milk',
      'Some flour and a banana',
      'Some milk and a banana',
      'Some eggs and flour',
    ],
    correctIndex: 2,
    explanation:
      'Yumurta ve un yeterli; 100 ml süt (some milk) ve 1 muz (a banana) eksiktir.',
  },
  {
    id: 'ag1-ing-8',
    subjectSlug: 'ingilizce',
    unitId: 'ing-3',
    difficulty: 'Temel',
    context:
      'Emir: “I don’t like fried food because it is oily. I’m not keen on spicy dishes, either. I prefer grilled fish or boiled vegetables.”',
    stem: 'Which menu is the best for Emir?',
    options: [
      'French fries and fried chicken',
      'Grilled fish and boiled carrots',
      'Spicy beans and fried potatoes',
      'Hot chilli soup and fish and chips',
    ],
    correctIndex: 1,
    explanation:
      'Kızartma ve baharatlı yiyecekleri sevmediğinden ızgara balık ve haşlanmış havuç (B) en uygun menüdür.',
  },
  {
    id: 'ag1-ing-9',
    subjectSlug: 'ingilizce',
    unitId: 'ing-4',
    difficulty: 'Temel',
    context:
      'Secretary: Good morning. Star Language School. How can I help you?\nMr Acar: Good morning. This is Murat Acar. May I speak to Ms Tuna, please?\nSecretary: I’m afraid she is in a meeting at the moment. ----\nMr Acar: Yes, please. Could you tell her to call me back?',
    stem: 'Which one completes the conversation?',
    options: [
      'Would you like to order something?',
      'Who is calling, please?',
      'Would you like to leave a message?',
      'Can you hold on a minute, please?',
    ],
    correctIndex: 2,
    explanation:
      '“Yes, please. Could you tell her to call me back?” mesaj bırakma teklifine (“Would you like to leave a message?”) verilen cevaptır.',
  },
  {
    id: 'ag1-ing-10',
    subjectSlug: 'ingilizce',
    unitId: 'ing-4',
    difficulty: 'Temel',
    context:
      'Can: Hello, this is Can. Is Ece there?\nEla: Hi, Can. She isn’t available now. She’ll be home at six.\nCan: OK. I’ll call back at half past six. Please tell her the concert tickets are ready.\nEla: All right. I’ll tell her.',
    stem: 'Which note does Ela write?',
    options: [
      '“Ece, Can called. The tickets are ready. He’ll call you again at 6.30.”',
      '“Ece, Can called. Please call him at six.”',
      '“Can, Ece called. She’ll be home at 6.30.”',
      '“Ece, Can called. He wants you to buy the concert tickets.”',
    ],
    correctIndex: 0,
    explanation:
      'Can aradı, biletlerin hazır olduğunu söyledi ve 6.30’da tekrar arayacak.',
  },
];
