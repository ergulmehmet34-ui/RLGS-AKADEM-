import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  ChevronDown,
  Clock,
  Coffee,
  Compass,
  HeartHandshake,
  ListChecks,
  MessageSquareHeart,
  Moon,
  Printer,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface HolidayParentGuidePageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'rehber' | 'iletisim' | 'kontrol';

interface ChecklistItem {
  id: string;
  group: 'baslangic' | 'boyunca' | 'donus';
  text: string;
}

interface StoredState {
  checkedItems: string[];
  familyNotes: string;
}

const STORAGE_KEY = 'rlgs_holiday_parent_v1';

const DEFAULT_STATE: StoredState = {
  checkedItems: [],
  familyNotes: '',
};

const PHASES = [
  {
    days: '1 – 3. Gün',
    title: 'Dinlenme ve Yumuşak Geçiş',
    accent: 'text-teal-700 dark:text-teal-400',
    border: 'border-teal-200 dark:border-teal-900/70',
    summary:
      'İlk günler, yoğun bir dönemin ardından çocuğunuzun hem zihinsel hem duygusal olarak nefes alması içindir.',
    points: [
      'Karneye veya son deneme sonucuna göre suçlayıcı konuşmalardan kaçının; çabayı ve gelişim fırsatını öne çıkarın.',
      'İlk 1–2 gün ağır ders beklentisi koymayın, ortak bir tatil sohbetiyle gerçekçi bir plan belirleyin.',
      'Ailece keyifli bir aktivite (yürüyüş, yemek, oyun akşamı) yaparak tatilin gerçekten başladığını hissettirin.',
    ],
  },
  {
    days: '4 – 11. Gün',
    title: 'Dengeli Ritim ve Destek',
    accent: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-900/70',
    summary:
      'Evde sakin bir düzen kurulduğunda, çocuk günde 2.5–3 saatlik odaklı çalışmayla hem eksiklerini kapatır hem dinlenir.',
    points: [
      'Sürekli "Çalışıyor musun?" diye kontrol etmek yerine gün başında veya akşam kısa ve sıcak bir durum sohbeti yapın.',
      'Dinlenme günlerini ve mola saatlerini gerçekten özgür bırakın; çalışırken sessiz ve sakin bir ortam sağlamaya özen gösterin.',
      'Çözemediği sorular olduğunda baskı kurmadan öğretmeninden, konu özetinden veya video çözümden destek almasını teşvik edin.',
    ],
  },
  {
    days: '12 – 15. Gün',
    title: 'Okula Dönüş ve Güven Tazeleme',
    accent: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-900/70',
    summary:
      'Son günler yeni konuları yığmak yerine yapılan emeği fark etmek ve uyku düzenini okula yaklaştırmak için idealdir.',
    points: [
      'Eğer genel deneme provası yapılırsa yalnızca sonucu değil, süre yönetimini ve fark edilen eksikleri birlikte değerlendirin.',
      'Son 3 günde uyku ve ekran saatlerini kademeli olarak okul düzenine yaklaştırın.',
      'Tatil boyunca tamamladığı her küçük adımı takdir edin; ikinci döneme "yapabilirim" duygusuyla dönmesini destekleyin.',
    ],
  },
];

const COMMUNICATION_ROWS = [
  {
    avoid: '“Bütün tatil yattın, böyle gidersen sınavı kazanamazsın.”',
    instead: '“Dinlenmeye ihtiyacın olduğunu görüyorum. İstersen bugün 2 saatlik hafif bir planla yeniden başlayalım mı?”',
  },
  {
    avoid: '“Komşunun çocuğu günde 400 soru çözüyormuş.”',
    instead: '“Başkalarının temposu bizi ilgilendirmez; senin için geçen haftadan bir adım ileri gitmek yeterli.”',
  },
  {
    avoid: '“Bu denemeden neden bu kadar düşük aldın?”',
    instead: '“Bu deneme hangi konularda destek lazım olduğunu gösterdi. En rahat düzeltebileceğimiz hangisi?”',
  },
  {
    avoid: '“Telefonu elinden bırakmazsan el koyarım.”',
    instead: '“Çalışma bloğunda telefonu birlikte başka odaya bırakıp mola saatinde rahatça kullanmaya ne dersin?”',
  },
  {
    avoid: '“Dersin başına otur, kalktığını görmeyeyim!”',
    instead: '“40 dakikalık iki blok senin için nasıl olur? Mola verince birlikte bir kahve/çay içelim.”',
  },
  {
    avoid: '“Zaten senin için her şeyi yapıyoruz, karşılığı bu mu?”',
    instead: '“Sana destek olmak için buradayım. Bu hafta seni en çok zorlayan ne oldu, birlikte konuşalım.”',
  },
  {
    avoid: '“O kadar çalışıp hâlâ nasıl yanlış yapıyorsun?”',
    instead: '“Yanlışlar öğrenmenin doğal parçası. Bu soruda tam olarak nerede takıldığını birlikte bulabiliriz.”',
  },
  {
    avoid: '“Tatil bitti, yarından itibaren okul var, hiç hazır değilsin.”',
    instead: '“Tatilde güzel emek verdin ve dinlendin. İkinci döneme birlikte sakin bir başlangıç yapacağız.”',
  },
];

const MISTAKES_TO_AVOID = [
  {
    title: 'Tatil Boyunca Sıfır Mola Beklemek',
    desc: 'Çocuklar da yetişkinler gibi yorulur. Dinlenmeyen bir zihnin yeni konuları kavraması ve sınav kaygısını yönetmesi zorlaşır.',
  },
  {
    title: 'Öğretmen veya Denetçi Rolüne Bürünmek',
    desc: 'Her saat başında soru sayısı saymak evde gerilim yaratır. Sizin en güçlü rolünüz güvenli ve destekleyici bir aile ortamı sunmaktır.',
  },
  {
    title: 'Sürekli Kıyaslama Yapmak',
    desc: 'Kardeş, arkadaş veya sınıf içi sıralamalarla kıyaslamak özgüveni düşürür ve çalışmaya karşı direnç oluşturur.',
  },
  {
    title: 'Ekran Kısıtlamasını Ceza Olarak Kullanmak',
    desc: 'Yasak yerine önceden birlikte konuşulmuş anlaşmalar ("çalışma bloğu sonrası serbest ekran") çok daha kalıcı sonuç verir.',
  },
  {
    title: 'Sınav Kaygısını Eve Taşımak',
    desc: 'Sürekli sınavın önemini tekrarlamak çocuğu motive etmekten çok kaygılandırır. Sürece ve küçük gelişimlere odaklanın.',
  },
];

const FAQS = [
  {
    q: 'Çocuğum ilk 3–4 gün hiç ders çalışmak istemiyor, normal mi?',
    a: 'Evet, son derece normaldir. İlk birkaç gün dinlenme ve uyum süreci olarak kabul edilebilir. Birlikte "hangi gün, kaç saatlik hafif bir başlangıç yapalım?" diye konuşarak baskısız şekilde ritme dönebilirsiniz.',
  },
  {
    q: '15 tatilde günde kaç saat çalışması yeterli?',
    a: '8. sınıf öğrencisi için günde ortalama 2.5–3.5 saatlik odaklı ve verimli çalışma (40+10 blokları halinde), haftada 1–2 tam dinlenme günüyle birlikte ideal dengedir. Saat sayısından çok dikkatin dağılmadan çalışılması önemlidir.',
  },
  {
    q: 'Evde herkesin ekran kullanımı çocuğumu etkiliyor mu?',
    a: 'Çok etkiliyor. Çocuktan telefonunu bırakmasını isterken aile bireylerinin de ortak bir "ekransız saat" (örneğin yemek veya kitap okuma saati) oluşturması motivasyonu belirgin biçimde artırır.',
  },
  {
    q: 'Sadece genel deneme çözmek doğru mu?',
    a: 'Hayır. Önce 1. dönemin eksik konularını kısa tekrar ve testlerle kapatmak, ardından 2. haftada 1 adet genel deneme provası yapıp ayrıntılı yanlış analizi çıkarmak çok daha verimlidir.',
  },
];

const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'p-start-1', group: 'baslangic', text: 'İlk gün karne/deneme üzerinden suçlayıcı konuşmak yerine çabasını takdir ettim.' },
  { id: 'p-start-2', group: 'baslangic', text: 'Çocuğumla birlikte tatilin dinlenme, çalışma ve ekran düzeni üzerine konuştuk.' },
  { id: 'p-start-3', group: 'baslangic', text: 'Öğrenci 15 Tatil Programı’nı inceleyip birlikte uyumlu hale getirdik.' },
  { id: 'p-mid-1', group: 'boyunca', text: 'Çalışma saatlerinde sessiz ve dikkat dağıtmayan bir ev ortamı sağlamaya özen gösterdim.' },
  { id: 'p-mid-2', group: 'boyunca', text: 'Başka öğrencilerle veya kardeşleriyle kıyaslama yapmaktan kaçındım.' },
  { id: 'p-mid-3', group: 'boyunca', text: 'Haftada en az 1–2 kez ders dışı, keyifli aile zamanı (sohbet, yürüyüş, oyun) ayırdık.' },
  { id: 'p-mid-4', group: 'boyunca', text: 'Dinlenme günlerinde "ders çalışmalısın" hatırlatması yapmadım.' },
  { id: 'p-end-1', group: 'donus', text: 'Okula dönüşe 2–3 gün kala uyku saatlerini kademeli olarak öne çektik.' },
  { id: 'p-end-2', group: 'donus', text: 'Tatil boyunca gösterdiği çabayı ve tamamladığı hedefleri birlikte kutladık.' },
  { id: 'p-end-3', group: 'donus', text: 'İkinci döneme güvenle ve kaygısız başlaması için destek mesajımı paylaştım.' },
];

const CHECKLIST_GROUPS: { key: ChecklistItem['group']; label: string; desc: string }[] = [
  { key: 'baslangic', label: 'Tatil Başlangıcında', desc: 'Güven veren ilk adımlar' },
  { key: 'boyunca', label: 'Tatil Boyunca', desc: 'Sürdürülebilir ve sakin destek' },
  { key: 'donus', label: 'Okula Dönüşte', desc: 'İkinci döneme huzurlu geçiş' },
];

function loadState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      checkedItems: Array.isArray(parsed.checkedItems) ? parsed.checkedItems : [],
      familyNotes: typeof parsed.familyNotes === 'string' ? parsed.familyNotes : '',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function HolidayParentGuidePage({ onNavigate }: HolidayParentGuidePageProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('rehber');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [state, setState] = useState<StoredState>(() => loadState());
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage erişilemezse sessiz geç
    }
  }, [state]);

  useEffect(() => {
    let wasDark = false;
    const handleBeforePrint = () => {
      const root = document.documentElement;
      wasDark = root.classList.contains('dark');
      if (wasDark) root.classList.remove('dark');
    };
    const handleAfterPrint = () => {
      if (wasDark) document.documentElement.classList.add('dark');
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  const checklistPct = Math.round((state.checkedItems.length / CHECKLIST_ITEMS.length) * 100);

  const toggleItem = (id: string) => {
    setState((prev) => {
      const exists = prev.checkedItems.includes(id);
      return {
        ...prev,
        checkedItems: exists
          ? prev.checkedItems.filter((item) => item !== id)
          : [...prev.checkedItems, id],
      };
    });
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setState(DEFAULT_STATE);
    setConfirmReset(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Üst gezinme */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate({ name: 'guidance' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-teal-800 dark:hover:text-amber-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Rehberlik Merkezine Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate({ name: 'holiday-student-guide' })}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F2D59] dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <CalendarDays className="w-4 h-4" />
            Öğrenci Programını Aç
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold bg-teal-800 text-white hover:bg-teal-900 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Yazdır / PDF Kaydet
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-teal-900 via-teal-800 to-[#0F2D59] text-white p-6 sm:p-8 print:bg-none print:bg-white print:text-slate-900 print:border print:border-slate-300">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300 print:text-teal-800">
              <HeartHandshake className="w-4 h-4" />
              Veliler İçin · 15 Tatil Rehberi
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Yarıyıl Tatilinde Çocuğunuza Destek Rehberi
            </h1>
            <p className="text-sm sm:text-base text-teal-50/90 print:text-slate-700 leading-relaxed">
              15 tatil; çocuğunuzla ilişkinizi güçlendirmek, sınav kaygısını azaltmak ve evdeki
              ritmi baskı kurmadan düzenlemek için değerli bir fırsattır. Doğru iletişim ve
              dengeli beklentilerle ikinci döneme çok daha huzurlu başlayabilirsiniz.
            </p>
          </div>

          <div className="bg-white/10 border border-white/15 rounded-xl p-4 sm:p-5 min-w-[235px] print:bg-slate-50 print:border-slate-300">
            <div className="text-xs font-semibold text-teal-100 print:text-slate-600 mb-2">
              Önerilen Günlük Denge
            </div>
            <ul className="space-y-1.5 text-xs text-white/95 print:text-slate-800">
              <li className="flex items-center justify-between gap-4">
                <span>Odaklı Tekrar</span>
                <strong className="text-amber-300 print:text-teal-800">2.5 – 3.5 saat</strong>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Uyku Süresi</span>
                <strong className="text-amber-300 print:text-teal-800">8 – 9 saat</strong>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Tam Dinlenme</span>
                <strong className="text-amber-300 print:text-teal-800">Haftada 1–2 gün</strong>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Veli Kontrol Listesi</span>
                <strong className="text-emerald-300 print:text-emerald-700">
                  {state.checkedItems.length} / {CHECKLIST_ITEMS.length}
                </strong>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sekmeler */}
      <div className="print:hidden flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { key: 'rehber' as const, label: '3 Aşama & Aile Rolü', icon: Compass },
          { key: 'iletisim' as const, label: 'İletişim & Ekran/Uyku', icon: MessageSquareHeart },
          { key: 'kontrol' as const, label: 'Veli Kontrol Listesi', icon: ListChecks },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-teal-800 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SEKME 1: 3 Aşama & Aile Rolü */}
      <section className={`${activeTab === 'rehber' ? 'block' : 'hidden print:block'} space-y-6`}>
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            15 Tatilin 3 Aşaması
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tüm tatil boyunca aynı yoğunluğu beklemek yerine çocuğunuzun enerjisine uyum sağlayan
            üç aşamalı bir yaklaşım izleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {PHASES.map((phase) => (
            <article
              key={phase.days}
              className={`break-inside-avoid rounded-2xl border ${phase.border} bg-white dark:bg-slate-900 p-5 space-y-3`}
            >
              <div className={`text-xs font-bold uppercase tracking-wider ${phase.accent}`}>
                {phase.days}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{phase.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {phase.summary}
              </p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                {phase.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0" />
                    <span className="leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Sık Yapılan Hatalar */}
        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            Tatilde Sık Yapılan 5 Hata
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {MISTAKES_TO_AVOID.map((m) => (
              <div
                key={m.title}
                className="break-inside-avoid rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-1.5"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{m.title}</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Öğrenci Programıyla Birlikte İnceleyin */}
        <div className="print:hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Programı Çocuğunuzla Birlikte Gözden Geçirin
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Günlük çalışma bloklarını ve dinlenme günlerini birlikte inceleyip ev düzeninize
              göre esnetebilirsiniz.
            </p>
          </div>
          <button
            onClick={() => onNavigate({ name: 'holiday-student-guide' })}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#0F2D59] text-white hover:bg-[#163c73] transition-colors cursor-pointer"
          >
            <CalendarDays className="w-4 h-4" />
            Öğrenci 15 Tatil Programı
          </button>
        </div>
      </section>

      {/* SEKME 2: İletişim & Ekran/Uyku */}
      <section className={`${activeTab === 'iletisim' ? 'block' : 'hidden print:block'} space-y-6`}>
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Destekleyici İletişim: Bunun Yerine Söyleyin
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Küçük cümle değişiklikleri, evdeki gerilimi azaltıp çocuğunuzun çalışma isteğini
            güçlendirir.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold text-rose-700 dark:text-rose-400 w-1/2 border-b border-slate-200 dark:border-slate-700">
                    Kaçınılması Gereken Cümle
                  </th>
                  <th className="py-3 px-4 font-bold text-emerald-700 dark:text-emerald-400 w-1/2 border-b border-slate-200 dark:border-slate-700">
                    Bunun Yerine Söyleyebilirsiniz
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {COMMUNICATION_ROWS.map((row, idx) => (
                  <tr key={idx} className="break-inside-avoid">
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400 align-top">
                      {row.avoid}
                    </td>
                    <td className="py-3 px-4 text-slate-900 dark:text-slate-100 font-medium bg-emerald-50/40 dark:bg-emerald-950/15 align-top">
                      {row.instead}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Uyku, Ekran, Beslenme, Dinlenme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Moon,
              title: 'Uyku Düzeni',
              desc: 'Gece geç saatlere kadar ekran kullanımı sabah odaklanmasını bozar. Okul dönüşüne 3 gün kala uyku saatini öne çekin.',
            },
            {
              icon: Smartphone,
              title: 'Ekran Anlaşması',
              desc: 'Ani yasaklar yerine günlük toplam süreyi ve "çalışma bloklarında telefon dışarıda" kuralını birlikte belirleyin.',
            },
            {
              icon: Utensils,
              title: 'Beslenme & Su',
              desc: 'Düzenli kahvaltı, bol su ve aşırı şekerli atıştırmalıklardan kaçınmak gün içi enerji dalgalanmalarını azaltır.',
            },
            {
              icon: Coffee,
              title: 'Aile İçi Mola',
              desc: 'Çocuğunuzun yalnızca sınavı hakkında değil, ilgi alanları, arkadaşları ve hayalleri hakkında da sohbet edin.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <Icon className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Sık Sorulan Sorular */}
        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            Velilerden Sık Gelen Sorular
          </h3>
          <div className="space-y-2">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="break-inside-avoid rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${
                      isOpen ? 'block' : 'hidden print:block'
                    }`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEKME 3: Veli Kontrol Listesi */}
      <section className={`${activeTab === 'kontrol' ? 'block' : 'hidden print:block'} space-y-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Veli Destek Kontrol Listesi
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              İşaretlediğiniz maddeler bu cihazda saklanır. Tatil sonunda küçük ama etkili aile
              alışkanlıklarını görebilirsiniz.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-teal-800 dark:text-teal-400">
              %{checklistPct} tamamlandı
            </span>
            <button
              onClick={handleReset}
              className={`print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                confirmReset
                  ? 'bg-rose-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {confirmReset ? 'Emin misiniz? Sıfırla' : 'Sıfırla'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {CHECKLIST_GROUPS.map((group) => {
            const items = CHECKLIST_ITEMS.filter((i) => i.group === group.key);
            return (
              <div
                key={group.key}
                className="break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {group.label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{group.desc}</p>
                </div>
                <div className="space-y-2.5">
                  {items.map((item) => {
                    const checked = state.checkedItems.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'bg-teal-50/70 dark:bg-teal-950/25 border-teal-300 dark:border-teal-800 text-slate-500 dark:text-slate-400 line-through'
                            : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-600/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item.id)}
                          className="mt-0.5 w-4 h-4 accent-teal-700 shrink-0"
                        />
                        <span className="leading-snug">{item.text}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Aile Tatil Notları */}
        <div className="break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Aile Tatil Notlarımız
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Örneğin: "Birlikte yapacağımız hafta sonu etkinliği, kararlaştırdığımız ekran saati,
              öğretmene danışmak istediğimiz konular..."
            </p>
          </div>
          <textarea
            value={state.familyNotes}
            onChange={(e) => setState((prev) => ({ ...prev, familyNotes: e.target.value }))}
            rows={4}
            placeholder="Notlarınızı buraya yazabilirsiniz; bu cihazda otomatik saklanır..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700"
          />
        </div>
      </section>
    </div>
  );
}
