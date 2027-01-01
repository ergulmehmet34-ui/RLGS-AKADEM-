import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  FileText,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TextTypesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'dusunce' | 'olay' | 'tur-avi' | 'test';

const THOUGHT_TYPES = [
  {
    name: 'Makale',
    keyTrait: 'Kanıtlama zorunlu · Nesnel',
    desc: 'Bilim, sanat veya toplumla ilgili bir konuyu kanıtlarla, sayısal verilerle ve nesnel bir dille anlatır.',
    clue: '“Bilimsel araştırmalara göre…”, ciddi ve öğretici üslup.',
  },
  {
    name: 'Deneme',
    keyTrait: 'Kanıtlama yok · Öznel',
    desc: 'Yazarın herhangi bir konuda kendi kişisel düşüncelerini özgürce ve samimi biçimde anlattığı türdür.',
    clue: '“Bence, bana göre…”, kendisiyle konuşuyormuş havası.',
  },
  {
    name: 'Söyleşi (Sohbet)',
    keyTrait: 'Okurla konuşma · Samimi',
    desc: 'Yazarın düşüncelerini karşısında bir okur varmış gibi soru–cevaplı ve içten bir dille paylaştığı yazıdır.',
    clue: '“Siz hiç düşündünüz mü? Öyle değil mi?”',
  },
  {
    name: 'Fıkra (Köşe Yazısı)',
    keyTrait: 'Güncel konu · Kısa ve öznel',
    desc: 'Gazete ve dergilerde yayımlanan, güncel toplumsal olayları kısa ve esprili biçimde yorumlayan yazıdır.',
    clue: 'Güncel olay yorumu, kanıt zorunluluğu yok.',
  },
  {
    name: 'Eleştiri (Tenkit)',
    keyTrait: 'Olumlu + Olumsuz değerlendirme',
    desc: 'Bir sanat eserinin (kitap, film, tablo) güçlü ve zayıf yönlerini ortaya koyarak değerini belirler.',
    clue: '“Romanın dili akıcı ancak sonu aceleye getirilmiş.”',
  },
  {
    name: 'Haber Yazısı',
    keyTrait: '5N1K · Tarafsız ve güncel',
    desc: 'İlgi çekici güncel bir olayı kim, ne, nerede, ne zaman, nasıl, neden sorularına göre nesnel aktarır.',
    clue: 'Yorumsuz bilgi, başlık + olay özeti.',
  },
];

const EVENT_TYPES = [
  {
    name: 'Hikâye (Öykü)',
    keyTrait: 'Kısa · Tek olay',
    desc: 'Yaşanmış ya da yaşanabilir olayları dar bir yer, kısa zaman ve az sayıda kişiyle anlatır.',
  },
  {
    name: 'Roman',
    keyTrait: 'Uzun · Çok yönlü olay örgüsü',
    desc: 'Geniş bir zaman dilimi, çok sayıda karakter ve ayrıntılı mekân betimlemeleri içeren uzun türdür.',
  },
  {
    name: 'Masal',
    keyTrait: 'Olağanüstü · Tekerleme',
    desc: '“Bir varmış, bir yokmuş…” diye başlar; yer ve zaman belirsizdir, iyiler kazanır ve ders verir.',
  },
  {
    name: 'Fabl',
    keyTrait: 'Hayvan/bitki kahraman · Öğüt',
    desc: 'Kahramanları genellikle hayvanlardır; konuşturma ve kişileştirme ile sonunda ahlak dersi verilir.',
  },
  {
    name: 'Anı (Hatıra)',
    keyTrait: 'Üzerinden zaman geçtikten sonra',
    desc: 'Kişinin kendi yaşadığı ya da tanık olduğu önemli olayları aradan yıllar geçince anlattığı yazıdır.',
  },
  {
    name: 'Günlük (Günce)',
    keyTrait: 'Tarih atılarak günü gününe',
    desc: 'Yaşanan olayların ve duyguların aynı gün, tarih düşülerek samimi bir dille kaydedildiği yazıdır.',
  },
  {
    name: 'Gezi Yazısı',
    keyTrait: 'Gezilen yerin tanıtımı',
    desc: 'Gezilip görülen yerlerin doğasını, kültürünü ve yemeklerini etkileyici betimlemelerle aktarır.',
  },
  {
    name: 'Biyografi / Otobiyografi',
    keyTrait: '3. kişi / 1. kişi yaşam öyküsü',
    desc: 'Biyografide başkasının hayatı (3. kişi), otobiyografide kişinin kendi hayatı (1. kişi) anlatılır.',
  },
];

interface HuntItem {
  id: number;
  text: string;
  options: string[];
  correct: string;
  note: string;
}

const HUNT_ITEMS: HuntItem[] = [
  {
    id: 1,
    text: '“Evvel zaman içinde, kalbur saman içinde bir ülkenin en yüksek kulesinde dev bir kuş yaşarmış…”',
    options: ['Masal', 'Fabl', 'Anı', 'Roman'],
    correct: 'Masal',
    note: 'Tekerleme ile başlaması ve olağanüstü ögeler taşıması masal olduğunu gösterir.',
  },
  {
    id: 2,
    text: '“14 Mayıs 2026: Bugün sınıfça bilim şenliğine katıldık. İlk kez kendi projemi anlattım ve çok heyecanlandım.”',
    options: ['Anı', 'Günlük', 'Gezi Yazısı', 'Haber Yazısı'],
    correct: 'Günlük',
    note: 'Tarih atılarak olayların günü gününe aktarılması günlüktür.',
  },
  {
    id: 3,
    text: '“Karga gagasında tuttuğu peynirle ağaca kondu. Kurnaz tilki tatlı sözlerle onu övmeye başladı…”',
    options: ['Fabl', 'Masal', 'Makale', 'Deneme'],
    correct: 'Fabl',
    note: 'Hayvanların insan gibi konuşturularak ders verilmesi fabldır.',
  },
  {
    id: 4,
    text: '“Atmosferdeki azot oranı yaklaşık %78, oksijen oranı ise %21’dir. Bu oranlar canlı yaşamı için dengede kalmalıdır.”',
    options: ['Deneme', 'Makale', 'Söyleşi', 'Eleştiri'],
    correct: 'Makale',
    note: 'Nesnel, bilimsel ve sayısal verilerle kanıtlanan anlatım makaledir.',
  },
  {
    id: 5,
    text: '“Yönetmenin son filmi görsel açıdan oldukça başarılı; ancak diyaloglar yer yer yapay kalmış.”',
    options: ['Eleştiri', 'Haber Yazısı', 'Fıkra', 'Biyografi'],
    correct: 'Eleştiri',
    note: 'Eserin hem olumlu hem olumsuz yönleri değerlendirildiğinden eleştiridir.',
  },
  {
    id: 6,
    text: '“Siz de bazen eski bir şarkıyı duyduğunuzda çocukluğunuza gider misiniz? Gelin, bugün biraz hatıralardan konuşalım.”',
    options: ['Makale', 'Söyleşi', 'Anı', 'Gezi Yazısı'],
    correct: 'Söyleşi',
    note: 'Okurla sohbet ediyormuş gibi soru yöneltilmesi söyleşinin (sohbet) en net işaretidir.',
  },
  {
    id: 7,
    text: '“Çocukluğumun geçtiği o küçük mahallede yaz akşamları herkes bahçeye çıkardı. Yıllar sonra o günleri özlemle anıyorum.”',
    options: ['Günlük', 'Anı', 'Roman', 'Otobiyografi'],
    correct: 'Anı',
    note: 'Aradan uzun yıllar geçtikten sonra anlatılan yaşanmışlık anıdır.',
  },
  {
    id: 8,
    text: '“1998 yılında İzmir’de doğdum. İlkokulu burada bitirdikten sonra fen lisesine yerleştim.”',
    options: ['Biyografi', 'Otobiyografi', 'Günlük', 'Gezi Yazısı'],
    correct: 'Otobiyografi',
    note: 'Kişi kendi yaşam öyküsünü 1. kişi ağzıyla (“doğdum, bitirdim”) anlatıyor.',
  },
  {
    id: 9,
    text: '“Kapadokya’ya vardığımızda gün doğumuyla gökyüzünü dolduran sıcak hava balonlarını izledik. Peribacaları büyüleyici görünüyordu.”',
    options: ['Gezi Yazısı', 'Haber Yazısı', 'Masal', 'Eleştiri'],
    correct: 'Gezi Yazısı',
    note: 'Gezilen bir yerin gözlemlerle tanıtılması gezi yazısıdır.',
  },
  {
    id: 10,
    text: '“Yalnızlık bence insanın kendini en iyi dinlediği sessiz bir limandır. Kanıtlamaya çalışmıyorum; sadece öyle hissediyorum.”',
    options: ['Makale', 'Deneme', 'Haber Yazısı', 'Eleştiri'],
    correct: 'Deneme',
    note: 'Öznel görüş, kanıtlama kaygısı yok ve özgür anlatım → deneme.',
  },
];

interface QuizItem {
  id: number;
  passage: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    passage:
      '“Bence mutluluk büyük şeylerde değil, sabah içilen sıcak bir çayda gizlidir. Kimseye bir şey ispatlamak zorunda değilim; kalbimden geçenleri yazıyorum.”',
    stem: 'Bu parçanın türü aşağıdakilerden hangisidir?',
    options: ['Makale', 'Deneme', 'Haber yazısı', 'Biyografi'],
    correctIndex: 1,
    explanation:
      'Öznel düşünceler kanıtlama amacı güdülmeden özgürce paylaşıldığı için denemedir.',
  },
  {
    id: 2,
    passage:
      '“Dün akşam oynanan final maçı uzatmalara gitti. Karşılaşmayı 3–2 kazanan takım kupayı beş yıl aradan sonra yeniden müzesine götürdü.”',
    stem: '5N1K kurallarına göre nesnel biçimde aktarılan bu metin türü hangisidir?',
    options: ['Fıkra', 'Anı', 'Haber yazısı', 'Söyleşi'],
    correctIndex: 2,
    explanation: 'Güncel bir olay yorum katılmadan bilgi amaçlı aktarılmıştır.',
  },
  {
    id: 3,
    passage:
      '“Mehmet Âkif Ersoy, 1873’te İstanbul’da doğdu. İstiklâl Marşı’nın şairi olarak edebiyat tarihimizde eşsiz bir yere sahiptir.”',
    stem: 'Başka bir kişinin yaşamının 3. kişi ağzıyla anlatıldığı bu tür hangisidir?',
    options: ['Otobiyografi', 'Biyografi', 'Günlük', 'Anı'],
    correctIndex: 1,
    explanation:
      'Başkasının hayatını dışarıdan nesnel biçimde anlatan tür biyografidir.',
  },
  {
    id: 4,
    passage:
      '“Aslan ağa yakalandığında minik fare dişleriyle ipleri kemirdi ve dev hayvanı kurtardı. Böylece en güçlülerin bile bir gün küçüklere ihtiyacı olabileceği anlaşıldı.”',
    stem: 'Bu metnin türü nedir?',
    options: ['Fabl', 'Roman', 'Anı', 'Eleştiri'],
    correctIndex: 0,
    explanation:
      'Hayvan kahramanlar üzerinden ahlaki öğüt veren kısa anlatı fabldır.',
  },
  {
    id: 5,
    passage:
      '“Anı ile günlük arasındaki en belirgin fark nedir?”',
    stem: 'Aşağıdaki eşleştirmelerden hangisi doğrudur?',
    options: [
      'Anı günü gününe, günlük yıllar sonra yazılır.',
      'Anı üzerinden zaman geçtikten sonra, günlük tarih atılarak aynı gün yazılır.',
      'İkisi de yalnızca bilimsel verilerle yazılır.',
      'İkisinde de olağanüstü varlıklar yer alır.',
    ],
    correctIndex: 1,
    explanation:
      'Günlük aynı gün tarihle tutulur; anı ise üzerinden zaman geçtikten sonra kaleme alınır.',
  },
  {
    id: 6,
    passage:
      '“Kitabın kapak tasarımı çok özgün; fakat bazı bölümlerde anlatım gereksiz yere uzatılmış.”',
    stem: 'Bu cümlenin yer aldığı yazı türü aşağıdakilerden hangisidir?',
    options: ['Makale', 'Eleştiri', 'Gezi yazısı', 'Masal'],
    correctIndex: 1,
    explanation:
      'Olumlu ve olumsuz eleştirel değerlendirme içeren metin türü eleştiridir.',
  },
  {
    id: 7,
    passage:
      '“Bugün şehir içi ulaşımda yaşanan aksaklıklar yine gündemin ilk sırasında. Açıkçası herkesin biraz sabırlı olması ve toplu taşımayı tercih etmesi gerekiyor.”',
    stem: 'Güncel bir konunun gazetede kısa ve öznel biçimde yorumlandığı bu tür hangisidir?',
    options: ['Fıkra (Köşe yazısı)', 'Masal', 'Otobiyografi', 'Biyografi'],
    correctIndex: 0,
    explanation: 'Güncel olayların kişisel yorumla kısaca ele alındığı köşe yazısı fıkradır.',
  },
  {
    id: 8,
    passage:
      '“Hiçbir kanıt sunmadan yalnızca samimi bir dille okura sorular sorarak sohbet havası oluşturan yazı türüdür.”',
    stem: 'Bu tanımda hangi metin türünden söz edilmektedir?',
    options: ['Makale', 'Söyleşi (Sohbet)', 'Haber yazısı', 'Fabl'],
    correctIndex: 1,
    explanation: 'Karşılıklı konuşma havası ve soru–cevaplar söyleşiye aittir.',
  },
];

export default function TextTypesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TextTypesPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('dusunce');
  const [huntAnswers, setHuntAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-3');

  const huntScore = useMemo(
    () =>
      HUNT_ITEMS.reduce(
        (sum, item) => sum + (huntAnswers[item.id] === item.correct ? 1 : 0),
        0
      ),
    [huntAnswers]
  );

  const quizScore = useMemo(
    () =>
      QUIZ_ITEMS.reduce(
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
            Metin Türleri
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Düşünce ve bilgi yazılarını, olay yazılarını ve kişisel hayatı konu
            alan türleri ayırt edici ipuçlarıyla öğren; örnek alıntılarla
            pratik yap.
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
            { id: 'dusunce', label: 'Düşünce ve Bilgi (6)', icon: FileText },
            { id: 'olay', label: 'Olay ve Yaşam (8)', icon: BookOpen },
            { id: 'tur-avi', label: 'Tür Avı (10 Örnek)', icon: Compass },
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

      {/* TAB 1: Düşünce ve Bilgi Yazıları */}
      {activeTab === 'dusunce' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {THOUGHT_TYPES.map((t) => (
              <article
                key={t.name}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-1 w-9 rounded-full bg-[#BE123C]" aria-hidden="true" />
                <p className="mt-2.5 text-[11px] font-bold text-[#BE123C] dark:text-rose-400">
                  {t.keyTrait}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t.name}
                </h2>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.desc}
                </p>
                <p className="mt-3 rounded-lg bg-[#F9F8F6] px-3 py-2 text-[11.5px] text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                  <strong>İpucu:</strong> {t.clue}
                </p>
              </article>
            ))}
          </div>

          <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              En Çok Karıştırılan 4 Düşünce Yazısı
            </h3>
            <table className="mt-3 w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Tür</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Kanıtlama</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Güncellik</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Üslup</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Makale', 'Var (Zorunlu)', 'Gerekmez', 'Ciddi, nesnel'],
                  ['Deneme', 'Yok', 'Gerekmez', 'Özgür, içten, öznel'],
                  ['Söyleşi (Sohbet)', 'Yok', 'Gerekmez', 'Okurla konuşur gibi'],
                  ['Fıkra (Köşe Yazısı)', 'Yok', 'Güncel konu', 'Kısa, yorumlu, öznel'],
                ].map((row) => (
                  <tr key={row[0]} className="even:bg-slate-50/50 dark:even:bg-slate-800/30">
                    <td className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">{row[0]}</td>
                    <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">{row[1]}</td>
                    <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">{row[2]}</td>
                    <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* TAB 2: Olay ve Kişisel Hayat */}
      {activeTab === 'olay' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {EVENT_TYPES.map((t) => (
              <article
                key={t.name}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-[11px] font-bold text-[#BE123C] dark:text-rose-400">
                  {t.keyTrait}
                </p>
                <h2 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {t.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 text-xs leading-relaxed dark:border-rose-900/50 dark:bg-rose-950/20">
              <strong className="text-slate-900 dark:text-slate-100">Anı vs. Günlük:</strong>{' '}
              Anı üzerinden zaman geçince yazılır; günlük tarih atılarak aynı gün tutulur.
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-xs leading-relaxed dark:border-amber-900/50 dark:bg-amber-950/20">
              <strong className="text-slate-900 dark:text-slate-100">Masal vs. Fabl:</strong>{' '}
              Masalda devler/periler ve tekerleme vardır; fablda ise hayvan kahramanlar öğüt verir.
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-800/60">
              <strong className="text-slate-900 dark:text-slate-100">Biyografi vs. Otobiyografi:</strong>{' '}
              Biyografi başkasını (3. kişi), otobiyografi kendini (1. kişi) anlatır.
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Tür Avı */}
      {activeTab === 'tur-avi' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {huntScore}/{HUNT_ITEMS.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setHuntAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {HUNT_ITEMS.map((item) => {
              const userPick = huntAnswers[item.id];
              const isRight = userPick === item.correct;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Alıntı {item.id}
                  </p>
                  <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-xs leading-relaxed text-slate-800 italic dark:bg-slate-800/60 dark:text-slate-200">
                    {item.text}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.options.map((opt) => {
                      const showOk = userPick && opt === item.correct;
                      const showBad = userPick === opt && !isRight;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setHuntAnswers((prev) => ({
                              ...prev,
                              [item.id]: opt,
                            }))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            showOk
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : showBad
                                ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {userPick && (
                    <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {isRight ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                      )}
                      <span>{item.note}</span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(quizAnswers).length}/{QUIZ_ITEMS.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {quizScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_ITEMS.map((q) => {
              const userAns = quizAnswers[q.id];
              const answered = userAns !== undefined;
              const isCorrect = userAns === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Soru {q.id}
                  </p>
                  <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm leading-relaxed text-slate-800 italic dark:bg-slate-800/60 dark:text-slate-200">
                    {q.passage}
                  </p>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {q.stem}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                          className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                            showRight
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : showWrong
                                ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                                : chosen
                                  ? 'border-[#BE123C] bg-rose-50 dark:border-rose-500 dark:bg-rose-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          <span className="font-mono font-bold">{letter})</span>
                          <span>{opt}</span>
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
