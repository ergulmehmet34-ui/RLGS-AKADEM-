import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Coffee,
  Compass,
  FileText,
  Flame,
  HeartHandshake,
  ListChecks,
  Moon,
  Printer,
  RotateCcw,
  Sparkles,
  Sun,
  Target,
  Trophy,
  AlertCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface HolidayStudentGuidePageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'program' | 'rutin' | 'kontrol';
type WeekFilter = 'all' | 'week1' | 'week2';

interface DayPlan {
  day: number;
  week: 1 | 2;
  badge: string;
  title: string;
  theme: string;
  duration: string;
  isRest?: boolean;
  isExam?: boolean;
  subjects: string[];
  morning: string;
  afternoon: string;
  evening: string;
  tip: string;
}

interface ChecklistItem {
  id: string;
  group: 'hazirlik' | 'akademik' | 'denge';
  text: string;
}

interface StoredState {
  completedDays: number[];
  checkedItems: string[];
  personalGoal: string;
}

const STORAGE_KEY = 'rlgs_holiday_student_v1';

const DEFAULT_STATE: StoredState = {
  completedDays: [],
  checkedItems: [],
  personalGoal: '',
};

const HOLIDAY_DAYS: DayPlan[] = [
  {
    day: 1,
    week: 1,
    badge: 'Yumuşak Başlangıç',
    title: 'Nefes Al ve Planını Kur',
    theme: '1. Dönemi Kapat, Tatili Planla',
    duration: '1 – 1.5 saat',
    isRest: true,
    subjects: ['Planlama', 'Kitap'],
    morning: 'Alarm kurmadan uyan, güzel bir kahvaltı yap ve ilk yarıyılın yorgunluğunu at.',
    afternoon: 'Çalışma masanı düzenle. 1. dönemden en çok zorlandığın 3 konuyu defterine not et.',
    evening: 'Sevdiğin bir kitaptan 20 sayfa oku ve ertesi gün için kıyafet/masanı hazırla.',
    tip: 'Tatil ceza değil, nefes alıp öne geçme fırsatıdır.',
  },
  {
    day: 2,
    week: 1,
    badge: '1. Dönem Tekrarı',
    title: 'Türkçe & Matematik Temeli',
    theme: 'Paragraf + Sayısal Isınma',
    duration: '3 saat',
    subjects: ['Türkçe', 'Matematik'],
    morning: '20 paragraf sorusu çöz (süre tutmadan, anlayarak). Ardından 15 dk mola ver.',
    afternoon: 'Matematik: Çarpanlar-Katlar ve Üslü İfadeler özet tekrarı + 25 kazanım/yeni nesil soru.',
    evening: 'Yanlış veya boş sorularını Yanlış Defteri’ne ekle. 20 sayfa kitap oku.',
    tip: 'Paragrafta her gün sabit soru sayısı hızını doğal olarak artırır.',
  },
  {
    day: 3,
    week: 1,
    badge: '1. Dönem Tekrarı',
    title: 'Fen Bilimleri & İnkılap',
    theme: 'Kavram Tekrarı ve Görsel Hafıza',
    duration: '3 saat',
    subjects: ['Fen Bilimleri', 'İnkılap Tarihi'],
    morning: 'Fen: Mevsimler ve İklim + DNA ve Genetik Kod kısa tekrar + 25 soru.',
    afternoon: 'İnkılap: Bir Kahraman Doğuyor + Millî Uyanış kronoloji tekrarı + 20 soru.',
    evening: 'Kısa bir yürüyüş veya spor yap. Akşam 15–20 sayfa kitap oku.',
    tip: 'Tarih ve fen konularında kavram kartları çıkarmak kalıcılığı ikiye katlar.',
  },
  {
    day: 4,
    week: 1,
    badge: 'Aktif Dinlenme',
    title: 'Mola & Hafif Tekrar Günü',
    theme: 'Zihnini Yenile',
    duration: '1 saat',
    isRest: true,
    subjects: ['Türkçe', 'İngilizce', 'Kitap'],
    morning: 'Geç uyanabilir, ailenle veya arkadaşlarınla keyifli vakit geçirebilirsin.',
    afternoon: 'Sadece 15 paragraf sorusu ve İngilizce 1–3. ünite kelime tekrarı (15–20 dk).',
    evening: 'Film, hobi veya oyun için kendine suçluluk duymadan zaman ayır.',
    tip: 'Beyin bilgileri dinlenirken pekiştirir; dinlenme günlerini atlama!',
  },
  {
    day: 5,
    week: 1,
    badge: 'Eksik Kapatma',
    title: 'Matematik & Din Kültürü',
    theme: 'Kareköklü İfadeler ve Anlam Bilgisi',
    duration: '3 saat',
    subjects: ['Matematik', 'Din Kültürü'],
    morning: 'Matematik: Kareköklü İfadeler özet + 25 yeni nesil ağırlıklı soru.',
    afternoon: 'Din Kültürü: Kader İnancı ve Zekât-Sadaka ünite tekrarı + 20 soru. 15 paragraf.',
    evening: 'Çözemediğin matematik sorularını tekrar dene; çözümünü adım adım yaz.',
    tip: 'Bir yeni nesil soruyu 10 dakika uğraşıp çözmek, 30 kolay sorudan daha değerlidir.',
  },
  {
    day: 6,
    week: 1,
    badge: 'Eksik Kapatma',
    title: 'Fen & Türkçe Dil Bilgisi',
    theme: 'Basınç ve Cümle Öğeleri',
    duration: '3 saat',
    subjects: ['Fen Bilimleri', 'Türkçe'],
    morning: 'Fen: Basınç (Katı, Sıvı, Gaz) konu özeti + deney/grafik yorumlu 25 soru.',
    afternoon: 'Türkçe: Fiilimsiler & Cümlenin Ögeleri hızlı tekrar + 25 soru + 15 paragraf.',
    evening: 'Hafta boyunca biriktirdiğin yanlış soruların hepsini hızlıca gözden geçir.',
    tip: 'Grafik sorularında önce eksen isimlerini ve birimleri daire içine al.',
  },
  {
    day: 7,
    week: 1,
    badge: '1. Hafta Kontrolü',
    title: '1. Hafta Mini Değerlendirme',
    theme: 'Gelişimini Gör',
    duration: '2.5 – 3 saat',
    isExam: true,
    subjects: ['Karma Tekrar', 'Yanlış Analizi'],
    morning: 'Sözel (Türkçe-İnkılap-Din-İngilizce) kısa karma test: toplam 50 soru, süreli.',
    afternoon: 'Sayısal (Matematik-Fen) kısa karma test: toplam 40 soru, süreli. Ardından analiz.',
    evening: 'İlk haftayı başarıyla bitirdin! Kendine küçük bir ödül ver ve erken uyu.',
    tip: 'Deneme sonunda nete değil, "Neden yanlış yaptım?" sorusunun cevabına odaklan.',
  },
  {
    day: 8,
    week: 2,
    badge: '2. Hafta · Hızlanma',
    title: 'Veri Analizi & Olasılık',
    theme: 'Grafik Okuma Gücü',
    duration: '3 saat',
    subjects: ['Matematik', 'Türkçe'],
    morning: '20 paragraf + 5 sözel mantık sorusu (süre tutarak).',
    afternoon: 'Matematik: Veri Analizi (Daire Grafiği) ve Basit Olasılık tekrarı + 25 soru.',
    evening: 'Daire grafiği dönüşüm oranlarını tek sayfaya özetle. 20 sayfa kitap oku.',
    tip: 'Daire grafiğinde 360° orantısı kurmak çoğu soruyu 30 saniyede çözdürür.',
  },
  {
    day: 9,
    week: 2,
    badge: '2. Hafta · Hızlanma',
    title: 'Madde ve Endüstri & İnkılap',
    theme: 'Yeni Nesil Yorum Becerisi',
    duration: '3 saat',
    subjects: ['Fen Bilimleri', 'İnkılap Tarihi'],
    morning: 'Fen: Periyodik Sistem, Fiziksel-Kimyasal Değişimler, Kimyasal Tepkimeler + 25 soru.',
    afternoon: 'İnkılap: Ya İstiklal Ya Ölüm & Millî Bir Destan harita/yorum soruları + 25 soru.',
    evening: 'Yanlış sorularını defterine kaydet ve akşam açık havada vakit geçir.',
    tip: 'Harita sorularında lejantı okumadan şıklara geçme.',
  },
  {
    day: 10,
    week: 2,
    badge: '2. Hafta · Hızlanma',
    title: 'Cebirsel İfadeler & İngilizce',
    theme: 'Örüntü, Özdeşlik ve Diyaloglar',
    duration: '3 saat',
    subjects: ['Matematik', 'İngilizce'],
    morning: 'Matematik: Cebirsel İfadeler ve Özdeşlikler tekrar + 25 soru.',
    afternoon: 'İngilizce: 1–5. ünite diyalog ve grafik soruları (30 soru) + 15 paragraf.',
    evening: 'İngilizce bilmediğin kelimeleri küçük bir liste yapıp sesli oku.',
    tip: 'İngilizcede soru kökündeki "NOT / EXCEPT / TRUE" kelimelerini mutlaka çiz.',
  },
  {
    day: 11,
    week: 2,
    badge: 'Aktif Dinlenme',
    title: 'Enerji Toplama Günü',
    theme: 'Deneme Öncesi Zihinsel Mola',
    duration: '1 saat',
    isRest: true,
    subjects: ['Kitap', 'Hafif Tekrar'],
    morning: 'Dinlen, sevdiğin bir aktiviteyle ilgilen, telefon/tablet süreni dengeli tut.',
    afternoon: 'Sadece önceki günlerin en kritik 10 yanlış sorusunu tekrar incele.',
    evening: 'Yarınki genel deneme provası için masanı, kalemini ve suyunu hazırla.',
    tip: 'Büyük provalardan bir gün önce ağır ders çalışmak verimi düşürür.',
  },
  {
    day: 12,
    week: 2,
    badge: 'Genel Prova',
    title: '1. Dönem Genel Deneme',
    theme: 'Gerçek Sınav Simülasyonu',
    duration: '3.5 saat',
    isExam: true,
    subjects: ['Tüm Dersler', 'Süre Yönetimi'],
    morning: '09.30’da Sözel Oturum (50 soru / 75 dk). 45 dk ara. 11.30’da Sayısal Oturum (40 soru / 80 dk).',
    afternoon: 'Uzun mola ver, öğle yemeğini ye. Akşamüstüne doğru sadece hata analizini yap.',
    evening: 'Denemeyi bir fotoğraf gibi gör: seni korkutmak için değil, yolunu aydınlatmak için.',
    tip: 'RLGS Akademi Denemeler bölümünden PDF yazdırıp optik formla çözebilirsin.',
  },
  {
    day: 13,
    week: 2,
    badge: 'Eksik Tamamlama',
    title: 'Deneme Analizi & Telafi',
    theme: 'Hatalardan Güce Dönüş',
    duration: '3 saat',
    subjects: ['Yanlış Defteri', 'Zayıf 2 Ders'],
    morning: 'Denemede en çok hata yaptığın 1. derse ait konu özeti + 30 soru.',
    afternoon: 'En çok hata yaptığın 2. derse ait konu özeti + 25 soru + 15 paragraf.',
    evening: 'Yanlış Defteri’ndeki işaretli soruları kapatıp tekrar çözmeyi dene.',
    tip: 'Aynı hatayı iki kez yapmamak, netlerini en hızlı yükselten yöntemdir.',
  },
  {
    day: 14,
    week: 2,
    badge: 'Son Rötuş',
    title: 'Karma Yeni Nesil & Dinlenme',
    theme: '2. Döneme Güçlü Hazırlık',
    duration: '2.5 saat',
    subjects: ['Matematik', 'Türkçe', 'Fen Bilimleri'],
    morning: 'Her dersten seçme 10’ar yeni nesil soru (toplam 30–40 soru, rahat tempoda).',
    afternoon: '2. dönemin ilk konularına 20 dakikalık hızlı göz gezdirme (ön okuma).',
    evening: 'Ailenle güzel bir akşam geçir, uyku düzenini okul saatine yaklaştır.',
    tip: 'Ön okuma yapmak 2. dönemin ilk haftalarında derse hakim olmanı sağlar.',
  },
  {
    day: 15,
    week: 2,
    badge: 'Okula Dönüş',
    title: 'Çantanı ve Zihnini Hazırla',
    theme: 'Yeni Döneme Özgüvenle Başla',
    duration: '1 saat',
    isRest: true,
    subjects: ['Düzen', 'Hedef Belirleme'],
    morning: 'Okul saatine yakın uyan, gün ışığı al ve hafif bir egzersiz yap.',
    afternoon: 'Tatil boyunca yaptığın tüm çalışmaları gözden geçir. 2. dönem için 3 net hedef yaz.',
    evening: 'Çantanı, defterlerini hazırla ve erken uyuyarak dinç bir şekilde okula dön.',
    tip: 'Tatilini planlayıp tamamladın; artık ikinci döneme bir adım önde başlıyorsun!',
  },
];

const DAILY_RHYTHM = [
  {
    time: '09.00 – 10.00',
    title: 'Güne Yumuşak Başlangıç',
    detail: 'İyi bir uyku sonrası kalkış, güzel bir kahvaltı ve kısa esneme. Zihnini telefon ekranıyla değil gün ışığıyla uyandır.',
    tone: 'amber',
    icon: Sun,
  },
  {
    time: '10.00 – 11.40',
    title: '1. Odak Bloğu (Zor Dersler)',
    detail: '40 dk çalışma + 10 dk mola + 40 dk çalışma + 10 dk mola. Paragraf ve sayısal dersler için en verimli saatler.',
    tone: 'navy',
    icon: Target,
  },
  {
    time: '11.40 – 14.00',
    title: 'Uzun Mola & Öğle Yemeği',
    detail: 'Masadan kalk, yemek ye, evde hareket et veya kısa yürüyüş yap. Dinlenmek çalışmanın yarısıdır.',
    tone: 'emerald',
    icon: Coffee,
  },
  {
    time: '14.00 – 15.40',
    title: '2. Odak Bloğu (Tekrar & Soru)',
    detail: '40 dk + 10 dk mola + 40 dk. Günün ikinci dersi, kısa konu özeti ve yeni nesil soru çözümü.',
    tone: 'navy',
    icon: BookOpen,
  },
  {
    time: '15.40 – 21.00',
    title: 'Serbest Zaman, Hobi & Aile',
    detail: 'Spor, arkadaşlar, film, oyun veya dinlenme. Sorumluluğunu tamamladığın için keyfini gönül rahatlığıyla çıkar.',
    tone: 'teal',
    icon: Sparkles,
  },
  {
    time: '21.00 – 23.00',
    title: 'Kitap, Yanlış Kontrol & Uyku',
    detail: 'Günün 15–20 sayfa kitap okuması, ertesi günün kısa planı ve uykudan en az 45 dk önce ekranı bırakma.',
    tone: 'indigo',
    icon: Moon,
  },
];

const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 's-prep-1', group: 'hazirlik', text: '1. dönemden en çok zorlandığım 3 konuyu listeleyeceğim.' },
  { id: 's-prep-2', group: 'hazirlik', text: 'Çalışma masamı sadeleştirip dikkat dağıtan eşyaları kaldıracağım.' },
  { id: 's-prep-3', group: 'hazirlik', text: 'Ailemle dinlenme ve çalışma saatlerim konusunda konuşup anlaşacağım.' },
  { id: 's-acad-1', group: 'akademik', text: 'En az 10 gün boyunca günlük 15–20 paragraf sorusu çözeceğim.' },
  { id: 's-acad-2', group: 'akademik', text: 'Çözemediğim veya yanlış yaptığım soruları Yanlış Defteri’nde biriktireceğim.' },
  { id: 's-acad-3', group: 'akademik', text: 'En az 1 genel deneme provası yapıp süremi kontrol edeceğim.' },
  { id: 's-acad-4', group: 'akademik', text: 'Tatil boyunca en az 1 kitabı bitireceğim.' },
  { id: 's-bal-1', group: 'denge', text: 'Dinlenme günlerimde kendimi suçlu hissetmeden gerçekten dinleneceğim.' },
  { id: 's-bal-2', group: 'denge', text: 'Her gün en az 20–30 dakika hareket veya yürüyüş yapacağım.' },
  { id: 's-bal-3', group: 'denge', text: 'Okula dönüşe 2–3 gün kala uyku saatimi düzene sokacağım.' },
];

const CHECKLIST_GROUPS: { key: ChecklistItem['group']; label: string; desc: string }[] = [
  { key: 'hazirlik', label: 'Plan & Hazırlık', desc: 'Tatile güçlü başlamak için ilk adımlar' },
  { key: 'akademik', label: 'Akademik Hedefler', desc: 'Gerçekçi ve ölçülebilir 15 tatil kazanımları' },
  { key: 'denge', label: 'Dinlenme & Yaşam Dengesi', desc: 'Tükenmeden, keyifle ilerlemek için' },
];

function loadState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
      checkedItems: Array.isArray(parsed.checkedItems) ? parsed.checkedItems : [],
      personalGoal: typeof parsed.personalGoal === 'string' ? parsed.personalGoal : '',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function HolidayStudentGuidePage({ onNavigate }: HolidayStudentGuidePageProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('program');
  const [weekFilter, setWeekFilter] = useState<WeekFilter>('all');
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

  const filteredDays = useMemo(() => {
    if (weekFilter === 'week1') return HOLIDAY_DAYS.filter((d) => d.week === 1);
    if (weekFilter === 'week2') return HOLIDAY_DAYS.filter((d) => d.week === 2);
    return HOLIDAY_DAYS;
  }, [weekFilter]);

  const progressPct = Math.round((state.completedDays.length / HOLIDAY_DAYS.length) * 100);
  const checklistPct = Math.round((state.checkedItems.length / CHECKLIST_ITEMS.length) * 100);

  const toggleDay = (day: number) => {
    setState((prev) => {
      const exists = prev.completedDays.includes(day);
      return {
        ...prev,
        completedDays: exists
          ? prev.completedDays.filter((d) => d !== day)
          : [...prev.completedDays, day].sort((a, b) => a - b),
      };
    });
  };

  const toggleChecklist = (id: string) => {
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
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F2D59] dark:hover:text-amber-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Rehberlik Merkezine Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate({ name: 'holiday-parent-guide' })}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4" />
            Veli Rehberini Aç
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#0F2D59] text-white hover:bg-[#163c73] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Yazdır / PDF Kaydet
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F2D59] text-white p-6 sm:p-8 print:bg-white print:text-slate-900 print:border print:border-slate-300">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 print:text-emerald-700">
              <CalendarDays className="w-4 h-4" />
              Öğrenciler İçin · 15 Tatil Rehberi
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              15 Tatil Çalışma ve Dinlenme Programı
            </h1>
            <p className="text-sm sm:text-base text-slate-200 print:text-slate-700 leading-relaxed">
              Bu 15 günü kendini yıpratarak değil, akıllıca planlayarak geçir. 1. haftada eksik
              konuları kapatıp nefes al, 2. haftada yeni nesil sorular ve genel deneme provasıyla
              ikinci döneme özgüvenle dön.
            </p>
          </div>

          <div className="bg-white/10 border border-white/15 rounded-xl p-4 sm:p-5 min-w-[240px] print:bg-slate-50 print:border-slate-300">
            <div className="flex items-center justify-between text-xs text-slate-200 print:text-slate-600 mb-2">
              <span className="font-semibold">Tatil İlerlemen</span>
              <span className="font-bold text-emerald-300 print:text-emerald-700">
                {state.completedDays.length} / {HOLIDAY_DAYS.length} gün
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-white/15 print:bg-slate-200 overflow-hidden mb-3">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-200 print:text-slate-600">
              <span>Kontrol listesi</span>
              <span className="font-semibold">
                {state.checkedItems.length} / {CHECKLIST_ITEMS.length} madde
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sekmeler */}
      <div className="print:hidden flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { key: 'program' as const, label: '15 Günlük Program', icon: CalendarDays },
          { key: 'rutin' as const, label: 'Günlük Ritim & Taktikler', icon: Clock },
          { key: 'kontrol' as const, label: 'Kontrol Listesi & Hedeflerim', icon: ListChecks },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0F2D59] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SEKME 1: 15 Günlük Program */}
      <section className={`${activeTab === 'program' ? 'block' : 'hidden print:block'} space-y-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Gün Gün Yarıyıl Planın
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Günde ortalama 2.5–3 saat odaklanma + 3 tam dinlenme günü. Tamamladığın günleri
              işaretleyerek ilerlemeni takip et.
            </p>
          </div>

          <div className="print:hidden flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: 'Tümü (15)' },
                { key: 'week1', label: '1. Hafta' },
                { key: 'week2', label: '2. Hafta' },
              ] as { key: WeekFilter; label: string }[]
            ).map((btn) => (
              <button
                key={btn.key}
                onClick={() => setWeekFilter(btn.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  weekFilter === btn.key
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {btn.label}
              </button>
            ))}

            <button
              onClick={handleReset}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                confirmReset
                  ? 'bg-rose-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {confirmReset ? 'Emin misin? Sıfırla' : 'İşaretleri Sıfırla'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDays.map((item) => {
            const done = state.completedDays.includes(item.day);
            const accentBorder = item.isRest
              ? 'border-emerald-200 dark:border-emerald-900/70'
              : item.isExam
              ? 'border-amber-300 dark:border-amber-800/80'
              : 'border-slate-200 dark:border-slate-800';

            return (
              <article
                key={item.day}
                className={`break-inside-avoid rounded-2xl border p-5 transition-all ${accentBorder} ${
                  done
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-400 dark:border-emerald-700'
                    : 'bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-1">
                      <span className="text-[#0F2D59] dark:text-amber-400 uppercase tracking-wide">
                        {item.day}. Gün · {item.week}. Hafta
                      </span>
                      <span className="text-slate-400">•</span>
                      <span
                        className={
                          item.isRest
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : item.isExam
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-600 dark:text-slate-400'
                        }
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.theme} · <strong className="font-semibold">{item.duration}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => toggleDay(item.day)}
                    aria-label={`${item.day}. günü ${done ? 'tamamlanmadı' : 'tamamlandı'} olarak işaretle`}
                    className={`print:hidden shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/60 hover:text-emerald-700 dark:hover:text-emerald-300'
                    }`}
                  >
                    {done ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Bitti
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" />
                        İşaretle
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-3">
                  <p>
                    <span className="font-semibold text-amber-700 dark:text-amber-400">Sabah: </span>
                    {item.morning}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F2D59] dark:text-sky-400">Öğleden sonra: </span>
                    {item.afternoon}
                  </p>
                  <p>
                    <span className="font-semibold text-indigo-700 dark:text-indigo-400">Akşam: </span>
                    {item.evening}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    Odak: <strong className="text-slate-700 dark:text-slate-200">{item.subjects.join(', ')}</strong>
                  </span>
                </div>
                <p className="mt-2 text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/30 rounded-lg px-3 py-2 leading-relaxed">
                  <strong>İpucu:</strong> {item.tip}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* SEKME 2: Günlük Ritim & Taktikler */}
      <section className={`${activeTab === 'rutin' ? 'block' : 'hidden print:block'} space-y-6`}>
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Örnek Günlük Ritim
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Saatleri kendi aile düzenine göre 1 saat ileri veya geri esnetebilirsin; önemli olan
            sabah odaklanma ve uyku düzenini korumak.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DAILY_RHYTHM.map((slot) => {
            const Icon = slot.icon;
            return (
              <div
                key={slot.time}
                className="break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                    {slot.time}
                  </span>
                  <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{slot.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {slot.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              4 Altın Çalışma Taktiği
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>
                <strong>40 + 10 Kuralı:</strong> 40 dakika sadece tek konuya odaklan, ardından 10
                dakika ekrandan uzaklaşıp su iç ve esne.
              </li>
              <li>
                <strong>Önce Çöz, Sonra İncele:</strong> Yanlış sorunun çözümüne hemen bakma; önce
                kendi çözümünü bir kez daha dene.
              </li>
              <li>
                <strong>Telefonu Başka Odaya Koy:</strong> Bildirim sesi bile dikkati dağıtarak
                verimi ciddi ölçüde düşürür.
              </li>
              <li>
                <strong>Az Ama Düzenli:</strong> Tek günde 8 saat çalışıp ertesi 3 gün bırakmak
                yerine her gün düzenli 2.5–3 saat çok daha etkilidir.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/60 dark:bg-emerald-950/20 p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              Tatil Boyunca Unutma
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>
                <strong>Uykudan Çalma:</strong> LGS hazırlığında kaliteli 8–9 saat uyku hafızayı
                güçlendiren en büyük destektir.
              </li>
              <li>
                <strong>Başkalarıyla Kıyaslama:</strong> Kendi 1. hafta performansını 2. hafta ile
                karşılaştır.
              </li>
              <li>
                <strong>Haftada 2 Dinlenme Günü Şart:</strong> Programdaki mola günlerini boşluk
                değil şarj olma zamanı olarak gör.
              </li>
              <li>
                <strong>Eğlenmek Hakkın:</strong> Arkadaşlarınla vakit geçirmek ve hobilerin için
                zaman ayırmak motivasyonunu canlı tutar.
              </li>
            </ul>
          </div>
        </div>

        {/* Hızlı RLGS Araçları */}
        <div className="print:hidden space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#0F2D59] dark:text-amber-400" />
            Tatilde Kullanabileceğin RLGS Araçları
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                title: 'Denemeler',
                desc: 'Yeni nesil denemeleri çöz veya PDF/optik yazdır.',
                route: { name: 'exams' } as PageRoute,
                icon: Trophy,
              },
              {
                title: 'Dersler & Lablar',
                desc: 'Etkileşimli konu özetleri ve mini testlerle tekrar et.',
                route: { name: 'subjects' } as PageRoute,
                icon: BookOpen,
              },
              {
                title: 'Yanlış Defteri',
                desc: 'Hata yaptığın soruları kaydet ve tekrar çöz.',
                route: { name: 'mistakes' } as PageRoute,
                icon: Target,
              },
              {
                title: 'Çalışma Planı',
                desc: 'Kendi günlük görevlerini planlayıp takip et.',
                route: { name: 'planner' } as PageRoute,
                icon: FileText,
              },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.title}
                  onClick={() => onNavigate(tool.route)}
                  className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-[#0F2D59] dark:hover:border-amber-400 transition-colors cursor-pointer space-y-1.5"
                >
                  <Icon className="w-5 h-5 text-[#0F2D59] dark:text-amber-400" />
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{tool.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{tool.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEKME 3: Kontrol Listesi & Hedeflerim */}
      <section className={`${activeTab === 'kontrol' ? 'block' : 'hidden print:block'} space-y-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Öğrenci 15 Tatil Kontrol Listesi
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              İşaretlerin bu cihazda otomatik olarak kaydedilir. Tatil sonunda tamamlanan
              maddelere bakıp kendi gelişimini kutla.
            </p>
          </div>
          <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            %{checklistPct} tamamlandı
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
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 text-slate-500 dark:text-slate-400 line-through'
                            : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0F2D59]/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklist(item.id)}
                          className="mt-0.5 w-4 h-4 accent-emerald-600 shrink-0"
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

        {/* Kişisel Hedefler */}
        <div className="break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Kendi 15 Tatil Notum ve 2. Dönem Hedeflerim
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Örneğin: "Bitirmek istediğim kitap, kapatmak istediğim 2 konu, tatilde kendime
              yapacağım güzel bir aktivite..."
            </p>
          </div>
          <textarea
            value={state.personalGoal}
            onChange={(e) => setState((prev) => ({ ...prev, personalGoal: e.target.value }))}
            rows={4}
            placeholder="Buraya 15 tatil hedeflerini ve 2. döneme başlarken kendine söylemek istediğin sözü yazabilirsin..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0F2D59]"
          />
        </div>
      </section>
    </div>
  );
}
