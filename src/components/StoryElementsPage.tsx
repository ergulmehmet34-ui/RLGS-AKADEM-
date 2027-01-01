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

interface StoryElementsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StoryTab = 'rehber' | 'inceleyici' | 'alistirma' | 'test';

interface AnalyzedStory {
  id: number;
  title: string;
  text: string;
  narratorLabel: '1. Kişi Ağzıyla Anlatım' | '3. Kişi Ağzıyla Anlatım';
  narratorProof: string;
  elements: {
    label: 'Olay' | 'Kişi (Şahıs)' | 'Yer (Mekân)' | 'Zaman';
    question: string;
    value: string;
  }[];
}

const ANALYZED_STORIES: AnalyzedStory[] = [
  {
    id: 1,
    title: 'Fenerdeki Eski Saat',
    text: 'Ekim ayının serin bir cumartesi sabahında dedemle birlikte limandaki taş fenerin basamaklarını çıktık. İçerideki küçük masada yıllardır çalışmayan pirinç bir saat duruyordu. Dedem cebinden çıkardığı anahtarla saati kurmaya çalışırken ben tozlu pencereden denizi izliyordum. Bir süre sonra saat tok bir ses çıkararak tekrar işlemeye başladı; o an ikimiz de sevinçle gülümsedik.',
    narratorLabel: '1. Kişi Ağzıyla Anlatım',
    narratorProof:
      'Anlatıcı olayın içindedir: “çıktık, ben izliyordum, ikimiz de gülümsedik” ifadeleri 1. kişi (ben/biz) çekimini gösterir.',
    elements: [
      {
        label: 'Olay',
        question: 'Ne oldu?',
        value: 'Dede ve torunun fenerdeki eski saati kurup yeniden çalıştırması',
      },
      {
        label: 'Kişi (Şahıs)',
        question: 'Kimler var?',
        value: 'Anlatıcı (torun) ve dedesi',
      },
      {
        label: 'Yer (Mekân)',
        question: 'Nerede?',
        value: 'Limandaki taş fenerin içi',
      },
      {
        label: 'Zaman',
        question: 'Ne zaman?',
        value: 'Ekim ayının serin bir cumartesi sabahı',
      },
    ],
  },
  {
    id: 2,
    title: 'Köprüdeki Bisiklet',
    text: 'Yağmur dindikten sonra akşamüstü saatlerinde Arda, mahallenin ahşap köprüsünden geçerken zinciri atmış bir bisiklet gördü. Sahibi olan küçük kız ne yapacağını bilemeden kenarda bekliyordu. Arda hemen eğilip zinciri dikkatlice dişliye oturttu. Kız teşekkür ederek pedal çevirmeye başlayınca Arda da evine doğru sakin adımlarla yürüdü.',
    narratorLabel: '3. Kişi Ağzıyla Anlatım',
    narratorProof:
      'Anlatıcı olayları dışarıdan gözlemler: “gördü, bekliyordu, oturttu, yürüdü” fiilleri 3. tekil kişi (o) çekimindedir.',
    elements: [
      {
        label: 'Olay',
        question: 'Ne oldu?',
        value: 'Arda’nın zinciri atan bisikleti tamir edip küçük kıza yardım etmesi',
      },
      {
        label: 'Kişi (Şahıs)',
        question: 'Kimler var?',
        value: 'Arda ve bisiklet sahibi küçük kız',
      },
      {
        label: 'Yer (Mekân)',
        question: 'Nerede?',
        value: 'Mahallenin ahşap köprüsü',
      },
      {
        label: 'Zaman',
        question: 'Ne zaman?',
        value: 'Yağmur dindikten sonra akşamüstü saatleri',
      },
    ],
  },
  {
    id: 3,
    title: 'Kış Bahçesi ve Kuşlar',
    text: 'Ocak ayının karlı bir öğle vaktinde Elif, apartmanın girişindeki camlı kış bahçesine çıktı. Pencere kenarına birkaç avuç yem bırakırken komşusu Selim Bey’e dönüp “Ben bu kuşları her kış böyle besliyorum.” dedi. Selim Bey başıyla onaylayıp gülümsedi ve küçük bir su kabını da yemliğin yanına koydu.',
    narratorLabel: '3. Kişi Ağzıyla Anlatım',
    narratorProof:
      'Dikkat! Tırnak içindeki “Ben ... besliyorum.” sözü Elif’e aittir. Anlatıcının kendi cümleleri (“çıktı, dedi, onaylayıp gülümsedi, koydu”) 3. kişi ağzıyla kurulmuştur.',
    elements: [
      {
        label: 'Olay',
        question: 'Ne oldu?',
        value: 'Elif ile Selim Bey’in kuşlar için yem ve su bırakması',
      },
      {
        label: 'Kişi (Şahıs)',
        question: 'Kimler var?',
        value: 'Elif ve komşusu Selim Bey',
      },
      {
        label: 'Yer (Mekân)',
        question: 'Nerede?',
        value: 'Apartmanın girişindeki camlı kış bahçesi',
      },
      {
        label: 'Zaman',
        question: 'Ne zaman?',
        value: 'Ocak ayının karlı bir öğle vakti',
      },
    ],
  },
];

interface NarratorDrillItem {
  id: number;
  text: string;
  answer: '1' | '3';
  clue: string;
}

const NARRATOR_DRILLS: NarratorDrillItem[] = [
  {
    id: 1,
    text: 'Çantamı omzuma asıp otobüs durağına koştum. Durağa vardığımda son yolcunun bindiğini gördüm ve yetiştiğime çok sevindim.',
    answer: '1',
    clue: '“Çantamı, koştum, vardığımda, gördüm, sevindim” ifadeleri olayın bizzat anlatıcı tarafından yaşandığını (1. kişi) gösterir.',
  },
  {
    id: 2,
    text: 'Yaşlı marangoz, atölyedeki tahta parçalarını özenle zımparaladı. İşini bitirince önlüğünü asıp kapıyı kilitledi.',
    answer: '3',
    clue: '“zımparaladı, asıp kilitledi” yüklemleri ve “yaşlı marangoz” öznesi anlatıcının dışarıdan (3. kişi) aktardığını gösterir.',
  },
  {
    id: 3,
    text: 'Bahar gezisinde sınıfça botanik bahçesine gittik. Rehberimiz bize endemik bitkileri tanıtırken hepimiz defterlerimize not aldık.',
    answer: '1',
    clue: '“gittik, rehberimiz, bize, hepimiz, not aldık” 1. çoğul kişi (biz) anlatımıdır.',
  },
  {
    id: 4,
    text: 'Kaptan, güvertede duran tayfaya seslendi: “Ben birazdan haritayı getireceğim, sen yelkenleri kontrol et.” Tayfa hemen işe koyuldu.',
    answer: '3',
    clue: 'Tırnak içindeki “Ben” sözü kaptanın konuşmasıdır. Anlatıcının ana fiilleri “seslendi” ve “koyuldu” olduğundan 3. kişi ağzıdır.',
  },
  {
    id: 5,
    text: 'İki arkadaş kütüphanenin sessiz köşesinde proje ödevlerini tamamlamaya çalıştı. Akşama doğru aradıkları kitabı sonunda buldular.',
    answer: '3',
    clue: '“çalıştı, aradıkları, buldular” ifadeleri anlatıcının olayın dışında olduğunu (3. kişi) gösterir.',
  },
  {
    id: 6,
    text: 'Dedemin eski defterini açtığımda sayfaların arasında kurutulmuş bir papatya buldum. Bir anlığına çocukluğuma dönmüş gibi hissettim.',
    answer: '1',
    clue: '“Dedemin, açtığımda, buldum, çocukluğuma, hissettim” 1. tekil kişi (ben) ağzıyla anlatımdır.',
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
    stem: '“Pazar sabahı Kerem, okul bahçesindeki banka oturup yeni aldığı çizgi romanı okumaya başladı.”\nBu cümlede aşağıdaki hikâye unsurlarından hangileri bir arada verilmiştir?',
    options: [
      'Olay, kişi, yer ve zaman',
      'Yalnızca olay ve kişi',
      'Yalnızca yer ve zaman',
      'Kişi, yer ve zaman; olay yoktur',
    ],
    correctIndex: 0,
    explanation:
      '“Pazar sabahı” (zaman), “Kerem” (kişi), “okul bahçesindeki bank” (yer) ve “çizgi romanı okumaya başlaması” (olay) eksiksiz verilmiştir.',
  },
  {
    id: 2,
    stem: '“Sahilde yürürken rüzgâr şapkamı uçurdu. Bir çocuk peşinden koşup şapkamı yakaladı ve bana uzattı.”\nBu parçanın anlatıcı türü aşağıdakilerden hangisidir?',
    options: [
      '1. kişi ağzıyla anlatım (kahraman anlatıcı)',
      '3. kişi ağzıyla anlatım (gözlemci anlatıcı)',
      'Yalnızca diyalog tekniği',
      'Anlatıcı belli değildir',
    ],
    correctIndex: 0,
    explanation:
      '“şapkamı, uçurdu (benim), bana uzattı” ifadeleri anlatıcının olayın içinde yer aldığını gösterir.',
  },
  {
    id: 3,
    stem: '“Deniz kenarındaki küçük kafede garsona çay söyledi. Bir yandan da elindeki eski mektubu tekrar tekrar okuyordu.”\nBu metinde aşağıdaki hikâye unsurlarından hangisi BELİRTİLMEMİŞTİR?',
    options: ['Yer (mekân)', 'Zaman', 'Olay', 'Kişi (şahıs)'],
    correctIndex: 1,
    explanation:
      'Yer (deniz kenarındaki küçük kafe), olay (çay söyleyip mektup okuma) ve kişiler (müşteri, garson) vardır; zaman bilgisi yoktur.',
  },
  {
    id: 4,
    stem: '“Zeynep pencereyi açıp annesine ‘Ben bugün eve geç kalacağım.’ diye seslendi. Annesi de ‘Merak etme, yemeğini saklarım.’ dedi.”\nBu parçada anlatım kaçıncı kişi ağzından yapılmıştır?',
    options: [
      '1. kişi ağzından; çünkü “Ben” sözü geçiyor',
      '3. kişi ağzından; çünkü anlatıcı olayları dışarıdan aktarıyor',
      'Hem 1. hem 2. kişi ağzından',
      'Anlatıcı bulunmamaktadır',
    ],
    correctIndex: 1,
    explanation:
      'Tırnak içindeki ifadeler kişilerin doğrudan konuşmalarıdır. Anlatıcının kendi cümleleri “seslendi” ve “dedi” fiilleriyle kurulduğu için 3. kişi ağzıyla anlatımdır.',
  },
  {
    id: 5,
    stem: 'Aşağıdaki cümlelerin hangisinde anlatıcı olayın İÇİNDE yer almaktadır?',
    options: [
      'Kardeşiyle birlikte uçurtmayı gökyüzüne bıraktılar.',
      'Köylüler hasat zamanı tarlaya erkenden indi.',
      'Vapur iskeleye yanaşınca çantamı alıp güverteden indim.',
      'Öğretmen tahtaya iki yeni örnek yazarak öğrencilere döndü.',
    ],
    correctIndex: 2,
    explanation:
      '“çantamı alıp indim” ifadesi 1. tekil kişi (ben) çekimidir; anlatıcı olayın kahramanıdır.',
  },
  {
    id: 6,
    stem: '“Eylül yağmurları başladığında yaşlı bekçi fenerini eline alıp uzun bahçe yolunu kontrol etti.”\nBu cümledeki “yer (mekân)” unsuru aşağıdakilerden hangisidir?',
    options: [
      'Eylül yağmurları başladığında',
      'Yaşlı bekçi',
      'Uzun bahçe yolu',
      'Fenerini eline almak',
    ],
    correctIndex: 2,
    explanation:
      '“Nerede?” sorusunun cevabı “uzun bahçe yolu”dur. “Eylül yağmurları” zamanı, “yaşlı bekçi” kişiyi gösterir.',
  },
  {
    id: 7,
    stem: '“Çoban, sürüyü dere kenarına indirdi ve gölgede dinlenmeye çekildi.”\nBu cümlede aşağıdaki hikâye unsurlarından hangisi YOKTUR?',
    options: ['Olay', 'Kişi', 'Yer', 'Zaman'],
    correctIndex: 3,
    explanation:
      '“Çoban” kişi, “dere kenarı / gölge” yer, “sürüyü indirip dinlenmesi” olaydır; olayın ne zaman gerçekleştiği yazmamaktadır.',
  },
  {
    id: 8,
    stem: 'Bir hikâyede “Ne zaman?” sorusunun cevabı hangi hikâye unsurunu verir?',
    options: ['Yer (mekân)', 'Zaman', 'Olay', 'Şahıs kadrosu'],
    correctIndex: 1,
    explanation:
      '“Ne zaman?” sorusu olayın geçtiği anı, günü, mevsimi ya da dönemi yani zaman unsurunu buldurur.',
  },
  {
    id: 9,
    stem: '“İstasyondan kalkan treni son anda yakaladık. Vagon penceresinden arkamızda kalan ışıklara bakıp derin bir nefes aldık.”\nBu parçada kullanılan anlatıcı ve kişi eki aşağıdakilerden hangisidir?',
    options: [
      '1. kişi ağzı — “biz” (yakaladık, aldık)',
      '3. kişi ağzı — “onlar”',
      '3. kişi ağzı — “o”',
      '2. kişi ağzı — “sen”',
    ],
    correctIndex: 0,
    explanation:
      '“yakaladık, arkamızda, aldık” ifadeleri 1. çoğul kişi (“biz”) ağzıyla yapılmış kahraman anlatımıdır.',
  },
  {
    id: 10,
    stem: '“Bir gece yarısı kentin sokakları tamamen sessizleşti.”\nBu cümleden kesin olarak çıkarılabilen hikâye unsuru hangisidir?',
    options: ['Olayın kahramanı', 'Zaman ve yer', 'Olayın sonucu', 'Kişilerin mesleği'],
    correctIndex: 1,
    explanation:
      '“Bir gece yarısı” zamanı, “kentin sokakları” ise yeri (mekânı) açıkça vermektedir; kişi veya sonuç belirtilmemiştir.',
  },
];

const TABS: { id: StoryTab; label: string }[] = [
  { id: 'rehber', label: 'Konu Rehberi' },
  { id: 'inceleyici', label: 'Metin İnceleyici (3 Öykü)' },
  { id: 'alistirma', label: 'Anlatıcı Avı (6 Örnek)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function StoryElementsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: StoryElementsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<StoryTab>('rehber');
  const [selectedStoryId, setSelectedStoryId] = useState(ANALYZED_STORIES[0].id);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, '1' | '3'>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentStory =
    ANALYZED_STORIES.find((s) => s.id === selectedStoryId) ?? ANALYZED_STORIES[0];

  const drillScore = useMemo(
    () =>
      NARRATOR_DRILLS.reduce(
        (acc, item) => acc + (drillAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [drillAnswers]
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
            onClick={() => onNavigate({ name: 'questions-in-text' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Metinde Soru
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'supporting-ideas' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Yardımcı Düşünceler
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
          Hikâye Unsurları ve Anlatıcı Türleri
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Bir öyküdeki olay, kişi, yer ve zaman unsurlarını eksiksiz bulmayı; 1. kişi ve
          3. kişi ağzıyla yapılan anlatımları fiil eklerinden ve tırnak içi tuzaklara
          düşmeden ayırt etmeyi öğren.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: '4 Temel Unsur', sub: 'Olay, kişi, yer ve zaman' },
            { title: '2 Anlatıcı Türü', sub: '1. kişi (ben/biz) · 3. kişi (o/onlar)' },
            { title: 'Tırnak İçi Tuzak', sub: 'Konuşan değil, anlatıcı belirler' },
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
        aria-label="Hikâye unsurları bölümleri"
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
        {activeTab === 'rehber' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* 4 Story Elements */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  4 Temel Hikâye Unsuru
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: 'Olay',
                      q: 'Ne oldu?',
                      desc: 'Metindeki kahramanların yaşadığı ve anlatıyı ilerleten durum ya da eylem.',
                      tone: 'border-blue-200 bg-blue-50/50 text-blue-900',
                    },
                    {
                      title: 'Kişi (Şahıs Kadrosu)',
                      q: 'Kim?',
                      desc: 'Olayı gerçekleştiren veya olaydan etkilenen insan ve varlıklar.',
                      tone: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
                    },
                    {
                      title: 'Yer (Mekân)',
                      q: 'Nerede?',
                      desc: 'Olayın gerçekleştiği ortam: okul, fener, köprü, bahçe vb.',
                      tone: 'border-indigo-200 bg-indigo-50/50 text-indigo-900',
                    },
                    {
                      title: 'Zaman',
                      q: 'Ne zaman?',
                      desc: 'Olayın yaşandığı an, gün, mevsim, yıl veya tarihî dönem.',
                      tone: 'border-amber-200 bg-amber-50/50 text-amber-950',
                    },
                  ].map((el) => (
                    <div key={el.title} className={`rounded-xl border p-4 ${el.tone}`}>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold">{el.title}</p>
                        <span className="text-[11px] font-semibold opacity-80">
                          {el.q}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {el.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 2 Narrator Types */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Anlatıcı Türleri (2 Bakış Açısı)
                </h2>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/70">
                    <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                      1. Kişi Ağzıyla Anlatım (Kahraman Anlatıcı)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Anlatıcı olayın <strong>içindedir</strong> ve yaşadıklarını{' '}
                      <strong>“ben / biz”</strong> zamirleriyle aktarır. Yüklemler{' '}
                      <em>gittim, gördüm, anladık</em> biçiminde çekimlenir.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-800/70">
                    <p className="text-sm font-bold text-blue-900 dark:text-blue-200">
                      3. Kişi Ağzıyla Anlatım (Gözlemci / Hâkim Anlatıcı)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Anlatıcı olayın <strong>dışındadır</strong>; gördüklerini veya
                      bildiklerini <strong>“o / onlar”</strong> zamirleriyle anlatır.
                      Yüklemler <em>gitti, baktı, koştular</em> biçiminde çekimlenir.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-100">
                  Sınavda En Sık Yapılan Hata: Tırnak İçi Konuşma Tuzağı
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                Bir metinde kahraman tırnak içinde <em>“Ben yarın gelirim.”</em> dese
                bile, dış anlatıcı <em>“...dedi.”</em> şeklinde 3. kişi ağzıyla konuşuyorsa
                o metnin anlatıcısı <strong>3. kişidir</strong>. Anlatıcıyı belirlerken
                konuşma çizgisi veya tırnak dışındaki ana yüklemlere bak.
              </p>
            </section>
          </div>
        )}

        {activeTab === 'inceleyici' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Hikâye Unsurları Metin İnceleyici
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir öykü seç; olay, kişi, yer, zaman unsurlarını ve anlatıcı türünü kanıtıyla
              incele.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {ANALYZED_STORIES.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setSelectedStoryId(story.id)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedStoryId === story.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {story.id}. {story.title}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <p className="text-base leading-relaxed text-slate-900 dark:text-slate-100">
                {currentStory.text}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentStory.elements.map((el) => (
                  <div
                    key={el.label}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{el.label}</span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {el.question}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                      {el.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-800/70 dark:bg-blue-950/30">
                <p className="text-xs font-bold text-blue-900 dark:text-blue-200">
                  Anlatıcı Türü: {currentStory.narratorLabel}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                  {currentStory.narratorProof}
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'alistirma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Anlatıcı Avı Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her parçanın 1. kişi mi yoksa 3. kişi ağzıyla mı anlatıldığını seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {drillScore} / {NARRATOR_DRILLS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDrillAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {NARRATOR_DRILLS.map((item) => {
                const picked = drillAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                      {item.id}. Parça
                    </p>
                    <p className="mt-1.5 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      “{item.text}”
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(
                        [
                          { id: '1', label: '1. Kişi Ağzıyla Anlatım (Ben / Biz)' },
                          { id: '3', label: '3. Kişi Ağzıyla Anlatım (O / Onlar)' },
                        ] as const
                      ).map((opt) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (opt.id === item.answer) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (opt.id === picked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setDrillAnswers((prev) => ({ ...prev, [item.id]: opt.id }))
                            }
                            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${cls}`}
                          >
                            {opt.label}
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
                          {item.clue}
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
                  Hikâye unsurları ve anlatıcı türlerinden 10 soru çöz, açıklamaları hemen
                  gör.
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
                    ? 'Harika! Hikâye unsurlarını ve anlatıcı türlerini kusursuz ayırt ediyorsun.'
                    : testScore >= 6
                      ? 'Çok iyi sonuç! Açıklamaları gözden geçirip yeniden deneyebilirsin.'
                      : 'Konu rehberi ve anlatıcı avı bölümünü tekrar incelemeni öneririz.'}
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
