import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  PhoneCall,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface PhoneInternetPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/phone_internet_hero_1797759805386.jpg';

type PhoneTab = 'asking' | 'holding' | 'message' | 'problems';

const PHONE_PHRASES: Record<
  PhoneTab,
  { label: string; desc: string; tip: string; items: { en: string; tr: string }[] }
> = {
  asking: {
    label: 'Answering & Asking',
    desc: 'Telefona cevap verirken ve karşıdaki kişiyi isterken kullanılan kalıplar.',
    tip: 'Telefonda kendini tanıtırken “I am Ali.” yerine her zaman “This is Ali speaking.” veya “Ali speaking.” kullanılır.',
    items: [
      { en: 'Hello, this is Selin speaking.', tr: 'Merhaba, ben Selin.' },
      { en: 'May I speak to Mert, please?', tr: 'Mert ile görüşebilir miyim, lütfen?' },
      { en: 'Is Emre there / available?', tr: 'Emre orada / müsait mi?' },
      { en: 'Who is calling, please?', tr: 'Kim arıyor, lütfen?' },
    ],
  },
  holding: {
    label: 'Holding & Connecting',
    desc: 'Karşıdaki kişiyi hatta bekletme ve başka birine bağlama ifadeleri.',
    tip: '“Put through” bağlamak, “Hold on / Hang on” ise kısa süre beklemek demektir.',
    items: [
      { en: 'Hold on a moment, please.', tr: 'Lütfen bir saniye bekleyin.' },
      { en: 'Hang on a minute. I’ll get him.', tr: 'Bir dakika bekleyin, onu çağıracağım.' },
      { en: 'I’ll put you through to her.', tr: 'Sizi ona bağlayacağım.' },
      { en: 'Don’t hang up, please.', tr: 'Lütfen telefonu kapatmayın.' },
    ],
  },
  message: {
    label: 'Leaving a Message',
    desc: 'Aranan kişi müsait olmadığında mesaj alma ve bırakma kalıpları.',
    tip: 'Anlık kararlarda (“Ben söylerim, ararım”) gelecek zaman olan “will” (‘ll) yapısı tercih edilir.',
    items: [
      { en: 'I’m sorry, he isn’t available right now.', tr: 'Üzgünüm, şu anda müsait değil.' },
      { en: 'Would you like to leave a message?', tr: 'Bir mesaj bırakmak ister misiniz?' },
      { en: 'Could I leave a message, please?', tr: 'Bir mesaj bırakabilir miyim?' },
      { en: 'I’ll tell him to call you back.', tr: 'Sizi geri aramasını söyleyeceğim.' },
    ],
  },
  problems: {
    label: 'Bad Line & Issues',
    desc: 'Hat sorunları, meşgul sinyali ve sesi net duyamama durumları.',
    tip: '“Engaged” veya “busy” hattın meşgul olduğunu; “bad line” ise sesin kesik veya cızırtılı geldiğini anlatır.',
    items: [
      { en: 'It’s a bad line. I can’t hear you.', tr: 'Hat kötü, sizi duyamıyorum.' },
      { en: 'Could you speak louder, please?', tr: 'Daha yüksek sesle konuşabilir misiniz?' },
      { en: 'Could you repeat that, please?', tr: 'Tekrar edebilir misiniz, lütfen?' },
      { en: 'The line is engaged / busy.', tr: 'Hat meşgul.' },
    ],
  },
};

const CALL_SCENARIOS = [
  {
    id: 'connecting',
    label: 'Available (Bağlama)',
    focus: 'Hold on · Put through',
    lines: [
      { who: 'Ece', en: 'Hello, Ece speaking. May I speak to Burak?', tr: 'Merhaba, ben Ece. Burak ile görüşebilir miyim?' },
      { who: 'Deniz', en: 'Hi Ece. Hold on a minute, I’ll put you through to him.', tr: 'Selam Ece. Bir dakika bekle, seni ona bağlayacağım.' },
      { who: 'Ece', en: 'Thanks a lot!', tr: 'Çok teşekkürler!' },
    ],
  },
  {
    id: 'message',
    label: 'Not Available (Mesaj)',
    focus: 'Leave a message · Call back',
    lines: [
      { who: 'Kerem', en: 'Hello, is Ayşe there?', tr: 'Merhaba, Ayşe orada mı?' },
      { who: 'Secretary', en: 'I’m afraid she is in a meeting right now. Would you like to leave a message?', tr: 'Korkarım şu an toplantıda. Bir mesaj bırakmak ister misiniz?' },
      { who: 'Kerem', en: 'Yes, please. Could you tell her to call me back this afternoon?', tr: 'Evet lütfen. Bu öğleden sonra beni geri aramasını söyler misiniz?' },
    ],
  },
  {
    id: 'badline',
    label: 'Bad Line (Hat Sorunu)',
    focus: 'Bad line · Repeat · Hang up',
    lines: [
      { who: 'Can', en: 'Hello, can you hear me? We are meeting at five.', tr: 'Merhaba, beni duyabiliyor musun? Beşte buluşuyoruz.' },
      { who: 'Elif', en: 'Sorry, it’s a bad line. Could you repeat that, please?', tr: 'Üzgünüm, hat kötü. Tekrar edebilir misin, lütfen?' },
      { who: 'Can', en: 'I’ll text you the details and call you again in two minutes.', tr: 'Sana detayları mesaj atıp iki dakika içinde tekrar arayacağım.' },
    ],
  },
];

type NetTab = 'verbs' | 'devices' | 'habits';

const INTERNET_VOCAB: Record<
  NetTab,
  { label: string; desc: string; items: { term: string; meaning: string; example: string }[] }
> = {
  verbs: {
    label: 'Actions & Verbs',
    desc: 'E-posta, dosya ve hesap işlemlerinde en çok sorulan internet fiilleri.',
    items: [
      { term: 'download / upload', meaning: 'indirmek / yüklemek', example: 'Please upload your project PDF before Friday.' },
      { term: 'attach', meaning: 'dosya eklemek', example: 'Don’t forget to attach the photo to the e-mail.' },
      { term: 'confirm', meaning: 'onaylamak, doğrulamak', example: 'Click the link to confirm your account.' },
      { term: 'register / sign up', meaning: 'kayıt olmak', example: 'You need to register on the school portal.' },
      { term: 'log in / log out', meaning: 'giriş / çıkış yapmak', example: 'Always log out on shared computers.' },
      { term: 'browse / surf', meaning: 'gezinmek', example: 'I browse educational websites for homework.' },
      { term: 'comment / share', meaning: 'yorum yapmak / paylaşmak', example: 'Think carefully before you share a post.' },
      { term: 'delete / ignore', meaning: 'silmek / görmezden gelmek', example: 'Ignore messages from unknown senders.' },
    ],
  },
  devices: {
    label: 'Terms & Devices',
    desc: 'Bağlantı, donanım ve çevrimiçi güvenlik terimleri.',
    items: [
      { term: 'connection', meaning: 'bağlantı', example: 'My Internet connection is very slow today.' },
      { term: 'wireless modem / Wi-Fi', meaning: 'kablosuz modem', example: 'Check the modem if the page won’t load.' },
      { term: 'search engine', meaning: 'arama motoru', example: 'Use a reliable search engine for research.' },
      { term: 'attachment', meaning: 'e-posta eki', example: 'Open the attachment carefully.' },
      { term: 'password / account', meaning: 'şifre / hesap', example: 'Use a strong password for every account.' },
      { term: 'online / offline', meaning: 'çevrimiçi / çevrimdışı', example: 'You can read saved notes offline.' },
    ],
  },
  habits: {
    label: 'Internet Habits',
    desc: 'İnternet kullanım amaçları ve dijital alışkanlık ifadeleri.',
    items: [
      { term: 'keep in touch', meaning: 'iletişimde kalmak', example: 'I use video calls to keep in touch with cousins.' },
      { term: 'do online shopping', meaning: 'çevrimiçi alışveriş yapmak', example: 'My parents buy books online.' },
      { term: 'follow news / blogs', meaning: 'haber / blog takip etmek', example: 'She reads science blogs every weekend.' },
      { term: 'Internet addict', meaning: 'internet bağımlısı', example: 'An addict spends almost all day online.' },
      { term: 'social networking site', meaning: 'sosyal medya sitesi', example: 'Keep your profile private on social sites.' },
      { term: 'pay bills / book tickets', meaning: 'fatura ödemek / bilet almak', example: 'We booked train tickets on the Internet.' },
    ],
  },
};

interface DrillItem {
  id: string;
  clue: string;
  options: ['On the Phone', 'The Internet', 'Safety Rule'];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 'pi-d1',
    clue: '“Hold on a moment, please. I’ll put you through.”',
    options: ['On the Phone', 'The Internet', 'Safety Rule'],
    correctIndex: 0,
    explanation: 'Hatta bekletme ve başka birine bağlama telefon görüşmesi kalıplarıdır.',
  },
  {
    id: 'pi-d2',
    clue: '“Never share your personal address or password with strangers.”',
    options: ['On the Phone', 'The Internet', 'Safety Rule'],
    correctIndex: 2,
    explanation: 'Kişisel bilgi ve şifre gizliliği temel internet güvenliği kuralıdır.',
  },
  {
    id: 'pi-d3',
    clue: '“Attach the document and click the confirm button.”',
    options: ['On the Phone', 'The Internet', 'Safety Rule'],
    correctIndex: 1,
    explanation: '“attach” (dosya eklemek) ve “confirm” (onaylamak) çevrimiçi işlem fiilleridir.',
  },
  {
    id: 'pi-d4',
    clue: '“It’s a bad line. Could you speak louder, please?”',
    options: ['On the Phone', 'The Internet', 'Safety Rule'],
    correctIndex: 0,
    explanation: '“bad line” ve daha yüksek ses istemek telefon iletişiminde kullanılır.',
  },
  {
    id: 'pi-d5',
    clue: '“Do not open suspicious attachments from unknown people.”',
    options: ['On the Phone', 'The Internet', 'Safety Rule'],
    correctIndex: 2,
    explanation: 'Şüpheli ekleri açmamak zararlı yazılımlardan koruyan bir güvenlik kuralıdır.',
  },
  {
    id: 'pi-d6',
    clue: '“Upload the video to your school account before noon.”',
    options: ['On the Phone', 'The Internet', 'Safety Rule'],
    correctIndex: 1,
    explanation: '“upload” (yüklemek) ve “account” (hesap) internet terimleridir.',
  },
];

interface TopicQuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: TopicQuizItem[] = [
  {
    id: 'pi-q1',
    stem: 'A: “Hello, may I speak to Mr. Kaya?”\nB: “_______ He is at lunch right now. Would you like to leave a message?”',
    options: [
      'I’m sorry, he is not available.',
      'Hold on, I’ll put you through.',
      'Don’t forget to attach it.',
      'Sign up for free.',
    ],
    correctIndex: 0,
    explanation: 'Kişi öğle yemeğinde olduğu için müsait değildir (“not available”).',
  },
  {
    id: 'pi-q2',
    stem: '“Wait a minute, please. I’ll _______ you _______ to the manager.”',
    options: ['log / out', 'put / through', 'sign / up', 'hang / up'],
    correctIndex: 1,
    explanation: '“put someone through” telefonu başka bir kişiye bağlamak anlamındadır.',
  },
  {
    id: 'pi-q3',
    stem: 'If you send a file FROM your computer TO a website, which verb do you use?',
    options: ['Download', 'Upload', 'Confirm', 'Delete'],
    correctIndex: 1,
    explanation: 'Bilgisayardan internete yüklemek “upload”; internetten bilgisayara indirmek “download” demektir.',
  },
  {
    id: 'pi-q4',
    stem: 'Which sentence is NOT safe on the Internet?',
    options: [
      'Use strong and unique passwords.',
      'Share your home address with strangers online.',
      'Log out on public computers.',
      'Ignore unknown e-mail attachments.',
    ],
    correctIndex: 1,
    explanation: 'Ev adresini yabancılarla paylaşmak çevrimiçi güvenlik açısından tehlikelidir.',
  },
  {
    id: 'pi-q5',
    stem: '“I can’t hear you well because it’s a _______. I’ll call you back later.”',
    options: ['search engine', 'bad line', 'password', 'blog'],
    correctIndex: 1,
    explanation: 'Sesin kesik gelmesi ve iyi duyulamaması “bad line” (kötü hat) ifadesiyle anlatılır.',
  },
  {
    id: 'pi-q6',
    stem: '“Before you send the e-mail, don’t forget to _______ your homework PDF.”',
    options: ['attach', 'hang up', 'speak louder', 'ignore'],
    correctIndex: 0,
    explanation: 'E-postaya dosya eklemek için “attach” fiili kullanılır.',
  },
  {
    id: 'pi-q7',
    stem: '“My cousin spends nine hours online every day and never plays outside. I think he is an Internet _______.”',
    options: ['modem', 'addict', 'message', 'engine'],
    correctIndex: 1,
    explanation: 'İnternette aşırı vakit geçirip kopamayan kişi internet bağımlısıdır (“addict”).',
  },
  {
    id: 'pi-q8',
    stem: 'A: “Is Selma there? Can you tell her the meeting is at 4 p.m.?”\nB: “Sure, I _______ her as soon as she arrives.”',
    options: ['told', 'am telling', 'will tell', 'tell'],
    correctIndex: 2,
    explanation: 'Konuşma anında verilen söz ve anlık kararlarda gelecek zaman “will + V1” kullanılır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function PhoneInternetPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PhoneInternetPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('asking');
  const [scenarioId, setScenarioId] = useState(CALL_SCENARIOS[0].id);
  const [showTr, setShowTr] = useState(true);
  const [netTab, setNetTab] = useState<NetTab>('verbs');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('eng-4');
  const activePhone = PHONE_PHRASES[phoneTab];
  const activeScenario =
    CALL_SCENARIOS.find((s) => s.id === scenarioId) ?? CALL_SCENARIOS[0];
  const activeNet = INTERNET_VOCAB[netTab];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = DRILL_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-4' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İngilizce · 4. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>İngilizce</span>
                <span aria-hidden="true">·</span>
                <span>Unit 4 & 5</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 35 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                On the Phone & The Internet
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Telefon konuşma kalıplarını, mesaj bırakma ve hat sorunları ifadelerini,
                internet işlem fiillerini ve dijital güvenlik kurallarını etkileşimli
                diyaloglar ve çözümlü testle çalış.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Telefon Simülatörü · İnternet Güvenliği · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('eng-4')}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isCompleted ? 'Ünite Tamamlandı' : 'Tamamlandı İşaretle'}
              </button>
            </div>
          </div>

          <div className="h-56 border-t border-slate-200 bg-indigo-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-indigo-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-indigo-50/70 p-8 text-center">
                <PhoneCall className="h-8 w-8 text-[#4338CA]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  On the Phone & The Internet
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Calls · Messages · Online Safety
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Güneşli çalışma masası üzerinde dizüstü bilgisayar, akıllı telefon, klasik ahizeli telefon ve kablosuz modem illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: On the Phone */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#4338CA]">01. Unit 4 — On the Phone</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Telefon Konuşma Kalıpları
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['asking', 'holding', 'message', 'problems'] as const).map((key) => {
            const active = phoneTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPhoneTab(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {PHONE_PHRASES[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">{activePhone.desc}</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activePhone.items.map((item) => (
              <div
                key={item.en}
                className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.en}</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.tr}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-indigo-200/80 bg-indigo-50/50 px-4 py-3 text-sm text-indigo-950 dark:text-indigo-100">
            <strong className="font-semibold">LGS İpucu: </strong>
            {activePhone.tip}
          </div>
        </div>

        {/* Interactive Phone Scenario Simulator */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Telefon Görüşmesi Simülatörü
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Farklı bir senaryo seçerek tipik LGS telefon diyaloglarını incele.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTr((p) => !p)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {showTr ? 'Türkçe Çeviriyi Gizle' : 'Türkçe Çeviriyi Göster'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {CALL_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    scenarioId === sc.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-[#4338CA]">{activeScenario.focus}</span>
          </div>

          <div className="mt-5 space-y-2.5">
            {activeScenario.lines.map((line, i) => (
              <div
                key={`${activeScenario.id}-${i}`}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {line.who}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">“{line.en}”</p>
                {showTr && <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{line.tr}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: The Internet & Safety */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">02. Unit 5 — The Internet</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İnternet Kelimeleri ve Dijital Güvenlik
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            {(['verbs', 'devices', 'habits'] as const).map((key) => {
              const active = netTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setNetTab(key)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {INTERNET_VOCAB[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{activeNet.desc}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {activeNet.items.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {item.term}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4338CA]">
                {item.meaning}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                “{item.example}”
              </p>
            </div>
          ))}
        </div>

        {/* Internet Safety Do / Don't */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-6 dark:border-emerald-800/70">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Online Safety Rules — DO (Yapılması Gerekenler)
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-800 dark:text-slate-200">
              {[
                'Use strong passwords with letters, numbers and symbols.',
                'Log out of your accounts on public or school computers.',
                'Keep your social media profiles private.',
                'Ask an adult before shopping or confirming new sites.',
              ].map((rule, i) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-xs text-emerald-700 tabular-nums shrink-0 dark:text-emerald-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50/40 p-6 dark:border-red-800/70">
            <p className="text-xs font-semibold text-red-800 dark:text-red-300">
              Online Safety Rules — DON’T (Yapılmaması Gerekenler)
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-800 dark:text-slate-200">
              {[
                'Never share your password, address or phone number with strangers.',
                'Don’t open suspicious attachments or unknown links.',
                'Don’t agree to meet online strangers face to face.',
                'Avoid spending excessive hours online (digital addiction).',
              ].map((rule, i) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-xs text-red-700 tabular-nums shrink-0 dark:text-red-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Quick Classifier Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">03. Quick Practice</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İfade Sınıflandırıcı: Telefon · İnternet · Güvenlik
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Doğru: <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong> /{' '}
              {DRILL_ITEMS.length}
            </span>
            {drillAnswered > 0 && (
              <button
                type="button"
                onClick={() => setDrillAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {DRILL_ITEMS.map((item, idx) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const correct = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    Item {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-3 flex items-start gap-1.5 text-xs leading-relaxed ${
                      correct ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">04. Mini Quiz</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Çözümlü Konu Testi (8 Soru)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {quizAnswered}/{TOPIC_QUIZ.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{quizCorrect}</strong>
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Testi Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {TOPIC_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  Soru {idx + 1} / {TOPIC_QUIZ.length}
                </p>
                <p className="mt-1.5 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {LETTERS[optIdx]})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{correct ? 'Doğru!' : 'Yanlış.'}</strong> {q.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'in-the-kitchen' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Unit 3 — In the Kitchen
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-4' })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            İngilizce Üniteleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'ingilizce' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            İngilizce Branş Denemesi
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
