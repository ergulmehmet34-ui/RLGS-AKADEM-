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

interface SupportingIdeasPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type SupportTab = 'taktik' | 'eslestir' | 'tuzaklar' | 'test';

interface EvidenceItem {
  statement: string;
  present: boolean;
  evidence: string;
}

interface EvidencePassage {
  id: number;
  title: string;
  text: string;
  items: EvidenceItem[];
}

const EVIDENCE_PASSAGES: EvidencePassage[] = [
  {
    id: 1,
    title: 'Sesli Kitapların Yükselişi',
    text: 'Sesli kitaplar, özellikle yolculuk yapan ve yoğun çalışan kişiler için büyük kolaylık sağlamaktadır. Bununla birlikte görme engelli bireylerin bilgiye erişimini de kolaylaştırır. Ancak uzmanlar, sesli kitap dinlemenin kâğıt kitap okumanın yerini tamamen alamayacağını, özellikle derin odaklanma gerektiren metinlerde basılı kitapların hâlâ daha etkili olduğunu vurgulamaktadır.',
    items: [
      {
        statement: 'Yoğun çalışan kişiler için pratik bir seçenektir.',
        present: true,
        evidence: '“...yoğun çalışan kişiler için büyük kolaylık sağlamaktadır.”',
      },
      {
        statement: 'Görme engelli bireylerin bilgiye ulaşmasına katkı sunar.',
        present: true,
        evidence: '“...görme engelli bireylerin bilgiye erişimini de kolaylaştırır.”',
      },
      {
        statement: 'Sesli kitaplar basılı kitapların tamamen yerini almıştır.',
        present: false,
        evidence: 'Metin bunun tam tersini (“yerini tamamen alamayacağını”) söylemektedir.',
      },
      {
        statement: 'Sesli kitapların abonelik fiyatları her yıl artmaktadır.',
        present: false,
        evidence: 'Metinde abonelik fiyatlarına hiç değinilmemiştir.',
      },
    ],
  },
  {
    id: 2,
    title: 'Geleneksel Çini Sanatı',
    text: 'Çini sanatı, yüzyıllardır cami, saray ve çeşme gibi mimari yapıların duvarlarını süsleyen köklü bir el sanatıdır. Desenlerde en çok lale, karanfil ve geometrik motifler tercih edilir. Ustalar bu eserleri sabırla elde şekillendirip yüksek ısıdaki fırınlarda pişirerek kalıcı hâle getirir.',
    items: [
      {
        statement: 'Tarihî mimari yapıların süslenmesinde kullanılmıştır.',
        present: true,
        evidence: '“...cami, saray ve çeşme gibi mimari yapıların duvarlarını süsleyen...”',
      },
      {
        statement: 'Bitki ve geometrik motiflerden yararlanılır.',
        present: true,
        evidence: '“...lale, karanfil ve geometrik motifler tercih edilir.”',
      },
      {
        statement: 'Çiniler yalnızca fabrikalarda seri üretimle yapılır.',
        present: false,
        evidence: 'Metin ustaların “elde şekillendirdiğini” belirtmektedir.',
      },
      {
        statement: 'Eserler yüksek ısıdaki fırınlarda pişirilerek kalıcılık kazanır.',
        present: true,
        evidence: '“...yüksek ısıdaki fırınlarda pişirerek kalıcı hâle getirir.”',
      },
    ],
  },
  {
    id: 3,
    title: 'Bisikletli Ulaşım',
    text: 'Şehir içi ulaşımda bisiklet kullanımı hem trafik yoğunluğunu azaltır hem de hava kirliliğinin önlenmesine katkı sağlar. Aynı zamanda düzenli pedal çevirmek kalp ve kas sağlığını güçlendirir. Güvenli bisiklet yollarının yaygınlaştırılması, bu alışkanlığın artmasında belirleyici rol oynar.',
    items: [
      {
        statement: 'Çevre kirliliğini azaltmada olumlu etkisi vardır.',
        present: true,
        evidence: '“...hava kirliliğinin önlenmesine katkı sağlar.”',
      },
      {
        statement: 'İnsanların fiziksel sağlığına yararlıdır.',
        present: true,
        evidence: '“...kalp ve kas sağlığını güçlendirir.”',
      },
      {
        statement: 'Bisiklet yollarının artması kullanım oranını etkiler.',
        present: true,
        evidence: '“Güvenli bisiklet yollarının yaygınlaştırılması... belirleyici rol oynar.”',
      },
      {
        statement: 'Avrupa’da bisiklet kullanımı en yüksek ülkeler listelenmiştir.',
        present: false,
        evidence: 'Metinde Avrupa ülkeleriyle ilgili hiçbir karşılaştırma yoktur.',
      },
    ],
  },
];

interface TrapDetectorItem {
  id: number;
  passage: string;
  wrongClaim: string;
  trapType: 'Aşırı Genelleme' | 'Metinde Yok' | 'Zıt Yargı' | 'Kavram Kaydırması';
  explanation: string;
}

const TRAP_DETECTORS: TrapDetectorItem[] = [
  {
    id: 1,
    passage: 'Bazı öğrenciler sabah erken saatlerde çalışmayı daha verimli bulur.',
    wrongClaim: 'Tüm öğrenciler yalnızca sabah erken saatlerde başarılı olabilir.',
    trapType: 'Aşırı Genelleme',
    explanation: 'Metindeki “bazı” ifadesi “tüm” ve “yalnızca” ile genelleştirilerek çarpıtılmıştır.',
  },
  {
    id: 2,
    passage: 'Geri dönüşüm kutuları sayesinde atıkların ayrıştırılması kolaylaşıyor.',
    wrongClaim: 'Bu proje için belediyenin harcadığı bütçe iki katına çıktı.',
    trapType: 'Metinde Yok',
    explanation: 'Belediye bütçesiyle ilgili hiçbir bilgi metinde yer almamaktadır.',
  },
  {
    id: 3,
    passage: 'Spor yapmak stresi azaltarak zihinsel sağlığı destekler.',
    wrongClaim: 'Düzenli spor yapmak insanlarda yoğun kaygı ve strese neden olur.',
    trapType: 'Zıt Yargı',
    explanation: 'Metin stresi azalttığını söylerken yargı tam tersine çevrilmiştir.',
  },
  {
    id: 4,
    passage: 'Müzeler, öğrencilerin tarih bilincini geliştirmesine katkı sağlar.',
    wrongClaim: 'Tarihî eserler müzelerden alınıp açık hava pazarlarında sergilenmelidir.',
    trapType: 'Metinde Yok',
    explanation: 'Açık hava pazarları metnin konusu ve verdiği bilgiler dışındadır.',
  },
  {
    id: 5,
    passage: 'Kısa molalar vererek çalışmak dikkatin dağılmasını önler.',
    wrongClaim: 'Hiç mola vermeden saatlerce çalışanlar daha dikkatlidir.',
    trapType: 'Zıt Yargı',
    explanation: 'Metnin savunduğu mola önerisiyle çelişen bir yargı kurulmuştur.',
  },
  {
    id: 6,
    passage: 'Yabancı dil öğrenirken dinleme pratikleri konuşmayı hızlandırır.',
    wrongClaim: 'Dinleme pratiği yapan herkes bir ayda ana dili gibi konuşur.',
    trapType: 'Aşırı Genelleme',
    explanation: '“Herkes” ve “bir ayda” gibi kesin sınırlar metinde yoktur.',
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
    stem: '“Dijital saatler ve akıllı uygulamalar öğrencilerin zamanını planlamasına yardımcı olabilir. Ancak bildirimlerin sürekli açık olması dikkat dağınıklığına yol açar. Bu nedenle çalışma sırasında gereksiz bildirimleri kapatmak verimi artırır.”\nBu metinden aşağıdakilerden hangisine ULAŞILAMAZ?',
    options: [
      'Bazı uygulamalar zaman planlamasında faydalı olabilir.',
      'Sürekli gelen bildirimler dikkati dağıtabilir.',
      'Bildirimleri kapatmak çalışma verimini yükseltir.',
      'Akıllı uygulamalar tüm sınavlarda kesin başarı sağlar.',
    ],
    correctIndex: 3,
    explanation:
      'D seçeneği “tüm sınavlarda kesin başarı” şeklinde aşırı genelleme içerdiğinden metinden çıkarılamaz.',
  },
  {
    id: 2,
    stem: '“Kütüphaneler artık sadece kitap ödünç alınan sessiz mekânlar değil; söyleşi, okuma kulübü ve atölyelerin düzenlendiği buluşma alanlarıdır. Gençler bu ortamlarda hem bilgi edinir hem yeni arkadaşlıklar kurar.”\nBu metinde kütüphanelerle ilgili aşağıdakilerden hangisine DEĞİNİLMEMİŞTİR?',
    options: [
      'Çeşitli etkinliklere ev sahipliği yaptığına',
      'Sosyalleşme imkânı sunduğuna',
      'Kitap ödünç alma işlevini sürdürdüğüne',
      'Üyelik ücretlerinin yıllık olarak ödendiğine',
    ],
    correctIndex: 3,
    explanation: 'Üyelik ücretlerine metnin hiçbir bölümünde yer verilmemiştir.',
  },
  {
    id: 3,
    stem: '“Yardımcı düşünceler” ile ilgili aşağıdakilerden hangisi DOĞRUDUR?',
    options: [
      'Metnin ana düşüncesiyle çelişmek zorundadır.',
      'Ana düşünceyi açıklayan, örneklendiren veya destekleyen yan yargılardır.',
      'Her paragrafta yalnızca tek bir yardımcı düşünce bulunabilir.',
      'Sadece şiir türündeki metinlerde yer alır.',
    ],
    correctIndex: 1,
    explanation:
      'Yardımcı düşünceler ana düşünce etrafında onu güçlendiren, detaylandıran yargılardır.',
  },
  {
    id: 4,
    stem: '“Arılar çiçekten çiçeğe konarak bitkilerin tozlaşmasını sağlar. Tozlaşma, pek çok meyve ve sebzenin yetişmesinde kritik rol oynar. Kimyasal ilaçların bilinçsiz kullanımı arı popülasyonunu tehdit etmektedir.”\nBu metinden hangisi ÇIKARILAMAZ?',
    options: [
      'Arılar bitkilerin üremesine katkı sağlar.',
      'Meyve ve sebze üretimi tozlaşmadan etkilenir.',
      'Bilinçsiz ilaçlama arılara zarar verir.',
      'Arıların tamamı yalnızca kış mevsiminde yaşar.',
    ],
    correctIndex: 3,
    explanation: 'D seçeneği hem metinde yoktur hem de yanlış bir genellemedir.',
  },
  {
    id: 5,
    stem: 'Olumsuz soru köklü (“değinilmemiştir / ulaşılamaz”) yardımcı düşünce sorularında hangi yöntem en güvenilirdir?',
    options: [
      'Yalnızca metnin ilk kelimesine bakarak karar vermek',
      'Seçeneklerdeki yargıları tek tek metinle eşleştirip doğrulananları elemek',
      'En uzun seçeneği okumadan işaretlemek',
      'Kendi genel bilgimize göre doğru olanı seçmek',
    ],
    correctIndex: 1,
    explanation: 'Şıkları metin içi kanıtlarla eşleştirip elemek hata payını sıfıra indirir.',
  },
  {
    id: 6,
    stem: '“Düzenli uyku hafızayı güçlendirir ve bağışıklık sistemini destekler. Ayrıca gün içinde daha sakin kararlar almaya yardımcı olur. Geç saatlere kadar ekran başında kalmak ise uyku kalitesini düşürür.”\nBu metinde aşağıdakilerden hangisi SÖYLENEMEZ?',
    options: [
      'Düzenli uyku zihinsel işlevlere olumlu etki eder.',
      'Uyku düzeni savunma sistemini destekler.',
      'Gece ekran kullanımı uykunun kalitesini bozar.',
      'İnsanların günde en fazla üç saat uyuması gerekir.',
    ],
    correctIndex: 3,
    explanation: 'Metinde ideal uyku süresine dair “üç saat” gibi bir bilgi yoktur.',
  },
  {
    id: 7,
    stem: '“Şehir içi yeşil alanların artırılması hava kalitesini yükseltir. Ağaçların gölgesi yaz aylarında sokakların aşırı ısınmasını önler. Parklar aynı zamanda çocukların güvenle oyun oynadığı alanlardır.”\nMetinden hangisine ULAŞILMAZ?',
    options: [
      'Yeşil alanlar havanın temizliğine katkı sağlar.',
      'Ağaçlar yaz sıcaklarının etkisini azaltır.',
      'Parklar çocuklar için oyun alanı sunar.',
      'Yeşil alanlar kışın tamamen kapatılır.',
    ],
    correctIndex: 3,
    explanation: 'Parkların kışın kapatıldığına dair hiçbir ifade metinde geçmemektedir.',
  },
  {
    id: 8,
    stem: 'Aşağıdaki sözcüklerden hangisi seçeneklerde yer aldığında “aşırı genelleme” tuzağı oluşturma riski EN YÜKSEKTİR?',
    options: ['bazı', 'bazen', 'yalnızca / her zaman', 'olabilir'],
    correctIndex: 2,
    explanation: '“Yalnızca, her zaman, bütün, asla, kesinlikle” gibi mutlak ifadeler çoğu zaman metnin sınırlarını aşar.',
  },
  {
    id: 9,
    stem: '“Kâğıt geri dönüşümü sayesinde her yıl binlerce ağacın kesilmesi önlenmektedir. Ayrıca geri dönüşüm sürecinde daha az su ve enerji harcanır.”\nBu metinden aşağıdakilerden hangisi ÇIKARILAMAZ?',
    options: [
      'Kâğıt geri dönüşümü ormanların korunmasına yardım eder.',
      'Geri dönüşüm kaynak tasarrufu sağlar.',
      'Geri dönüşüm sürecinde su kullanımı sıfıra iner.',
      'Geri dönüşüm enerji harcamasını azaltır.',
    ],
    correctIndex: 2,
    explanation: 'Metin “daha az su harcanır” der; su kullanımının “sıfıra indiğini” söylemez.',
  },
  {
    id: 10,
    stem: '“Etkili bir konuşmacı dinleyicilerin tepkilerini gözlemler. Ses tonunu konuya göre değiştirir ve gereksiz tekrarlardan kaçınır.”\nBu metne göre etkili bir konuşmacı için hangisi SÖYLENEMEZ?',
    options: [
      'Dinleyicileri dikkate alır.',
      'Anlatımında tekdüzelikten kaçınır.',
      'Aynı cümleleri sürekli tekrar eder.',
      'Ses tonunu yerinde kullanır.',
    ],
    correctIndex: 2,
    explanation: 'Metin “gereksiz tekrarlardan kaçınır” dediği için C seçeneği metinle doğrudan çelişir.',
  },
];

const TABS: { id: SupportTab; label: string }[] = [
  { id: 'taktik', label: 'Strateji & Tuzaklar' },
  { id: 'eslestir', label: 'Yargı Avcısı (3 Metin)' },
  { id: 'tuzaklar', label: 'Çeldirici Dedektifi (6)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function SupportingIdeasPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SupportingIdeasPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<SupportTab>('taktik');
  const [selectedPassageId, setSelectedPassageId] = useState(EVIDENCE_PASSAGES[0].id);
  const [evidenceAnswers, setEvidenceAnswers] = useState<Record<string, boolean>>({});
  const [trapAnswers, setTrapAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentPassage =
    EVIDENCE_PASSAGES.find((p) => p.id === selectedPassageId) ?? EVIDENCE_PASSAGES[0];

  const trapScore = useMemo(
    () =>
      TRAP_DETECTORS.reduce(
        (acc, t) => acc + (trapAnswers[t.id] === t.trapType ? 1 : 0),
        0
      ),
    [trapAnswers]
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
            onClick={() => onNavigate({ name: 'main-idea-emotion' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Ana Düşünce & Duygu
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'topic-title-keywords' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Konu & Başlık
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
          Yardımcı Düşünceler
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Ana düşünceyi destekleyen yan yargıları metin içinden kanıtlarıyla bul; LGS’nin
          en çok çıkan “değinilmemiştir, çıkarılamaz, ulaşılamaz, söylenemez” soru
          türlerindeki çeldirici tuzaklarını ustalıkla ele.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: '4 Adım Taktik', sub: 'Metin içi kanıt eşleştirme' },
            { title: 'Yargı Avcısı', sub: 'Var / değinilmemiş kontrolü' },
            { title: 'Çeldirici Dedektifi', sub: 'Aşırı genelleme, zıt yargı' },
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
        aria-label="Yardımcı düşünceler bölümleri"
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
                Yardımcı Düşünce Sorularında 4 Adım
              </h2>
              <ol className="mt-4 space-y-3">
                {[
                  {
                    t: '1. Olumsuz soru kökünü yuvarlak içine al',
                    d: '“Değinilmemiştir, çıkarılamaz, ulaşılamaz, söylenemez” ifadelerini kaçırma.',
                  },
                  {
                    t: '2. Seçeneklerde anahtar kelime belirle',
                    d: 'Önce şıkları hızlıca tara; zihninde hangi bilgiyi arayacağını netleştir.',
                  },
                  {
                    t: '3. Metinden birebir kanıt bul ve ele',
                    d: 'Doğrulanan her seçeneğin yanına metindeki karşılık cümlesini eşleştir.',
                  },
                  {
                    t: '4. Kesinlik bildiren kelimelere dikkat et',
                    d: '“Tümü, yalnızca, her zaman, asla, hiç” ifadeleri çoğu zaman yanlış şıkkı ele verir.',
                  },
                ].map((step) => (
                  <li
                    key={step.t}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{step.t}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.d}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-100">
                  En Sık Kurulan 3 Çeldirici Tuzağı
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-rose-800 dark:text-rose-300">1. Aşırı Genelleme</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Metinde “bazı / çoğu” denir, seçenekte “tümü / her zaman / yalnızca”
                    kullanılır.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-rose-800 dark:text-rose-300">2. Zıt Yargı Çarpıtması</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Metnin söylediği olumlu etki seçenekte olumsuz (veya tam tersi)
                    olarak verilir.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-4 dark:border-amber-800/70 dark:bg-slate-900">
                  <p className="text-sm font-bold text-rose-800 dark:text-rose-300">3. Metinde Olmayan Bilgi</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Günlük hayatta doğru görünse bile metinde geçmeyen her yargı{' '}
                    <strong>çıkarılamaz</strong> kabul edilir.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'eslestir' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Etkileşimli Yargı Avcısı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir metin seç ve her yargının metinde geçip geçmediğini işaretleyip kanıtını
              gör.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {EVIDENCE_PASSAGES.map((p) => (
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

              <div className="mt-5 space-y-3">
                {currentPassage.items.map((item, idx) => {
                  const key = `${currentPassage.id}-${idx}`;
                  const picked = evidenceAnswers[key];
                  const answered = picked !== undefined;
                  const isCorrect = picked === item.present;
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {idx + 1}. {item.statement}
                        </p>
                        <div className="flex shrink-0 gap-2">
                          {[
                            { val: true, label: 'Metinde Var' },
                            { val: false, label: 'Değinilmemiş' },
                          ].map((btn) => {
                            let cls =
                              'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300';
                            if (answered) {
                              if (btn.val === item.present) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                              } else if (btn.val === picked) {
                                cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                              } else {
                                cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                              }
                            }
                            return (
                              <button
                                key={btn.label}
                                type="button"
                                disabled={answered}
                                onClick={() =>
                                  setEvidenceAnswers((prev) => ({
                                    ...prev,
                                    [key]: btn.val,
                                  }))
                                }
                                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                              >
                                {btn.label}
                              </button>
                            );
                          })}
                        </div>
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
                            <strong>
                              {isCorrect
                                ? 'Doğru! '
                                : `Yanlış (${
                                    item.present ? 'Metinde Var' : 'Değinilmemiş'
                                  }). `}
                            </strong>
                            {item.evidence}
                          </span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'tuzaklar' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çeldirici Tuzağı Dedektifi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Metinle uyuşmayan yargıda hangi çeldirici tuzağının kullanıldığını bul.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {trapScore} / {TRAP_DETECTORS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setTrapAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {TRAP_DETECTORS.map((item) => {
                const picked = trapAnswers[item.id];
                const isCorrect = picked === item.trapType;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.id}. Örnek</p>
                    <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                      <strong>Metin:</strong> {item.passage}
                    </p>
                    <p className="mt-1.5 rounded-lg border border-rose-200 bg-white p-2.5 text-xs font-semibold text-rose-900 dark:border-rose-800/70 dark:bg-slate-900 dark:text-rose-200">
                      Yanlış Yargı: “{item.wrongClaim}”
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(['Aşırı Genelleme', 'Metinde Yok', 'Zıt Yargı'] as const).map(
                        (opt) => {
                          let cls =
                            'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                          if (picked) {
                            if (opt === item.trapType) {
                              cls =
                                'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                            } else if (opt === picked) {
                              cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                            } else {
                              cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(picked)}
                              onClick={() =>
                                setTrapAnswers((prev) => ({ ...prev, [item.id]: opt }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        }
                      )}
                    </div>
                    {picked && (
                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        <strong>{isCorrect ? 'Doğru! ' : `${item.trapType}. `}</strong>
                        {item.explanation}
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
                  Yardımcı düşünceler ve olumsuz soru köklerinden 10 soru çöz.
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
                    ? 'Harika! Yardımcı düşünce ve çeldirici tuzaklarını ustalıkla çözüyorsun.'
                    : testScore >= 6
                      ? 'Güzel sonuç! Yanlış yaptığın sorulardaki kanıt cümlelerine göz at.'
                      : 'Yargı avcısı ve çeldirici dedektifi sekmelerini tekrar inceleyebilirsin.'}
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
