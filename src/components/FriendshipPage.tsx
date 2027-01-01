import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface FriendshipPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/friendship_unit_hero_1797758783705.jpg';

interface VocabItem {
  term: string;
  meaning: string;
  example: string;
}

const VOCAB_CATEGORIES: Record<
  'positive' | 'negative' | 'expressions',
  { label: string; desc: string; items: VocabItem[] }
> = {
  positive: {
    label: 'Positive Traits',
    desc: 'İyi bir arkadaşta aranan olumlu kişilik özellikleri.',
    items: [
      { term: 'honest', meaning: 'dürüst', example: 'He never tells lies. He is very honest.' },
      { term: 'reliable / trustworthy', meaning: 'güvenilir', example: 'You can keep your secrets with her; she is reliable.' },
      { term: 'supportive', meaning: 'destekleyici', example: 'My buddy is always supportive when I need help.' },
      { term: 'loyal', meaning: 'sadık, vefalı', example: 'A loyal friend stays with you in hard times.' },
      { term: 'generous', meaning: 'cömert', example: 'Deniz shares everything she has; she is generous.' },
      { term: 'laid-back', meaning: 'rahat, sakin', example: 'Mert never worries about small problems; he is laid-back.' },
      { term: 'determined', meaning: 'kararlı', example: 'She works hard until she succeeds because she is determined.' },
      { term: 'understanding', meaning: 'anlayışlı', example: 'My parents are very understanding when I make a mistake.' },
      { term: 'amusing / funny', meaning: 'eğlenceli, komik', example: 'Everyone likes Kerem; he makes us laugh all day.' },
    ],
  },
  negative: {
    label: 'Negative Traits',
    desc: 'Arkadaşlık ilişkilerini zorlaştıran olumsuz kişilik özellikleri.',
    items: [
      { term: 'stubborn', meaning: 'inatçı', example: 'He never changes his mind. He is so stubborn.' },
      { term: 'jealous', meaning: 'kıskanç', example: 'She feels jealous when her friends get higher grades.' },
      { term: 'self-centered / selfish', meaning: 'bencil', example: 'A self-centered person only cares about himself.' },
      { term: 'mean', meaning: 'kaba, cimri, kırıcı', example: 'Don’t be mean to your classmates.' },
      { term: 'sneaky', meaning: 'sinsi', example: 'I don’t trust sneaky people who talk behind my back.' },
      { term: 'bad-tempered', meaning: 'huysuz, çabuk öfkelenen', example: 'He gets angry very quickly; he is bad-tempered.' },
      { term: 'arrogant', meaning: 'kibirli', example: 'She thinks she is better than everyone else.' },
      { term: 'unreliable', meaning: 'güvenilmez', example: 'He always breaks his promises; he is unreliable.' },
    ],
  },
  expressions: {
    label: 'Friendship Phrases',
    desc: 'LGS soru köklerinde en sık geçen arkadaşlık fiilleri ve kalıpları.',
    items: [
      { term: 'get on well with', meaning: 'biriyle iyi anlaşmak', example: 'I get on well with Selin because we share the same hobbies.' },
      { term: 'back up', meaning: 'desteklemek, arka çıkmak', example: 'True friends always back each other up.' },
      { term: 'count on / depend on', meaning: 'birine güvenmek', example: 'You can always count on me.' },
      { term: 'have something in common', meaning: 'ortak yönleri olmak', example: 'We love sci-fi books, so we have a lot in common.' },
      { term: 'keep secrets', meaning: 'sır saklamak', example: 'She never tells my secrets to anyone.' },
      { term: 'tell the truth / tell lies', meaning: 'doğruyu söylemek / yalan söylemek', example: 'A close friend always tells the truth.' },
      { term: 'argue with', meaning: 'biriyle tartışmak', example: 'We rarely argue with each other.' },
      { term: 'apologize (for)', meaning: 'özür dilemek', example: 'He apologized for being late to the picnic.' },
    ],
  },
};

type FunctionTab = 'invite' | 'accept' | 'refuse' | 'excuse';

const FUNCTION_DATA: Record<
  FunctionTab,
  {
    label: string;
    trTitle: string;
    grammar: string;
    phrases: { en: string; tr: string }[];
    tip: string;
  }
> = {
  invite: {
    label: 'Making Invitations',
    trTitle: 'Davet ve Öneri Kalıpları',
    grammar: 'Would you like to + V1? / Shall we + V1? / How about + V-ing? / Let’s + V1.',
    phrases: [
      { en: 'Would you like to come to my slumber party?', tr: 'Pijama partime gelmek ister misin?' },
      { en: 'Shall we go to the cinema this Saturday?', tr: 'Bu cumartesi sinemaya gidelim mi?' },
      { en: 'How about / What about playing bowling?', tr: 'Bowling oynamaya ne dersin?' },
      { en: 'Why don’t we visit the science museum?', tr: 'Neden bilim müzesini ziyaret etmiyoruz?' },
      { en: 'Fancy joining our picnic tomorrow?', tr: 'Yarın pikniğimize katılmak ister misin?' },
      { en: 'Let’s organize a surprise birthday party.', tr: 'Hadi sürpriz bir doğum günü partisi düzenleyelim.' },
    ],
    tip: '“How about / What about” kalıbından sonra fiil -ing eki alır. “Would you like to, Shall we, Why don’t we, Let’s” kalıplarından sonra ise fiil yalın (V1) kullanılır.',
  },
  accept: {
    label: 'Accepting',
    trTitle: 'Daveti Kabul Etme İfadeleri',
    grammar: 'Coşku, istek ve onay bildiren kısa ve olumlu ifadeler.',
    phrases: [
      { en: 'Sure, that sounds awesome / great!', tr: 'Elbette, kulağa harika geliyor!' },
      { en: 'I’d love to. Thanks for inviting me.', tr: 'Çok isterim. Davet ettiğin için teşekkürler.' },
      { en: 'Count me in! What time is it?', tr: 'Beni de say! Saat kaçta?' },
      { en: 'Yeah, why not? I’m free tomorrow.', tr: 'Evet, neden olmasın? Yarın boşum.' },
      { en: 'Of course! I can’t miss this chance.', tr: 'Tabii ki! Bu fırsatı kaçıramam.' },
      { en: 'Definitely! Where shall we meet?', tr: 'Kesinlikle! Nerede buluşalım?' },
    ],
    tip: 'Soru kökünde “Who accepts the invitation?” varsa olumlu onay bildiren ve detay soran (“What time?”, “Where?”) kişiyi ara.',
  },
  refuse: {
    label: 'Refusing',
    trTitle: 'Daveti Kibar Reddetme İfadeleri',
    grammar: 'Özür veya pişmanlık bildirip davete katılamayacağını belirtme.',
    phrases: [
      { en: 'I’m sorry, I can’t make it.', tr: 'Üzgünüm, gelemeyeceğim.' },
      { en: 'I’d love to, but I’m busy.', tr: 'Çok isterim ama meşgulüm.' },
      { en: 'Thanks for asking, maybe another time.', tr: 'Sorduğun için teşekkürler, belki başka zaman.' },
      { en: 'I’m afraid I can’t join you.', tr: 'Korkarım size katılamam.' },
      { en: 'Not this time, sorry.', tr: 'Bu sefer olmaz, üzgünüm.' },
      { en: 'Another time, I hope.', tr: 'Umarım başka bir zaman.' },
    ],
    tip: '“I’d love to, but...” cümlesi “Çok isterim ama...” diye başladığı için kabul DEĞİL, kibar bir RED (refusing) ifadesidir!',
  },
  excuse: {
    label: 'Making an Excuse',
    trTitle: 'Mazeret Bildirme Kalıpları',
    grammar: 'Reddetme cümlesinin hemen ardından “because / but / I have to / I must” ile gerekçe verilir.',
    phrases: [
      { en: 'I must study for my English exam.', tr: 'İngilizce sınavım için çalışmalıyım.' },
      { en: 'My cousins are coming over tonight.', tr: 'Bu akşam kuzenlerim bize geliyor.' },
      { en: 'I have to help my parents at home.', tr: 'Evde aileme yardım etmek zorundayım.' },
      { en: 'I’m going to visit my grandparents.', tr: 'Büyükanne ve büyükbabamı ziyaret edeceğim.' },
      { en: 'I have an important soccer training.', tr: 'Önemli bir futbol antrenmanım var.' },
      { en: 'I don’t feel well today.', tr: 'Bugün kendimi iyi hissetmiyorum.' },
    ],
    tip: 'LGS’de “Who refuses the invitation WITHOUT giving an excuse?” sorularına dikkat et; mazeret söylemeden sadece “I’m sorry, I can’t.” diyen kişi sorulur.',
  },
};

const DIALOGUE_EVENTS = [
  {
    id: 'slumber',
    label: 'Slumber Party',
    inviteEn: 'Would you like to join my slumber party on Friday night?',
    inviteTr: 'Cuma gecesi pijama partime katılmak ister misin?',
    acceptEn: 'Sure, that sounds awesome! Should I bring my sleeping bag?',
    acceptTr: 'Elbette, kulağa harika geliyor! Uyku tulumumu getireyim mi?',
    refuseEn: 'I’d love to, but I must finish my science project.',
    refuseTr: 'Çok isterim ama fen projemi bitirmeliyim.',
  },
  {
    id: 'exhibition',
    label: 'Book Fair',
    inviteEn: 'Shall we go to the book fair at the city hall this Sunday?',
    inviteTr: 'Bu pazar belediye binasındaki kitap fuarına gidelim mi?',
    acceptEn: 'Count me in! I want to buy a new detective novel.',
    acceptTr: 'Beni de say! Yeni bir polisiye roman almak istiyorum.',
    refuseEn: 'I’m sorry, I can’t. My aunt is visiting us on Sunday.',
    refuseTr: 'Üzgünüm, gelemem. Pazar günü teyzem bize geliyor.',
  },
  {
    id: 'bowling',
    label: 'Bowling',
    inviteEn: 'How about playing bowling after school today?',
    inviteTr: 'Bugün okuldan sonra bowling oynamaya ne dersin?',
    acceptEn: 'Yeah, why not? I’m totally free after 4 p.m.',
    acceptTr: 'Evet, neden olmasın? Saat 4’ten sonra tamamen boşum.',
    refuseEn: 'Maybe another time. I have a guitar course today.',
    refuseTr: 'Belki başka zaman. Bugün gitar kursum var.',
  },
];

const INVITATION_FIELDS = [
  { key: 'what', q: 'What is the event?', a: 'Class Reunion Picnic', tr: 'Etkinlik ne?' },
  { key: 'when', q: 'When is it?', a: 'Sunday, May 16', tr: 'Ne zaman?' },
  { key: 'time', q: 'What time?', a: '11:00 a.m. – 4:00 p.m.', tr: 'Saat kaçta?' },
  { key: 'where', q: 'Where is it?', a: 'Green Park, Gate B', tr: 'Nerede?' },
  { key: 'deadline', q: 'Deadline?', a: 'Please inform us until May 12', tr: 'Son bilgi tarihi?' },
  { key: 'fee', q: 'How much?', a: 'Free (bring your own drink)', tr: 'Ücreti ne kadar?' },
];

interface DrillItem {
  id: string;
  phrase: string;
  options: ['Making Invitation', 'Accepting', 'Refusing'];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 'fr-d1',
    phrase: '“Count me in! I’ll definitely be there.”',
    options: ['Making Invitation', 'Accepting', 'Refusing'],
    correctIndex: 1,
    explanation: '“Beni de say! Kesinlikle orada olacağım.” daveti kabul etme (accepting) ifadesidir.',
  },
  {
    id: 'fr-d2',
    phrase: '“How about watching a comedy movie tonight?”',
    options: ['Making Invitation', 'Accepting', 'Refusing'],
    correctIndex: 0,
    explanation: '“How about + V-ing?” davet veya öneri sunma (making invitation) kalıbıdır.',
  },
  {
    id: 'fr-d3',
    phrase: '“I’d love to, but I have to look after my little brother.”',
    options: ['Making Invitation', 'Accepting', 'Refusing'],
    correctIndex: 2,
    explanation: '“but” ile devam edip mazeret verdiği için kibar reddetme (refusing) ifadesidir.',
  },
  {
    id: 'fr-d4',
    phrase: '“Why don’t we ride bikes in the park tomorrow?”',
    options: ['Making Invitation', 'Accepting', 'Refusing'],
    correctIndex: 0,
    explanation: '“Why don’t we...?” öneri/davet yönelten bir yapıdır.',
  },
  {
    id: 'fr-d5',
    phrase: '“Sorry, I’m afraid I can’t make it.”',
    options: ['Making Invitation', 'Accepting', 'Refusing'],
    correctIndex: 2,
    explanation: '“can’t make it” davete katılamayacağını bildirir (mazeretsiz reddetme).',
  },
  {
    id: 'fr-d6',
    phrase: '“That sounds great! What time shall we meet?”',
    options: ['Making Invitation', 'Accepting', 'Refusing'],
    correctIndex: 1,
    explanation: 'Beğeni bildirip buluşma saati sorduğu için kabul (accepting) ifadesidir.',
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
    id: 'fr-q1',
    stem: '“Ela always tells the truth and never shares my secrets with others.” Which trait best describes Ela?',
    options: ['Stubborn', 'Trustworthy', 'Jealous', 'Self-centered'],
    correctIndex: 1,
    explanation: 'Doğruyu söyleyen ve sır saklayan kişi güvenilirdir (trustworthy / reliable).',
  },
  {
    id: 'fr-q2',
    stem: '“How about _______ to the jazz concert on Friday evening?” Choose the correct verb form.',
    options: ['go', 'to go', 'going', 'goes'],
    correctIndex: 2,
    explanation: '“How about” ve “What about” kalıplarından sonra fiil -ing (gerund) eki alır: “going”.',
  },
  {
    id: 'fr-q3',
    stem: 'A: “Would you like to come over for dinner tonight?”\nB: “_______ My grandparents are visiting us.”',
    options: [
      'Sure, that sounds awesome!',
      'Count me in!',
      'I’d love to, but I can’t.',
      'Yeah, why not?',
    ],
    correctIndex: 2,
    explanation: 'İkinci cümlede mazeret verildiği için davet “I’d love to, but I can’t.” ile kibar şekilde reddedilir.',
  },
  {
    id: 'fr-q4',
    stem: '“True friends always _______ each other _______ when they have a problem.”',
    options: ['back / up', 'argue / with', 'tell / lies', 'get / angry'],
    correctIndex: 0,
    explanation: '“back up” desteklemek, arka çıkmak anlamına gelir.',
  },
  {
    id: 'fr-q5',
    stem: 'Which sentence is a refusal WITHOUT an excuse?',
    options: [
      'I’m sorry, I must study for the math exam.',
      'I’d love to, maybe another time.',
      'Thanks for inviting me, but I’m going out with my dad.',
      'That sounds cool, I’ll be there!',
    ],
    correctIndex: 1,
    explanation: '“Maybe another time.” herhangi bir gerekçe/mazeret vermeden reddetme ifadesidir.',
  },
  {
    id: 'fr-q6',
    stem: 'According to the invitation “Class Reunion Picnic — Sunday, May 16 at Green Park, 11:00 a.m.”, which question has NO answer?',
    options: [
      'Where is the picnic?',
      'When is the event?',
      'What time does it start?',
      'Who is the sender?',
    ],
    correctIndex: 3,
    explanation: 'Yer, tarih ve başlangıç saati verilmiş; ancak davetiyeyi gönderen kişi (sender) belirtilmemiştir.',
  },
  {
    id: 'fr-q7',
    stem: '“Emre thinks only about himself and never shares his things.” He is _______.',
    options: ['generous', 'loyal', 'selfish', 'supportive'],
    correctIndex: 2,
    explanation: 'Yalnızca kendini düşünen ve paylaşmayan kişi bencildir (selfish / self-centered).',
  },
  {
    id: 'fr-q8',
    stem: 'Which expression is DIFFERENT from the others?',
    options: [
      'Yeah, sure!',
      'I’m afraid I can’t.',
      'That sounds great!',
      'Of course, I’ll join you.',
    ],
    correctIndex: 1,
    explanation: 'Üç seçenek kabul (accepting) ifade ederken “I’m afraid I can’t.” reddetme (refusing) ifadesidir.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function FriendshipPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: FriendshipPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [vocabTab, setVocabTab] = useState<'positive' | 'negative' | 'expressions'>('positive');
  const [funcTab, setFuncTab] = useState<FunctionTab>('invite');
  const [eventId, setEventId] = useState(DIALOGUE_EVENTS[0].id);
  const [replyType, setReplyType] = useState<'accept' | 'refuse'>('accept');
  const [showTranslation, setShowTranslation] = useState(true);
  const [activeInvKey, setActiveInvKey] = useState(INVITATION_FIELDS[0].key);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('eng-1');
  const activeVocab = VOCAB_CATEGORIES[vocabTab];
  const activeFunc = FUNCTION_DATA[funcTab];
  const activeEvent =
    DIALOGUE_EVENTS.find((e) => e.id === eventId) ?? DIALOGUE_EVENTS[0];
  const activeInv =
    INVITATION_FIELDS.find((f) => f.key === activeInvKey) ?? INVITATION_FIELDS[0];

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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-1' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İngilizce · 1. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>İngilizce</span>
                <span aria-hidden="true">·</span>
                <span>Unit 1</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Unit 1 — Friendship
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                İyi ve kötü arkadaşlık özellikleri, davet etme (making invitations),
                kabul etme (accepting), mazeret bildirerek reddetme (refusing with an
                excuse) kalıpları ve davetiye okuma stratejileriyle LGS’ye eksiksiz hazırlan.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                25 Anahtar Kalıp · Diyalog Oluşturucu · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('eng-1')}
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
                <Mail className="h-8 w-8 text-[#4338CA]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Unit 1 — Friendship
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Invitations · Accepting · Refusing
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Arkadaş buluşması için hazırlanmış güneşli bahçe masası, iki fincan çay ve davetiye zarfları illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Vocabulary & Traits */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">01. Vocabulary</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Arkadaşlık Kelimeleri ve Sıfatlar
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            {(['positive', 'negative', 'expressions'] as const).map((key) => {
              const active = vocabTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setVocabTab(key)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {VOCAB_CATEGORIES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{activeVocab.desc}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {activeVocab.items.map((item) => (
            <div
              key={item.term}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.term}
                  </span>
                  <span className="text-xs font-medium text-[#4338CA]">
                    {item.meaning}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  “{item.example}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Invitation Functions & Dialogue Builder */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#4338CA]">02. Functional Language</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Davet Etme, Kabul, Red ve Mazeret Kalıpları
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['invite', 'accept', 'refuse', 'excuse'] as const).map((key) => {
            const active = funcTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFuncTab(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {FUNCTION_DATA[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeFunc.trTitle}
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{activeFunc.grammar}</span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {activeFunc.phrases.map((p) => (
              <div
                key={p.en}
                className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{p.en}</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{p.tr}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-indigo-200/80 bg-indigo-50/50 px-4 py-3 text-sm text-indigo-950 dark:text-indigo-100">
            <strong className="font-semibold">LGS İpucu: </strong>
            {activeFunc.tip}
          </div>
        </div>

        {/* Interactive Dialogue Builder */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Etkileşimli Diyalog Oluşturucu
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Bir etkinlik ve yanıt türü seçerek örnek konuşmayı incele.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTranslation((prev) => !prev)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {showTranslation ? 'Türkçe Çeviriyi Gizle' : 'Türkçe Çeviriyi Göster'}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {DIALOGUE_EVENTS.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setEventId(ev.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    eventId === ev.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {ev.label}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setReplyType('accept')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  replyType === 'accept'
                    ? 'bg-white text-emerald-800 shadow-xs dark:bg-slate-900 dark:text-emerald-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Accept (Kabul)
              </button>
              <button
                type="button"
                onClick={() => setReplyType('refuse')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  replyType === 'refuse'
                    ? 'bg-white text-red-800 shadow-xs dark:bg-slate-900 dark:text-red-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Refuse (Red)
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Deniz (Inviting)
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                “{activeEvent.inviteEn}”
              </p>
              {showTranslation && (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{activeEvent.inviteTr}</p>
              )}
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p
                className={`font-mono text-[11px] font-semibold ${
                  replyType === 'accept' ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                }`}
              >
                Ece ({replyType === 'accept' ? 'Accepting' : 'Refusing with Excuse'})
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                “{replyType === 'accept' ? activeEvent.acceptEn : activeEvent.refuseEn}”
              </p>
              {showTranslation && (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {replyType === 'accept' ? activeEvent.acceptTr : activeEvent.refuseTr}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Invitation Card Reading */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#4338CA]">03. Reading Comprehension</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Davetiye Kartı İnceleme
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Örnek LGS Davetiyesi</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Class Reunion Picnic
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Dear Friends, we are organizing a picnic to meet up and have fun together
              before the summer holiday. Don’t miss this great chance!
            </p>
            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2 dark:border-slate-800">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Date</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">Sunday, May 16</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Time</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  11:00 a.m. – 4:00 p.m.
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Place</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">Green Park, Gate B</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Fee</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">Free (bring your drink)</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              Please inform us until May 12. — 8-A Class Committee
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Bir soru seçerek davetiyedeki yanıtı bul
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {INVITATION_FIELDS.map((field) => (
                <button
                  key={field.key}
                  type="button"
                  onClick={() => setActiveInvKey(field.key)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeInvKey === field.key
                      ? 'border-[#4338CA] bg-indigo-50 text-[#4338CA] dark:bg-indigo-950/40'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {field.q}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-slate-100 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">{activeInv.tr}</p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {activeInv.q}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#4338CA]">{activeInv.a}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Expression Classifier */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">04. Quick Practice</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İfade Sınıflandırıcı: Davet · Kabul · Red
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
                    {item.phrase}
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

      {/* Section 5: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">05. Mini Quiz</p>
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
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-1' })
          }
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          İngilizce Ünitelerine Dön
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'ingilizce' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'teen-life' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Unit 2 — Teen Life
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
