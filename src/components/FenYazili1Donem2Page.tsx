import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';
import BrandLogo from './BrandLogo';

interface FenYazili1Donem2PageProps {
  onNavigate: (route: PageRoute) => void;
}

interface WrittenQuestion {
  id: string;
  order: number;
  outcomeCode: string;
  unitLabel: string;
  points: number;
  stem: string;
  sampleAnswer: string;
  rubricKeywords: string[];
}

interface ScenarioConfig {
  id: 'senaryo-1' | 'senaryo-2' | 'senaryo-3';
  label: string;
  subtitle: string;
  description: string;
  questions: WrittenQuestion[];
}

const SCENARIOS: ScenarioConfig[] = [
  {
    id: 'senaryo-1',
    label: 'Senaryo 1',
    subtitle: '7 Soru · 100 Puan · Temel Kapsam',
    description:
      'DNA ve Genetik Kod, Basınç ile Madde ve Endüstri ünitelerindeki ortak MEB kazanımlarına göre hazırlanmış dengeli açık uçlu yazılı örneği.',
    questions: [
      {
        id: 's1-q1',
        order: 1,
        outcomeCode: 'F.8.2.2.2',
        unitLabel: '2. Ünite · Kalıtım',
        points: 15,
        stem:
          'Bezelyelerde sarı tohum geni (S) yeşil tohum genine (s) baskındır. Melez sarı tohumlu iki bezelyenin çaprazlanması sonucu oluşabilecek genotip ve fenotip oranlarını çaprazlama işlemini göstererek yazınız.',
        sampleAnswer:
          'Çaprazlama: Ss × Ss → SS, Ss, Ss, ss.\nGenotip oranı: %25 SS (saf baskın), %50 Ss (melez baskın), %25 ss (saf çekinik).\nFenotip oranı: %75 sarı tohumlu, %25 yeşil tohumlu.',
        rubricKeywords: ['Ss × Ss', 'SS, Ss, Ss, ss', '%75 sarı', '%25 yeşil'],
      },
      {
        id: 's1-q2',
        order: 2,
        outcomeCode: 'F.8.2.3.1',
        unitLabel: '2. Ünite · Mutasyon ve Modifikasyon',
        points: 15,
        stem:
          'Çuha çiçeğinin 15–20 °C sıcaklıkta kırmızı, 30–35 °C sıcaklıkta beyaz çiçek açması olayı ile Down sendromu olayını karşılaştırarak hangisinin mutasyon, hangisinin modifikasyon olduğunu ve iki temel farkını açıklayınız.',
        sampleAnswer:
          'Çuha çiçeğindeki renk değişimi modifikasyondur; Down sendromu ise mutasyondur.\nTemel farklar:\n1) Mutasyonda genin/kromozomun yapısı değişir; modifikasyonda yalnızca genlerin işleyişi değişir.\n2) Modifikasyon kalıtsal değildir ve çevre koşulu kalkınca eski hâline dönebilir; üreme hücrelerindeki mutasyonlar kalıtsaldır.',
        rubricKeywords: ['modifikasyon', 'mutasyon', 'yapısı / işleyişi', 'kalıtsal değil'],
      },
      {
        id: 's1-q3',
        order: 3,
        outcomeCode: 'F.8.2.4.1',
        unitLabel: '2. Ünite · Adaptasyon',
        points: 10,
        stem:
          'Kutup ayılarının beyaz kürklü olması ve ayak tabanlarının geniş olması canlıya nasıl bir avantaj sağlar? Bu durumun kalıtsal olup olmadığını kısaca gerekçelendiriniz.',
        sampleAnswer:
          'Beyaz kürk karda kamufle olmasını ve avını kolay yakalamasını sağlar. Geniş ayak tabanları ise yüzey alanını artırarak kara batmadan yürümeyi sağlar. Bu özellikler birer adaptasyondur ve genlerle yavru bireylere aktarıldığı için kalıtsaldır.',
        rubricKeywords: ['kamuflaj', 'geniş yüzey / batmama', 'adaptasyon', 'kalıtsal'],
      },
      {
        id: 's1-q4',
        order: 4,
        outcomeCode: 'F.8.3.1.1',
        unitLabel: '3. Ünite · Katı Basıncı',
        points: 15,
        stem:
          'Ağırlığı 60 N olan dikdörtgenler prizması biçimindeki bir tuğla, kum zemin üzerine önce geniş yüzeyi (6 m²), sonra dar yüzeyi (2 m²) gelecek şekilde bırakılıyor.\na) Her iki durumdaki katı basıncını hesaplayınız.\nb) Hangi durumda kumda daha fazla iz oluşur, nedenini açıklayınız.',
        sampleAnswer:
          'a) Geniş yüzey: P₁ = G / S = 60 / 6 = 10 Pa.\nDar yüzey: P₂ = G / S = 60 / 2 = 30 Pa.\nb) Dar yüzey üzerine bırakıldığında daha fazla iz oluşur; çünkü ağırlık sabitken temas yüzey alanı küçüldükçe katı basıncı artar.',
        rubricKeywords: ['10 Pa', '30 Pa', 'dar yüzey', 'yüzey alanı küçüldükçe basınç artar'],
      },
      {
        id: 's1-q5',
        order: 5,
        outcomeCode: 'F.8.3.1.2',
        unitLabel: '3. Ünite · Sıvı Basıncı',
        points: 15,
        stem:
          'Özdeş kaplarda aynı yükseklikte (h) su ve yoğunluğu sudan daha küçük olan zeytinyağı bulunmaktadır. Kapların tabanındaki sıvı basınçlarını karşılaştırınız ve baraj duvarlarının alt kısımlarının üst kısımlarına göre neden daha kalın yapıldığını sıvı basıncıyla açıklayınız.',
        sampleAnswer:
          'Derinlikler (h) eşit olduğu için yoğunluğu daha büyük olan suyun tabanındaki sıvı basıncı zeytinyağından fazladır (P_su > P_zeytinyağı).\nBarajlarda derinlik arttıkça sıvı basıncı arttığından, yüksek basınca dayanabilmesi için baraj duvarlarının alt kısımları daha kalın inşa edilir.',
        rubricKeywords: ['su > zeytinyağı', 'yoğunluk', 'derinlik arttıkça basınç artar'],
      },
      {
        id: 's1-q6',
        order: 6,
        outcomeCode: 'F.8.4.1.2',
        unitLabel: '4. Ünite · Periyodik Sistem',
        points: 15,
        stem:
          'Atom numarası 12 olan Mg (magnezyum) ve atom numarası 17 olan Cl (klor) elementlerinin periyodik sistemdeki yerlerini (periyot ve grup numaralarını) bularak metal, ametal veya yarımetal olarak sınıflandırınız.',
        sampleAnswer:
          '₁₂Mg: 2) 8) 2) → 3. periyot, 2A grubu → Metaldir.\n₁₇Cl: 2) 8) 7) → 3. periyot, 7A grubu → Ametaldir.',
        rubricKeywords: ['3. periyot 2A', 'metal', '3. periyot 7A', 'ametal'],
      },
      {
        id: 's1-q7',
        order: 7,
        outcomeCode: 'F.8.4.2.1',
        unitLabel: '4. Ünite · Fiziksel ve Kimyasal Değişimler',
        points: 15,
        stem:
          'Aşağıdaki olayları fiziksel ve kimyasal değişim olarak sınıflandırıp her grup için bir gerekçe yazınız:\n“Buzun erimesi, demirin paslanması, kâğıdın yırtılması, ekmeğin küflenmesi”',
        sampleAnswer:
          'Fiziksel değişimler: Buzun erimesi, kâğıdın yırtılması. Gerekçe: Maddenin iç yapısı (kimliği) değişmez, sadece dış görünüşü veya hâli değişir.\nKimyasal değişimler: Demirin paslanması, ekmeğin küflenmesi. Gerekçe: Maddenin iç yapısı değişir ve yeni özellikte maddeler oluşur.',
        rubricKeywords: ['erime / yırtılma fiziksel', 'paslanma / küflenme kimyasal', 'iç yapı / kimlik'],
      },
    ],
  },
  {
    id: 'senaryo-2',
    label: 'Senaryo 2',
    subtitle: '8 Soru · 100 Puan · Genişletilmiş Kapsam',
    description:
      'Mevsimlerin oluşumundan başlayarak DNA eşlenmesi, kalıtım, açık hava basıncı, periyodik tablo ve asit–baz özelliklerini kapsayan MEB senaryosu.',
    questions: [
      {
        id: 's2-q1',
        order: 1,
        outcomeCode: 'F.8.1.1.1',
        unitLabel: '1. Ünite · Mevsimlerin Oluşumu',
        points: 10,
        stem:
          '21 Haziran tarihinde Kuzey Yarım Küre’de yaz mevsimi yaşanırken Güney Yarım Küre’de kış mevsiminin yaşanmasının iki temel nedenini yazınız.',
        sampleAnswer:
          '1) Dünya’nın dönme ekseninin eğik olması (23° 27′).\n2) Dünya’nın Güneş etrafında dolanma hareketi yapması.\nBu nedenle 21 Haziran’da güneş ışınları Kuzey Yarım Küre’ye daha dik (birim yüzeye daha fazla enerji), Güney Yarım Küre’ye daha eğik açıyla düşer.',
        rubricKeywords: ['eksen eğikliği', 'dolanma hareketi', 'dik / eğik açı'],
      },
      {
        id: 's2-q2',
        order: 2,
        outcomeCode: 'F.8.2.1.3',
        unitLabel: '2. Ünite · DNA ve Eşlenme',
        points: 15,
        stem:
          'Bir DNA molekülünün tek zincirindeki organik baz dizilimi “A – T – G – C – A – G” şeklindedir.\na) Bu zincirin karşısına gelecek tamamlayıcı zincirin dizilimini yazınız.\nb) DNA’nın kendini eşlemesi sonucunda oluşan iki yeni DNA molekülünün kalıtsal bilgi bakımından nasıl olduğunu belirtiniz.',
        sampleAnswer:
          'a) Karşı (tamamlayıcı) zincir: T – A – C – G – T – C.\nb) Oluşan iki yeni DNA molekülü hem birbirleriyle hem de başlangıçtaki ana DNA ile tamamen aynı kalıtsal bilgiye (aynı nükleotid dizilimine) sahiptir.',
        rubricKeywords: ['T – A – C – G – T – C', 'aynı / özdeş kalıtsal bilgi'],
      },
      {
        id: 's2-q3',
        order: 3,
        outcomeCode: 'F.8.2.2.2',
        unitLabel: '2. Ünite · Kalıtım',
        points: 15,
        stem:
          'İnsanlarda kıvırcık saç geni (K) düz saç genine (k) baskındır. Kıvırcık saçlı bir anne ile düz saçlı bir babanın düz saçlı bir çocuğu olmuştur. Anne, baba ve çocuğun genotiplerini gerekçesiyle yazınız.',
        sampleAnswer:
          'Çocuk düz saçlı (çekinik) olduğu için genotipi kk’dir.\nÇocuk k genlerinden birini anneden, birini babadan almıştır.\nBaba düz saçlı olduğundan kk, anne ise kıvırcık saçlı olup k geni taşıdığı için melez Kk genotipindedir.',
        rubricKeywords: ['çocuk kk', 'baba kk', 'anne Kk', 'birer gen anne-babadan'],
      },
      {
        id: 's2-q4',
        order: 4,
        outcomeCode: 'F.8.2.3.2',
        unitLabel: '2. Ünite · Mutasyon ve Modifikasyon',
        points: 10,
        stem:
          'Spor yapan bir kişinin kaslarının gelişmesi ile radyasyon sonucu bir canlının gen yapısının bozulmasını karşılaştırarak hangisinin sonraki nesillere aktarılabileceğini nedenleriyle açıklayınız.',
        sampleAnswer:
          'Kasların gelişmesi modifikasyondur, genin işleyişi değişir ve asla kalıtsal değildir (sonraki nesle aktarılmaz).\nRadyasyon sonucu gen yapısının bozulması mutasyondur; eğer üreme hücrelerinde (yumurta/sperm) gerçekleşirse sonraki nesillere aktarılabilir.',
        rubricKeywords: ['modifikasyon kalıtsal değil', 'üreme hücresi', 'mutasyon'],
      },
      {
        id: 's2-q5',
        order: 5,
        outcomeCode: 'F.8.3.1.1',
        unitLabel: '3. Ünite · Katı Basıncı',
        points: 15,
        stem:
          'Traktörlerin arka tekerleklerinin geniş olması ile bıçakların ağzının keskin (ince) yapılmasını katı basıncı değişkenleri açısından karşılaştırarak açıklayınız.',
        sampleAnswer:
          'Traktör tekerleklerinin geniş olması temas yüzey alanını artırır, böylece basıncı azaltarak toprağa batmasını engeller.\nBıçağın keskin yapılması ise temas yüzey alanını küçültür, böylece aynı kuvvetle daha büyük basınç elde edilerek kesme işlemi kolaylaşır.',
        rubricKeywords: ['yüzey alanı artar basınç azalır', 'yüzey alanı küçülür basınç artar'],
      },
      {
        id: 's2-q6',
        order: 6,
        outcomeCode: 'F.8.3.1.3',
        unitLabel: '3. Ünite · Açık Hava Basıncı',
        points: 10,
        stem:
          'Toriçelli deneyinin deniz seviyesinde cıva yerine yoğunluğu daha düşük olan su ile yapılması durumunda cam borudaki sıvı yüksekliği nasıl değişirdi? Nedenini açıklayınız.',
        sampleAnswer:
          'Borudaki sıvı yüksekliği belirgin şekilde artardı (76 cm cıva yerine yaklaşık 10,3 m su). Çünkü açık hava basıncı sabitken kullanılan sıvının yoğunluğu azaldıkça dengelenen sıvı yüksekliği artar.',
        rubricKeywords: ['yükseklik artar', 'yoğunluk azaldığı için', '10,3 m (opsiyonel)'],
      },
      {
        id: 's2-q7',
        order: 7,
        outcomeCode: 'F.8.4.1.2',
        unitLabel: '4. Ünite · Elementlerin Özellikleri',
        points: 15,
        stem:
          'Metaller ile ametallerin fiziksel ve elektriksel özellikleri arasındaki 3 temel farkı yazınız.',
        sampleAnswer:
          '1) Metaller yüzeyde parlaktır; ametaller mattır.\n2) Metaller ısı ve elektriği iyi iletir; ametaller ısı ve elektriği iyi iletmez.\n3) Metaller tel ve levha hâline getirilebilir (işlenebilir); ametaller kırılgandır, işlenemez. (Oda sıcaklığında cıva hariç metaller katıdır; ametaller katı, sıvı veya gaz olabilir.)',
        rubricKeywords: ['parlak / mat', 'iletken / yalıtkan', 'tel-levha / kırılgan'],
      },
      {
        id: 's2-q8',
        order: 8,
        outcomeCode: 'F.8.4.4.1',
        unitLabel: '4. Ünite · Asitler ve Bazlar',
        points: 10,
        stem:
          'Limon suyu (pH ≈ 2) ve sabunlu su (pH ≈ 9) çözeltilerinin asit mi baz mı olduğunu belirleyip mavi ve kırmızı turnusol kâğıdına etkilerini yazınız.',
        sampleAnswer:
          'Limon suyu pH < 7 olduğu için asittir; mavi turnusol kâğıdını kırmızıya çevirir (kırmızıda değişiklik olmaz).\nSabunlu su pH > 7 olduğu için bazdır; kırmızı turnusol kâğıdını maviye çevirir (mavide değişiklik olmaz).',
        rubricKeywords: ['limon asit', 'mavi → kırmızı', 'sabun baz', 'kırmızı → mavi'],
      },
    ],
  },
  {
    id: 'senaryo-3',
    label: 'Senaryo 3',
    subtitle: '7 Soru · 100 Puan · Deney ve Yorum Odaklı',
    description:
      'Biyoteknoloji, deney değişkenleri, kütle korunumu, asit yağmurları ve üst düzey yorumlama becerilerini ölçen açık uçlu yazılı senaryosu.',
    questions: [
      {
        id: 's3-q1',
        order: 1,
        outcomeCode: 'F.8.2.5.1',
        unitLabel: '2. Ünite · Biyoteknoloji',
        points: 15,
        stem:
          'Genetik mühendisliği uygulamalarından gen aktarımı (örneğin insülin üreten bakteriler) için bir olumlu ve bir olası olumsuz etki yazarak biyoteknolojinin insan yaşamındaki önemini kısaca açıklayınız.',
        sampleAnswer:
          'Olumlu etki: Şeker hastaları için ucuz, hızlı ve yüksek miktarda insülin hormonu üretilmesi; hastalıkların tedavisinin kolaylaşması.\nOlası olumsuz etki: Biyolojik çeşitliliğin zarar görme riski veya alerjik/beklenmeyen yan etkiler. Biyoteknoloji sağlık, tarım ve gıda alanlarında yaşam kalitesini artırır.',
        rubricKeywords: ['insülin / tedavi', 'biyoçeşitlilik / yan etki', 'biyoteknoloji'],
      },
      {
        id: 's3-q2',
        order: 2,
        outcomeCode: 'F.8.2.4.1',
        unitLabel: '2. Ünite · Doğal Seçilim ve Adaptasyon',
        points: 10,
        stem:
          'Aynı orman ortamında yaşayan açık ve koyu renkli güve kelebeklerinden, ağaç gövdelerinin sanayi dumanıyla kararması sonucu koyu renkli kelebeklerin sayısının artmasını doğal seçilim kavramıyla açıklayınız.',
        sampleAnswer:
          'Ağaç gövdeleri karardığında koyu renkli kelebekler kolayca kamufle olarak kuşlardan korunur, hayatta kalıp ürerler. Açık renkli kelebekler ise daha kolay fark edilip avlanır ve sayıları azalır. Ortama iyi uyum sağlayanların yaşamını sürdürmesi doğal seçilimdir.',
        rubricKeywords: ['kamuflaj', 'avlanma', 'doğal seçilim', 'hayatta kalıp üreme'],
      },
      {
        id: 's3-q3',
        order: 3,
        outcomeCode: 'F.8.3.1.2',
        unitLabel: '3. Ünite · Deney Tasarımı (Sıvı Basıncı)',
        points: 15,
        stem:
          'Bir öğrenci “Sıvı basıncı sıvının yoğunluğuna bağlıdır.” hipotezini test etmek istemektedir.\nBu deneydeki bağımsız değişkeni, bağımlı değişkeni ve kontrol edilen (sabit tutulan) değişkeni yazınız.',
        sampleAnswer:
          'Bağımsız değişken: Sıvının yoğunluğu (farklı cins sıvılar, örn. su ve yağ).\nBağımlı değişken: Sıvı basıncı (U borusundaki sıvı seviye farkı / fışkırma mesafesi).\nKontrol edilen değişken: Sıvı derinliği (yüksekliği), kabın bulunduğu ortam (yer çekimi).',
        rubricKeywords: ['bağımsız: yoğunluk', 'bağımlı: sıvı basıncı', 'sabit: derinlik'],
      },
      {
        id: 's3-q4',
        order: 4,
        outcomeCode: 'F.8.3.1.4',
        unitLabel: '3. Ünite · Pascal İlkesi',
        points: 15,
        stem:
          'Otomobil fren sistemleri ve berber koltukları hangi bilimsel ilkeye dayanarak çalışır? Bu ilkeyi tek cümleyle tanımlayınız.',
        sampleAnswer:
          'Bu sistemler Pascal İlkesi’ne (sıvı basıncı) dayanır.\nPascal İlkesi: Kapalı bir kaptaki sıvıya uygulanan basınç, sıvının her noktasına ve kabın temas ettiği tüm yüzeylere aynı büyüklükte ve dik olarak iletilir.',
        rubricKeywords: ['Pascal İlkesi', 'kapalı kap', 'aynen / aynı büyüklükte iletilir'],
      },
      {
        id: 's3-q5',
        order: 5,
        outcomeCode: 'F.8.4.1.1',
        unitLabel: '4. Ünite · Periyodik Sistem',
        points: 15,
        stem:
          'Aynı periyotta soldan sağa doğru gidildikçe atom numarası ve metalik/ametalik özellik nasıl değişir? Aynı grupta yukarıdan aşağıya doğru gidildikçe katman (periyot) sayısındaki değişimi yazınız.',
        sampleAnswer:
          'Aynı periyotta soldan sağa gidildikçe atom numarası artar; metalik özellik azalır, ametalik özellik artar.\nAynı grupta yukarıdan aşağıya inildikçe atom numarası ve katman (periyot) sayısı artar.',
        rubricKeywords: ['atom numarası artar', 'metalik azalır / ametalik artar', 'katman sayısı artar'],
      },
      {
        id: 's3-q6',
        order: 6,
        outcomeCode: 'F.8.4.3.1',
        unitLabel: '4. Ünite · Kimyasal Tepkimeler',
        points: 15,
        stem:
          'Kapalı bir kapta gerçekleşen kimyasal tepkimede 16 g A maddesi ile 24 g B maddesi tamamen tepkimeye girerek yalnızca C ve D maddelerini oluşturmuştur. Oluşan C maddesinin kütlesi 18 g olduğuna göre D maddesinin kütlesini kaç gram olarak bulursunuz? Kullandığınız kanunun adını yazınız.',
        sampleAnswer:
          'Kullanılan kanun: Kütlenin Korunumu Kanunu (girenlerin toplam kütlesi = ürünlerin toplam kütlesi).\nGirenler: 16 g + 24 g = 40 g.\nÜrünler: 18 g + D = 40 g → D = 22 g.',
        rubricKeywords: ['Kütlenin Korunumu', '40 g', '22 g'],
      },
      {
        id: 's3-q7',
        order: 7,
        outcomeCode: 'F.8.4.4.5',
        unitLabel: '4. Ünite · Asit Yağmurları',
        points: 15,
        stem:
          'Asit yağmurlarının oluşumuna neden olan iki gazı yazınız ve bu yağmurların tarihî eserler ile bitki örtüsüne verdiği zararı azaltmak için iki çözüm önerisi belirtiniz.',
        sampleAnswer:
          'Neden olan gazlar: Karbondioksit (CO₂), kükürt dioksit (SO₂), azot dioksit (NO₂) — ikisi yeterlidir.\nÇözüm önerileri: 1) Fosil yakıt yerine yenilenebilir enerji (güneş, rüzgâr) kullanılması. 2) Fabrika bacalarına filtre takılması ve toplu taşımanın yaygınlaştırılması.',
        rubricKeywords: ['CO₂ / SO₂ / NO₂', 'yenilenebilir enerji', 'baca filtresi'],
      },
    ],
  },
];

const DRAFT_STORAGE_KEY = 'rlgs_fen_yazili_1_2_draft_v1';

interface SavedDraft {
  answers: Record<string, string>;
  selfScores: Record<string, number>;
  studentName: string;
  studentClass: string;
  studentNo: string;
}

function loadDraft(): SavedDraft {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return { answers: {}, selfScores: {}, studentName: '', studentClass: '', studentNo: '' };
    }
    const parsed = JSON.parse(raw) as Partial<SavedDraft>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      selfScores:
        parsed.selfScores && typeof parsed.selfScores === 'object' ? parsed.selfScores : {},
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      studentClass: typeof parsed.studentClass === 'string' ? parsed.studentClass : '',
      studentNo: typeof parsed.studentNo === 'string' ? parsed.studentNo : '',
    };
  } catch {
    return { answers: {}, selfScores: {}, studentName: '', studentClass: '', studentNo: '' };
  }
}

export default function FenYazili1Donem2Page({
  onNavigate,
}: FenYazili1Donem2PageProps) {
  const [scenarioId, setScenarioId] = useState<ScenarioConfig['id']>('senaryo-1');
  const [draft, setDraft] = useState<SavedDraft>(() => loadDraft());
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [draft]);

  const activeScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0],
    [scenarioId]
  );

  const totalPoints = activeScenario.questions.reduce((acc, q) => acc + q.points, 0);
  const scoredTotal = activeScenario.questions.reduce((acc, q) => {
    const val = draft.selfScores[q.id];
    return acc + (typeof val === 'number' ? val : 0);
  }, 0);
  const answeredCount = activeScenario.questions.filter(
    (q) => (draft.answers[q.id] ?? '').trim().length > 0
  ).length;
  const allRevealed = activeScenario.questions.every((q) => revealedIds[q.id]);

  const toggleRevealAll = () => {
    if (allRevealed) {
      setRevealedIds((prev) => {
        const next = { ...prev };
        activeScenario.questions.forEach((q) => delete next[q.id]);
        return next;
      });
    } else {
      setRevealedIds((prev) => {
        const next = { ...prev };
        activeScenario.questions.forEach((q) => {
          next[q.id] = true;
        });
        return next;
      });
    }
  };

  const resetScenario = () => {
    setDraft((prev) => {
      const nextAnswers = { ...prev.answers };
      const nextScores = { ...prev.selfScores };
      activeScenario.questions.forEach((q) => {
        delete nextAnswers[q.id];
        delete nextScores[q.id];
      });
      return { ...prev, answers: nextAnswers, selfScores: nextScores };
    });
    setRevealedIds({});
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:px-6 print:py-4">
      {/* Top breadcrumb & actions (hidden on print) */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams' })}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Denemeler ve Testlere Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleRevealAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {allRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                Cevap Anahtarını Gizle
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Tüm Örnek Cevaplar
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetScenario}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Temizle
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Yazılı Kâğıdını Yazdır
          </button>
        </div>
      </div>

      {/* Scenario Selector (hidden on print) */}
      <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 print:hidden dark:border-emerald-800/70 dark:bg-emerald-950/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              MEB Ortak Yazılı Senaryoları (Açık Uçlu)
            </p>
            <p className="mt-0.5 text-sm text-emerald-950 dark:text-emerald-100">
              {activeScenario.description}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-emerald-200 bg-white p-1 shrink-0 dark:border-emerald-800/70 dark:bg-slate-900">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  scenarioId === sc.id
                    ? 'bg-[#047857] text-white'
                    : 'text-slate-700 hover:bg-emerald-50 dark:text-slate-300'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Official Exam Paper Header */}
      <header className="rounded-xl border border-slate-300 bg-white p-6 sm:p-7 print:rounded-none print:border-slate-800 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
          <div>
            <div className="mb-3">
              <BrandLogo size="sm" subtitle="Resmî Yazılı Çalışma Kâğıdı" />
            </div>
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#047857] uppercase">
              <FileText className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
              8. Sınıf Fen Bilimleri · 1. Dönem 2. Yazılı ({activeScenario.label})
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              MEB Senaryolarına Uygun Açık Uçlu Yazılı Örneği
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {activeScenario.subtitle} · Önerilen süre: 40 dakika · Tüm sorular açık
              uçlu/kısa cevaplıdır.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-center dark:border-slate-700 dark:bg-slate-800/70">
              <p className="text-[10px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                Öz Değerlendirme
              </p>
              <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {scoredTotal} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/ {totalPoints}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Student Info Strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="exam-student-name"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            >
              Adı Soyadı
            </label>
            <input
              id="exam-student-name"
              type="text"
              value={draft.studentName}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, studentName: e.target.value }))
              }
              placeholder="Ad Soyad"
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label
              htmlFor="exam-student-class"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            >
              Sınıf / Şube
            </label>
            <input
              id="exam-student-class"
              type="text"
              value={draft.studentClass}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, studentClass: e.target.value }))
              }
              placeholder="Örn: 8/A"
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label
              htmlFor="exam-student-no"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            >
              Okul No
            </label>
            <input
              id="exam-student-no"
              type="text"
              value={draft.studentNo}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, studentNo: e.target.value }))
              }
              placeholder="Örn: 124"
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* Kazanım Distribution Table */}
        <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[460px] border-collapse text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-3.5 py-2">Soru</th>
                <th className="px-3.5 py-2">Kazanım Kodu</th>
                <th className="px-3.5 py-2">Ünite / Konu</th>
                <th className="px-3.5 py-2 text-right">Puan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {activeScenario.questions.map((q) => (
                <tr key={q.id}>
                  <td className="px-3.5 py-2 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {q.order}
                  </td>
                  <td className="px-3.5 py-2 font-mono text-emerald-800 dark:text-emerald-300">
                    {q.outcomeCode}
                  </td>
                  <td className="px-3.5 py-2 text-slate-700 dark:text-slate-300">{q.unitLabel}</td>
                  <td className="px-3.5 py-2 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {q.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-slate-500 tabular-nums print:hidden dark:text-slate-400">
          {answeredCount} / {activeScenario.questions.length} soru yanıtlandı · Yanıtların
          tarayıcında otomatik olarak taslak kaydedilir.
        </p>
      </header>

      {/* Open-ended Questions */}
      <div className="mt-6 space-y-5">
        {activeScenario.questions.map((q) => {
          const isRevealed = !!revealedIds[q.id];
          const myScore = draft.selfScores[q.id];
          return (
            <article
              key={q.id}
              className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 print:rounded-none print:border-slate-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    Soru {q.order}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono font-medium text-emerald-800 dark:text-emerald-300">
                    {q.outcomeCode}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">{q.unitLabel}</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {q.points} Puan
                </span>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                {q.stem}
              </p>

              <div className="mt-4">
                <label htmlFor={`answer-${q.id}`} className="sr-only">
                  Soru {q.order} cevabınız
                </label>
                <textarea
                  id={`answer-${q.id}`}
                  rows={4}
                  value={draft.answers[q.id] ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      answers: { ...prev.answers, [q.id]: e.target.value },
                    }))
                  }
                  placeholder="Açık uçlu cevabını neden–sonuç ilişkisi kurarak buraya yaz..."
                  className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:min-h-[110px] print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                />
              </div>

              {/* Reveal & Self-grading bar (hidden on print) */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
                >
                  {isRevealed ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      Örnek Cevabı Gizle
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Örnek Cevap ve Puanlama Anahtarı
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Aldığım Puan:</span>
                  {[0, Math.round(q.points / 2), q.points].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          selfScores: { ...prev.selfScores, [q.id]: pts },
                        }))
                      }
                      className={`h-8 min-w-[38px] rounded-md border px-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        myScore === pts
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {pts}
                    </button>
                  ))}
                </div>
              </div>

              {isRevealed && (
                <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-950 sm:text-sm print:hidden dark:border-emerald-800/70 dark:text-emerald-100">
                  <p className="flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    Örnek Tam Puan Cevabı ({q.points} Puan)
                  </p>
                  <p className="mt-2 whitespace-pre-line">{q.sampleAnswer}</p>
                  <p className="mt-3 border-t border-emerald-200/80 pt-2 text-xs text-emerald-900 dark:text-emerald-200">
                    <strong>Puanlama Anahtarı (Aranan Kavramlar):</strong>{' '}
                    {q.rubricKeywords.join(' · ')}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Summary Footer (hidden on print) */}
      <div className="mt-10 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {activeScenario.label} Öz Değerlendirme Özeti
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {scoredTotal} / {totalPoints} Puan
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Yazdır / PDF Kaydet
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams' })}
            className="inline-flex h-10 items-center rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Denemelere Dön
          </button>
        </div>
      </div>
    </div>
  );
}
