import { QuizQuestion } from '../types/lgs';

export const FEN_UNIT1_DENEME1_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fen1-d1-q1',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q1',
      title: 'Şekil: Karadan denize doğru esen meltem',
    },
    stem: 'Kerim, kara ile deniz arasında oluşan meltem sayesinde şekildeki gibi karadan denize doğru sörf yapmaktadır. Buna göre;\nI. Kara üzerinde alçalıcı hava hareketi gözlemlenir.\nII. Deniz üzerindeki hava molekülleri arasındaki boşluk daha fazladır.\nIII. Kara üzerindeki hava sıcaklığı daha fazladır.\nverilenlerden hangileri doğrudur?',
    options: ['Yalnız I.', 'I ve II.', 'Yalnız III.', 'II ve III.'],
    correctIndex: 1,
    explanation:
      'Rüzgâr yüksek basınçtan alçak basınca eser. Karadan denize doğru estiğine göre kara yüksek basınç (soğuk, alçalıcı hava hareketi), deniz ise alçak basınç (sıcak, moleküller arası boşluk daha fazla) alanıdır. Bu nedenle I ve II doğrudur.',
  },
  {
    id: 'fen1-d1-q2',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    visual: {
      kind: 'table',
      title: 'Deniz ve Kara Sıcaklıkları ile Rüzgâr Hızı Tablosu',
      headers: ['Zaman', 'Deniz Sıcaklığı (°C)', 'Kara Sıcaklığı (°C)', 'Rüzgâr Hızı (m/s)'],
      rows: [
        ['Öğle', '24', '30', '8'],
        ['Akşam', '25', '25', '0'],
        ['Gece', '23', '20', '6'],
      ],
    },
    stem: 'Deniz yaz tatilinde günün farklı saatlerinde deniz ile karanın sıcaklıklarını ve rüzgâr hızını tabloya kaydetmiştir. Verilenlerden hareketle;\nI. Kara ve deniz arasındaki sıcaklık farkı arttıkça rüzgârın hızı artar.\nII. Akşam saatlerinde kara ve deniz arasında sıcaklık farkı olmadığı için rüzgâr oluşmaz.\nIII. Öğle ve gece saatlerinde rüzgâr karadan denize doğru eser.\nhangilerine ulaşılır?',
    options: ['I ve II.', 'II ve III.', 'Yalnız II.', 'I, II ve III.'],
    correctIndex: 0,
    explanation:
      'Sıcaklık farkı öğlen 6 °C (8 m/s), gece 3 °C (6 m/s), akşam 0 °C (0 m/s) olarak ölçülmüştür; yani I ve II doğrudur. Öğlen deniz daha soğuk olduğundan rüzgâr denizden karaya eser, III yanlıştır.',
  },
  {
    id: 'fen1-d1-q3',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q3',
      title: 'Şekil: Güneş ışınlarının Dünya’ya geliş açısı',
    },
    stem: 'Şekilde Güneş ışınlarının Dünya’ya geliş açıları gösterilmiştir. Buna göre;\nI. Güneş ışınları Güney Kutbu’na, Ekvator’a göre daha büyük açıyla ulaşır.\nII. Güney Yarım Küre’de kış mevsimi yaşanmaya başlar.\nIII. Güneş ışınları Ekvator’a, Yengeç Dönencesi’ne göre daha büyük açıyla ulaşır.\nverilenlerden hangileri söylenemez?',
    options: ['I, II ve III.', 'I ve II.', 'II ve III.', 'Yalnız II.'],
    correctIndex: 1,
    explanation:
      'Şekilde 21 Aralık durumu verilmiştir: Güneş ışınları Oğlak Dönencesi’ne dik (90°) düşer ve Güney Yarım Küre’de yaz mevsimi başlar. Bu yüzden I ve II söylenemez; III ise doğrudur.',
  },
  {
    id: 'fen1-d1-q4',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q4',
      title: 'Şekil: Dünya’nın Güneş etrafındaki dört konumu',
    },
    stem: 'Aşağıdaki şekilde Dünya’nın Güneş etrafındaki dört farklı konumu ve hareket yönü verilmiştir. Yalnızca şekilden hareketle;\nI. Dünya Güneş etrafındaki hareketini batıdan doğuya doğru gerçekleştirir.\nII. Dünya I. konumdayken Güney Yarım Küre Güneş’e yönelir.\nIII. Dünya IV. konumda iken tarih 23 Eylül’dür.\nverilenlerden hangilerine ulaşılır?',
    options: ['I, II ve III.', 'I ve II.', 'II ve III.', 'Yalnız I.'],
    correctIndex: 1,
    explanation:
      'Yörünge okları batıdan doğuya (saat yönünün tersine) hareketi gösterir ve I. konumda Güney Yarım Küre Güneş’e dönüktür (I ve II şekilden doğrudan görülür). IV. konum üzerinde tarih etiketi bulunmadığı için III yalnızca şekilden hareketle verilen kesin ifadelerden değildir.',
  },
  {
    id: 'fen1-d1-q5',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'table',
      title: '21 Aralık Günü Gece ve Gündüz Süreleri (Saat)',
      headers: ['Şehirler', 'K', 'L', 'M', 'N', 'P'],
      rows: [
        ['Gündüz Süresi', '18', '9', '13', '14', '17'],
        ['Gece Süresi', '6', '15', '11', '10', '7'],
      ],
    },
    stem: 'Tabloda K, L, M, N ve P şehirlerinde 21 Aralık günü yaşanan gece ve gündüz süreleri verilmiştir. Buna göre;\nI. Tabloda verilen şehirlerden dördü Kuzey Yarım Küre’de bulunmaktadır.\nII. En güneyde K şehri bulunmaktadır.\nIII. Ekvator’a en yakın M şehridir.\nverilenlerden hangileri doğrudur?',
    options: ['Yalnız I.', 'I ve II.', 'II ve III.', 'I, II ve III.'],
    correctIndex: 2,
    explanation:
      '21 Aralık’ta Güney Yarım Küre’de gündüz süresi 12 saatten uzundur. K, M, N ve P şehirlerinin (4 şehir) gündüzü 12 saatten uzun olduğundan bunlar Güney Yarım Küre’dedir; yalnızca L Kuzey Yarım Küre’dedir (I yanlıştır). En uzun gündüzü yaşayan K en güneyde, 12 saate en yakın gündüz süresine sahip M ise Ekvator’a en yakındır.',
  },
  {
    id: 'fen1-d1-q6',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    visual: {
      kind: 'card-row',
      title: 'Öğrencilerin Yaşadıkları Yerler Hakkındaki Bilgiler',
      cards: [
        {
          label: 'Berk',
          value: '21 Mart’ta gölge yok',
          sub: 'Öğle vakti cisimlerin gölgesi oluşmaz.',
        },
        {
          label: 'Naz',
          value: '21 Haziran’da dik',
          sub: 'Öğle vakti Güneş ışınları dik gelir.',
        },
        {
          label: 'Nehir',
          value: '21 Aralık’ta yaz başlar',
          sub: 'Güney Yarım Küre’de bulunur.',
        },
        {
          label: 'Anna',
          value: '23 Eylül’de ilkbahar',
          sub: 'Güney Yarım Küre’de bulunur.',
        },
      ],
    },
    stem: 'Dört öğrenci belirli tarihlerde bulundukları yerlerde yaşanan olayları anlatmıştır. Verilenlere göre hangi iki öğrencinin yaşadığı yer aynı olabilir?',
    options: ['Berk ile Naz', 'Naz ve Nehir', 'Nehir ve Anna', 'Berk ve Anna'],
    correctIndex: 2,
    explanation:
      'Berk Ekvator’da, Naz Yengeç Dönencesi’nde (KYK), Nehir ve Anna ise Güney Yarım Küre’de yaşamaktadır. Dolayısıyla Nehir ve Anna aynı yerde yaşıyor olabilir.',
  },
  {
    id: 'fen1-d1-q7',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    visual: {
      kind: 'card-row',
      title: 'Verilen Tarih Aralıkları',
      cards: [
        { label: 'I', value: '15 Aralık – 30 Aralık' },
        { label: 'II', value: '12 Mart – 30 Mart' },
        { label: 'III', value: '15 Haziran – 30 Haziran' },
        { label: 'IV', value: '15 Eylül – 30 Eylül' },
      ],
    },
    stem: 'Tablodaki tarih aralıklarına göre;\nK. I numaralı tarih aralığında Kuzey Yarım Küre’de gündüz süresi sürekli azalır.\nL. II numaralı tarih aralığında Güney Yarım Küre’de gündüz sürelerinin hem kısaldığı hem de uzadığı günler yaşanır.\nM. III numaralı tarih aralığında Güney Yarım Küre’de gece süresinin uzadığı ve kısaldığı günler yaşanır.\nN. IV numaralı tarih aralığında Güneş ışınları öğle vakti Ekvator’a bir kez 90° açıyla ulaşır.\nverilenlerden hangileri doğru değildir?',
    options: ['K, L, M ve N', 'K ve L', 'M ve N', 'K, L ve M'],
    correctIndex: 1,
    explanation:
      'K yanlıştır: 21 Aralık’tan sonra KYK’de gündüz uzamaya başlar. L yanlıştır: 12–30 Mart arasında GYK’de gündüz süresi sürekli kısalır (21 Mart’ta yalnızca gece–gündüz eşitlenir). M ve N ifadeleri doğrudur.',
  },
  {
    id: 'fen1-d1-q8',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q8',
      title: 'Şekil: 21 Aralık günü aydınlanma çizgisi ve Güneş ışınları',
    },
    stem: 'Görselde Dünya’nın yıl içinde Güneş karşısındaki bir konumu gösterilmiştir. Bu konumda Türkiye’de;\nI. Kış mevsimi başlangıcıdır.\nII. Gece – gündüz süresi birbirine eşittir.\nIII. Güneş ışınları yıl içindeki en büyük açıyla gelmektedir.\ndurumlarından hangileri görülür?',
    options: ['Yalnız I.', 'Yalnız II.', 'Yalnız III.', 'I ve III.'],
    correctIndex: 0,
    explanation:
      'Görselde Güney Yarım Küre Güneş’e dönüktür (21 Aralık). Kuzey Yarım Küre’de yer alan Türkiye’de kış mevsimi başlar, en uzun gece yaşanır ve ışınlar en küçük açıyla gelir. Yalnız I doğrudur.',
  },
  {
    id: 'fen1-d1-q9',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q9',
      title: 'Konumlar ve Birim Yüzeye Aktarılan Enerji Grafiği Seçenekleri',
    },
    stem: 'Ekvator’a eşit uzaklıkta ve deniz seviyesinde bulunan K ve L şehirlerinin 21 Haziran ve 21 Aralık tarihlerindeki konumları verilmiştir. Buna göre bu tarihlerde birim yüzeye Güneş ışınları ile aktarılan enerji miktarı aşağıdaki grafiklerin hangisinde doğru verilmiştir?',
    options: ['A grafiği', 'B grafiği', 'C grafiği', 'D grafiği'],
    correctIndex: 1,
    explanation:
      '21 Aralık’ta Güney Yarım Küre’deki L şehrine daha fazla enerji ulaşır (L > K). 21 Haziran’da ise Kuzey Yarım Küre’deki K şehrine daha fazla enerji ulaşır (K > L). Bu ilişkiyi B grafiği gösterir.',
  },
  {
    id: 'fen1-d1-q10',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Dünya, elips şeklindeki yörüngesi üzerinde Güneş’in etrafında batıdan doğuya hareket eder. Güneş’e olan uzaklığı yıl içinde değiştiği için dolanma hızı sabit değildir; yaklaştığında hızı artar, uzaklaştığında azalır.',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q10',
      title: 'Şekil: Dünya’nın eliptik yörüngesi ve uzaklıkları',
    },
    stem: 'Buna göre Dünya’nın yörüngesinin elips olması ve dolanma hızının değişmesinin sonuçları arasında;\nI. Farklı yarım kürelerde aynı anda farklı mevsimlerin görülmesi\nII. Ayların sürelerinin birbirinden farklı olması\nIII. Gece ve gündüz sürelerinin birbirinden farklı olması\nverilenlerden hangileri yer alır?',
    options: ['Yalnız I.', 'Yalnız II.', 'I ve II.', 'II ve III.'],
    correctIndex: 1,
    explanation:
      'Farklı yarım kürelerde farklı mevsimler ve gece–gündüz süre farkları eksen eğikliğinin sonucudur. Yörüngenin elips olması ve hızın değişmesi ise mevsim ve ay sürelerinin farklılaşmasına yol açar (Yalnız II).',
  },
  {
    id: 'fen1-d1-q11',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'line-chart',
      title: 'Bir Cismin Öğle Vakti Gölge Boyu Değişimi',
      unit: 'birim',
      labels: ['21 Aralık', '21 Mart', '21 Haziran', '23 Eylül'],
      series: [
        {
          name: 'Gölge Boyu',
          color: '#EA580C',
          values: [100, 38, 0, 38],
        },
      ],
    },
    stem: 'Bir cismin aynı konumda öğle vakti ölçülen gölge boyu grafiği verilmiştir. Buna göre aşağıdakilerden hangisi yanlıştır?',
    options: [
      'Cisim Yengeç Dönencesi’nde bulunmaktadır.',
      '21 Aralık tarihinde Güneş ışınlarının geliş açısı, 21 Haziran tarihine göre daha küçüktür.',
      '21 Haziran tarihinde cismin bulunduğu konuma, 21 Aralık tarihine göre birim alana daha fazla Güneş ışığı ulaşır.',
      '21 Haziran tarihinde cismin bulunduğu yarım kürede, diğer yarım küreye göre aydınlanma alanı daha küçüktür.',
    ],
    correctIndex: 3,
    explanation:
      '21 Haziran’da gölge boyu 0 olduğuna göre cisim Yengeç Dönencesi’ndedir (KYK). 21 Haziran’da Kuzey Yarım Küre Güneş’e dönük olduğundan bu yarım kürede aydınlanma alanı diğer yarım küreye göre daha büyüktür; D yanlıştır.',
  },
  {
    id: 'fen1-d1-q12',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Bir bölgede nem oranı fazla olduğunda kuru ve ıslak pamuk sarılı termometrelerin sıcaklık farkı az olur. Nem oranı az olduğunda ise sıcaklık farkı fazla olur.',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q12',
      title: 'Şekil: Islak ve kuru termometre ölçümleri',
    },
    stem: 'Doruk, Duygu ve Duru’nun ölçümlerine göre;\nI. Doruk’un ölçüm yaptığı yerin nem oranı en fazladır.\nII. Duygu’nun ölçüm yaptığı yerin nem oranı en azdır.\nIII. Duygu’nun ölçüm yaptığı yerde yağmur yağma ihtimali en fazladır.\nifadelerinden hangilerine ulaşılır?',
    options: ['I, II ve III.', 'I ve II.', 'II ve III.', 'Yalnız II.'],
    correctIndex: 1,
    explanation:
      'Sıcaklık farkı Doruk’ta 1 °C (en az → nem en fazla), Duru’da 2 °C, Duygu’da 3 °C (en fazla → nem en az). Nem en az olduğu için Duygu’nun ölçüm yaptığı yerde yağmur ihtimali en azdır (III yanlış).',
  },
  {
    id: 'fen1-d1-q13',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q13',
      title: 'Grafik: K şehrine ait yıllık sıcaklık ve yağış ortalamaları',
    },
    stem: 'K şehrine ait yıllık sıcaklık ve yağış grafiğine göre;\nI. K şehrinde en fazla yağış genellikle Şubat ayında gerçekleşir.\nII. K şehri Güney Yarım Küre’de bulunur.\nIII. K şehrinde sıcaklık ortalaması azaldığında ortalama yağış miktarı her zaman artar.\nverilenlerden hangileri söylenemez?',
    options: ['Yalnız II.', 'I ve II.', 'II ve III.', 'Yalnız III.'],
    correctIndex: 2,
    explanation:
      'Grafikte en yüksek yağış Şubat ayındadır (I doğru). En yüksek sıcaklıklar Temmuz–Ağustos aylarında olduğundan K şehri Kuzey Yarım Küre’dedir (II yanlış). Şubat–Mart arasında sıcaklık azalırken yağış da azaldığı için III söylenemez.',
  },
  {
    id: 'fen1-d1-q14',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    context:
      'Üçgen, yıldız ve beşgen ile gösterilen olayların oluşması için donmanın gerçekleştiği ve kavram haritasında sisin yer almadığı biliniyor.',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q14',
      title: 'Kavram Haritası: Atmosferdeki Su Buharının Yeryüzüne Dönüşü',
    },
    stem: 'Buna göre;\nI. Dikdörtgen ile gösterilen hava olayı yağmurdur.\nII. Altıgen ile gösterilen olay çiydir.\nIII. Üçgen ile gösterilen hava olayı kar yağışıdır.\nverilenlerden hangileri kesinlikle doğrudur?',
    options: ['I, II ve III.', 'I ve II.', 'II ve III.', 'Yalnız II.'],
    correctIndex: 1,
    explanation:
      'Gökyüzüne yakın yerde donma olmayan tek yağış yağmurdur (dikdörtgen = yağmur). Yeryüzüne yakın yerde sis yoksa ve donma gerçekleşmeyen olay çiydir (altıgen = çiy). Üçgen kar ya da dolu olabileceği için kesin değildir.',
  },
  {
    id: 'fen1-d1-q15',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    visual: {
      kind: 'table',
      title: 'Serena’nın İklim – Hava Olayları Karşılaştırma Tablosu',
      headers: ['İklim', 'Hava Olayları'],
      rows: [
        ['I. Geniş alanlarda meydana gelir.', 'II. Dar alanlarda meydana gelir.'],
        ['III. Kısa zaman sürecindeki verilere dayanır.', 'IV. Uzun zaman sürecindeki verilere dayanır.'],
        ['V. Kesinlik bildirir.', 'VI. Tahminidir.'],
      ],
    },
    stem: 'Serena’nın hazırladığı tablonun tamamen doğru olabilmesi için aşağıdakilerden hangisi yapılmalıdır?',
    options: [
      'Tablodaki başlıklar değiştirilmelidir.',
      'I. ve II. bilgilerin yerleri değiştirilmelidir.',
      'III. ve IV. bilgilerin yerleri değiştirilmelidir.',
      'V. ve VI. bilgilerin yerleri değiştirilmelidir.',
    ],
    correctIndex: 2,
    explanation:
      'İklim uzun yılların (30–35 yıl) ortalamasıdır; hava olayları ise kısa zamanlı verilere dayanır. Yalnızca III. ve IV. bilgilerin yerleri değiştirilmelidir.',
  },
  {
    id: 'fen1-d1-q16',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    context:
      'Rüzgârın hızı anemometre aleti ile ölçülür; rüzgâr gülünde okun ucu rüzgârın geldiği tarafa yönelir. Aylin günün farklı saatlerinde 1 dakikadaki dönüş sayılarını grafikte, okun yönünü tabloda göstermiştir.',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q16',
      title: 'Rüzgâr Gülü, Anemometre Dönüş Grafiği ve Saatlik Yön Tablosu',
    },
    stem: 'Verilen bilgilerden hareketle aşağıdakilerden hangisine ulaşılamaz?',
    options: [
      'Öğle vakti rüzgârın yönü denizden karaya doğru gerçekleşir.',
      'Yapılan ölçüm saatleri içerisinde kara ile deniz arasındaki sıcaklık farkının en fazla olduğu saat 15:00’tir.',
      'Saat 21:00’de kara ile deniz arasındaki sıcaklık farkı azalmıştır.',
      'Saat 24:00’te karada ölçülen sıcaklık, denizde ölçülen sıcaklıktan daha fazladır.',
    ],
    correctIndex: 3,
    explanation:
      'Saat 24:00’te okun ucu Batı’yı (karayı) gösterir; yani rüzgâr karadan denize eser. Rüzgâr soğuk bölgeden (yüksek basınç) sıcak bölgeye (alçak basınç) estiğinden 24:00’te deniz daha sıcaktır, D yanlıştır.',
  },
  {
    id: 'fen1-d1-q17',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    stem: 'Hava olayları belirli bir bölgede kısa süre içinde etkili olan hava şartlarıdır; iklim ise uzun yıllar boyunca gözlemlenen ortalama durumdur. Buna göre aşağıdaki seçeneklerin hangisinde bir bölgenin iklimi ile ilgili bilgi verilmemiştir?',
    options: [
      'Dünyadaki en sıcak ülkeler Ekvator Bölgesi’ndedir.',
      'Karadeniz her mevsim yağış alan bir bölgemizdir.',
      'İç Anadolu Bölgesi’nde yazlar kurak ve sıcak geçer.',
      'Hafta sonu tüm yurtta kar yağışı bekleniyor.',
    ],
    correctIndex: 3,
    explanation:
      'A, B ve C seçenekleri uzun yıllara dayalı genel iklim özellikleridir. “Hafta sonu tüm yurtta kar yağışı bekleniyor.” ifadesi ise kısa süreli bir hava olayı tahminidir.',
  },
  {
    id: 'fen1-d1-q18',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Orta',
    visual: {
      kind: 'card-row',
      title: 'Beyza’nın Araştırma Kartları',
      cards: [
        {
          label: 'Ölü Vadi (Kaliforniya)',
          value: '10 Temmuz 1913: En sıcak gün',
          sub: 'Kuzey Amerika’nın en sıcak yeridir. Özellikle en yüksek sıcaklıklar yaz mevsiminde ölçülür.',
        },
        {
          label: 'Gutenberg Kalesi (Lihtenştayn)',
          value: 'Yıl boyunca düşük sıcaklık',
          sub: 'Avrupa’nın bu bölümünde yıl boyunca sıcaklıklar düşük ölçülür. Kış mevsimi aşırı soğuk geçer.',
        },
      ],
    },
    stem: 'Beyza’nın hazırladığı ödev kartlarından hareketle;\nI. Ölü Vadi ve Gutenberg Kalesi’nde yaşanan hava olayları ile ilgili örnek vermiştir.\nII. Ölü Vadi ve Gutenberg Kalesi’nin iklimi hakkında bilgi vermiştir.\nIII. Ölü Vadi’de gerçekleşen hava olayı ile ilgili bilgi verirken, Gutenberg Kalesi’nde gerçekleşen hava olayı ile ilgili bilgi vermemiştir.\nverilenlerden hangileri doğrudur?',
    options: ['I, II ve III.', 'I ve II.', 'II ve III.', 'Yalnız II.'],
    correctIndex: 2,
    explanation:
      '10 Temmuz 1913 belirli bir güne ait hava olayıdır; yazların/kışların genel özelliği ise iklim bilgisidir. Gutenberg Kalesi kartında belirli bir güne ait hava olayı bulunmadığından II ve III doğrudur.',
  },
  {
    id: 'fen1-d1-q19',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Temel',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q19',
      title: 'Şekil: Özdeş şeffaf kaplar ve termometre düzenekleri',
    },
    stem: 'Atakan atmosferdeki gazların ısı tutma özelliğini araştırmak için özdeş kaplara şekildeki gazları koyarak eşit miktarda Güneş ışığı almalarını sağlıyor. Gaz miktarının ısınmaya etkisini araştırmak için hangi iki düzeneği kullanmalıdır?',
    options: ['K ve N', 'K ve L', 'L ve M', 'M ve N'],
    correctIndex: 0,
    explanation:
      'Bağımsız değişken “gaz miktarı” olduğundan gazın cinsi aynı, kütlesi farklı olmalıdır. Her ikisinde de karbondioksit bulunan K (200 g) ve N (100 g) düzenekleri seçilmelidir.',
  },
  {
    id: 'fen1-d1-q20',
    subjectSlug: 'fen-bilimleri',
    unitId: 'fen-1',
    difficulty: 'Zor',
    visual: {
      kind: 'science-diagram',
      diagramId: 'fen1-d1-q20',
      title: 'MeteoAlarm Renk Kodları Tablosu ve MGM Açıklamaları',
    },
    stem: 'Tablo ve Meteoroloji Genel Müdürlüğü açıklamalarından hareketle;\nK. Benzer meteorolojik olayların etkileri bölgelere göre farklılık gösterir.\nL. Beklenen hava olayları için her yerde aynı renk kod kullanılır.\nM. II. açıklamanın yapıldığı yerde yaşayan insanlar gerekli önlemleri almalı ve güncel meteorolojik tahminleri gün içerisinde takip etmelidir.\nhangilerine ulaşılır?',
    options: ['Yalnız K', 'K ve L', 'L ve M', 'K ve M'],
    correctIndex: 3,
    explanation:
      'Aynı 10 cm kar yağışı İstanbul’da turuncu, Erzurum’da yeşil kod almıştır; bu durum etkilerin bölgelere göre değiştiğini gösterir (K doğru, L yanlış). Turuncu kod uyarısı tedbir ve güncel tahmin takibi gerektirir (M doğru).',
  },
];
