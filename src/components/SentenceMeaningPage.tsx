import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SentenceMeaningPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type RelationType = 'neden' | 'amac' | 'kosul';

const RELATION_LABELS: Record<RelationType, string> = {
  neden: 'Neden-Sonuç',
  amac: 'Amaç-Sonuç',
  kosul: 'Koşul-Sonuç',
};

interface RelationItem {
  id: string;
  sentence: string;
  cue: string;
  answer: RelationType;
  explanation: string;
}

const RELATION_ITEMS: RelationItem[] = [
  {
    id: 'rel-1',
    sentence: 'Yollar buzlandığı için sabahki servis gecikti.',
    cue: 'buzlandığı için',
    answer: 'neden',
    explanation:
      '“Yolların buzlanması” gerçekleşmiş bir olaydır ve gecikmenin sebebini (“Neden gecikti?”) bildirir.',
  },
  {
    id: 'rel-2',
    sentence: 'İngilizcesini geliştirmek amacıyla yaz kursuna yazıldı.',
    cue: 'geliştirmek amacıyla',
    answer: 'amac',
    explanation:
      '“İngilizcesini geliştirmek” henüz gerçekleşip gerçekleşmediği bilinmeyen bir hedeftir (“Hangi amaçla yazıldı?”).',
  },
  {
    id: 'rel-3',
    sentence: 'Notlarını düzenli tekrar edersen konuları unutmazsın.',
    cue: 'tekrar edersen',
    answer: 'kosul',
    explanation:
      'Konuları unutmama durumu, “düzenli tekrar etme” şartına (-sa/-se) bağlanmıştır.',
  },
  {
    id: 'rel-4',
    sentence: 'Çok çalışmadığından istediği bölümü kazanamadı.',
    cue: 'çalışmadığından',
    answer: 'neden',
    explanation:
      '“Çok çalışmaması” gerçekleşmiş bir durumdur ve sonucun sebebini doğrudan açıklar.',
  },
  {
    id: 'rel-5',
    sentence: 'Bilet bulabilmek için erkenden istasyona gitti.',
    cue: 'bulabilmek için',
    answer: 'amac',
    explanation:
      'Bilet bulup bulamadığı belirsizdir; eylemin hangi hedefle yapıldığını gösterdiği için amaç-sonuçtur.',
  },
  {
    id: 'rel-6',
    sentence: 'Odanı topladığın takdirde dışarı çıkabilirsin.',
    cue: 'topladığın takdirde',
    answer: 'kosul',
    explanation:
      '“Dışarı çıkabilme” eylemi, “odanın toplanması” koşulunun yerine getirilmesine bağlıdır.',
  },
];

interface SubjObjItem {
  id: string;
  sentence: string;
  isSubjective: boolean;
  explanation: string;
}

const SUBJ_OBJ_ITEMS: SubjObjItem[] = [
  {
    id: 'so-1',
    sentence: 'Bu sergi, son yılların en etkileyici fotoğraf seçkisidir.',
    isSubjective: true,
    explanation: '“En etkileyici” ifadesi kişisel beğeni içerir ve kişiden kişiye değişir.',
  },
  {
    id: 'so-2',
    sentence: 'Türkiye’nin en uzun nehri Kızılırmak’tır.',
    isSubjective: false,
    explanation: 'Ölçülebilen ve herkes tarafından doğrulanabilen bilimsel bir bilgidir.',
  },
  {
    id: 'so-3',
    sentence: 'Film iki saat sürdü ve üç ayrı şehirde çekildi.',
    isSubjective: false,
    explanation: 'Süre ve çekim mekânı sayılabilir, kanıtlanabilir verilerdir.',
  },
  {
    id: 'so-4',
    sentence: 'Şairin hüzünlü dizeleri okurun yüreğine dokunuyor.',
    isSubjective: true,
    explanation: 'Duygusal etki kişiden kişiye değiştiği için kanıtlanamaz.',
  },
  {
    id: 'so-5',
    sentence: 'Yarışmaya 14 okuldan toplam 84 öğrenci katıldı.',
    isSubjective: false,
    explanation: 'Katılımcı ve okul sayıları kayıtlarla doğrulanabilir.',
  },
  {
    id: 'so-6',
    sentence: 'Bence deniz kenarında yürümek tüm yorgunluğu alır.',
    isSubjective: true,
    explanation: 'Kişisel görüş (“bence”) ve öznel değerlendirme bildirir.',
  },
];

interface ConceptCard {
  name: string;
  definition: string;
  clue: string;
  example: string;
}

const ATTITUDE_CONCEPTS: ConceptCard[] = [
  {
    name: 'Önyargı (Peşin Hüküm)',
    definition: 'Bir kişi veya durum hakkında yeterli bilgi olmadan önceden olumlu/olumsuz yargıya varma.',
    clue: 'Bu kesin..., asla başaramaz',
    example: '“Bu genç ekip bu büyük turnuvada kesinlikle dereceye giremez.”',
  },
  {
    name: 'Varsayım',
    definition: 'Gerçekleşmemiş bir durumu geçici olarak olmuş gibi kabul etme.',
    clue: 'Diyelim ki, tut ki, farz et',
    example: '“Diyelim ki sınav beklediğinden bir hafta önce yapıldı.”',
  },
  {
    name: 'Sitem',
    definition: 'Kişinin kırgınlığını ve üzüntüsünü doğrudan ilgili kişinin yüzüne söylemesi.',
    clue: 'Doğrudan muhataba sesleniş',
    example: '“Köye kadar gelmişsin ama bana bir merhaba bile dememişsin.”',
  },
  {
    name: 'Yakınma (Şikâyet)',
    definition: 'Bir durumdan duyulan rahatsızlığın üçüncü kişilere aktarılması.',
    clue: 'Başkasına anlatma',
    example: '“Komşularımız gece geç saatte hâlâ yüksek sesle müzik dinliyor.”',
  },
  {
    name: 'Pişmanlık',
    definition: 'Yapılan yanlış bir davranıştan sonra duyulan üzüntü.',
    clue: 'Yapılan eylem + keşke',
    example: '“Keşke tartışma sırasında o kırıcı sözleri söylemeseydim.”',
  },
  {
    name: 'Hayıflanma',
    definition: 'Yapılmamış veya kaçırılmış bir fırsat için duyulan üzüntü.',
    clue: 'Yapılmayan eylem + keşke',
    example: '“Keşke zamanım varken bağlama çalmayı öğrenseydim.”',
  },
  {
    name: 'Eleştiri',
    definition: 'Bir eserin veya kişinin olumlu ya da olumsuz yönlerini değerlendirme.',
    clue: 'Olumlu / olumsuz tespit',
    example: '“Romanın dili akıcı ancak son bölümdeki olaylar çok hızlı bağlanmış.”',
  },
  {
    name: 'Öneri (Teklif)',
    definition: 'Bir sorunu çözmek veya daha iyi sonuç almak için sunulan görüş.',
    clue: '...-malısın, ...-san daha iyi olur',
    example: '“Paragraf hızını artırmak için her gün süre tutarak on soru çözebilirsin.”',
  },
];

const OTHER_RELATIONS: ConceptCard[] = [
  {
    name: 'Karşılaştırma',
    definition: 'En az iki varlık, kavram veya durum arasındaki benzerlik ve farklılıkları ortaya koyma.',
    clue: 'Daha, en, göre, kadar, oysa',
    example: '“Bu yılki deneme sınavları geçen yıla göre daha uzun metinlerden oluşuyor.”',
  },
  {
    name: 'Örtülü Anlam',
    definition: 'Cümlede açıkça söylenmediği hâlde başka sözcüklerin yardımıyla çıkarılabilen gizli yargı.',
    clue: 'Da/de, artık, bile, yine, en',
    example: '“Müzeyi artık hafta sonları da gezebiliyoruz.” (Önceden gezilemiyordu.)',
  },
  {
    name: 'Aşamalı Durum',
    definition: 'Bir durumun zaman içinde giderek değiştiğini (artış veya azalış) bildirme.',
    clue: 'Giderek, gün geçtikçe, yavaş yavaş',
    example: '“Havalar gün geçtikçe serinlemeye başladı.”',
  },
  {
    name: 'Tanımlama',
    definition: '“Bu nedir?” veya “Kimdir?” sorusuna yanıt veren açıklayıcı yargı.',
    clue: '...denir, ...dir',
    example: '“Öykü, yaşanmış ya da yaşanabilecek olayları kısa biçimde anlatan yazı türüdür.”',
  },
  {
    name: 'Yakın Anlamlı Cümleler',
    definition: 'Farklı sözcüklerle kurulsalar da temel olarak aynı düşünceyi vurgulayan cümleler.',
    clue: 'Ana yargı ortaklığı',
    example: '“Çok okuyan çok bilir.” ↔ “Bilgi birikimi okuma alışkanlığıyla büyür.”',
  },
  {
    name: 'Kesinlik / Olasılık',
    definition: 'Bir olayın gerçekleşme durumunun kesin mi yoksa tahmini mi olduğunu bildirme.',
    clue: 'Belki, galiba ↔ mutlaka, şüphesiz',
    example: '“Tren muhtemelen yağmur yüzünden birkaç dakika gecikecek.” (Olasılık)',
  },
];

const IMPLICIT_ITEMS = [
  {
    id: 'imp-1',
    sentence: 'Bu sabah toplantıya Ece bile zamanında geldi.',
    trigger: 'Ece bile',
    hidden: 'Ece genellikle toplantılara geç kalır ve bu durum şaşırtıcı bulunmuştur.',
  },
  {
    id: 'imp-2',
    sentence: 'Artık şekerli içecekleri tamamen bıraktım.',
    trigger: 'Artık',
    hidden: 'Daha önce şekerli içecekler tüketiliyordu.',
  },
  {
    id: 'imp-3',
    sentence: 'Yine ödev defterini evde unutmuş.',
    trigger: 'Yine',
    hidden: 'Ödev defteri daha önce de evde unutulmuştur.',
  },
  {
    id: 'imp-4',
    sentence: 'Bu kütüphanedeki en sessiz salon üçüncü kattadır.',
    trigger: 'en sessiz',
    hidden: 'Kütüphanede başka salonlar da vardır ve onlar üçüncü kattaki kadar sessiz değildir.',
  },
];

interface SentenceQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const SENTENCE_QUIZ: SentenceQuizQ[] = [
  {
    id: 'smq-1',
    stem: '“Sınavda başarılı olabilmek için her gün düzenli paragraf çözüyor.” cümlesindeki anlam ilişkisi aşağıdakilerden hangisidir?',
    options: ['Neden-sonuç', 'Amaç-sonuç', 'Koşul-sonuç', 'Karşılaştırma'],
    correctIndex: 1,
    explanation:
      '“Sınavda başarılı olabilmek” henüz gerçekleşmemiş bir hedeftir; “-mek için” ifadesi amacı bildirdiğinden amaç-sonuçtur.',
  },
  {
    id: 'smq-2',
    stem: '“Hava güneşli olursa hafta sonu bisiklet turuna çıkabiliriz.” cümlesinde aşağıdaki anlam ilişkilerinden hangisi vardır?',
    options: ['Koşul-sonuç', 'Amaç-sonuç', 'Neden-sonuç', 'Örtülü anlam'],
    correctIndex: 0,
    explanation:
      'Bisiklet turuna çıkabilme eylemi “havanın güneşli olması” şartına (-sa/-se) bağlandığı için koşul-sonuç cümlesidir.',
  },
  {
    id: 'smq-3',
    stem: 'Aşağıdaki cümlelerden hangisi öznel bir yargı içermektedir?',
    options: [
      'Bu romanda olaylar İstanbul’un farklı semtlerinde geçiyor.',
      'Eser 2021 yılında 320 sayfa olarak yayımlandı.',
      'Yazarın sürükleyici anlatımı okuru ilk sayfadan büyülüyor.',
      'Kitabın kapağında mavi ve beyaz renkler kullanılmış.',
    ],
    correctIndex: 2,
    explanation:
      '“Sürükleyici anlatım” ve “okuru büyülüyor” ifadeleri kişisel beğeni yansıtır; diğer seçenekler kanıtlanabilir nesnel bilgilerdir.',
  },
  {
    id: 'smq-4',
    stem: '“Doğum günüme geleceğinizi söylediniz ama beni aramadınız bile.” cümlesine hâkim olan duygu aşağıdakilerden hangisidir?',
    options: ['Pişmanlık', 'Sitem', 'Varsayım', 'Önyargı'],
    correctIndex: 1,
    explanation:
      'Konuşan kişi duyduğu kırgınlığı doğrudan muhatabın yüzüne ifade ettiği için cümlede sitem anlamı vardır.',
  },
  {
    id: 'smq-5',
    stem: '“Keşke vaktim varken yüzme kursuna yazılsaydım.” cümlesinde aşağıdaki anlamlardan hangisi vardır?',
    options: ['Yakınma', 'Eleştiri', 'Hayıflanma', 'Pişmanlık'],
    correctIndex: 2,
    explanation:
      'Yapılan bir yanlışa değil, kaçırılmış bir fırsata (yazılmamış olmaya) üzülündüğü için hayıflanma anlamı vardır.',
  },
  {
    id: 'smq-6',
    stem: '“Mert bu yarışmada da birinci oldu.” cümlesinden aşağıdakilerden hangisi örtülü anlam olarak çıkarılabilir?',
    options: [
      'Mert daha önceki yarışmalarda da birinci olmuştur.',
      'Yarışmaya yalnızca bir kişi katılmıştır.',
      'Mert yarışmaya hazırlanmadan gelmiştir.',
      'Bir sonraki yarışma gelecek ay yapılacaktır.',
    ],
    correctIndex: 0,
    explanation:
      '“Bu yarışmada da” ifadesindeki “da” bağlacı, Mert’in daha önceki yarışmalarda da birincilik kazandığını örtülü olarak bildirir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SentenceMeaningPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SentenceMeaningPageProps) {
  const [relAnswers, setRelAnswers] = useState<Record<string, RelationType>>({});
  const [soAnswers, setSoAnswers] = useState<Record<string, boolean>>({});
  const [conceptTab, setConceptTab] = useState<'attitudes' | 'other'>('attitudes');
  const [revealedImp, setRevealedImp] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('tr-2');

  const relCorrect = RELATION_ITEMS.filter(
    (item) => relAnswers[item.id] === item.answer
  ).length;
  const relAnswered = Object.keys(relAnswers).length;

  const soCorrect = SUBJ_OBJ_ITEMS.filter(
    (item) => soAnswers[item.id] === item.isSubjective
  ).length;
  const soAnswered = Object.keys(soAnswers).length;

  const quizAnswered = SENTENCE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = SENTENCE_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const activeConcepts =
    conceptTab === 'attitudes' ? ATTITUDE_CONCEPTS : OTHER_RELATIONS;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Konu yolu"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'turkce' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Türkçe
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Cümlede Anlam ve İlişkiler</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
            Türkçe · 2. Ünite · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Cümlede Anlam ve İlişkiler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Neden-sonuç, amaç-sonuç ve koşul-sonuç ayrımlarını; öznel–nesnel yargıları,
            sitem–yakınma ile pişmanlık–hayıflanma farklarını ve örtülü anlamı etkileşimli
            alıştırmalarla pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-2')}
          className={`inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 lg:self-auto ${
            isCompleted
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isCompleted ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </header>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sözel · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Odak Konular</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            İlişki · Yargı · Duygu
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            50 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Uygulama İçeriği</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            12 alıştırma · 6 soru
          </p>
        </div>
      </div>

      {/* Quick Comparison Strip for Section 1 */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Neden-Sonuç · Amaç-Sonuç · Koşul-Sonuç Ayrıştırıcı
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Altı cümlenin her birinde hangi anlam ilişkisi olduğunu seçerek ipucu
              ifadesini ve çözüm mantığını anında gör.
            </p>
          </div>
          {relAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {relCorrect}/{RELATION_ITEMS.length} doğru
            </span>
          )}
        </div>

        {/* Reference Trio */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Neden-Sonuç (+ / +)</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Hem sebep hem sonuç gerçekleşmiştir. “Neden?” sorusuna yanıt verir (için,
              -dığından, diye).
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">Amaç-Sonuç (? / +)</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Hedef henüz gerçekleşmemiş olabilir. “Hangi amaçla?” sorusuna yanıt verir
              (-mek için, amacıyla).
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Koşul-Sonuç (Şart)</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Bir durum diğerinin gerçekleşmesine bağlıdır. “Hangi şartla?” sorusuna yanıt
              verir (-sa/-se, -dıkça).
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {RELATION_ITEMS.map((item) => {
            const chosen = relAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                    “{item.sentence}”
                  </p>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {(['neden', 'amac', 'kosul'] as const).map((opt) => {
                      const selected = chosen === opt;
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                      if (selected) {
                        cls =
                          opt === item.answer
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-red-300 bg-red-50 text-red-800';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setRelAnswers((prev) => ({ ...prev, [item.id]: opt }))
                          }
                          className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                        >
                          {RELATION_LABELS[opt]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {answered && (
                  <p
                    className={`mt-3 flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>
                        {isCorrect
                          ? 'Doğru'
                          : `Yanlış (Doğru: ${RELATION_LABELS[item.answer]})`}
                        {' · İpucu: '}“{item.cue}” —{' '}
                      </strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: Subjective vs Objective Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Öznel mi, Nesnel mi?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Kanıtlanabilen yargıları nesnel, kişiden kişiye değişen yorumları öznel
              olarak işaretle.
            </p>
          </div>
          {soAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {soCorrect}/{SUBJ_OBJ_ITEMS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {SUBJ_OBJ_ITEMS.map((item) => {
            const chosen = soAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.isSubjective;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  “{item.sentence}”
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSoAnswers((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                      chosen === true
                        ? item.isSubjective
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    Öznel Yargı
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSoAnswers((prev) => ({ ...prev, [item.id]: false }))
                    }
                    className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                      chosen === false
                        ? !item.isSubjective
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    Nesnel Yargı
                  </button>
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : 'Yanlış: '}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Tabbed Concept Guide */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Cümleye Hâkim Olan Duygu ve Kavramlar Rehberi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              LGS’de en çok karıştırılan ikilileri (sitem–yakınma, pişmanlık–hayıflanma)
              örnekleriyle karşılaştır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Kavram grubu"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={conceptTab === 'attitudes'}
              onClick={() => setConceptTab('attitudes')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                conceptTab === 'attitudes'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Anlatım Tutumları (8)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={conceptTab === 'other'}
              onClick={() => setConceptTab('other')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                conceptTab === 'other'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Diğer İlişkiler (6)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {activeConcepts.map((card) => (
            <div
              key={card.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.definition}
                </p>
              </div>
              <div className="mt-3 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <p className="font-mono text-[11px] font-medium text-blue-800 dark:text-blue-300">
                  İpucu: {card.clue}
                </p>
                <p className="mt-1 text-xs italic leading-relaxed text-slate-700 dark:text-slate-300">
                  {card.example}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Implicit Meaning Reveal */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. Örtülü Anlam Çözümleyici
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Her cümlede doğrudan söylenmeyen gizli anlamı önce zihninde bul, ardından
          butonla kontrol et.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {IMPLICIT_ITEMS.map((item) => {
            const open = Boolean(revealedImp[item.id]);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    “{item.sentence}”
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedImp((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="inline-flex h-8 items-center gap-1.5 self-start rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {open ? 'Gizle' : 'Göster'}
                  </button>
                </div>

                {open && (
                  <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-xs leading-relaxed text-blue-950 dark:border-blue-800/70 dark:bg-blue-950/30 dark:text-blue-100">
                    <span className="font-semibold">
                      Tetikleyici söz: “{item.trigger}” →{' '}
                    </span>
                    {item.hidden}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Cümlede Anlam ve İlişkiler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve kısa açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{SENTENCE_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-[#0F2D59] hover:text-[#193d73] dark:text-amber-400"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {SENTENCE_QUIZ.map((question, qIdx) => {
            const chosen = quizAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === question.correctIndex;

            return (
              <article
                key={question.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {qIdx + 1}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {question.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {question.options.map((option, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === question.correctIndex;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass =
                          'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass =
                          'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [question.id]: optIdx,
                          }))
                        }
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{option}</span>
                        </span>

                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <span
                      className={`font-semibold ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {isCorrect
                        ? 'Doğru yanıt. '
                        : `Yanlış yanıt (Doğru: ${OPTION_LETTERS[question.correctIndex]}). `}
                    </span>
                    {question.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'word-meaning' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Sözcükte Anlam
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'paragraph' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Paragraf Yorumlama
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
