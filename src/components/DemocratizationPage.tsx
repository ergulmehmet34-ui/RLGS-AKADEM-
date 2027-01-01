import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  GitCompare,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DemocratizationPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'karsilastirma' | 'eslestirme' | 'test';

const SUMMARY_CARDS = [
  {
    title: '1. Çok Partili Hayat ve CHF',
    items: [
      {
        label: 'Çok Partili Hayatın Amacı',
        desc: 'Farklı görüşlerin Mecliste temsil edilmesi, hükümetin denetlenmesi, millî egemenliğin ve demokrasinin güçlenmesi.',
      },
      {
        label: 'Cumhuriyet Halk Fırkası (9 Eylül 1923)',
        desc: 'Mustafa Kemal’in kurduğu Türkiye Cumhuriyeti’nin ilk siyasi partisidir. Önce “Halk Fırkası” adıyla kuruldu, 1924’te “Cumhuriyet Halk Fırkası” adını aldı.',
      },
      {
        label: 'Ekonomi Anlayışı',
        desc: 'Yatırımların devlet öncülüğünde yürütülmesini savunan “Devletçilik” ilkesini benimsedi.',
      },
    ],
    note: 'Atatürk, çok partili demokrasiyi yalnızca bir yönetim şekli değil, hükümeti denetleyen bir güvence olarak görmüştür.',
  },
  {
    title: '2. Terakkiperver Cumhuriyet Fırkası (1924)',
    items: [
      {
        label: 'İlk Muhalefet Partisi (17 Kasım 1924)',
        desc: 'Kâzım Karabekir, Ali Fuat (Cebesoy), Rauf (Orbay), Refet (Bele) ve Adnan (Adıvar) tarafından kuruldu. Ekonomide liberalizmi (serbest piyasa) savundu.',
      },
      {
        label: 'Programındaki Kritik Madde',
        desc: '“Parti, dinî inanç ve düşüncelere saygılıdır.” maddesi zamanla rejim karşıtlarının partiye sızmasına zemin hazırladı.',
      },
      {
        label: 'Şeyh Said İsyanı ve Kapatılış (1925)',
        desc: '13 Şubat 1925’te çıkan Şeyh Said İsyanı üzerine 4 Mart 1925’te Takrir-i Sükûn Kanunu çıkarıldı; parti 3 Haziran 1925’te kapatıldı.',
      },
    ],
    note: 'Şeyh Said İsyanı, dış politikada Musul sorununun Türkiye aleyhine sonuçlanmasında da etkili olmuştur.',
  },
  {
    title: '3. İzmir Suikastı ve Serbest Cumhuriyet Fırkası',
    items: [
      {
        label: 'Mustafa Kemal’e Suikast Girişimi (1926)',
        desc: 'İzmir’de düzenlenmek istenen suikast önceden ortaya çıkarıldı. Mustafa Kemal: “Benim naçiz vücudum elbet bir gün toprak olacaktır; fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.”',
      },
      {
        label: 'Serbest Cumhuriyet Fırkası (12 Ağustos 1930)',
        desc: '1929 Dünya Ekonomik Krizi sonrası hükümetin denetlenmesi için Mustafa Kemal’in isteğiyle Fethi (Okyar) tarafından kuruldu.',
      },
      {
        label: 'Program ve Kendi Kendini Fesih',
        desc: 'Liberal ekonomiyi ve kadınlara belediye seçim hakkını savundu. Rejim karşıtlarının partide toplanması üzerine 17 Kasım 1930’da Fethi Bey partiyi feshetti.',
      },
    ],
    note: 'TCF dış etkiyle kapatılırken, SCF kurucusu Fethi Okyar’ın kendi kararıyla feshedilmiştir.',
  },
  {
    title: '4. Menemen Olayı ve Demokratik Adımlar',
    items: [
      {
        label: 'Menemen (Kubilay) Olayı (23 Aralık 1930)',
        desc: 'İzmir’in Menemen ilçesinde çıkan gerici isyanda Asteğmen Mustafa Fehmi Kubilay ve iki bekçi şehit edildi.',
      },
      {
        label: 'Çok Partili Hayata Ara Verilmesi',
        desc: 'Toplumsal ortamın henüz hazır olmadığı anlaşıldı. Türkiye’de kalıcı çok partili hayata ancak 1945–1946 döneminde geçilebildi.',
      },
      {
        label: 'Kadınlara Siyasi Haklar (BMV)',
        desc: '1930’da Belediye, 1933’te Muhtarlık ve 5 Aralık 1934’te Milletvekili seçme–seçilme hakları tanındı.',
      },
    ],
    note: 'Menemen Olayı, Şeyh Said İsyanı gibi laik ve cumhuriyetçi rejime yönelik bir tehdit niteliğindedir.',
  },
];

const PARTY_ROWS = [
  {
    feature: 'Kuruluş Tarihi',
    chf: '9 Eylül 1923',
    tcf: '17 Kasım 1924',
    scf: '12 Ağustos 1930',
  },
  {
    feature: 'Kurucusu / Öncüsü',
    chf: 'Mustafa Kemal Atatürk',
    tcf: 'Kâzım Karabekir ve arkadaşları',
    scf: 'Fethi (Okyar)',
  },
  {
    feature: 'Konumu',
    chf: 'İlk siyasi parti (İktidar)',
    tcf: 'İlk muhalefet partisi',
    scf: 'İkinci muhalefet partisi',
  },
  {
    feature: 'Ekonomi Modeli',
    chf: 'Devletçilik',
    tcf: 'Liberalizm (Serbest Piyasa)',
    scf: 'Liberalizm (Serbest Piyasa)',
  },
  {
    feature: 'Sona Erme Şekli',
    chf: 'Günümüze kadar devam etti (CHP)',
    tcf: '3 Haziran 1925’te kapatıldı',
    scf: '17 Kasım 1930’da kendini feshetti',
  },
];

const TIMELINE = [
  {
    year: '1923',
    title: 'Halk Fırkası Kuruldu',
    desc: 'Türkiye Cumhuriyeti’nin ilk siyasi partisi (9 Eylül 1923).',
  },
  {
    year: '1924',
    title: 'Terakkiperver Cumhuriyet Fırkası',
    desc: 'İlk muhalefet partisi kuruldu (17 Kasım 1924).',
  },
  {
    year: '1925',
    title: 'Şeyh Said İsyanı ve Takrir-i Sükûn',
    desc: 'İsyan bastırıldı; TCF kapatıldı (3 Haziran 1925).',
  },
  {
    year: '1926',
    title: 'İzmir Suikast Girişimi',
    desc: 'Mustafa Kemal’e yönelik suikast girişimi önlendi.',
  },
  {
    year: '1930',
    title: 'SCF ve Menemen Olayı',
    desc: 'Serbest Cumhuriyet Fırkası kuruldu–feshedildi; Kubilay şehit oldu. Kadınlara belediye hakkı tanındı.',
  },
  {
    year: '1933–34',
    title: 'Muhtarlık ve Milletvekili Hakkı',
    desc: 'Türk kadınları 1933’te muhtarlık, 1934’te milletvekili seçme–seçilme hakkını aldı.',
  },
];

interface MatchCase {
  id: number;
  clue: string;
  options: string[];
  correct: string;
  note: string;
}

const MATCH_CASES: MatchCase[] = [
  {
    id: 1,
    clue: '“Benim naçiz vücudum elbet bir gün toprak olacaktır; fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.”',
    options: ['İzmir Suikast Girişimi', 'Menemen Olayı', 'Şeyh Said İsyanı'],
    correct: 'İzmir Suikast Girişimi',
    note: 'Bu söz 1926’daki İzmir Suikast Girişimi’nin ardından Cumhuriyetin kişilere değil millete dayandığını vurgulamak için söylenmiştir.',
  },
  {
    id: 2,
    clue: 'Şeyh Said İsyanı sonrasında huzur ve güvenliği sağlamak için çıkarılan yasa.',
    options: ['Takrir-i Sükûn Kanunu', 'Tevhid-i Tedrisat Kanunu', 'Kabine Sistemi'],
    correct: 'Takrir-i Sükûn Kanunu',
    note: '4 Mart 1925’te çıkarılan Takrir-i Sükûn Kanunu ile isyan bastırılmış ve kamu düzeni sağlanmıştır.',
  },
  {
    id: 3,
    clue: '1929 Dünya Ekonomik Krizi sonrası hükümeti denetlemek amacıyla kurulan ikinci muhalefet partisi.',
    options: [
      'Serbest Cumhuriyet Fırkası',
      'Terakkiperver Cumhuriyet Fırkası',
      'Cumhuriyet Halk Fırkası',
    ],
    correct: 'Serbest Cumhuriyet Fırkası',
    note: 'Mustafa Kemal’in isteğiyle Fethi Okyar tarafından 12 Ağustos 1930’da kuruldu.',
  },
  {
    id: 4,
    clue: 'Programında “dinî inançlara saygılıdır” maddesi bulunan ilk muhalefet partisi.',
    options: [
      'Terakkiperver Cumhuriyet Fırkası',
      'Serbest Cumhuriyet Fırkası',
      'Demokrat Parti',
    ],
    correct: 'Terakkiperver Cumhuriyet Fırkası',
    note: '17 Kasım 1924’te Kâzım Karabekir ve arkadaşları tarafından kuruldu.',
  },
  {
    id: 5,
    clue: 'Ekonomide yatırımların devlet öncülüğünde yapılmasını savunan parti.',
    options: [
      'Cumhuriyet Halk Fırkası',
      'Serbest Cumhuriyet Fırkası',
      'Terakkiperver Cumhuriyet Fırkası',
    ],
    correct: 'Cumhuriyet Halk Fırkası',
    note: 'CHF devletçiliği; TCF ve SCF ise liberalizmi benimsemiştir.',
  },
  {
    id: 6,
    clue: 'Asteğmen Mustafa Fehmi Kubilay’ın şehit edildiği gerici ayaklanma.',
    options: ['Menemen Olayı', 'Şeyh Said İsyanı', '31 Mart Olayı'],
    correct: 'Menemen Olayı',
    note: '23 Aralık 1930’da İzmir’in Menemen ilçesinde meydana gelmiştir.',
  },
  {
    id: 7,
    clue: 'Türk kadınlarının siyasi haklarını elde etme sırası (BMV).',
    options: [
      'Belediye → Muhtarlık → Milletvekili',
      'Muhtarlık → Belediye → Milletvekili',
      'Milletvekili → Belediye → Muhtarlık',
    ],
    correct: 'Belediye → Muhtarlık → Milletvekili',
    note: '1930 Belediye, 1933 Muhtarlık, 1934 Milletvekili seçimleri.',
  },
  {
    id: 8,
    clue: 'Dış politikada Musul sorununun Türkiye aleyhine çözülmesinde etkili olan iç isyan.',
    options: ['Şeyh Said İsyanı', 'Menemen Olayı', 'İzmir Suikast Girişimi'],
    correct: 'Şeyh Said İsyanı',
    note: 'İsyan nedeniyle Türkiye askerî gücünü iç güvenliğe yönlendirmek zorunda kaldı; Musul 1926 Ankara Antlaşması’yla kaybedildi.',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    stem: 'Atatürk döneminde çok partili hayata geçilmek istenmesinin temel amacı aşağıdakilerden hangisidir?',
    options: [
      'Saltanat yönetimine yeniden dönmek',
      'Hükümeti denetlemek ve farklı görüşlerin Mecliste temsilini sağlamak',
      'Ülkedeki tüm yabancı okulları kapatmak',
      'Sadece liberal ekonomiyi zorunlu kılmak',
    ],
    correctIndex: 1,
    explanation: 'Çok partili hayat; millî iradeyi güçlendirmek, denetimi sağlamak ve demokrasiyi yerleştirmek için amaçlanmıştır.',
  },
  {
    id: 2,
    stem: 'Terakkiperver Cumhuriyet Fırkası ile Serbest Cumhuriyet Fırkası’nın ortak özelliği aşağıdakilerden hangisidir?',
    options: [
      'Ekonomide devletçiliği savunmaları',
      'Aynı kurucu tarafından açılmaları',
      'Ekonomide liberalizmi benimsemeleri',
      'Aynı yıl içinde kurulmuş olmaları',
    ],
    correctIndex: 2,
    explanation: 'Her iki muhalefet partisi de CHF’nin devletçiliğine karşı liberal ekonomi anlayışını savunmuştur.',
  },
  {
    id: 3,
    stem: 'Serbest Cumhuriyet Fırkası’nın kurulmasından sonra partide rejim karşıtlarının toplanması üzerine Fethi Okyar nasıl bir karar almıştır?',
    options: [
      'Partiyi kendi kararıyla feshetmiştir.',
      'İsyan başlatarak Meclisi dağıtmıştır.',
      'Partiyi CHF ile birleştirmiştir.',
      'Yabancı devletlerden yardım istemiştir.',
    ],
    correctIndex: 0,
    explanation: 'Fethi Okyar, rejimin zarar görmemesi için 17 Kasım 1930’da partiyi kendi kararıyla kapatmıştır.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki gelişmelerden hangisi Takrir-i Sükûn Kanunu’nun çıkarılmasına doğrudan neden olmuştur?',
    options: [
      'Menemen Olayı',
      'İzmir Suikast Girişimi',
      'Şeyh Said İsyanı',
      'Kabine sistemine geçiş',
    ],
    correctIndex: 2,
    explanation: '13 Şubat 1925’te çıkan Şeyh Said İsyanı’nı bastırmak amacıyla 4 Mart 1925’te Takrir-i Sükûn Kanunu çıkarılmıştır.',
  },
  {
    id: 5,
    stem: 'Mustafa Kemal’in İzmir Suikast Girişimi sonrası söylediği “Benim naçiz vücudum elbet bir gün toprak olacaktır; fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.” sözü en çok hangi mesajı verir?',
    options: [
      'Ekonomik bağımsızlığın önemini',
      'Cumhuriyetin kişilere değil millete dayanan kalıcı bir rejim olduğunu',
      'Askerî ittifakların gerekliliğini',
      'Eğitimde birliğin sağlanacağını',
    ],
    correctIndex: 1,
    explanation: 'Söz, kendisine yönelik bir saldırının Cumhuriyet rejimini ortadan kaldıramayacağını vurgular.',
  },
  {
    id: 6,
    stem: '1930’da yaşanan Menemen Olayı’nın Cumhuriyet tarihi açısından en önemli sonucu nedir?',
    options: [
      'Çok partili hayata hemen geçilmesi',
      'Rejim karşıtı hareketlerin sürdüğünün ve çok partili geçiş için henüz erken olduğunun görülmesi',
      'Kadınların siyasi haklarının kaldırılması',
      'Anayasanın tamamen yürürlükten kalkması',
    ],
    correctIndex: 1,
    explanation: 'Menemen Olayı, toplumsal zeminin henüz olgunlaşmadığını göstermiş ve çok partili geçiş 1945–1946’ya ertelenmiştir.',
  },
  {
    id: 7,
    stem: 'Türk kadınlarının siyasi haklarını elde ettiği yıllar hangi seçenekte doğru sıralanmıştır?',
    options: [
      '1930 Belediye – 1933 Muhtarlık – 1934 Milletvekili',
      '1926 Belediye – 1930 Muhtarlık – 1934 Milletvekili',
      '1930 Muhtarlık – 1933 Belediye – 1935 Milletvekili',
      '1923 Belediye – 1930 Milletvekili – 1934 Muhtarlık',
    ],
    correctIndex: 0,
    explanation: 'BMV kodlamasıyla: 1930 Belediye, 1933 Muhtarlık, 1934 Milletvekili seçme ve seçilme hakları.',
  },
  {
    id: 8,
    stem: 'Aşağıdakilerden hangisi Cumhuriyet dönemindeki iki çok partili denemenin de başarısız olmasının ortak nedenidir?',
    options: [
      'Ekonomik büyümenin çok hızlı olması',
      'Rejim karşıtı çevrelerin yeni partileri kendi amaçları için kullanmak istemesi',
      'Kadınların seçme hakkına karşı çıkılması',
      'Dış ticaretin tamamen yasaklanması',
    ],
    correctIndex: 1,
    explanation: 'Cumhuriyet karşıtları hem TCF hem de SCF’ye sızarak laik ve cumhuriyetçi düzene karşı faaliyet yürütmeye çalışmıştır.',
  },
];

export default function DemocratizationPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DemocratizationPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('ink-5');

  const matchScore = useMemo(
    () =>
      MATCH_CASES.reduce(
        (sum, c) => sum + (matchAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [matchAnswers]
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
          onNavigate({
            name: 'subject-detail',
            slug: 'inkilap-tarihi',
            unitId: 'ink-5',
          })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#C2410C] dark:text-slate-400 dark:hover:text-orange-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İnkılap Tarihi · 5. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#C2410C] dark:text-orange-400">
            T.C. İnkılap Tarihi · 5. Ünite
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Demokratikleşme Çabaları
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Çok partili hayata geçiş denemelerini (CHF, TCF, SCF), rejim
            karşıtı olayları (Şeyh Said, İzmir Suikastı, Menemen) ve kadınların
            siyasi haklarını karşılaştırmalı tablolar ve testle öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('ink-5')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              5. Ünite Tamamlandı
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
            { id: 'rehber', label: 'Konu Özeti (4)', icon: BookOpen },
            {
              id: 'karsilastirma',
              label: 'Partiler ve Kronoloji',
              icon: GitCompare,
            },
            { id: 'eslestirme', label: 'Eşleştirme (8)', icon: Compass },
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
                  ? 'border-[#C2410C] bg-[#C2410C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-orange-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Özeti */}
      {activeTab === 'rehber' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SUMMARY_CARDS.map((card) => (
            <section
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className="h-1 w-10 rounded-full bg-[#C2410C]"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {card.title}
              </h2>
              <div className="mt-3 space-y-2.5">
                {card.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-lg bg-amber-50/70 px-3 py-2 text-[11.5px] leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                <strong>LGS Notu:</strong> {card.note}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: Partiler ve Kronoloji */}
      {activeTab === 'karsilastirma' && (
        <div className="mt-6 space-y-6">
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Parti Karşılaştırma Tablosu (CHF · TCF · SCF)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#F9F8F6] text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Özellik
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold text-[#C2410C] dark:border-slate-700 dark:text-orange-400">
                      CHF (1923)
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      TCF (1924)
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      SCF (1930)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PARTY_ROWS.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-slate-100 last:border-b-0 dark:border-slate-800"
                    >
                      <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-slate-100">
                        {row.feature}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {row.chf}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {row.tcf}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {row.scf}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Kronoloji (1923–1934)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TIMELINE.map((ev) => (
                <div
                  key={ev.year}
                  className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-4 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <p className="font-mono text-sm font-extrabold text-[#C2410C] dark:text-orange-400">
                    {ev.year}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ev.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {ev.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Eşleştirme */}
      {activeTab === 'eslestirme' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#C2410C] dark:text-orange-400">
                {Object.keys(matchAnswers).length}/{MATCH_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {matchScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setMatchAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MATCH_CASES.map((c) => {
              const userAns = matchAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.correct;
              return (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                      Kart {c.id}
                    </p>
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
                      {c.clue}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {c.options.map((opt) => {
                        const chosen = userAns === opt;
                        const showGood = answered && opt === c.correct;
                        const showBad = answered && chosen && !isRight;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setMatchAnswers((prev) => ({
                                ...prev,
                                [c.id]: opt,
                              }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              showGood
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : showBad
                                  ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-orange-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {showGood && (
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {showBad && (
                              <XCircle
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        {c.note}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Çözülen:{' '}
              <span className="font-mono tabular-nums text-[#C2410C] dark:text-orange-400">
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
                  <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                    Soru {q.id}
                  </p>
                  <h3 className="mt-2 text-sm font-bold leading-relaxed text-slate-900 dark:text-slate-100">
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
                                  ? 'border-[#C2410C] bg-orange-50 dark:border-orange-500 dark:bg-orange-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-orange-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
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
