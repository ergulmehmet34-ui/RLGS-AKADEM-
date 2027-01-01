import { SubjectSlug } from '../types/lgs';

export type PrintableCategory = 'poster' | 'workbook' | 'tracker';

export interface PrintableSheetBlock {
  title: string;
  subtitle?: string;
  layout?: 'full' | 'half';
  kind:
    | 'list'
    | 'table'
    | 'timeline'
    | 'formulas'
    | 'planner-grid'
    | 'tracker-grid'
    | 'optical-sheet';
  opticalVariant?: 'lgs-8' | 'grade-7';
  items?: { label: string; detail: string; badge?: string }[];
  headers?: string[];
  rows?: string[][];
  note?: string;
}

export interface PrintableSheet {
  id: string;
  category: PrintableCategory;
  subjectSlug?: SubjectSlug;
  badgeText: string;
  accentHex: string;
  title: string;
  subtitle: string;
  summary: string;
  pageFormat: string;
  originalPdfUrl?: string;
  linkedExamMode?: string;
  tip?: string;
  blocks: PrintableSheetBlock[];
}

export const PRINTABLE_SHEETS: PrintableSheet[] = [
  {
    id: 'tr-poster',
    category: 'poster',
    subjectSlug: 'turkce',
    badgeText: 'Türkçe · A4 Özet Afiş',
    accentHex: '#BE123C',
    title: 'Fiilimsiler ve Söz Sanatları',
    subtitle: '8. Sınıf Türkçe · Hızlı Başvuru Duvar Afişi',
    summary:
      'İsim-fiil, sıfat-fiil, zarf-fiil ekleri, kalıcı ad uyarıları ve LGS’de sık çıkan söz sanatları tek sayfada.',
    pageFormat: 'A4 Dikey',
    tip: 'Fiilimsi ararken önce çekimli yüklemi ayır; fiil kök/gövdesine eklenen ve kip-kişi almayan sözcükleri kontrol et.',
    blocks: [
      {
        title: '1. Fiilimsi Türleri ve Temel Ekleri',
        kind: 'table',
        layout: 'full',
        headers: ['Tür', 'Ekler', 'Görev / İpucu', 'Örnek'],
        rows: [
          [
            'İsim-Fiil (Mastar)',
            '-ma / -me, -ış / -iş / -uş / -üş, -mak / -mek',
            'Eylemin adı olur; olumsuzluk eki (-ma) ile karıştırma.',
            'Kitap okumak zihni dinlendirir.',
          ],
          [
            'Sıfat-Fiil (Ortaç)',
            '-an, -ası, -mez, -ar, -dik, -ecek, -miş',
            'İsmi niteler; adlaşmış sıfat-fiil olabilir.',
            'Koşan çocuk, tanıdık yüzler.',
          ],
          [
            'Zarf-Fiil (Ulaç)',
            '-ken, -alı, -asiye, -ip, -arak, -dıkça, -e/-a, -madan, -ince, -casına, -meksizin',
            'Cümleye zaman veya durum anlamı katar.',
            'Gülerek içeri girdi; yağmur yağınca döndük.',
          ],
        ],
        note: 'Dikkat: Dolma, dondurma, çakmak, ekmek, yarışma gibi kalıplaşmış sözcükler eylem anlamını yitirdiyse kalıcı addır, fiilimsi değildir.',
      },
      {
        title: '2. Sık Sorulan Söz Sanatları',
        kind: 'table',
        layout: 'full',
        headers: ['Söz Sanatı', 'Kısa Tanım', 'Anahtar İpucu', 'Örnek Cümle'],
        rows: [
          [
            'Benzetme (Teşbih)',
            'Zayıf olanı güçlüye benzetme',
            'gibi, kadar, andırır',
            'Çocuk, aslan gibi cesur davrandı.',
          ],
          [
            'Kişileştirme (Teşhis)',
            'İnsan özelliğini cansıza/hayvana verme',
            'güler, ağlar, fısıldar',
            'Yorgun ağaçlar rüzgârla sohbet ediyordu.',
          ],
          [
            'Konuşturma (İntak)',
            'İnsan dışındaki varlığı konuşturma',
            'tırnak / alıntı söz',
            'Minik serçe: “Bahar geliyor!” diye seslendi.',
          ],
          [
            'Abartma (Mübalağa)',
            'Bir durumu olduğundan çok büyütme/küçültme',
            'gerçek dışı ölçü',
            'Bir ah çeksem karşıki dağlar yıkılır.',
          ],
          [
            'Karşıtlık (Tezat)',
            'Zıt kavramları aynı ifadede kullanma',
            'karşıt iki anlam',
            'Ağlarım hatıra geldikçe gülüştüklerimiz.',
          ],
        ],
      },
      {
        title: '3. Paragraf Çözerken 4 Altın Adım',
        kind: 'list',
        layout: 'half',
        items: [
          {
            label: 'Soru kökünü önce oku',
            detail: 'Olumsuz köklere (“değinilmemiştir, çıkarılamaz”) özellikle dikkat et.',
          },
          {
            label: 'Anahtar kelimeleri çiz',
            detail: 'Geçiş ve bağlantı ifadeleri (“ancak, oysa, kısacası”) yön değiştirir.',
          },
          {
            label: 'Kendi yorumunu katma',
            detail: 'Sadece metinde verilen bilgiye göre karar ver.',
          },
          {
            label: 'Başlık–konu–ana düşünceyi ayır',
            detail: 'Konu “ne anlatılıyor?”, ana düşünce “yazar ne mesaj veriyor?” sorusudur.',
          },
        ],
      },
      {
        title: '4. Anlatıcı Türleri Hızlı Kontrol',
        kind: 'list',
        layout: 'half',
        items: [
          {
            label: '1. Kişi (Ben / Biz)',
            detail: 'Anlatıcı olayın içindedir: “gittim, gördüm, hissettik”.',
          },
          {
            label: '3. Kişi (O / Onlar)',
            detail: 'Anlatıcı olayın dışından gözlemler: “geldi, baktı, koştular”.',
          },
          {
            label: 'Gerçek Unsur',
            detail: 'Günlük hayatta yaşanması mümkün olay, yer ve kişiler.',
          },
          {
            label: 'Kurgusal Unsur',
            detail: 'Olağanüstü olaylar, hayal ürünü varlıklar ve mekânlar.',
          },
        ],
      },
    ],
  },
  {
    id: 'mat-poster',
    category: 'poster',
    subjectSlug: 'matematik',
    badgeText: 'Matematik · A4 Formül Afişi',
    accentHex: '#0F2D59',
    title: 'Üslü ve Kareköklü İfadeler',
    subtitle: '8. Sınıf Matematik · Formül ve Tam Kare Tablosu',
    summary:
      'Üslü ifade kuralları, bilimsel gösterim, 1–20 tam kare sayılar ve kareköklü dört işlem özeti.',
    pageFormat: 'A4 Dikey',
    tip: 'Üslü sorularda tabanları aynı sayıya (ör. 2, 3 veya 5 tabanına) çevirmek işlemlerin çoğunu saniyeler içinde çözer.',
    blocks: [
      {
        title: '1. Üslü İfadelerde Temel Kurallar',
        kind: 'formulas',
        layout: 'full',
        items: [
          { label: 'Negatif Üs', detail: 'a⁻ⁿ = 1 / aⁿ  (a ≠ 0)' },
          { label: 'Üssün Üssü', detail: '(aᵐ)ⁿ = aᵐ·ⁿ' },
          { label: 'Çarpma (Aynı Taban)', detail: 'aᵐ · aⁿ = aᵐ⁺ⁿ' },
          { label: 'Bölme (Aynı Taban)', detail: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' },
          { label: 'Çarpma (Aynı Üs)', detail: 'aⁿ · bⁿ = (a · b)ⁿ' },
          { label: 'Bölme (Aynı Üs)', detail: 'aⁿ ÷ bⁿ = (a ÷ b)ⁿ' },
          { label: 'Sıfırıncı Kuvvet', detail: 'a⁰ = 1  (a ≠ 0)' },
          { label: 'Bilimsel Gösterim', detail: 'a · 10ⁿ   (1 ≤ |a| < 10)' },
        ],
      },
      {
        title: '2. Ezbere Bilinmesi Gereken Tam Kare Sayılar (1² – 20²)',
        kind: 'table',
        layout: 'full',
        headers: ['n', 'n²', 'n', 'n²', 'n', 'n²', 'n', 'n²'],
        rows: [
          ['1', '1', '6', '36', '11', '121', '16', '256'],
          ['2', '4', '7', '49', '12', '144', '17', '289'],
          ['3', '9', '8', '64', '13', '169', '18', '324'],
          ['4', '16', '9', '81', '14', '196', '19', '361'],
          ['5', '25', '10', '100', '15', '225', '20', '400'],
        ],
      },
      {
        title: '3. Kareköklü İfadeler Kuralları',
        kind: 'formulas',
        layout: 'half',
        items: [
          { label: 'Kök Dışına Çıkarma', detail: '√(a² · b) = a√b' },
          { label: 'Kök İçine Alma', detail: 'a√b = √(a² · b)' },
          { label: 'Çarpma', detail: 'a√b · c√d = (a·c)√(b·d)' },
          { label: 'Bölme', detail: 'a√b ÷ c√d = (a/c)√(b/d)' },
          { label: 'Toplama / Çıkarma', detail: 'a√x ± b√x = (a ± b)√x' },
        ],
        note: 'Kök içleri aynı değilse toplama ve çıkarma doğrudan yapılamaz; önce a√b biçimine getir.',
      },
      {
        title: '4. EBOB – EKOK & Hızlı Hatırlatmalar',
        kind: 'list',
        layout: 'half',
        items: [
          {
            label: 'EBOB (Parçalama)',
            detail: 'Büyükten küçüğe bölme, eşit poşetleme, direk dikme sorularında.',
          },
          {
            label: 'EKOK (Birleştirme)',
            detail: 'Küçükten büyüğe nöbet, zil, birlikte hareket sorularında.',
          },
          {
            label: 'Temel Özdeşlik',
            detail: 'EBOB(a, b) · EKOK(a, b) = a · b',
          },
          {
            label: 'Aralarında Asal',
            detail: 'Ortak böleni yalnızca 1 olan sayılar; 1 tüm sayılarla aralarında asaldır.',
          },
        ],
      },
    ],
  },
  {
    id: 'fen-poster',
    category: 'poster',
    subjectSlug: 'fen-bilimleri',
    badgeText: 'Fen Bilimleri · A4 Özet Afiş',
    accentHex: '#047857',
    title: 'Basınç ve Basit Makineler',
    subtitle: '8. Sınıf Fen Bilimleri · Fizik İlkeleri Hızlı Kartı',
    summary:
      'Katı, sıvı, gaz basıncı formülleri ile makaralar, kaldıraçlar, eğik düzlem, çıkrık ve vida özet tablosu.',
    pageFormat: 'A4 Dikey',
    tip: 'Hiçbir basit makine işten veya enerjiden kazanç sağlamaz; kuvvetten kazanç varsa yoldan aynı oranda kayıp vardır.',
    blocks: [
      {
        title: '1. Basınç Türleri Karşılaştırma Tablosu',
        kind: 'table',
        layout: 'full',
        headers: ['Basınç Türü', 'Bağlı Olduğu Değişkenler', 'Günlük Yaşam Örneği'],
        rows: [
          [
            'Katı Basıncı  (P = G / S)',
            'Ağırlık (doğru orantılı), temas yüzeyi (ters orantılı)',
            'Bıçakların bilenmesi, kar ayakkabısı, kamyon tekeri sayısı',
          ],
          [
            'Sıvı Basıncı  (P = h · d · g)',
            'Derinlik h ve yoğunluk d (kabın şekline bağlı değildir)',
            'Baraj duvarlarının altının kalın yapılması, dalgıç elbiseleri',
          ],
          [
            'Açık Hava Basıncı (P₀)',
            'Deniz seviyesinden yükseklik arttıkça azalır (0°C, 76 cmHg)',
            'Pipetle meyve suyu içmek, vantuzun cama yapışması',
          ],
          [
            'Kapalı Kap Gaz Basıncı',
            'Sıcaklık ↑ → P ↑, hacim ↓ → P ↑, tanecik sayısı ↑ → P ↑',
            'Deodorant tüpleri, otomobil lastiği, düdüklü tencere',
          ],
        ],
      },
      {
        title: '2. Basit Makineler Özellik Tablosu',
        kind: 'table',
        layout: 'full',
        headers: ['Basit Makine', 'Kuvvetten Kazanç', 'Yoldan Durum', 'Kullanım Örneği'],
        rows: [
          [
            'Sabit Makara',
            'Yok (F = P)',
            'Yok (yön değiştirir)',
            'Bayrak direği, perde ipi',
          ],
          [
            'Hareketli Makara',
            'Var (2 kat, F = P/2)',
            '2 kat kayıp',
            'İnşaat vinç kancası',
          ],
          [
            'Palanga',
            'Var (yük taşıyan ip sayısı)',
            'Kuvvet kazancı kadar kayıp',
            'Ağır yük kaldırma vinçleri',
          ],
          [
            'Eğik Düzlem',
            'Var (P·h = F·L)',
            'Kayıp var',
            'Engelli rampası, dağ yolu',
          ],
          [
            'Çıkrık',
            'Var (R > r ise F = P·r/R)',
            'Kayıp var',
            'Kuyu çıkrığı, direksiyon, kapı kolu',
          ],
          [
            'Vida',
            'Var (vida adımı a küçüldükçe ↑)',
            'Kayıp var',
            'Marangoz vidası, kriko',
          ],
        ],
      },
      {
        title: '3. DNA & Mevsimler Kısa Hatırlatma',
        kind: 'list',
        layout: 'half',
        items: [
          {
            label: 'Eksen Eğikliği (23°27′)',
            detail: 'Mevsimlerin ve gece–gündüz süresi farklarının temel sebebidir.',
          },
          {
            label: '21 Haziran / 21 Aralık',
            detail: '21 Haziran’da K.Y.K. en uzun gündüz; 21 Aralık’ta en uzun gece.',
          },
          {
            label: 'Nükleotid Yapısı',
            detail: 'Fosfat + Deoksiriboz Şekeri + Organik Baz (A=T, G≡C).',
          },
        ],
      },
      {
        title: '4. Asit – Baz & Madde Hızlı Tablo',
        kind: 'list',
        layout: 'half',
        items: [
          {
            label: 'Asitler (pH 0 – 7)',
            detail: 'Tadı ekşi, mavi turnusolu kırmızıya çevirir (limon, sirke, HCl).',
          },
          {
            label: 'Bazlar (pH 7 – 14)',
            detail: 'Tadı acı, ele kayganlık verir, kırmızı turnusolu maviye çevirir (sabun, NaOH).',
          },
          {
            label: 'Kütle Korunumu',
            detail: 'Kimyasal tepkimede girenler toplam kütlesi = ürünler toplam kütlesi.',
          },
        ],
      },
    ],
  },
  {
    id: 'ink-poster',
    category: 'poster',
    subjectSlug: 'inkilap-tarihi',
    badgeText: 'İnkılap Tarihi · A4 Kronoloji',
    accentHex: '#C2410C',
    title: 'Millî Mücadele Kronoloji ve İlkeler',
    subtitle: '8. Sınıf T.C. İnkılap Tarihi · 1918–1923 Çizelgesi',
    summary:
      'Mondros’tan Cumhuriyet’in ilanına kritik tarihler ve altı Atatürk ilkesinin sınav anahtar kelimeleri.',
    pageFormat: 'A4 Dikey',
    tip: 'Sıralama sorularında kongrelerin kronolojisi sık çıkar: Havza → Amasya → Erzurum → Sivas → TBMM.',
    blocks: [
      {
        title: '1. Millî Mücadele Dönüm Noktaları (1918 – 1923)',
        kind: 'timeline',
        layout: 'full',
        items: [
          { badge: '30 Eki 1918', label: 'Mondros Ateşkes Antlaşması', detail: '7. ve 24. maddelerle Osmanlı fiilen sona erdi.' },
          { badge: '19 May 1919', label: 'Samsun’a Çıkış', detail: 'Mustafa Kemal Millî Mücadele’yi başlattı.' },
          { badge: '28 May 1919', label: 'Havza Genelgesi', detail: 'İlk kez işgallere karşı miting ve protesto çağrısı yapıldı.' },
          { badge: '22 Haz 1919', label: 'Amasya Genelgesi', detail: 'Kurtuluş Savaşı’nın amacı, gerekçesi ve yöntemi belirlendi.' },
          { badge: '23 Tem 1919', label: 'Erzurum Kongresi', detail: '“Millî sınırlar içinde vatan bir bütündür, bölünemez.”' },
          { badge: '4 Eyl 1919', label: 'Sivas Kongresi', detail: 'Tüm cemiyetler tek çatı altında birleştirildi; manda reddedildi.' },
          { badge: '23 Nis 1920', label: 'TBMM’nin Açılması', detail: 'Millî egemenliğe dayalı yeni Türk devletinin temeli atıldı.' },
          { badge: '10 Ağu 1920', label: 'Sevr Antlaşması', detail: 'Hukuken geçersiz; TBMM tarafından reddedildi.' },
          { badge: '3 Ara 1920', label: 'Gümrü Antlaşması', detail: 'TBMM’nin ilk askerî ve siyasi başarısı (Doğu Cephesi).' },
          { badge: '23 Ağu 1921', label: 'Sakarya Meydan Muharebesi', detail: 'Savunmadan taarruza geçiş; Gazilik ve Mareşallik ünvanı.' },
          { badge: '26 Ağu 1922', label: 'Büyük Taarruz & Başkomutanlık', detail: '9 Eylül 1922’de İzmir kurtarıldı.' },
          { badge: '11 Eki 1922', label: 'Mudanya Ateşkes Antlaşması', detail: 'Sıcak çatışma sona erdi; İstanbul ve Boğazlar savaşılmadan alındı.' },
          { badge: '24 Tem 1923', label: 'Lozan Barış Antlaşması', detail: 'Yeni Türk devletinin tam bağımsızlığı dünyaya kabul ettirildi.' },
          { badge: '29 Eki 1923', label: 'Cumhuriyet’in İlanı', detail: 'Yönetim biçimi kesinleşti; ilk Cumhurbaşkanı Mustafa Kemal.' },
        ],
      },
      {
        title: '2. Altı Atatürk İlkesi — Anahtar Kelimeler',
        kind: 'table',
        layout: 'full',
        headers: ['İlke', 'Anahtar Kelimeler', 'Temel İnkılap Örneği'],
        rows: [
          ['Cumhuriyetçilik', 'Seçim, oy, meclis, ulusal egemenlik, demokrasi', 'TBMM’nin açılması, Saltanatın kaldırılması'],
          ['Milliyetçilik', 'Türk, millî kültür, dil, tarih, tam bağımsızlık', 'TDT, TTK, Kabotaj Kanunu, İstiklal Marşı'],
          ['Halkçılık', 'Eşitlik, sosyal devlet, ayrıcalıkların kalkması', 'Soyadı Kanunu, Kadınlara seçme–seçilme'],
          ['Laiklik', 'Akıl, bilim, din ve vicdan özgürlüğü, devlet işleri', 'Halifeliğin kaldırılması, Medeni Kanun'],
          ['Devletçilik', 'Ekonomi, fabrika, kalkınma planı, yatırım', 'Sümerbank, 1. Beş Yıllık Sanayi Planı'],
          ['İnkılapçılık', 'Çağdaşlaşma, yenilik, dinamizm, süreklilik', 'Harf İnkılabı, Ölçü ve takvim değişikliği'],
        ],
      },
    ],
  },
  {
    id: 'din-poster',
    category: 'poster',
    subjectSlug: 'din-kulturu',
    badgeText: 'Din Kültürü · A4 Özet Afiş',
    accentHex: '#A16207',
    title: 'Evrensel Yasalar, Zekât ve 5 Temel Değer',
    subtitle: '8. Sınıf Din Kültürü ve Ahlak Bilgisi · Özet Tablo',
    summary:
      'Kader–kaza kavramları, zekât oranları tablosu, Tevbe 60. ayet ve Zarurat-ı Hamse özet afişi.',
    pageFormat: 'A4 Dikey',
    tip: 'Zekât oranı sorularında “emek + sulama masrafı” arttıkça zekât oranının düştüğünü (1/10 → 1/20) hatırla.',
    blocks: [
      {
        title: '1. Evrensel Yasalar (Sünnetullah)',
        kind: 'table',
        layout: 'full',
        headers: ['Yasa Türü', 'Kapsam', 'Örnekler'],
        rows: [
          ['Fiziksel Yasalar', 'Madde ve enerjinin oluşumu, değişimi ve hareketi', 'Suyun kaldırma kuvveti, yer çekimi, mevsimler'],
          ['Biyolojik Yasalar', 'Canlıların doğumu, gelişimi, üremesi ve yapısı', 'Fotosentez, kalbin kan pompalaması, balık solungacı'],
          ['Toplumsal Yasalar', 'İnsan ve toplum ilişkilerini düzenleyen ilkeler', 'Adalet, göç nedenleri, dayanışma, kul hakkı'],
        ],
      },
      {
        title: '2. Zekât Oranları Hızlı Tablosu',
        kind: 'table',
        layout: 'full',
        headers: ['Mal Türü', 'Nisap / Ölçü', 'Zekât Oranı'],
        rows: [
          ['Altın, Para, Ticaret Malı', '85 gr altın değerinde ve üzeri (1 yıl bekler)', '1 / 40  (%2,5)'],
          ['Toprak Ürünleri (Emeksiz / Yağmur)', 'Hasat zamanı verilir (Öşür)', '1 / 10  (%10)'],
          ['Toprak Ürünleri (Sulama / Masraflı)', 'Hasat zamanı verilir', '1 / 20  (%5)'],
          ['Madenler', 'Nisap beklenmeden çıkarıldığında', '1 / 5   (%20)'],
          ['Büyükbaş Hayvan (Sığır / Manda)', '30 – 39 arası hayvan', '1 adet iki yaşında buzağı'],
          ['Küçükbaş Hayvan (Koyun / Keçi)', '40 – 120 arası hayvan', '1 adet koyun veya keçi'],
        ],
        note: 'Zekât verilebilecek 8 sınıf Tevbe Suresi 60. ayette sayılır: yoksullar, düşkünler, zekât memurları, kalbi İslam’a ısındırılanlar, köleler, borçlular, Allah yolundakiler, yolda kalmışlar.',
      },
      {
        title: '3. Dinin Korumayı Amaçladığı 5 Temel Değer',
        kind: 'list',
        layout: 'half',
        items: [
          { label: 'Canın Korunması', detail: 'İnsan yaşamına saygı, iş güvenliği, şiddetten kaçınma.' },
          { label: 'Aklın Korunması', detail: 'Alkol ve uyuşturucudan uzak durma, ilim öğrenme.' },
          { label: 'Malın Korunması', detail: 'Hırsızlık, faiz ve israftan kaçınma; helal kazanç.' },
          { label: 'Neslin Korunması', detail: 'Aile kurumunun güçlendirilmesi, çocukların eğitimi.' },
          { label: 'Dinin Korunması', detail: 'Doğru inanç, hurafelerden uzak durma, vicdan özgürlüğü.' },
        ],
      },
      {
        title: '4. Kader ile İlgili Anahtar Kavramlar',
        kind: 'list',
        layout: 'half',
        items: [
          { label: 'Külli İrade', detail: 'Allah’ın sınırsız iradesi (doğum yeri, cinsiyet, evren).' },
          { label: 'Cüzi İrade', detail: 'İnsana verilen sınırlı seçme ve sorumluluk alanı.' },
          { label: 'Tevekkül', detail: 'Elinden gelen tedbiri alıp sonucu Allah’a bırakmak.' },
          { label: 'Sadaka-i Cariye', detail: 'Öldükten sonra da sevabı süren hayır (okul, çeşme, faydalı ilim).' },
        ],
      },
    ],
  },
  {
    id: 'eng-poster',
    category: 'poster',
    subjectSlug: 'ingilizce',
    badgeText: 'İngilizce · A4 Kalıp Afişi',
    accentHex: '#6D28D9',
    title: 'Key Phrases & Vocabulary (Units 1–5)',
    subtitle: '8. Sınıf İngilizce · Sınavda En Sık Çıkan Kalıplar',
    summary:
      'Davet–kabul–red kalıpları, tercih cümleleri, mutfak fiilleri, telefon ve internet kelimeleri tek sayfada.',
    pageFormat: 'A4 Dikey',
    tip: 'Davet sorularında “excuse (bahane)” ifadesine dikkat et: reddederken sebep bildirilir (“I have to study for my exam”).',
    blocks: [
      {
        title: '1. Unit 1 · Friendship — Making, Accepting & Refusing Invitations',
        kind: 'table',
        layout: 'full',
        headers: ['Inviting (Davet Etme)', 'Accepting (Kabul Etme)', 'Refusing (Reddetme)'],
        rows: [
          ['Would you like to join us?', 'Sure, that sounds awesome!', 'I’d love to, but I’m busy.'],
          ['How about / What about + V-ing?', 'Yeah, I’d love to.', 'Sorry, I can’t make it.'],
          ['Shall we go to the cinema?', 'Why not? Great idea!', 'I’m afraid I can’t.'],
          ['Do you want to come over?', 'Count me in! / Definitely.', 'Thanks for asking, maybe later.'],
        ],
      },
      {
        title: '2. Unit 2 · Teen Life — Expressing Preferences & Likes',
        kind: 'formulas',
        layout: 'full',
        items: [
          { label: 'Prefer + Noun / V-ing', detail: 'I prefer rock music to pop. / I prefer reading to watching TV.' },
          { label: 'Fond of / Keen on / Into', detail: 'She is keen on camping. (Çok meraklı / ilgili)' },
          { label: 'Can’t stand', detail: 'I can’t stand loud music. (Hiç katlanamamak)' },
          { label: 'Frequency Adverbs', detail: 'always → usually → often → sometimes → rarely → never' },
        ],
      },
      {
        title: '3. Unit 3 · In the Kitchen — Verbs & Sequencing Words',
        kind: 'list',
        layout: 'half',
        items: [
          { label: 'Pişirme Yöntemleri', detail: 'boil (haşlamak), fry (kızartmak), bake (fırında), grill (ızgara), steam (buharda).' },
          { label: 'Hazırlık Fiilleri', detail: 'chop (doğramak), dice (küp kesmek), slice (dilimlemek), peel (soymak), grate (rendelemek).' },
          { label: 'Tat Sıfatları', detail: 'sweet (tatlı), salty (tuzlu), sour (ekşi), spicy (baharatlı), bitter (acı).' },
          { label: 'Sıralama Sözcükleri', detail: 'First → Second → Next → Then → After that → Finally.' },
        ],
      },
      {
        title: '4. Units 4 & 5 · On the Phone & Internet Safety',
        kind: 'list',
        layout: 'half',
        items: [
          { label: 'Hold on a moment', detail: 'Bir saniye hatta kalın, bağlıyorum.' },
          { label: 'Is he/she available?', detail: 'Müsait mi? / Görüşebilir miyim?' },
          { label: 'It’s a bad line', detail: 'Hat kötü, sesiniz kesiliyor.' },
          { label: 'Safety Rule', detail: 'Never share passwords or personal information online.' },
        ],
      },
    ],
  },
  {
    id: 'weekly-planner-sheet',
    category: 'tracker',
    badgeText: 'Yazdırılabilir Şablon · A4',
    accentHex: '#0F2D59',
    title: 'Haftalık LGS Çalışma Planı',
    subtitle: 'Boş Şablon · Masaya Asılabilir ve Kalemle Doldurulabilir',
    summary:
      'Pazartesi’den Pazar’a ders, konu, hedef soru sayısı, çalışma süresi ve tamamlandı kutularıyla haftalık çizelge.',
    pageFormat: 'A4 Dikey',
    tip: 'Her pazar akşamı gelecek haftanın hedeflerini kalemle doldur; her gün bitirdikçe ✓ kutusunu işaretle.',
    blocks: [
      {
        title: 'Haftalık Program Çizelgesi',
        kind: 'planner-grid',
        layout: 'full',
      },
    ],
  },
  {
    id: 'exam-tracker-sheet',
    category: 'tracker',
    badgeText: 'Yazdırılabilir Şablon · A4',
    accentHex: '#D97706',
    title: 'LGS Deneme Net ve Puan Takip Çizelgesi',
    subtitle: '15 Denemelik Gelişim Tablosu · Net = Doğru − (Yanlış ÷ 3)',
    summary:
      'Her denemeden sonra ders bazlı netlerini, toplam puanını ve eksik kaldığın konuyu kaydedip gelişimini izle.',
    pageFormat: 'A4 Dikey',
    tip: 'Netin düşük çıktığı her derste en çok yanlış yaptığın tek konuyu not al ve aynı hafta Yanlış Defteri’nden tekrar et.',
    blocks: [
      {
        title: 'Deneme Takip Tablosu',
        kind: 'tracker-grid',
        layout: 'full',
      },
    ],
  },
  {
    id: 'optical-sheet-lgs-8',
    category: 'tracker',
    badgeText: 'Yazdırılabilir Optik · A4',
    accentHex: '#0F2D59',
    title: '8. Sınıf LGS Optik Cevap Kâğıdı',
    subtitle: 'Sözel (50 Soru) + Sayısal (40 Soru) · Toplam 90 Soruluk A4 Form',
    summary:
      'Türkçe, İnkılap Tarihi, Din Kültürü, İngilizce, Matematik ve Fen Bilimleri için ayrı kutular, kitapçık türü ve net tablosuyla yazdırılabilir optik form.',
    pageFormat: 'A4 Dikey',
    tip: 'Kurşun kalemle dairelerin dışına taşırmadan koyu ve tam doldur; her bölüm sonunda boş bıraktığın soruları mutlaka kontrol et.',
    blocks: [
      {
        title: '8. Sınıf LGS Optik Kodlama Alanı',
        kind: 'optical-sheet',
        opticalVariant: 'lgs-8',
        layout: 'full',
      },
    ],
  },
  {
    id: 'optical-sheet-grade-7',
    category: 'tracker',
    badgeText: 'Yazdırılabilir Optik · A4',
    accentHex: '#064E3B',
    title: '7. Sınıf Yeni Nesil Optik Cevap Kâğıdı',
    subtitle: 'Sözel (50 Soru) + Sayısal (40 Soru) · Maarif Modeli A4 Form',
    summary:
      'Türkçe, Sosyal Bilgiler, Din Kültürü, İngilizce, Matematik ve Fen Bilimleri dersleri için hazır A4 optik cevap kâğıdı.',
    pageFormat: 'A4 Dikey',
    tip: 'Cevaplarını soru kitapçığından kaydırmadan her 5 soruda bir soru numarasını kontrol ederek kodla.',
    blocks: [
      {
        title: '7. Sınıf Optik Kodlama Alanı',
        kind: 'optical-sheet',
        opticalVariant: 'grade-7',
        layout: 'full',
      },
    ],
  },
  {
    id: 'fen-1-workbook',
    category: 'workbook',
    subjectSlug: 'fen-bilimleri',
    badgeText: 'Fen Bilimleri · Çalışma Fasikülü',
    accentHex: '#047857',
    title: 'Mevsimler ve İklim · Çalışma Fasikülü',
    subtitle: '8. Sınıf 1. Ünite · Konu Özeti, Etkinlikler ve Testler',
    summary:
      'Özet tablolar, kalemle çözülebilir etkinlikler, 16 tarama sorusu, cevap anahtarı ve öz-değerlendirme tablosu içeren 8 sayfalık A4 çalışma fasikülü.',
    pageFormat: 'A4 Dikey · 8 Sayfa',
    originalPdfUrl: '/assets/aistudio/MEVSI_MLERVEI_KLI_MSON_08610f37.pdf',
    linkedExamMode: 'fen-1-deneme-1',
    blocks: [],
  },
];

export function getPrintableById(id: string): PrintableSheet | undefined {
  return PRINTABLE_SHEETS.find((item) => item.id === id);
}

export function getPosterIdBySubject(slug: SubjectSlug): string | undefined {
  return PRINTABLE_SHEETS.find(
    (item) => item.category === 'poster' && item.subjectSlug === slug
  )?.id;
}
