import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface KaderKazaPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/kader_kaza_hero_1797758604003.jpg';

const KADER_KAZA_PAIRS = [
  {
    kader: 'Suyun deniz seviyesinde 100 °C’de kaynayacak şekilde yaratılması.',
    kaza: 'Ocağa konulan suyun 100 °C’ye ulaşınca kaynaması.',
  },
  {
    kader: 'Güneş ve Ay’ın belirli bir yörünge ve hesap içinde hareket etmesinin takdir edilmesi.',
    kaza: 'Güneş’in her sabah vaktinde doğup akşam batması.',
  },
  {
    kader: 'Çalışıp çaba gösteren insanın emeğinin karşılığını alacağının bildirilmesi.',
    kaza: 'Düzenli çalışan bir öğrencinin sınavda başarılı olması.',
  },
  {
    kader: 'Canlıların büyüme, gelişme ve yaşlanma düzenine sahip kılınması.',
    kaza: 'Baharda ekilen buğday tohumunun yazın başak vermesi.',
  },
];

interface UniversalLaw {
  id: 'fiziksel' | 'biyolojik' | 'toplumsal';
  label: string;
  scope: string;
  features: string;
  examples: string[];
  verseNote: string;
}

const UNIVERSAL_LAWS: UniversalLaw[] = [
  {
    id: 'fiziksel',
    label: 'Fiziksel Yasalar',
    scope: 'Madde, enerji, maddenin yapısı, hareketi, değişimi ve maddeler arası ilişkiler.',
    features:
      'Deney, gözlem ve araştırma ile kanıtlanabilir; her zaman ve her yerde aynı sonucu veren evrensel yasalardır.',
    examples: [
      'Yer çekimi kuvveti ve cisimlerin düşmesi',
      'Suyun kaldırma kuvveti sayesinde gemilerin yüzmesi',
      'Isınan maddelerin genleşmesi, suyun buharlaşması ve yağmur oluşumu',
      'Gezegenlerin kendi yörüngelerinde düzenli dönmesi',
    ],
    verseNote:
      '“Gece ve gündüzün art arda gelmesinde, Güneş’in ve Ay’ın belirlenmiş bir süreye kadar akıp gitmesinde…” (Kur’an meali vurgusu)',
  },
  {
    id: 'biyolojik',
    label: 'Biyolojik Yasalar',
    scope: 'Canlıların doğumu, yapısı, beslenmesi, üremesi, gelişimi ve yaşam koşullarına uyumu.',
    features:
      'İnsan, hayvan ve bitkiler âlemindeki tüm canlılık düzenini kapsar; gözlem ve biyoloji bilimiyle incelenir.',
    examples: [
      'İnsanın sindirim, solunum ve dolaşım sistemlerinin uyumu',
      'Balıkların solungaçla, kuşların kanat yapısıyla yaşama uyum sağlaması',
      'Bitkilerin fotosentez yaparak besin ve oksijen üretmesi',
      'Tohumların uygun sıcaklık ve nemde çimlenerek büyümesi',
    ],
    verseNote:
      '“Allah her canlıyı sudan yarattı…” ve canlıların ölçülü biçimde biçimlendirilmesine dikkat çeken ayetler.',
  },
  {
    id: 'toplumsal',
    label: 'Toplumsal Yasalar',
    scope: 'İnsanların bir arada yaşamasını sağlayan adalet, eşitlik, sevgi, dayanışma ve sebep–sonuç ilişkileri.',
    features:
      'Fiziksel yasalar kadar keskin laboratuvar ölçümlerine değil, insan davranışları ve tarihî tecrübelere dayanır.',
    examples: [
      'Gelir dağılımında adaletsizlik arttıkça toplumsal huzurun zayıflaması',
      'Kuraklık, savaş veya iş imkânları nedeniyle insanların göç etmesi',
      'Sevgi, saygı ve yardımlaşmanın güçlü olduğu toplumlarda birlik oluşması',
      'Sözünde durma ve güvenilirliğin ticareti ve dostluğu geliştirmesi',
    ],
    verseNote:
      '“Her toplumun (ümmetin) belirli bir eceli vardır…” ve geçmiş milletlerin kıssalarından ibret almaya çağıran ayetler.',
  },
];

interface KeyConcept {
  id: string;
  label: string;
  title: string;
  definition: string;
  guidance: string;
  note: string;
}

const KEY_CONCEPTS: KeyConcept[] = [
  {
    id: 'emek-rizik',
    label: 'Emek ve Rızık',
    title: 'Emek ve Rızık İlişkisi',
    definition:
      'Emek, insanın bir amaç uğruna bedensel veya zihinsel çaba harcamasıdır. Rızık ise Allah’ın tüm canlılara faydalanmaları için verdiği her türlü maddi ve manevi nimettir (sağlık, bilgi, yiyecek, hava).',
    guidance:
      'İslam’a göre insan kendi emeğinin karşılığını alır; helal kazanç için çalışmak ve üretmek teşvik edilir. “Şüphesiz insan için ancak çalıştığının karşılığı vardır.”',
    note: 'Tembellik edip “rızkım zaten gelir” demek doğru kader anlayışıyla bağdaşmaz.',
  },
  {
    id: 'omur-ecel',
    label: 'Ömür ve Ecel',
    title: 'Ömür ve Ecel Kavramları',
    definition:
      'Ömür, doğumdan ölüme kadar geçen sınırlı yaşam süresidir. Ecel ise bu sürenin sona erdiği, yani ölümün gerçekleştiği andır.',
    guidance:
      'Toplumların da insanlar gibi bir ömrü ve eceli vardır. Bu bilinç insanı zamanı verimli kullanmaya, faydalı işler yapmaya ve kul hakkına dikkat etmeye yöneltir.',
    note: 'Ecelin Allah’ın takdirinde olması, insanın can güvenliği ve trafik kuralları konusunda tedbir almamasını gerektirmez.',
  },
  {
    id: 'saglik-hastalik',
    label: 'Sağlık ve Hastalık',
    title: 'Sağlık, Tedavi ve Tedbir',
    definition:
      'Sağlık, bedenen ve ruhen iyi olma hâlidir. İnsan kendisine emanet edilen sağlığını korumak, dengeli beslenmek ve hastalandığında tedavi olmakla sorumludur.',
    guidance:
      'Hz. Muhammed (s.a.v.) “Ey Allah’ın kulları, tedavi olunuz!” buyurarak hem bilimsel tedaviye hem de koruyucu önlemlere önem vermiştir.',
    note: 'Hastalığa yakalanınca doktora gitmeyip yalnızca beklemek yanlış tevekkül anlayışıdır.',
  },
  {
    id: 'tevekkul',
    label: 'Başarı ve Tevekkül',
    title: 'Başarı, Çaba ve Doğru Tevekkül',
    definition:
      'Tevekkül, insanın bir konuda üzerine düşen tüm hazırlık ve tedbirleri eksiksiz yerine getirdikten sonra sonucunu Allah’a bırakıp O’na güvenmesidir.',
    guidance:
      'Başarı çalışmaya, planlamaya ve sabra bağlıdır; başarısızlıkta sorumluluğu tamamen kadere yüklemek yerine eksikleri gözden geçirip yeniden denemek gerekir.',
    note: 'Sözlükte “güvenmek, dayanmak, vekil tayin etmek” anlamına gelen tevekkül asla tembellik değildir.',
  },
];

interface PracticeItem {
  id: string;
  statement: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const PRACTICE_ITEMS: PracticeItem[] = [
  {
    id: 'kk-d1',
    statement: 'Suyun deniz seviyesinde 0 °C’de donup 100 °C’de kaynaması.',
    options: ['Fiziksel Yasa', 'Biyolojik Yasa', 'Toplumsal Yasa'],
    correctIndex: 0,
    explanation: 'Maddenin hâl değişimi ve ısı özellikleri fiziksel yasalar kapsamındadır.',
  },
  {
    id: 'kk-d2',
    statement: 'Adalet ve eşitliğin zedelendiği toplumlarda huzursuzluk ve göçlerin artması.',
    options: ['Fiziksel Yasa', 'Biyolojik Yasa', 'Toplumsal Yasa'],
    correctIndex: 2,
    explanation: 'İnsanlar arası ilişkiler ve toplumların gidişatı toplumsal yasalara örnektir.',
  },
  {
    id: 'kk-d3',
    statement: 'Devenin çöl şartlarına dayanıklı kirpik ve hörgüç yapısına sahip olması.',
    options: ['Fiziksel Yasa', 'Biyolojik Yasa', 'Toplumsal Yasa'],
    correctIndex: 1,
    explanation: 'Canlıların anatomik yapısı ve çevreye uyumu biyolojik yasalardır.',
  },
  {
    id: 'kk-d4',
    statement: 'Bir öğrencinin hangi mesleği seçeceğine ve ne kadar çalışacağına karar vermesi.',
    options: ['Külli İrade', 'Cüzi İrade', 'Fiziksel Yasa'],
    correctIndex: 1,
    explanation: 'İnsanın seçme ve karar verme özgürlüğü cüzi irade kapsamındadır ve sorumluluk doğurur.',
  },
  {
    id: 'kk-d5',
    statement: 'İnsanın hangi anne-babadan, nerede ve ne zaman doğacağı.',
    options: ['Külli İrade', 'Cüzi İrade', 'Toplumsal Yasa'],
    correctIndex: 0,
    explanation: 'İnsanın seçimine bırakılmayan ve Allah’ın iradesine bağlı alan külli iradedir.',
  },
  {
    id: 'kk-d6',
    statement: 'Şoförün emniyet kemeri takıp araç bakımını yaptırdıktan sonra dua ederek yola çıkması.',
    options: ['Yanlış Kader Anlayışı', 'Tevekkül', 'Biyolojik Yasa'],
    correctIndex: 1,
    explanation: 'Gerekli tedbirleri aldıktan sonra Allah’a güvenmek doğru tevekkül örneğidir.',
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
    id: 'kk-q1',
    stem: '“Allah’ın ezelden ebede kadar olmuş ve olacak her şeyi bir ölçü ve düzen içinde bilip takdir etmesi” aşağıdakilerden hangisinin tanımıdır?',
    options: ['Kaza', 'Kader', 'Tevekkül', 'Rızık'],
    correctIndex: 1,
    explanation:
      'Ölçü, düzen ve takdir etme kader; zamanı geldiğinde bunların gerçekleşmesi ise kazadır.',
  },
  {
    id: 'kk-q2',
    stem: 'Aşağıdakilerden hangisi diğerlerinden farklı bir evrensel yasaya örnektir?',
    options: [
      'Güneş ve Ay’ın belirli bir yörüngede dönmesi',
      'Kaldırma kuvveti sayesinde gemilerin suda yüzmesi',
      'Bitkilerin fotosentez yaparak besin üretmesi',
      'Isınan demir rayların yazın genleşmesi',
    ],
    correctIndex: 2,
    explanation:
      'Fotosentez canlılarla ilgili olduğu için biyolojik yasaya, diğer üç seçenek ise madde–enerji ile ilgili olduğundan fiziksel yasalara örnektir.',
  },
  {
    id: 'kk-q3',
    stem: 'İnsanın davranışlarından sorumlu tutulmasının temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Ömrünün sınırlı olması',
      'Akıl ve cüzi irade sahibi olması',
      'Fiziksel yasalara tabi olması',
      'Farklı toplumlarda yaşaması',
    ],
    correctIndex: 1,
    explanation:
      'İnsan iyiyi ve kötüyü ayırt edebilen akıl ve seçim yapabilen cüzi irade sahibi olduğu için yaptıklarından sorumludur.',
  },
  {
    id: 'kk-q4',
    stem: 'Aşağıdaki davranışlardan hangisi İslam’daki doğru tevekkül anlayışına uygundur?',
    options: [
      'Ders çalışmadan sınavda yüksek not almak için dua etmek',
      'Çiftçinin tarlasını ekip suladıktan sonra bol ürün için Allah’a güvenmesi',
      'Hastalanınca doktora gitmeden iyileşmeyi beklemek',
      'Trafik kurallarına uymayıp kazayı yalnızca kadere bağlamak',
    ],
    correctIndex: 1,
    explanation:
      'Tevekkül; önce emek, çaba ve tüm tedbirleri almak, ardından sonucunu Allah’a bırakmaktır.',
  },
  {
    id: 'kk-q5',
    stem: 'Bir insanın “kaderimde fakirlik varmış, ne yapsam boş” diyerek çalışmaktan vazgeçmesi aşağıdakilerden hangisinin göstergesidir?',
    options: [
      'Doğru tevekkül bilincinin',
      'Sorumluluk duygusunun',
      'Yanlış kader anlayışının',
      'Emek–rızık dengesinin',
    ],
    correctIndex: 2,
    explanation:
      'Çaba göstermeden başarısızlığı veya tembelliği kadere yüklemek sorumluluktan kaçan yanlış kader anlayışıdır.',
  },
  {
    id: 'kk-q6',
    stem: '“Rızık” kavramıyla ilgili aşağıdakilerden hangisi söylenemez?',
    options: [
      'Yalnızca yiyecek ve içeceklerle sınırlıdır',
      'Sağlık, bilgi ve hava gibi nimetleri de kapsar',
      'Allah’ın canlılara verdiği maddi ve manevi tüm nimetlerdir',
      'Helal yoldan kazanmak için emek harcamayı gerektirir',
    ],
    correctIndex: 0,
    explanation:
      'Rızık sadece yiyecekten ibaret değildir; insanın yararlandığı maddi ve manevi her türlü nimet rızıktır.',
  },
  {
    id: 'kk-q7',
    stem: 'Hz. Musa (a.s.)’nın tevhid mücadelesinde kendisine yardımcı olması için Allah’tan destek istediği kardeşi kimdir?',
    options: ['Hz. İbrahim', 'Hz. Harun', 'Hz. Şuayb', 'Hz. Yusuf'],
    correctIndex: 1,
    explanation:
      'Hz. Musa (a.s.), Firavun’u hak dine davet ederken kardeşi Hz. Harun (a.s.)’nun kendisine yardımcı olmasını istemiştir.',
  },
  {
    id: 'kk-q8',
    stem: 'Bakara suresinin 255. ayeti olan Ayetel Kürsi’de aşağıdakilerden hangisi özellikle vurgulanır?',
    options: [
      'Kurban ve hac ibadetlerinin zamanları',
      'Allah’ın birliği, sınırsız ilmi, kudreti ve evreni koruması',
      'Zekât verilecek kişilerin listesi',
      'Miras paylaşım kuralları',
    ],
    correctIndex: 1,
    explanation:
      'Ayetel Kürsi tevhid inancını, Allah’ın diri (Hayy) ve her şeyi yönetip koruyan (Kayyum) oluşunu ve sınırsız ilmini anlatır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function KaderKazaPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: KaderKazaPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [activeLawId, setActiveLawId] = useState<UniversalLaw['id']>('fiziksel');
  const [activeConceptId, setActiveConceptId] = useState(KEY_CONCEPTS[0].id);
  const [activeCultureTab, setActiveCultureTab] = useState<'musa' | 'kursi'>('musa');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('din-1');
  const activeLaw =
    UNIVERSAL_LAWS.find((l) => l.id === activeLawId) ?? UNIVERSAL_LAWS[0];
  const activeConcept =
    KEY_CONCEPTS.find((c) => c.id === activeConceptId) ?? KEY_CONCEPTS[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = PRACTICE_ITEMS.filter(
    (item) => drillAnswers[item.id] === item.correctIndex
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
          onNavigate({ name: 'subject-detail', slug: 'din-kulturu', unitId: 'din-1' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Din Kültürü · 1. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Din Kültürü ve Ahlak Bilgisi</span>
                <span aria-hidden="true">·</span>
                <span>1. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Kader ve Kaza İnancı
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Evrendeki ölçü ve düzeni (Sünnetullah), fiziksel–biyolojik–toplumsal
                yasaları, külli ve cüzi irade dengesini, emek–rızık–tevekkül kavramlarını
                ve Hz. Musa (a.s.) ile Ayetel Kürsi’nin mesajlarını etkileşimli olarak öğren.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                3 Evrensel Yasa · 4 Temel Kavram · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('din-1')}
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

          <div className="h-56 border-t border-slate-200 bg-teal-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-teal-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-teal-50/70 p-8 text-center">
                <Compass className="h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Kader ve Kaza İnancı
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Ölçü · Düzen · İrade · Tevekkül
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Evrendeki düzeni ve ölçüyü simgeleyen kemerli avlu ve pirinç gök küresi illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Kader, Kaza & Universal Laws */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">01. Evrendeki Ölçü ve Düzen</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Kader, Kaza ve Evrensel Yasalar
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F766E]">Plan ve Ölçü</p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">Kader</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Sözlükte <strong>ölçü, düzen, plan ve güç yetirmek</strong> anlamına gelir.
              Terim olarak Allah’ın ezelden ebede kadar olmuş ve olacak her şeyi bir ölçü
              içinde önceden bilip takdir etmesidir.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Gerçekleşme Anı</p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">Kaza</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Sözlükte <strong>hükmetmek, emretmek ve yaratmak</strong> demektir. Terim
              olarak Allah’ın kaderde takdir ettiği olayların zamanı ve yeri geldiğinde
              aynen gerçekleşmesidir.
            </p>
          </div>
        </div>

        {/* Kader vs Kaza paired examples */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Kader (Ölçü / Yasa)</th>
                <th className="px-5 py-3">Kaza (Gerçekleşme)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {KADER_KAZA_PAIRS.map((row) => (
                <tr key={row.kader}>
                  <td className="px-5 py-3 text-slate-700 dark:text-slate-300">{row.kader}</td>
                  <td className="px-5 py-3 font-medium text-slate-900 dark:text-slate-100">{row.kaza}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Universal Laws Tabs */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Evrensel Yasalar (Sünnetullah / Âdetullah)
            </h3>
            <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
              {UNIVERSAL_LAWS.map((law) => {
                const active = law.id === activeLawId;
                return (
                  <button
                    key={law.id}
                    type="button"
                    onClick={() => setActiveLawId(law.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {law.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-6">
                <p className="text-xs font-semibold text-[#0F766E]">Kapsamı</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 sm:text-[15px] dark:text-slate-200">
                  {activeLaw.scope}
                </p>
                <p className="mt-5 text-xs font-semibold text-slate-500 dark:text-slate-400">Temel Özelliği</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeLaw.features}
                </p>
              </div>
              <div className="md:col-span-6 md:border-l md:border-slate-100 md:pl-6">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Somut Örnekler</p>
                <ul className="mt-2.5 space-y-2.5 text-sm text-slate-800 dark:text-slate-200">
                  {activeLaw.examples.map((ex, i) => (
                    <li key={ex} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-teal-200/80 bg-teal-50/50 px-4 py-3 text-sm text-teal-950 dark:text-teal-100">
              <strong className="font-semibold">Ayet Vurgusu: </strong>
              {activeLaw.verseNote}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Will & Key Concepts */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">02. İrade ve Sorumluluk</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Külli İrade, Cüzi İrade ve Kaderle İlişkili Kavramlar
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Sorumluluk Alanı Dışında</p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Külli İrade
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Allah’ın her şeyi kuşatan sonsuz ve mutlak iradesidir. İnsanın seçme hakkının
              olmadığı alanları kapsar.
            </p>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              Örnekler: Doğduğumuz yer ve yıl, anne-babamız, cinsiyetimiz, ten ve göz rengimiz.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F766E]">İnsanın Sorumluluk Alanı</p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Cüzi İrade
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Allah’ın insana verdiği sınırlı seçme ve karar verme özgürlüğüdür. Akıl ve
              irade nedeniyle insan bu alandaki tercihlerinden sorumludur.
            </p>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              Örnekler: Meslek seçimi, ders çalışmak, doğru söz söylemek, ibadet etmek.
            </p>
          </div>
        </div>

        {/* 4 Key Concepts Explorer */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {KEY_CONCEPTS.map((c) => {
              const active = c.id === activeConceptId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveConceptId(c.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeConcept.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
              {activeConcept.definition}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
              {activeConcept.guidance}
            </p>
            <p className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">Dikkat: </strong>
              {activeConcept.note}
            </p>
          </div>

          {/* 3-Step Tevekkül Flow */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 md:grid-cols-3 dark:border-slate-800">
            {[
              { step: '01', title: 'Planlama ve Emek', desc: 'Hedef belirleyip düzenli çalışmak' },
              { step: '02', title: 'Tedbir Alma', desc: 'Olası risklere karşı önlem geliştirmek' },
              { step: '03', title: 'Dua ve Güven', desc: 'Sonucu Allah’a bırakıp razı olmak' },
            ].map((item, idx) => (
              <div
                key={item.step}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono font-semibold tabular-nums">{item.step}</span>
                  {idx < 2 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 md:block" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Hz. Musa & Ayetel Kürsi */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">03. Kıssa ve Ayet İncelemesi</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Hz. Musa (a.s.) ve Ayetel Kürsi
            </h2>
          </div>
          <div className="inline-flex rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveCultureTab('musa')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeCultureTab === 'musa'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Hz. Musa (a.s.)
            </button>
            <button
              type="button"
              onClick={() => setActiveCultureTab('kursi')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeCultureTab === 'kursi'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Ayetel Kürsi
            </button>
          </div>
        </div>

        {activeCultureTab === 'musa' ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01',
                title: 'Mısır’da Doğumu',
                text: 'Firavun’un zulmü döneminde annesi onu bir sandıkla Nil Nehri’ne bıraktı; Allah’ın takdiriyle Firavun’un sarayında büyüdü.',
              },
              {
                num: '02',
                title: 'Medyen ve Peygamberlik',
                text: 'Medyen’de Hz. Şuayb’ın yanında kaldı. Dönüşte Tur Dağı’nda peygamberlik verildi; kardeşi Hz. Harun (a.s.) yardımcısı oldu.',
              },
              {
                num: '03',
                title: 'Asa ve Kızıldeniz',
                text: 'Firavun’un sihirbazlarına karşı asa mucizesiyle hakkı gösterdi. Zulümden kurtulurken İsrailoğulları Kızıldeniz’den güvenle geçti.',
              },
              {
                num: '04',
                title: 'Ünitedeki Mesajı',
                text: 'Zorluklar karşısında sabır, kararlılık, tevhid mücadelesi ve tedbirle birlikte Allah’a güvenme (tevekkül) örneğidir.',
              },
            ].map((card) => (
              <div
                key={card.num}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs text-slate-400 tabular-nums">{card.num}</p>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{card.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Ayetel Kürsi’nin Temel Mesajları
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Bakara Suresi, 255. Ayet
              </span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Tevhid ve Hayy–Kayyum Sıfatları',
                  text: 'Allah’tan başka ilah yoktur. O daima diridir (Hayy) ve bütün varlıkları yönetip ayakta tutandır (Kayyum).',
                },
                {
                  title: 'İnsani Eksikliklerden Uzak Oluşu',
                  text: 'Allah’ı uyuklama ve uyku tutmaz; gökleri ve yeri koruyup gözetmek O’na asla ağır gelmez.',
                },
                {
                  title: 'Sınırsız İlim ve Kudret',
                  text: 'İnsanların önlerinde ve arkalarında olan her şeyi bilir; O’nun dilediği dışında kimse bilgisinden bir şeyi kavrayamaz.',
                },
                {
                  title: 'Şefaat ve Hükümranlık',
                  text: 'Göklerde ve yerde ne varsa hepsi O’nundur; izni olmadan huzurunda hiç kimse şefaat edemez.',
                },
              ].map((msg) => (
                <div
                  key={msg.title}
                  className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {msg.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 4: Interactive Classifier Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">04. Hızlı Alıştırma</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Yasa ve Kavram Sınıflandırıcı
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Doğru: <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong> /{' '}
              {PRACTICE_ITEMS.length}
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
          {PRACTICE_ITEMS.map((item, idx) => {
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
                    Örnek {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.statement}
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
            <p className="text-xs font-medium text-[#0F766E]">05. Değerlendirme</p>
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
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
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
            onNavigate({ name: 'subject-detail', slug: 'din-kulturu', unitId: 'din-1' })
          }
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Din Kültürü Ünitelerine Dön
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'din-kulturu' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'zakat-and-charity' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            2. Ünite: Zekât ve Sadaka
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
