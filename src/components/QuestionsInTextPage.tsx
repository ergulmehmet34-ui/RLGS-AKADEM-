import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface QuestionsInTextPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type QuestionTab = 'taktik' | 'besn1k' | 'eslestir' | 'test';

interface FiveWOneHPassage {
  id: number;
  title: string;
  text: string;
  checks: { q: string; answered: boolean; detail: string }[];
}

const FIVE_W_PASSAGES: FiveWOneHPassage[] = [
  {
    id: 1,
    title: 'Gezici Kütüphane',
    text: 'İl halk kütüphanesi görevlileri, kırsal mahallelerdeki çocukların kitaba kolay ulaşması için her cuma öğleden sonra gezici kütüphane otobüsüyle köylere gidiyor. Çocuklar kitaplarını otobüsten seçerek ücretsiz ödünç alabiliyor.',
    checks: [
      { q: 'Kim?', answered: true, detail: 'İl halk kütüphanesi görevlileri' },
      { q: 'Ne zaman?', answered: true, detail: 'Her cuma öğleden sonra' },
      { q: 'Nerede / Nereye?', answered: true, detail: 'Kırsal mahallelere / köylere' },
      {
        q: 'Niçin?',
        answered: true,
        detail: 'Çocukların kitaba kolay ulaşması için',
      },
      {
        q: 'Nasıl?',
        answered: true,
        detail: 'Gezici kütüphane otobüsüyle, ücretsiz ödünç vererek',
      },
      {
        q: 'Kaç kitap alabiliyorlar?',
        answered: false,
        detail: 'Metinde kişi başı kitap sayısı belirtilmemiştir.',
      },
    ],
  },
  {
    id: 2,
    title: 'Astronot Eğitimi',
    text: 'Gelecekteki uzay görevlerine hazırlanan astronotlar, ağırlıksız ortama alışabilmek için büyük su havuzlarında uzun saatler boyunca özel kıyafetlerle çalışıyor. Bu eğitimler dayanıklılığı ve ekip uyumunu artırıyor.',
    checks: [
      { q: 'Kim?', answered: true, detail: 'Uzay görevlerine hazırlanan astronotlar' },
      { q: 'Nerede?', answered: true, detail: 'Büyük su havuzlarında' },
      {
        q: 'Niçin?',
        answered: true,
        detail: 'Ağırlıksız ortama alışabilmek için',
      },
      {
        q: 'Nasıl?',
        answered: true,
        detail: 'Özel kıyafetlerle uzun saatler çalışarak',
      },
      {
        q: 'Ne zaman başlıyor?',
        answered: false,
        detail: 'Eğitimlerin hangi tarih veya saatte başladığı yazmıyor.',
      },
      {
        q: 'Hangi ülkede yapılıyor?',
        answered: false,
        detail: 'Eğitimin yapıldığı ülke bilgisi metinde yoktur.',
      },
    ],
  },
  {
    id: 3,
    title: 'Tohum Kütüphanesi',
    text: 'Geçen baharda okul bahçesinde kurulan tohum kütüphanesi, öğrenciler tarafından yerel bitki tohumlarının korunması amacıyla oluşturuldu. Öğrenciler aldıkları tohumları yetiştirip elde ettikleri yeni tohumları bir sonraki dönem kütüphaneye geri getiriyor.',
    checks: [
      { q: 'Ne?', answered: true, detail: 'Tohum kütüphanesi' },
      { q: 'Ne zaman?', answered: true, detail: 'Geçen baharda' },
      { q: 'Nerede?', answered: true, detail: 'Okul bahçesinde' },
      { q: 'Kim?', answered: true, detail: 'Öğrenciler tarafından' },
      {
        q: 'Niçin?',
        answered: true,
        detail: 'Yerel bitki tohumlarını korumak amacıyla',
      },
      {
        q: 'Toplam kaç çeşit tohum var?',
        answered: false,
        detail: 'Tohum çeşitlerinin sayısı metinde verilmemiştir.',
      },
    ],
  },
];

interface QAMatchItem {
  id: number;
  answerText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QA_MATCHES: QAMatchItem[] = [
  {
    id: 1,
    answerText:
      'Öncelikle metni baştan sona sessizce okuyup konusunu belirliyorum. Ardından karakterlerin davranışlarını gerçekçi kılacak diyaloglar ekliyorum.',
    options: [
      'İlk hikâyenizi hangi yaşta yayımladınız?',
      'Bir hikâye yazarken nasıl bir yol izliyorsunuz?',
      'Kitaplarınız en çok hangi ülkede satılıyor?',
      'Okurlarınızdan ne tür eleştiriler alıyorsunuz?',
    ],
    correctIndex: 1,
    explanation:
      'Metin yazarın yazma sürecindeki adımlarını (“Öncelikle... Ardından...”) anlattığı için B sorusunun yanıtıdır.',
  },
  {
    id: 2,
    answerText:
      'Kesinlikle evet. Özellikle genç okurlar bilim kurgu ve gizem türündeki eserlere son yıllarda büyük ilgi gösteriyor.',
    options: [
      'Son yıllarda gençlerin kitap tercihlerinde artış var mı?',
      'Tarihî roman yazmak ne kadar sürer?',
      'Kütüphaneler hangi saatlerde açılır?',
      'Şiir ezberlemek hafızayı güçlendirir mi?',
    ],
    correctIndex: 0,
    explanation:
      '“Kesinlikle evet” ifadesi doğrudan evet/hayır sorusuna (“artış var mı?”) verilen yanıttır.',
  },
  {
    id: 3,
    answerText:
      'En önemli neden, doğal yaşam alanlarının daralması ve mevsim sıcaklıklarındaki ani değişimlerdir.',
    options: [
      'Göçmen kuşlar hangi kıtada yaşar?',
      'Kuş türlerinin azalmasının başlıca sebepleri nelerdir?',
      'Kuş gözlemciliği için hangi dürbün seçilmelidir?',
      'Kuşlar yuva yaparken hangi malzemeyi kullanır?',
    ],
    correctIndex: 1,
    explanation:
      'Metin doğrudan “en önemli neden” diyerek sebepleri açıkladığı için B sorusuna cevap verir.',
  },
  {
    id: 4,
    answerText:
      'Bunun için günde en az yarım saat düzenli okuma yapmak ve yeni öğrenilen kelimeleri cümle içinde kullanmak çok etkili oluyor.',
    options: [
      'Sözcük dağarcığını geliştirmek için neler yapılabilir?',
      'Türkçede en uzun sözcük hangisidir?',
      'İlk sözlük ne zaman hazırlanmıştır?',
      'Yabancı dil bilmenin mesleklere katkısı nedir?',
    ],
    correctIndex: 0,
    explanation:
      'Metin okuma ve kelime kullanımı önerisi sunduğundan A sorusuna karşılık söylenmiştir.',
  },
  {
    id: 5,
    answerText:
      'İlk olarak 2018 yılında İzmir’de düzenlendi ve her yıl farklı bir şehirde gerçekleştirilmeye devam ediyor.',
    options: [
      'Festivalde hangi yemekler ikram edilir?',
      'Bu kültür festivali ilk kez nerede ve ne zaman yapıldı?',
      'Etkinliğe katılmak için bilet fiyatları nedir?',
      'Organizasyonda kaç gönüllü çalışıyor?',
    ],
    correctIndex: 1,
    explanation:
      '“2018 yılında İzmir’de” bilgisi doğrudan yer ve zaman sorusunu yanıtlar.',
  },
  {
    id: 6,
    answerText:
      'Hayır, aksine her gün kısa ve planlı tekrar yapmak uzun süreli ezberden çok daha kalıcı sonuç veriyor.',
    options: [
      'Konuları tek gecede ezberlemek daha mı etkilidir?',
      'Hangi dersler sabah saatlerinde çalışılmalıdır?',
      'Sınav salonuna hangi eşyalar alınmaz?',
      'Not tutarken renkli kalem kullanmak şart mı?',
    ],
    correctIndex: 0,
    explanation:
      '“Hayır, aksine...” yanıtı A seçeneğindeki karşılaştırma sorusunu doğrudan reddedip doğrusunu açıklar.',
  },
];

interface MiniQuestion {
  id: number;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const MINI_TEST: MiniQuestion[] = [
  {
    id: 1,
    stem: '“Balıklar suda solungaçları sayesinde nefes alır. Suda çözünmüş oksijeni alarak vücutlarına dağıtır ve yaşamlarını sürdürürler.”\nBu metinde aşağıdaki sorulardan hangisinin cevabı VARDIR?',
    options: [
      'Balıklar en çok hangi okyanusta yaşar?',
      'Balıklar suda nasıl nefes alır?',
      'Dünyada kaç bin balık türü vardır?',
      'En hızlı yüzen balık hangisidir?',
    ],
    correctIndex: 1,
    explanation:
      'İlk cümlede balıkların “solungaçları sayesinde” nefes aldığı açıkça belirtilmektedir.',
  },
  {
    id: 2,
    stem: '“Müze müdürü, çocuklara tarihi sevdirmek amacıyla hafta sonları ücretsiz seramik ve mozaik atölyeleri düzenlediklerini açıkladı.”\nBu metinde aşağıdaki sorulardan hangisinin cevabı YOKTUR?',
    options: [
      'Atölyeler ne zaman düzenlenmektedir?',
      'Atölyelerin düzenlenme amacı nedir?',
      'Hangi alanlarda atölyeler yapılmaktadır?',
      'Atölyelere kaç öğrenci katılmıştır?',
    ],
    correctIndex: 3,
    explanation:
      'Katılımcı öğrenci sayısı metinde hiç geçmemektedir. Diğer üç soru sırasıyla “hafta sonları”, “tarihi sevdirmek” ve “seramik–mozaik” ile yanıtlanır.',
  },
  {
    id: 3,
    stem: '“Elbette, düzenli uyku dikkati ve öğrenme hızını artırıyor. Ancak bunu sürdürebilmek için yatmadan önce ekranlardan uzak durmak gerekiyor.”\nBu parça aşağıdaki sorulardan hangisine karşılık söylenmiş olabilir?',
    options: [
      'Hangi kitapları okumayı tercih ediyorsunuz?',
      'Uyku düzeni öğrencilerin başarısını etkiliyor mu?',
      'Okullarda teneffüs süreleri ne kadardır?',
      'Spor yapmak boy uzatır mı?',
    ],
    correctIndex: 1,
    explanation:
      '“Elbette...” yanıtı doğrudan evet/hayır sorusu olan B’ye verilmiştir.',
  },
  {
    id: 4,
    stem: '“Yeni bir dil öğrenirken en sık yapılan hata, yalnızca dil bilgisi kurallarına odaklanıp konuşma pratiğini ihmal etmektir.”\nBu metin hangi soruya cevap vermektedir?',
    options: [
      'Yeni bir dil öğrenirken en sık yapılan hata nedir?',
      'En kolay öğrenilen yabancı dil hangisidir?',
      'Yabancı dil kurslarının fiyatları nasıldır?',
      'Dil bilmenin yurt dışı seyahatlerine etkisi nedir?',
    ],
    correctIndex: 0,
    explanation:
      'Metnin tamamı doğrudan A sorusunun cevabını vermektedir.',
  },
  {
    id: 5,
    stem: '“İlkbaharda göçmen kuşlar, sıcak bölgelerden üremek ve yiyecek bulmak amacıyla kuzeye doğru uzun bir yolculuğa çıkar.”\nBu cümlede aşağıdaki 5N1K sorularından hangisinin cevabı YOKTUR?',
    options: ['Ne zaman?', 'Kim / Ne?', 'Niçin?', 'Kaç gün sürer?'],
    correctIndex: 3,
    explanation:
      '“İlkbaharda” (ne zaman), “göçmen kuşlar” (kim/ne), “üremek ve yiyecek bulmak amacıyla” (niçin) vardır; yolculuğun kaç gün sürdüğü yoktur.',
  },
  {
    id: 6,
    stem: '“Evet, kâğıdı geri dönüştürdüğümüzde ağaç kesimi azalır ve enerji tasarrufu sağlanır.”\nBu cümle aşağıdaki sorulardan hangisinin yanıtıdır?',
    options: [
      'Kâğıt geri dönüşümünün doğaya bir yararı var mı?',
      'Kâğıt fabrikaları hangi şehirde kurulmuştur?',
      'Bir defterde kaç sayfa bulunur?',
      'Geri dönüşüm kutuları hangi renkte boyanır?',
    ],
    correctIndex: 0,
    explanation:
      '“Evet” ile başlayan yanıt geri dönüşümün doğaya yararını soran A seçeneğine aittir.',
  },
  {
    id: 7,
    stem: '“Tiyatro oyuncusu olmak isteyen gençlere ilk tavsiyem bol bol kitap okumaları ve çevrelerindeki insanları iyi gözlemlemeleridir.”\nBu metin hangi soruya yanıt olarak verilmiştir?',
    options: [
      'Sahne dekorunu kim tasarlıyor?',
      'Oyuncu adaylarına ne gibi önerilerde bulunursunuz?',
      'İlk oyununuzda kaç seyirci vardı?',
      'Tiyatro biletleri nereden alınır?',
    ],
    correctIndex: 1,
    explanation:
      '“İlk tavsiyem...” ifadesi doğrudan öneri soran B seçeneğine yanıt verir.',
  },
  {
    id: 8,
    stem: '“Şehir merkezindeki trafik yoğunluğunu azaltmak için yeni metro hatları yapılıyor ve bisiklet yolları genişletiliyor.”\nBu metinde hangi sorunun cevabı vardır?',
    options: [
      'Metro bilet fiyatları ne kadardır?',
      'Şehir içi trafiği azaltmak için neler yapılmaktadır?',
      'En eski metro hattı hangi ülkede açılmıştır?',
      'Bisiklet kullanırken kask takmak zorunlu mu?',
    ],
    correctIndex: 1,
    explanation:
      'Cümle trafik yoğunluğunu azaltma yöntemlerini (“metro hatları, bisiklet yolları”) açıklamaktadır.',
  },
  {
    id: 9,
    stem: '“Bu metin hangi soruya cevap vermektedir?” sorularında en güvenilir ipucu genellikle nerede yer alır?',
    options: [
      'Metnin bütününü özetleyen ilk cümlede ve genel akışta',
      'Sadece metnin en son kelimesinde',
      'Metindeki tek bir sayının içinde',
      'Yazarın soyadında',
    ],
    correctIndex: 0,
    explanation:
      'Metin genellikle ana soruyu ilk cümlede doğrudan yanıtlar ve kalan cümlelerle bu yanıtı açar.',
  },
  {
    id: 10,
    stem: '“Dün sabah öğrenciler, öğretmenlerinin rehberliğinde ormanlık alanda fidan dikti.”\nBu cümlede aşağıdaki sorulardan hangisinin cevabı YOKTUR?',
    options: ['Ne zaman?', 'Kim?', 'Nerede?', 'Neden?'],
    correctIndex: 3,
    explanation:
      '“Dün sabah” (ne zaman), “öğrenciler” (kim), “ormanlık alanda” (nerede) verilmiştir; fidanların neden dikildiği belirtilmemiştir.',
  },
];

const TABS: { id: QuestionTab; label: string }[] = [
  { id: 'taktik', label: 'Çözüm Stratejisi' },
  { id: 'besn1k', label: '5N1K İnceleyici (3 Metin)' },
  { id: 'eslestir', label: 'Soru–Cevap Eşleştirme (6)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function QuestionsInTextPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: QuestionsInTextPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<QuestionTab>('taktik');
  const [selectedPassageId, setSelectedPassageId] = useState(FIVE_W_PASSAGES[0].id);
  const [matchAnswers, setMatchAnswers] = useState<Record<number, number>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentPassage =
    FIVE_W_PASSAGES.find((p) => p.id === selectedPassageId) ?? FIVE_W_PASSAGES[0];

  const matchScore = useMemo(
    () =>
      QA_MATCHES.reduce(
        (acc, item) => acc + (matchAnswers[item.id] === item.correctIndex ? 1 : 0),
        0
      ),
    [matchAnswers]
  );

  const testScore = useMemo(
    () =>
      MINI_TEST.reduce(
        (acc, q) => acc + (testAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [testAnswers]
  );

  const testAnsweredCount = Object.keys(testAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-3' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 3. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'supporting-ideas' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Yardımcı Düşünceler
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'main-idea-emotion' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Ana Düşünce & Duygu
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-3')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '3. Ünite Tamamlandı' : '3. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 3. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Metinde Soru
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Bir metnin hangi soruya yanıt verdiğini bulmayı, 5N1K sorularıyla metindeki
          eksik bilgileri tespit etmeyi ve röportaj tarzı soru–cevap eşleştirme
          sorularını hatasız çözmeyi öğren.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: '5N1K Kontrolü', sub: 'Ne, kim, nerede, ne zaman, nasıl, niçin' },
            { title: 'İlk Cümle İpucu', sub: 'Ana soruya doğrudan yanıt' },
            { title: 'Evet / Hayır Uyumu', sub: 'Röportaj sorularında kilit' },
            { title: 'Mini Test', sub: '10 çözümlü LGS sorusu' },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Metinde soru bölümleri"
        className="mt-6 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === tab.id
                ? 'bg-[#0F2D59] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="mt-6 space-y-6">
        {activeTab === 'taktik' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                2 Ana Soru Kalıbı ve Çözüm Yolu
              </h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-800/70">
                  <p className="text-sm font-bold text-blue-900 dark:text-blue-200">
                    1. “Bu metin hangi soruya cevap vermektedir?”
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Metnin bütününün yanıtladığı ana soruyu ara. Özellikle{' '}
                    <strong>ilk cümle</strong> soruya doğrudan giriş yapar; tek bir yan
                    detaya dayanan soruları ele.
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/70">
                  <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    2. “Bu metinde hangi sorunun cevabı YOKTUR?”
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Seçeneklerdeki <strong>5N1K</strong> sorularını tek tek metinle eşleştir.
                    Açıkça yanıtı bulunmayan seçenek doğru cevaptır.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-100">
                  Hızlı İpuçları
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-amber-950 dark:text-amber-100">
                <li>
                  • Metin <strong>“Evet, Hayır, Elbette, Kesinlikle”</strong> ile başlıyorsa
                  soru mutlaka “-mı / -mi / -mu / -mü” içeren bir evet–hayır sorusudur.
                </li>
                <li>
                  • Metin <strong>“Bence, en önemli neden, ilk olarak”</strong> gibi
                  ifadelerle başlıyorsa soru görüş, sebep veya yöntem soruyordur.
                </li>
                <li>
                  • Soruda <strong>“kaç, ne kadar, hangi yıl”</strong> geçiyorsa metinde
                  sayısal bir bilgi olup olmadığını hemen kontrol et.
                </li>
              </ul>
            </section>
          </div>
        )}

        {activeTab === 'besn1k' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              5N1K Metin İnceleyici
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir metin seç ve hangi soruların metinde cevabı olduğunu kanıtlarıyla incele.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {FIVE_W_PASSAGES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPassageId(p.id)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedPassageId === p.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {p.id}. {p.title}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <p className="text-base leading-relaxed text-slate-900 dark:text-slate-100">
                {currentPassage.text}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {currentPassage.checks.map((item) => (
                  <div
                    key={item.q}
                    className={`rounded-xl border p-3.5 ${
                      item.answered
                        ? 'border-emerald-200 bg-white dark:border-emerald-800/70 dark:bg-slate-900'
                        : 'border-rose-200 bg-rose-50/40 dark:border-rose-800/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.q}</span>
                      <span
                        className={`text-[11px] font-bold ${
                          item.answered ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {item.answered ? 'Cevap Var' : 'Cevap Yok'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'eslestir' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Soru–Cevap Eşleştirme Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Verilen cevabın hangi soruya karşılık söylendiğini seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {matchScore} / {QA_MATCHES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setMatchAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {QA_MATCHES.map((item) => {
                const picked = matchAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                      {item.id}. Verilen Cevap
                    </p>
                    <p className="mt-1.5 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      “{item.answerText}”
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.options.map((opt, idx) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (idx === item.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (idx === picked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setMatchAnswers((prev) => ({ ...prev, [item.id]: idx }))
                            }
                            className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p
                        className={`mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>
                          <strong>{isCorrect ? 'Doğru! ' : 'Açıklama: '}</strong>
                          {item.explanation}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'test' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çözümlü LGS Tarzı Mini Test
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Metinde soru ve 5N1K konularından 10 soru çöz, açıklamaları hemen incele.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Cevaplanan: {testAnsweredCount} / {MINI_TEST.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTestAnswers({});
                    setConfirmedSummary(false);
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Yeniden Çöz
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {MINI_TEST.map((q) => {
                const pickedIdx = testAnswers[q.id];
                const answered = pickedIdx !== undefined;
                const isCorrect = pickedIdx === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800"
                  >
                    <p className="whitespace-pre-line text-sm leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                      {q.id}. {q.stem}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx];
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (idx === q.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (idx === pickedIdx) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={letter}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setTestAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed font-medium transition-colors sm:text-sm ${cls}`}
                          >
                            <span className="font-bold">{letter})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200'
                        }`}
                      >
                        <strong>
                          {isCorrect
                            ? 'Doğru cevap! '
                            : `Yanlış. Doğru yanıt: ${['A', 'B', 'C', 'D'][q.correctIndex]}. `}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {testAnsweredCount === MINI_TEST.length && (
              <div className="mt-6 rounded-xl border border-[#0F2D59]/20 bg-blue-50/70 p-5 text-center">
                <p className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Mini Test Sonucu: {testScore} / {MINI_TEST.length} Doğru
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {testScore >= 9
                    ? 'Harika! Metinde soru ve 5N1K sorularını çok hızlı çözüyorsun.'
                    : testScore >= 6
                      ? 'Çok iyi sonuç! Yanlışlarını inceleyip yeniden deneyebilirsin.'
                      : '5N1K inceleyici ve soru–cevap eşleştirme bölümünü tekrar gözden geçir.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-3');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '3. Üniteyi Tamamlandı İşaretle'}
                  </button>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
