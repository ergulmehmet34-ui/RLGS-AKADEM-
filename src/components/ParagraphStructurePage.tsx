import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  RotateCcw,
  Scissors,
  Unlink2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ParagraphStructurePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StructureTab = 'rehber' | 'ikiye-bolme' | 'akisi-bozan' | 'test';

interface SplitExercise {
  id: number;
  title: string;
  sentences: { num: string; text: string }[];
  correctSplitIndex: number; // 0-based index of the sentence starting paragraph 2
  topicOne: string;
  topicTwo: string;
  explanation: string;
}

interface DisruptorExercise {
  id: number;
  title: string;
  sentences: { num: string; text: string }[];
  disruptorIndex: number; // 0-based index of sentence breaking flow
  mainTopic: string;
  explanation: string;
}

interface QuizQuestion {
  id: number;
  tag: 'Metni İkiye Bölme' | 'Akışı Bozan Cümle';
  passage: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const SPLIT_EXERCISES: SplitExercise[] = [
  {
    id: 1,
    title: 'Okuma Hızı ve Kitap Seçimi',
    sentences: [
      { num: 'I', text: 'Düzenli kitap okumak zamanla öğrencinin okuma hızını belirgin biçimde artırır.' },
      { num: 'II', text: 'Hızlı okuyan birey, sınavlarda uzun paragraf sorularını daha az yorularak çözer.' },
      { num: 'III', text: 'Göz kaslarını geliştiren egzersizler de bu süreci destekleyen yararlı çalışmalardır.' },
      { num: 'IV', text: 'Kitap seçerken kapak tasarımına değil, içeriğin yaş düzeyine uygunluğuna bakılmalıdır.' },
      { num: 'V', text: 'İlgi alanına hitap eden eserler okumayı bir zorunluluk olmaktan çıkarıp keyfe dönüştürür.' },
    ],
    correctSplitIndex: 3,
    topicOne: 'Okuma hızının yararı ve geliştirilmesi',
    topicTwo: 'Doğru kitap seçimi ölçütleri',
    explanation:
      'I, II ve III. cümleler okuma hızını artırmayı anlatır. IV. cümleden itibaren konu “kitap seçimi”ne geçer ve V. cümle bu yeni konuyu sürdürür.',
  },
  {
    id: 2,
    title: 'Kış Uykusu ve Göç',
    sentences: [
      { num: 'I', text: 'Ayılar ve kirpiler soğuk kış aylarında vücut enerjilerini korumak için kış uykusuna yatar.' },
      { num: 'II', text: 'Bu süreçte kalp atışları yavaşlar ve daha önce depoladıkları yağları kullanırlar.' },
      { num: 'III', text: 'Bazı kuş türleri ise soğukla başa çıkmak yerine sıcak bölgelere göç etmeyi tercih eder.' },
      { num: 'IV', text: 'Leylekler ve kırlangıçlar her sonbaharda binlerce kilometrelik uzun yolculuklara çıkar.' },
      { num: 'V', text: 'Sürünün liderliğini üstlenen kuşlar, hava akımlarından yararlanarak enerji tasarrufu sağlar.' },
    ],
    correctSplitIndex: 2,
    topicOne: 'Hayvanlarda kış uykusu',
    topicTwo: 'Kuşlarda göç davranışı',
    explanation:
      'I ve II kış uykusunu anlatırken III. cümle göç eden kuşlara geçer; IV ve V. cümleler kuşların göç yolculuğunu detaylandırır.',
  },
  {
    id: 3,
    title: 'Etkili Not Tutma',
    sentences: [
      { num: 'I', text: 'Ders dinlerken her kelimeyi yazmaya çalışmak dikkatin dağılmasına yol açar.' },
      { num: 'II', text: 'Önemli anahtar kavramları kısa cümlelerle not almak konuyu kavramayı kolaylaştırır.' },
      { num: 'III', text: 'Renkli kalemlerle alt çizmek, tekrar sırasında bilgiyi hızlıca hatırlamaya yardım eder.' },
      { num: 'IV', text: 'Sınav günü beslenme düzeni de zihinsel performans üzerinde doğrudan etkilidir.' },
      { num: 'V', text: 'Ağır ve şekerli yiyecekler yerine dengeli bir kahvaltı yapmak odaklanmayı güçlendirir.' },
    ],
    correctSplitIndex: 3,
    topicOne: 'Verimli not tutma teknikleri',
    topicTwo: 'Sınav günü beslenme düzeni',
    explanation:
      'İlk üç cümle not tutmayı anlatır. IV. cümle doğrudan sınav günü beslenmesine geçer ve V. cümle kahvaltı önerisiyle devam eder.',
  },
  {
    id: 4,
    title: 'Tiyatronun Kökeni ve Modern Sahne',
    sentences: [
      { num: 'I', text: 'Tiyatro sanatı, Antik Yunan’da düzenlenen açık hava şenliklerinden doğmuştur.' },
      { num: 'II', text: 'O dönemlerde oyuncular seslerini geniş amfi tiyatrolarda duyurmak için maske kullanırdı.' },
      { num: 'III', text: 'Günümüzde sahne teknolojisi ışık, ses ve dijital dekorlarla bambaşka bir boyut kazandı.' },
      { num: 'IV', text: 'Seyirciyi oyunun içine çeken hareketli platformlar modern yapımlarda sıkça tercih ediliyor.' },
    ],
    correctSplitIndex: 2,
    topicOne: 'Tiyatronun tarihî doğuşu',
    topicTwo: 'Günümüz sahne teknolojisi',
    explanation:
      'I ve II geçmişi (Antik Yunan), III ve IV ise bugünkü modern sahne teknolojilerini ele aldığı için metin III. cümleden bölünür.',
  },
  {
    id: 5,
    title: 'Bisiklet ve Toplu Taşıma',
    sentences: [
      { num: 'I', text: 'Kısa mesafelerde bisiklet kullanmak hem çevreye zarar vermez hem de sağlığı korur.' },
      { num: 'II', text: 'Pek çok Avrupa kentinde güvenli bisiklet yolları ulaşımın vazgeçilmez bir parçasıdır.' },
      { num: 'III', text: 'Bu sayede sabah trafiğinde yaşanan hava kirliliği ve gürültü önemli ölçüde azalır.' },
      { num: 'IV', text: 'Metro hatları ise milyonlarca insanı şehir merkezine hızlı biçimde taşır.' },
      { num: 'V', text: 'Raylı sistemlerin yaygınlaşması özellikle büyük şehirlerde zaman kaybını önler.' },
    ],
    correctSplitIndex: 3,
    topicOne: 'Bisiklet ulaşımının yararları',
    topicTwo: 'Metro ve raylı sistemlerin etkisi',
    explanation:
      'I–III bisiklet kullanımını anlatır. IV. cümle metro hatlarına geçiş yapar ve V. cümle raylı sistemlerle devam eder.',
  },
  {
    id: 6,
    title: 'Türk Kahvesi Geleneği',
    sentences: [
      { num: 'I', text: 'Türk kahvesi, kendine özgü pişirme tekniği ve bol köpüğüyle dünya çapında tanınır.' },
      { num: 'II', text: 'Kısık ateşte ağır ağır pişirilen kahve, telvesiyle birlikte küçük fincanlarda sunulur.' },
      { num: 'III', text: 'Kahvenin yanında bir bardak su ikram etmek köklü bir misafirperverlik göstergesidir.' },
      { num: 'IV', text: 'Çay üretimi ise ülkemizde özellikle Doğu Karadeniz kıyılarında yoğunlaşmıştır.' },
      { num: 'V', text: 'Bölgenin nemli ve yağışlı iklimi çay bitkisinin yetişmesi için en uygun koşulları sağlar.' },
    ],
    correctSplitIndex: 3,
    topicOne: 'Türk kahvesinin pişirilmesi ve sunumu',
    topicTwo: 'Türkiye’de çay üretimi',
    explanation:
      'İlk üç cümle Türk kahvesi geleneğini, IV ve V. cümleler ise Doğu Karadeniz’deki çay üretimini anlatır.',
  },
];

const DISRUPTOR_EXERCISES: DisruptorExercise[] = [
  {
    id: 1,
    title: 'Kışın Cilt ve Sağlık',
    sentences: [
      { num: 'I', text: 'Soğuk havalarda su içme isteği azaldığı için vücut susuz kalabilir.' },
      { num: 'II', text: 'Bu nedenle kış aylarında da düzenli olarak su tüketmek büyük önem taşır.' },
      { num: 'III', text: 'İstanbul’da geçen yaz rekor sıcaklıklar ölçülmüştü.' },
      { num: 'IV', text: 'Ayrıca bitki çayları sıvı ihtiyacının bir kısmını karşılamaya yardımcı olur.' },
    ],
    disruptorIndex: 2,
    mainTopic: 'Kışın su tüketiminin önemi',
    explanation:
      'I, II ve IV kış aylarında sıvı tüketimini anlatır. III. cümle yaz sıcaklıklarına kayarak akışı bozar; çıkarıldığında II ve IV birbirine doğrudan bağlanır.',
  },
  {
    id: 2,
    title: 'Müzik Dinleyerek Çalışma',
    sentences: [
      { num: 'I', text: 'Sözlü müzik dinlemek bazı öğrencilerin okuduğunu anlama hızını düşürebilir.' },
      { num: 'II', text: 'Çünkü beyin aynı anda hem şarkı sözlerini hem de metni işlemeye çalışır.' },
      { num: 'III', text: 'Piyano tuşları genellikle siyah ve beyaz renklerden oluşur.' },
      { num: 'IV', text: 'Bunun yerine hafif ve sözsüz ezgiler odaklanmayı daha az olumsuz etkiler.' },
    ],
    disruptorIndex: 2,
    mainTopic: 'Müziğin ders odaklanmasına etkisi',
    explanation:
      'III. cümle piyano tuşlarının renginden söz ederek konu dışına çıkar. Çıkarıldığında “Çünkü…” ile “Bunun yerine…” zinciri eksiksiz yürür.',
  },
  {
    id: 3,
    title: 'Kütüphane Sessizliği',
    sentences: [
      { num: 'I', text: 'Kütüphaneler ortak çalışma alanları olduğu için sessizlik en temel kuraldır.' },
      { num: 'II', text: 'Yüksek sesle konuşmak diğer okurların dikkatini ciddi biçimde dağıtır.' },
      { num: 'III', text: 'Okul kantinlerinde teneffüslerde uzun sıralar oluşabiliyor.' },
      { num: 'IV', text: 'Telefonların sessiz konumda tutulması bu ortak saygının güzel bir örneğidir.' },
    ],
    disruptorIndex: 2,
    mainTopic: 'Kütüphanede sessizlik ve saygı kuralları',
    explanation:
      'III. cümle okul kantini sırasından söz ederek akışı keser. Diğer tüm cümleler kütüphane ortamındaki saygı kurallarını anlatır.',
  },
  {
    id: 4,
    title: 'Güneş Enerjisi',
    sentences: [
      { num: 'I', text: 'Güneş enerjisi, doğaya zararlı gaz salmadığı için temiz bir enerji kaynağıdır.' },
      { num: 'II', text: 'Çatılara kurulan paneller sayesinde evlerin elektrik ihtiyacı kısmen karşılanabilir.' },
      { num: 'III', text: 'İlk buharlı lokomotif on dokuzuncu yüzyılda kullanılmaya başlanmıştır.' },
      { num: 'IV', text: 'Bu sistemler uzun vadede enerji maliyetlerini de önemli ölçüde düşürür.' },
    ],
    disruptorIndex: 2,
    mainTopic: 'Güneş enerjisi ve panellerin yararları',
    explanation:
      'IV. cümledeki “Bu sistemler” doğrudan II. cümledeki panellere bağlanır; III. cümle (buharlı lokomotif) araya girerek bağı koparır.',
  },
  {
    id: 5,
    title: 'Göz Sağlığını Korumak',
    sentences: [
      { num: 'I', text: 'Uzun süre yakından ekrana bakmak göz kaslarının hızla yorulmasına neden olur.' },
      { num: 'II', text: 'Uzmanlar her yirmi dakikada bir uzağa bakarak gözleri dinlendirmeyi önerir.' },
      { num: 'III', text: 'Ayrıca çalışma masasının yeterli ışık alması göz sağlığını korumaya yardım eder.' },
      { num: 'IV', text: 'Tarih kitapları geçmiş uygarlıkların yaşam biçimini anlatır.' },
      { num: 'V', text: 'Bu basit önlemler düzenli uygulandığında göz yorgunluğu belirgin biçimde azalır.' },
    ],
    disruptorIndex: 3,
    mainTopic: 'Göz yorgunluğunu önleme yolları',
    explanation:
      'IV. cümle tarih kitaplarından bahsederek akışı bozar. V. cümledeki “Bu basit önlemler” doğrudan II ve III. cümledeki önerilere gönderme yapar.',
  },
  {
    id: 6,
    title: 'Düzenli Uyku ve Hafıza',
    sentences: [
      { num: 'I', text: 'Uyku yalnızca bedenin dinlendiği pasif bir zaman dilimi değildir.' },
      { num: 'II', text: 'Zihin, uyku sırasında gün boyu öğrenilen bilgileri düzenleyip uzun süreli belleğe aktarır.' },
      { num: 'III', text: 'Kırtasiye ürünleri okul sezonu açıldığında en çok alınan eşyalar arasındadır.' },
      { num: 'IV', text: 'Bu yüzden uykusuz bir gecenin ardından yeni konuları hatırlamak zorlaşır.' },
    ],
    disruptorIndex: 2,
    mainTopic: 'Uykunun bellek üzerindeki görevi',
    explanation:
      'I, II ve IV uyku ile hafıza arasındaki ilişkiyi kurar; III. cümle (kırtasiye ürünleri) tamamen konu dışıdır.',
  },
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    tag: 'Metni İkiye Bölme',
    passage:
      '(I) Resim yapmak çocukların hayal gücünü geliştiren en özgür etkinliklerden biridir. (II) Renklerle kendini ifade eden çocuk, duygularını daha kolay fark eder. (III) Müzik aleti çalmak ise ritim duygusunu ve el–göz koordinasyonunu güçlendirir. (IV) Özellikle küçük yaşta başlayan düzenli çalışmalar sabır kazandırır.',
    stem: 'Bu metin iki paragrafa ayrılmak istense ikinci paragraf hangi cümleyle başlar?',
    options: ['II', 'III', 'IV', 'Ayrılamaz'],
    correctIndex: 1,
    explanation:
      'I ve II resim yapmaktan, III ve IV ise müzik aleti çalmaktan söz etmektedir. Ayrım III. cümleden yapılır.',
  },
  {
    id: 2,
    tag: 'Akışı Bozan Cümle',
    passage:
      '(I) Sabah kahvaltısı günün en önemli öğünüdür. (II) Gece boyu aç kalan vücut ihtiyaç duyduğu enerjiyi kahvaltıdan alır. (III) Okula yürüyerek gitmek trafik yoğunluğunu azaltır. (IV) Sağlıklı bir kahvaltı yapan öğrenciler derslere daha iyi odaklanır.',
    stem: 'Numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'I, II ve IV kahvaltının önemini anlatır; III. cümle okula yürüyerek gitme konusuna sapar.',
  },
  {
    id: 3,
    tag: 'Metni İkiye Bölme',
    passage:
      '(I) Ormanlar, ürettikleri oksijenle yaşamın devamını sağlayan doğal alanlardır. (II) Aynı zamanda pek çok yabani hayvan için güvenli bir barınak oluştururlar. (III) Denizlerin kirlenmesi ise su altı canlılarının yaşamını tehlikeye atmaktadır. (IV) Plastik atıkların kıyılara bırakılması bu tehlikeyi her yıl daha da büyütür.',
    stem: 'İkinci paragraf hangi cümleyle başlamalıdır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'Konu ormanlardan (I–II) deniz kirliliğine (III–IV) III. cümlede geçer.',
  },
  {
    id: 4,
    tag: 'Akışı Bozan Cümle',
    passage:
      '(I) Sözlük kullanmak kelime dağarcığını genişletmenin en güvenilir yoludur. (II) Bilmediğimiz bir sözcüğün farklı anlamlarını sözlükten kolayca öğrenebiliriz. (III) Bu alışkanlık hem yazma hem de konuşma becerimizi zenginleştirir. (IV) Kalem kutularında genellikle silgi ve cetvel de bulunur.',
    stem: 'Düşüncenin akışını bozan cümle hangisidir?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 3,
    explanation:
      'İlk üç cümle sözlük kullanımının yararlarını anlatır; IV. cümle (kalem kutusu) tamamen ilgisizdir.',
  },
  {
    id: 5,
    tag: 'Metni İkiye Bölme',
    passage:
      '(I) Doğa yürüyüşü yaparken uygun ayakkabı seçmek ayak sağlığını korur. (II) Tabanı kaymayan ve bileği saran modeller engebeli yollarda güven verir. (III) Kamp çadırının su geçirmez olması da gece yağmurlarına karşı büyük avantaj sağlar. (IV) Çadır kurulacak zeminin düz ve taşsız olmasına özellikle dikkat edilmelidir.',
    stem: 'Bu metin iki paragrafa bölündüğünde ikinci paragrafın ilk cümlesi hangisidir?',
    options: ['II', 'III', 'IV', 'I'],
    correctIndex: 1,
    explanation:
      'I ve II yürüyüş ayakkabısını, III ve IV ise kamp çadırını anlatır; ayrım III’tedir.',
  },
  {
    id: 6,
    tag: 'Akışı Bozan Cümle',
    passage:
      '(I) Geri dönüşüm, doğal kaynakların tükenmesini yavaşlatan etkili bir yöntemdir. (II) Kullanılmış cam şişeler yeniden eritilerek ham madde tasarrufu sağlanır. (III) Kışın kalın mont giymek vücut ısısını korumaya yarar. (IV) Böylece hem enerji tüketimi azalır hem de çevre kirliliği önlenir.',
    stem: 'Hangi cümle paragrafın anlam bütünlüğünü bozmaktadır?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'III. cümle (kışın mont giymek) çıkarıldığında II’den IV’e (“Böylece…”) doğrudan neden–sonuç ilişkisi kurulur.',
  },
  {
    id: 7,
    tag: 'Metni İkiye Bölme',
    passage:
      '(I) Arılar çiçeklerden topladıkları nektarı kovanda bala dönüştürür. (II) Bir kovan içinde işçi arılar, erkek arılar ve kraliçe arı uyum içinde çalışır. (III) Balın soğuk algınlığına iyi gelen pek çok besleyici özelliği vardır. (IV) Özellikle doğal ve katkısız bal, dengeli beslenmede önemli bir yer tutar.',
    stem: 'Parçada konu değişimi hangi cümleyle başlamaktadır?',
    options: ['II', 'III', 'IV', 'Değişmez'],
    correctIndex: 1,
    explanation:
      'I ve II balın üretimini ve kovan düzenini, III ve IV ise balın sağlık ve beslenme yönünü anlatır.',
  },
  {
    id: 8,
    tag: 'Akışı Bozan Cümle',
    passage:
      '(I) Takım sporları gençlere iş birliği yapmayı ve sorumluluk almayı öğretir. (II) Basketbol ve voleybolda tek başına başarıya ulaşmak neredeyse imkânsızdır. (III) Bazı masa oyunları zar atılarak oynanır. (IV) Her oyuncu kendi görevini yerine getirdiğinde takım bir bütün olarak güçlenir.',
    stem: 'Aşağıdakilerden hangisi metnin akışını bozan cümledir?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'I, II ve IV takım sporlarında iş birliğini işler; III. cümle (masa oyunları) akışı bozar.',
  },
];

export default function ParagraphStructurePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ParagraphStructurePageProps) {
  const [activeTab, setActiveTab] = useState<StructureTab>('rehber');

  // Split workshop state
  const [splitIdx, setSplitIdx] = useState(0);
  const [chosenSplit, setChosenSplit] = useState<number | null>(null);

  // Disruptor workshop state
  const [disIdx, setDisIdx] = useState(0);
  const [chosenDis, setChosenDis] = useState<number | null>(null);
  const [hideDisruptor, setHideDisruptor] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-3');
  const currentSplit = SPLIT_EXERCISES[splitIdx];
  const currentDis = DISRUPTOR_EXERCISES[disIdx];

  const quizScore = useMemo(
    () =>
      QUIZ_QUESTIONS.reduce(
        (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [quizAnswers]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-3' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 3. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 3. Ünite · Paragraf ve Metinde Anlam
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Metni İkiye Bölme ve Akışı Bozan Cümle
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Konu değişiminin başladığı noktadan paragrafı ikiye ayırmayı ve
            metnin anlam zincirini bozan tek cümleyi anında fark etmeyi
            uygulamalı alıştırmalarla pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              3. Ünite Tamamlandı
            </>
          ) : (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Üniteyi Tamamlandı İşaretle
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma bölümleri"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            { id: 'rehber', label: 'Konu Rehberi', icon: BookOpen },
            { id: 'ikiye-bolme', label: 'Metni İkiye Bölme (6)', icon: Scissors },
            { id: 'akisi-bozan', label: 'Akışı Bozan Cümle (6)', icon: Unlink2 },
            { id: 'test', label: 'Mini Test (8 Soru)', icon: CheckCircle2 },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#BE123C] bg-[#BE123C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Rehberi */}
      {activeTab === 'rehber' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-rose-200 bg-white p-6 dark:border-rose-900/50 dark:bg-slate-900">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#BE123C] dark:text-rose-400">
                <Scissors className="h-4 w-4" aria-hidden="true" />
                METNİ İKİYE BÖLME
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Konu Kalıcı Olarak Yön Değiştirir
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Bir paragrafta her cümle aynı alt konuyu işler. Belirli bir
                cümleden sonra yazar <strong>yeni bir alt konuya geçer</strong>{' '}
                ve metnin geri kalanı o yeni konuyu sürdürür.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="rounded-lg bg-rose-50/60 px-3.5 py-2.5 dark:bg-rose-950/30">
                  <strong>İpucu 1:</strong> İkinci paragrafın ilk cümlesi yeni
                  bir giriş cümlesi gibi bağımsız okunabilir.
                </li>
                <li className="rounded-lg bg-rose-50/60 px-3.5 py-2.5 dark:bg-rose-950/30">
                  <strong>İpucu 2:</strong> “Bu durum, oysa, çünkü” gibi geri
                  dönük bağlaçlar genellikle ilk cümlede yer almaz.
                </li>
              </ul>
            </section>

            <section className="rounded-xl border border-amber-200 bg-white p-6 dark:border-amber-900/50 dark:bg-slate-900">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400">
                <Unlink2 className="h-4 w-4" aria-hidden="true" />
                AKIŞI BOZAN CÜMLE
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Yalnızca Tek Bir Cümle Sırıtır
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Paragrafın tamamı tek bir düşünceyi işlerken araya konu dışı ya
                da farklı bakış açısına sahip <strong>tek bir cümle</strong>{' '}
                girer. Bu cümle çıkarıldığında anlam bütünlüğü hemen düzelir.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="rounded-lg bg-amber-50/70 px-3.5 py-2.5 dark:bg-amber-950/30">
                  <strong>Çıkarma Testi:</strong> Şüphelendiğin cümleyi kapatıp
                  öncekiyle sonrakini peş peşe oku.
                </li>
                <li className="rounded-lg bg-amber-50/70 px-3.5 py-2.5 dark:bg-amber-950/30">
                  <strong>İpucu:</strong> Akışı bozan cümle bazen metinle aynı
                  kelimeyi içerir ama tamamen farklı bir yöne sapar.
                </li>
              </ul>
            </section>
          </div>

          <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Hızlı Karşılaştırma Tablosu
            </h2>
            <table className="mt-3 w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                  <th className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Özellik</th>
                  <th className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Metni İkiye Bölme</th>
                  <th className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Akışı Bozan Cümle</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="border border-slate-200 px-3.5 py-2.5 font-semibold dark:border-slate-700">Farklı cümle sayısı</td>
                  <td className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Kırılmadan sonraki <strong>tüm cümleler</strong></td>
                  <td className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Yalnızca <strong>1 cümle</strong></td>
                </tr>
                <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                  <td className="border border-slate-200 px-3.5 py-2.5 font-semibold dark:border-slate-700">Uygulanacak işlem</td>
                  <td className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Konu değişiminden ayır</td>
                  <td className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">Metinden tamamen çıkar</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3.5 py-2.5 font-semibold dark:border-slate-700">Soru kökü ipucu</td>
                  <td className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">“İkinci paragraf hangisiyle başlar?”</td>
                  <td className="border border-slate-200 px-3.5 py-2.5 dark:border-slate-700">“Düşüncenin akışını bozan hangisidir?”</td>
                </tr>
              </tbody>
            </table>
          </section>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('ikiye-bolme')}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#BE123C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9F1239]"
            >
              İkiye Bölme Atölyesine Geç
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('akisi-bozan')}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Akışı Bozan Cümle Avı
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Metni İkiye Bölme */}
      {activeTab === 'ikiye-bolme' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {SPLIT_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setSplitIdx(idx);
                  setChosenSplit(null);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === splitIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {ex.id}. {ex.title}
              </button>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
              İkinci paragrafı başlatmak istediğin cümleye tıkla
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {currentSplit.title}
            </h2>

            <div className="mt-4 space-y-2">
              {currentSplit.sentences.map((s, idx) => {
                const isSplitHere = chosenSplit === idx;
                const isSecondPart = chosenSplit !== null && idx >= chosenSplit;
                const isCorrect = chosenSplit === currentSplit.correctSplitIndex;
                return (
                  <div key={s.num}>
                    {isSplitHere && (
                      <div
                        className={`mb-2 flex items-center gap-2 rounded-md border border-dashed px-3 py-1.5 text-xs font-bold ${
                          isCorrect
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border-red-400 bg-red-50 text-red-800 dark:border-red-700 dark:bg-red-950/40 dark:text-red-300'
                        }`}
                      >
                        <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                        2. Paragraf Buradan Başlıyor ({s.num})
                      </div>
                    )}
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setChosenSplit(idx)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left text-sm leading-relaxed transition-colors disabled:cursor-default ${
                        isSplitHere
                          ? isCorrect
                            ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                            : 'border-red-400 bg-red-50/70 dark:border-red-700 dark:bg-red-950/30'
                          : isSecondPart
                            ? 'border-slate-300 bg-slate-100/70 dark:border-slate-700 dark:bg-slate-800/70'
                            : 'border-slate-200 bg-slate-50/60 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-800/30'
                      }`}
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-200 font-mono text-xs font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-200">
                        {s.num}
                      </span>
                      <span className="text-slate-800 dark:text-slate-200">{s.text}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {chosenSplit !== null && (
              <div
                className={`mt-5 rounded-xl border p-4 text-xs leading-relaxed ${
                  chosenSplit === currentSplit.correctSplitIndex
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100'
                }`}
              >
                <p className="font-bold">
                  {chosenSplit === currentSplit.correctSplitIndex
                    ? 'Doğru ayrım noktası!'
                    : `Doğru ayrım noktası: ${currentSplit.sentences[currentSplit.correctSplitIndex].num}. cümle`}
                </p>
                <p className="mt-1">{currentSplit.explanation}</p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-md bg-white/80 px-3 py-2 text-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                    <strong>1. Paragraf:</strong> {currentSplit.topicOne}
                  </div>
                  <div className="rounded-md bg-white/80 px-3 py-2 text-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                    <strong>2. Paragraf:</strong> {currentSplit.topicTwo}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: Akışı Bozan Cümle */}
      {activeTab === 'akisi-bozan' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {DISRUPTOR_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setDisIdx(idx);
                  setChosenDis(null);
                  setHideDisruptor(false);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === disIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {ex.id}. {ex.title}
              </button>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                  Düşüncenin akışını bozan tek cümleye tıkla
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {currentDis.title}
                </h2>
              </div>

              {chosenDis !== null && (
                <button
                  type="button"
                  onClick={() => setHideDisruptor((p) => !p)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  {hideDisruptor ? 'Cümleyi Tekrar Göster' : 'Çıkarılmış Hâlini Gör'}
                </button>
              )}
            </div>

            <div className="mt-4 space-y-2">
              {currentDis.sentences.map((s, idx) => {
                const picked = chosenDis === idx;
                const isTarget = idx === currentDis.disruptorIndex;
                if (hideDisruptor && isTarget) return null;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setChosenDis(idx)}
                    className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left text-sm leading-relaxed transition-colors ${
                      picked
                        ? isTarget
                          ? 'border-emerald-400 bg-emerald-50 line-through decoration-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/30'
                          : 'border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/30'
                        : chosenDis !== null && isTarget
                          ? 'border-amber-400 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30'
                          : 'border-slate-200 bg-slate-50/60 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-800/30'
                    }`}
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-200 font-mono text-xs font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-200">
                      {s.num}
                    </span>
                    <span className="text-slate-800 dark:text-slate-200">{s.text}</span>
                  </button>
                );
              })}
            </div>

            {chosenDis !== null && (
              <div
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed ${
                  chosenDis === currentDis.disruptorIndex
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100'
                }`}
              >
                {chosenDis === currentDis.disruptorIndex ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <div>
                  <p className="font-bold">
                    {chosenDis === currentDis.disruptorIndex
                      ? 'Tebrikler! Akışı bozan cümleyi buldun.'
                      : `Akışı bozan cümle: ${currentDis.sentences[currentDis.disruptorIndex].num}. cümle`}
                  </p>
                  <p className="mt-1">
                    <strong>Ana konu:</strong> {currentDis.mainTopic} —{' '}
                    {currentDis.explanation}
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(quizAnswers).length}/{QUIZ_QUESTIONS.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {quizScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q) => {
              const userAns = quizAnswers[q.id];
              const answered = userAns !== undefined;
              const isCorrect = userAns === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Soru {q.id} · {q.tag}
                  </p>
                  <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm leading-relaxed text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                    {q.passage}
                  </p>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {q.stem}
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {q.options.map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D'][idx];
                      const chosen = userAns === idx;
                      const showRight = answered && idx === q.correctIndex;
                      const showWrong = answered && chosen && !isCorrect;
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                            showRight
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : showWrong
                                ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                                : chosen
                                  ? 'border-[#BE123C] bg-rose-50 dark:border-rose-500 dark:bg-rose-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          <span className="mr-1 font-mono">{letter})</span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        Açıklama:{' '}
                      </strong>
                      {q.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
