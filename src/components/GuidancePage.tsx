import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Heart,
  Pause,
  Play,
  RotateCcw,
  School,
  ShieldCheck,
  Target,
  Users,
  Wind,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

interface GuidancePageProps {
  onNavigate: (route: PageRoute) => void;
}

type GuidanceTab =
  | 'surec'
  | 'teknikler'
  | 'strateji'
  | 'stres'
  | 'tercih'
  | 'veli';

const TABS: { id: GuidanceTab; label: string; icon: typeof Calendar }[] = [
  { id: 'surec', label: 'Süreç & Takvim', icon: Calendar },
  { id: 'teknikler', label: 'Çalışma Teknikleri', icon: Brain },
  { id: 'strateji', label: 'Sınav Stratejisi', icon: Target },
  { id: 'stres', label: 'Stres Yönetimi', icon: Heart },
  { id: 'tercih', label: 'Lise Tercihleri', icon: School },
  { id: 'veli', label: 'Veli Rehberi', icon: Users },
];

const CHECKLIST_STORAGE_KEY = 'rlgs_guidance_checklist_v1';

const HABIT_ITEMS: { id: string; text: string; tag: string }[] = [
  { id: 'h1', text: 'Günde en az 20 dakika paragraf veya kitap okuma', tag: 'Türkçe' },
  { id: 'h2', text: 'Çözemediğim soruları yanlış defterine not etme ve tekrar çözme', tag: 'Analiz' },
  { id: 'h3', text: 'Yeni işlenen konuyu aynı akşam 15 dakika gözden geçirme', tag: 'Tekrar' },
  { id: 'h4', text: 'Sayısal derslerde işlemleri kâğıt üzerinde düzenli yazarak çözme', tag: 'Sayısal' },
  { id: 'h5', text: 'Haftada en az 1 süreli deneme veya branş testi uygulama', tag: 'Deneme' },
  { id: 'h6', text: 'Çalışma sırasında telefonu farklı odada / sessizde tutma', tag: 'Odak' },
  { id: 'h7', text: 'Her gece düzenli 7,5–8,5 saat uyuma', tag: 'Sağlık' },
  { id: 'h8', text: 'Haftalık çalışma planını Pazar akşamı kontrol edip güncelleme', tag: 'Plan' },
];

const ROADMAP_PHASES = [
  {
    period: 'Eylül – Kasım',
    title: '1. Dönem: Sağlam Temel Kurma',
    focus: 'Eksik konulara öncelik ver, düzenli çalışma ritmi ve okuma alışkanlığı oturt.',
    items: [
      'İlk 2–3 ünitenin konu özetlerini tamamla.',
      'Paragraf ve sözel mantık sorularını günlük rutine ekle.',
      'Yanlış defterini başlat ve ilk ünite denemeleriyle kendini ölç.',
    ],
  },
  {
    period: 'Aralık – Şubat',
    title: 'Pekiştirme ve Yazılı Hazırlığı',
    focus: 'Konu anlatımlarını soru çeşitliliğiyle derinleştir; sömestr tatilini telafi fırsatı yap.',
    items: [
      '1. dönem 2. yazılılarına açık uçlu MEB senaryolarıyla hazırlan.',
      'Matematik ve Fen’de yeni nesil problem çözme hızını artır.',
      'Sömestrde eksik kaldığın ilk dönem konularını baştan tekrar et.',
    ],
  },
  {
    period: 'Mart – Nisan',
    title: 'Branş ve Genel Deneme Dönemi',
    focus: 'Süre yönetimini geliştir, turlama tekniğini ve gerçek sınav disiplinini oturt.',
    items: [
      'Haftalık en az 2 branş ve 1 tam süreli 90 soruluk genel deneme çöz.',
      'Deneme analizlerinde dikkat hatası mı bilgi eksiği mi olduğunu ayır.',
      '2. dönem ünitelerini Nisan sonuna kadar bitirmeye çalış.',
    ],
  },
  {
    period: 'Mayıs – Haziran',
    title: 'Genel Tekrar ve Sınav Provası',
    focus: 'Yeni ağır kaynak yerine çıkmış sorular, MEB örnek soruları ve sakin prova önceliklidir.',
    items: [
      'Son 5 yılın LGS çıkmış sorularını sınav saatinde (09.30) çöz.',
      'Son 10 gün uyku saatini sınav sabahına göre sabitle.',
      'Sınavdan önceki gün ağır çalışma yapma; zihnini dinlendir.',
    ],
  },
];

const EXAM_STRUCTURE = [
  { session: '1. Oturum (Sözel)', subject: 'Türkçe', questions: 20, coeff: 4 },
  { session: '1. Oturum (Sözel)', subject: 'T.C. İnkılap Tarihi', questions: 10, coeff: 1 },
  { session: '1. Oturum (Sözel)', subject: 'Din Kültürü ve Ahlak Bilgisi', questions: 10, coeff: 1 },
  { session: '1. Oturum (Sözel)', subject: 'Yabancı Dil (İngilizce)', questions: 10, coeff: 1 },
  { session: '2. Oturum (Sayısal)', subject: 'Matematik', questions: 20, coeff: 4 },
  { session: '2. Oturum (Sayısal)', subject: 'Fen Bilimleri', questions: 20, coeff: 4 },
];

const SUBJECT_TACTICS = [
  {
    name: 'Türkçe',
    time: '35–40 dk',
    color: 'border-blue-200 bg-blue-50/60',
    titleColor: 'text-blue-900',
    tips: [
      'Paragraf sorularında önce soru kökünü oku, olumsuz ifadelere (“değildir, ulaşılamaz”) dikkat et.',
      'Kendi yorumunu değil, yalnızca metnin anlattığını esas al.',
      'Sözel mantık sorularında mutlaka kısa bir tablo veya sıralama şeması çiz.',
    ],
  },
  {
    name: 'İnkılap · Din · İngilizce',
    time: '30–35 dk (toplam)',
    color: 'border-amber-200 bg-amber-50/60',
    titleColor: 'text-amber-900',
    tips: [
      'Bu üç derste kavram bilgisi ile dikkatli okuma birlikte hız kazandırır.',
      'İngilizcede diyalog ve tablo sorularında anahtar kelimeleri eşleştirerek eleme yap.',
      'Artırdığın 5–10 dakikayı Türkçe’de işaretlediğin uzun sorulara ayır.',
    ],
  },
  {
    name: 'Matematik',
    time: '45–50 dk',
    color: 'border-slate-300 bg-slate-50',
    titleColor: 'text-[#0F2D59]',
    tips: [
      'Yeni nesil sorularda verilenleri madde madde yaz, şeklin üzerine not al.',
      'Bir soruyla 3 dakikadan fazla uğraşıp zaman kaybetme; işaretle ve tur at.',
      'Birim dönüşümlerine (cm–m, g–kg, dk–sa) her işlemden sonra son bir kez bak.',
    ],
  },
  {
    name: 'Fen Bilimleri',
    time: '25–30 dk',
    color: 'border-emerald-200 bg-emerald-50/60',
    titleColor: 'text-emerald-900',
    tips: [
      'Deney sorularında bağımsız, bağımlı ve kontrol edilen değişkeni mutlaka ayır.',
      'Tablo ve grafik eksen başlıkları ile birimleri okumadan şıklara geçme.',
      'Şıkların tamamını oku; ilk doğru gibi görünen çeldiriciye düşme.',
    ],
  },
];

const REFRAME_PAIRS = [
  {
    negative: '“Bu denemede netim düştü, demek ki başaramayacağım.”',
    positive: '“Bu deneme bana sınavdan önce hangi konuyu düzeltmem gerektiğini ücretsiz gösterdi.”',
  },
  {
    negative: '“Herkes benden daha çok çalışıyor ve daha ileride.”',
    positive: '“Tek rakibim dünkü hâlim; kendi düzenli planıma odaklanmam en yüksek verimi getirir.”',
  },
  {
    negative: '“Sınavda aklımdaki her şeyi unutacağım.”',
    positive: '“İlk dakikalardaki heyecan normaldir; birkaç kolay soru çözdükçe bilgilerim rahatça gelir.”',
  },
  {
    negative: '“Bir soru çok zor geldi, tüm sınav kötü geçecek.”',
    positive: '“Zor sorular çoğu öğrenci için zordur; işaretle, diğer sorulardan puan topla ve sonra dön.”',
  },
];

const SCHOOL_TYPES = [
  {
    title: 'Fen Liseleri',
    desc: 'Matematik ve fen bilimleri ağırlıklı güçlü akademik müfredat sunar; mühendislik, tıp ve temel bilim hedefleri için idealdir.',
    note: 'Genellikle yüksek yüzdelik dilimle merkezi sınavla öğrenci alır.',
  },
  {
    title: 'Sosyal Bilimler Liseleri',
    desc: 'Edebiyat, tarih, felsefe ve sosyal bilimler odaklı eğitim verir; hukuk, psikoloji ve uluslararası ilişkiler gibi alanlara temel oluşturur.',
    note: 'Hazırlık sınıfı bulunan okullar yabancı dil gelişimini de destekler.',
  },
  {
    title: 'Anadolu Liseleri (Proje / Yerel)',
    desc: 'Üniversiteye hazırlıkta sayısal, eşit ağırlık ve sözel tüm alanlara dengeli imkân tanıyan en yaygın lise türüdür.',
    note: 'Hem merkezi puanla hem yerel yerleştirme (OBP) ile tercih edilebilir.',
  },
  {
    title: 'Proje Anadolu İmam Hatip Liseleri',
    desc: 'Fen ve sosyal bilimler proje programları ile yabancı dil, spor veya sanat ağırlıklı seçenekler sunan okullardır.',
    note: 'Program türü (Fen/Sosyal/Dil) tercih öncesi ayrıntılı incelenmelidir.',
  },
  {
    title: 'Mesleki ve Teknik Anadolu Liseleri (Proje)',
    desc: 'Teknoloji, bilişim, havacılık, sağlık ve enerji gibi alanlarda hem akademik eğitim hem erken mesleki yetkinlik kazandırır.',
    note: 'Atölye imkânları ve üniversite hedefleri birlikte değerlendirilmelidir.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'LGS’de yanlış cevaplar doğruyu götürür mü?',
    a: 'Evet. Her testte 3 yanlış cevap 1 doğru cevabı götürür. Emin olmadığın soruları tamamen rastgele işaretlemek yerine, iki şık arasında kaldıysan veya net çıkarım yapabiliyorsan işaretlemen daha doğrudur.',
  },
  {
    q: 'Tercih yaparken puan mı yoksa yüzdelik dilim mi daha önemlidir?',
    a: 'Yüzdelik dilim çok daha belirleyicidir. Çünkü sınavın zorluk derecesi her yıl değiştiği için puanlar oynar; ancak öğrencinin Türkiye genelindeki sırasını gösteren yüzdelik dilim karşılaştırma için en güvenilir ölçüttür.',
  },
  {
    q: 'Deneme çözerken süre yetişmiyorsa ne yapmalıyım?',
    a: 'Önce turlama tekniğini uygula: İlk turda kolay ve orta soruları çöz, uzun veya takıldığın soruları yıldızlayıp geç. Ayrıca günlük 20 dakikalık süreli paragraf/problem antrenmanları okuma hızını belirgin biçimde artırır.',
  },
  {
    q: 'Günde kaç soru çözmek yeterlidir?',
    a: 'Sabit bir sihirli sayı yoktur; nitelik nicelikten önemlidir. 1. dönemde ortalama 80–150 nitelikli ve analiz edilen soru, 2. dönemde ise 150–250 arası verimli ve hataları incelenmiş soru çoğu öğrenci için sağlıklı bir aralıktır.',
  },
];

function loadChecklist(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function GuidancePage({ onNavigate }: GuidancePageProps) {
  const [activeTab, setActiveTab] = useState<GuidanceTab>('surec');
  const [checklist, setChecklist] = useState<Record<string, boolean>>(() =>
    loadChecklist()
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Study Focus Timer state
  const [focusPresetMin, setFocusPresetMin] = useState<number>(25);
  const [focusSecondsLeft, setFocusSecondsLeft] = useState<number>(25 * 60);
  const [focusRunning, setFocusRunning] = useState<boolean>(false);

  // Guided Box Breathing (4-4-4-4) state
  const [breathActive, setBreathActive] = useState<boolean>(false);
  const [breathTick, setBreathTick] = useState<number>(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist));
    } catch {
      // Ignore storage quota errors
    }
  }, [checklist]);

  useEffect(() => {
    if (!focusRunning) return;
    const id = window.setInterval(() => {
      setFocusSecondsLeft((prev) => {
        if (prev <= 1) {
          setFocusRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [focusRunning]);

  useEffect(() => {
    if (!breathActive) return;
    const id = window.setInterval(() => {
      setBreathTick((prev) => (prev + 1) % 16);
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathActive]);

  const checkedCount = HABIT_ITEMS.filter((item) => checklist[item.id]).length;

  const breathPhase =
    breathTick < 4
      ? { label: 'Nefes Al', count: 4 - breathTick, hint: 'Burnundan yavaşça ve derince içine çek' }
      : breathTick < 8
        ? { label: 'Tut', count: 8 - breathTick, hint: 'Nefesini zorlamadan içeride tut' }
        : breathTick < 12
          ? { label: 'Nefes Ver', count: 12 - breathTick, hint: 'Ağzından sakin bir şekilde boşalt' }
          : { label: 'Bekle', count: 16 - breathTick, hint: 'Omuzlarını gevşet ve yeni tura hazırlan' };

  const selectPreset = (minutes: number) => {
    setFocusRunning(false);
    setFocusPresetMin(minutes);
    setFocusSecondsLeft(minutes * 60);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Hero */}
      <header className="rounded-2xl border border-[#0F2D59]/15 bg-[#0F2D59] p-6 text-white sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-blue-200 uppercase">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              LGS Rehberlik ve Danışmanlık Merkezi
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Sınava Doğru Yöntemle Hazırlan
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-blue-100 sm:text-base">
              Sınav yapısı, etkili çalışma teknikleri, deneme stratejisi, sınav
              kaygısını yönetme, lise tercih rehberi ve veli önerileri tek bir yerde.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'planner' })}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-white px-4 text-xs font-bold text-[#0F2D59] hover:bg-blue-50 whitespace-nowrap dark:bg-slate-900 dark:text-amber-400"
            >
              Çalışma Planı
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'calculator' })}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20 whitespace-nowrap"
            >
              Puan Hesapla
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'exams' })}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20 whitespace-nowrap"
            >
              Denemelere Git
            </button>
          </div>
        </div>
      </header>

      {/* 15 Tatil Özel Rehberleri */}
      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'holiday-student-guide' })}
          className="group flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 text-left transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-900/70 dark:bg-emerald-950/20 dark:hover:border-emerald-700 cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Öğrenciler İçin · 15 Tatil
              </span>
              <ArrowRight
                className="h-4 w-4 text-emerald-700 transition-transform group-hover:translate-x-0.5 dark:text-emerald-400"
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
              15 Tatil Çalışma ve Dinlenme Programı
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Gün gün dengeli 15 günlük plan, örnek günlük ritim, etkileşimli
              ilerleme işaretleri ve yazdırılabilir PDF sayfası.
            </p>
          </div>
          <span className="mt-3 text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Öğrenci programını aç
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'holiday-parent-guide' })}
          className="group flex flex-col justify-between rounded-2xl border border-teal-200 bg-teal-50/60 p-5 text-left transition-all hover:border-teal-400 hover:bg-teal-50 dark:border-teal-900/70 dark:bg-teal-950/20 dark:hover:border-teal-700 cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-teal-800 uppercase dark:text-teal-400">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Veliler İçin · 15 Tatil
              </span>
              <ArrowRight
                className="h-4 w-4 text-teal-800 transition-transform group-hover:translate-x-0.5 dark:text-teal-400"
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
              Yarıyıl Tatilinde Çocuğunuza Destek Rehberi
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              3 aşamalı aile yol haritası, &quot;bunun yerine söyleyin&quot;
              iletişim tablosu, ekran-uyku dengesi ve veli kontrol listesi.
            </p>
          </div>
          <span className="mt-3 text-xs font-bold text-teal-900 dark:text-teal-300">
            Veli rehberini aç
          </span>
        </button>
      </section>

      {/* Section Tabs */}
      <div
        role="tablist"
        aria-label="Rehberlik başlıkları"
        className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-800"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                isActive
                  ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: SÜREÇ & TAKVİM */}
      {activeTab === 'surec' && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">1. Oturum · Sözel</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                50 Soru · 75 dk
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Türkçe 20 · İnkılap 10 · Din 10 · İngilizce 10
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">2. Oturum · Sayısal</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                40 Soru · 80 dk
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Matematik 20 · Fen Bilimleri 20
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Puanlama Kuralı</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                3 Yanlış = 1 Doğru
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Puan aralığı: 100 – 500 (Sıralamada yüzdelik dilim esastır)
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Oturum</th>
                  <th className="px-5 py-3">Ders</th>
                  <th className="px-5 py-3 text-right">Soru Sayısı</th>
                  <th className="px-5 py-3 text-right">Ağırlık Katsayısı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {EXAM_STRUCTURE.map((row) => (
                  <tr key={row.subject}>
                    <td className="px-5 py-3 text-xs text-slate-500 dark:text-slate-400">{row.session}</td>
                    <td className="px-5 py-3 font-medium text-slate-900 dark:text-slate-100">{row.subject}</td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {row.questions}
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {row.coeff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Yıl İçi LGS Hazırlık Yol Haritası
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {ROADMAP_PHASES.map((phase) => (
                <div
                  key={phase.period}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="font-mono text-xs font-semibold text-[#0F2D59] uppercase dark:text-amber-400">
                    {phase.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {phase.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {phase.focus}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ÇALIŞMA TEKNİKLERİ */}
      {activeTab === 'teknikler' && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Techniques & Checklist */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] uppercase dark:text-amber-400">
                  Pomodoro Tekniği
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  25 dakika kesintisiz odaklan, 5 dakika kısa mola ver. 4 turun sonunda
                  15–20 dakikalık uzun mola ile zihnini tazele.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] uppercase dark:text-amber-400">
                  Aralıklı Tekrar (1-3-7-30)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Yeni öğrendiğin konuyu 1. gün, 3. gün, 7. gün ve 30. gün kısa özetlerle
                  tekrar ederek kalıcı hafızaya aktar.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] uppercase dark:text-amber-400">
                  Aktif Hatırlama
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Notu tekrar tekrar okumak yerine kitabı kapatıp öğrendiklerini kendi
                  cümlelerinle kâğıda özetle veya birine anlat.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] uppercase dark:text-amber-400">
                  Yanlış Defteri
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Her yanlış soru seni geliştiren bir fırsattır. Doğru çözümünü yazıp
                  hafta sonu yalnızca o soruları yeniden çöz.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Haftalık Verimli Çalışma Alışkanlıkları
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    İşaretlerin tarayıcında otomatik olarak kaydedilir.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    {checkedCount} / {HABIT_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChecklist({})}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Sıfırla
                  </button>
                </div>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#0F2D59] transition-all"
                  style={{ width: `${(checkedCount / HABIT_ITEMS.length) * 100}%` }}
                />
              </div>

              <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                {HABIT_ITEMS.map((item) => {
                  const done = !!checklist[item.id];
                  return (
                    <li key={item.id} className="py-2.5">
                      <label className="flex cursor-pointer items-center justify-between gap-3">
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() =>
                              setChecklist((prev) => ({
                                ...prev,
                                [item.id]: !prev[item.id],
                              }))
                            }
                            className="h-4 w-4 rounded border-slate-300 accent-[#0F2D59] dark:border-slate-700"
                          />
                          <span
                            className={`text-sm ${
                              done
                                ? 'text-slate-400 line-through'
                                : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {item.text}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {item.tag}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right: Interactive Pomodoro Focus Timer */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Odaklanma Sayacı
              </p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Çalışma ve Mola Zamanlayıcısı
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Telefonunu uzaklaştır, bir süre seç ve yalnızca önündeki konuya odaklan.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { min: 25, label: '25 dk · Pomodoro' },
                  { min: 40, label: '40 dk · Sınav Modu' },
                  { min: 5, label: '5 dk · Kısa Mola' },
                  { min: 15, label: '15 dk · Uzun Mola' },
                ].map((preset) => (
                  <button
                    key={preset.min}
                    type="button"
                    onClick={() => selectPreset(preset.min)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      focusPresetMin === preset.min
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] py-8 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="font-mono text-5xl font-bold tracking-tight text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {formatTimer(focusSecondsLeft)}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {focusSecondsLeft === 0
                    ? 'Süre tamamlandı! Kısa bir mola verebilirsin.'
                    : focusRunning
                      ? 'Odaklanma devam ediyor...'
                      : 'Başlatmak için aşağıdaki düğmeye tıkla'}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (focusSecondsLeft === 0) {
                      setFocusSecondsLeft(focusPresetMin * 60);
                    }
                    setFocusRunning((prev) => !prev);
                  }}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white hover:bg-[#193d73]"
                >
                  {focusRunning ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      Duraklat
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      Başlat
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFocusRunning(false);
                    setFocusSecondsLeft(focusPresetMin * 60);
                  }}
                  aria-label="Sayacı sıfırla"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SINAV STRATEJİSİ */}
      {activeTab === 'strateji' && (
        <div className="mt-8 space-y-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Turlama Tekniği Nasıl Uygulanır?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Zor bir soruya takılıp kolay 5 soruyu kaçırmamak için sınavı 3 kısa turda yönet:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-mono text-xs font-bold text-[#0F2D59] dark:text-amber-400">1. TUR</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  Hızlı ve Kesin Sorular
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  İlk bakışta anladığın ve çözebildiğin soruları tamamla. Uzun veya
                  takıldığın sorunun yanına işaret koyup vakit kaybetmeden geç.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-mono text-xs font-bold text-[#0F2D59] dark:text-amber-400">2. TUR</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  İşaretli Sorulara Dönüş
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Kalan sürede işaretlediğin sorulara sakin kafayla dön. Şık eleme
                  yöntemini kullanarak en güçlü seçeneğe ilerle.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="font-mono text-xs font-bold text-[#0F2D59] dark:text-amber-400">3. TUR</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  Kodlama ve Son Kontrol
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Kaydırma hatası olmaması için kitapçıktaki işaretlemelerle optik formu
                  son 5 dakikada mutlaka karşılaştır.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SUBJECT_TACTICS.map((card) => (
              <div
                key={card.name}
                className={`rounded-xl border p-6 ${card.color}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-display text-lg font-bold ${card.titleColor}`}>
                    {card.name}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                    Önerilen: {card.time}
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                  {card.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <BookOpen
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-600 dark:text-slate-400"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: STRES YÖNETİMİ */}
      {activeTab === 'stres' && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Guided Box Breathing */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800/70">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-teal-900 uppercase dark:text-teal-200">
                <Wind className="h-3.5 w-3.5" aria-hidden="true" />
                Nefes Egzersizi (4-4-4-4)
              </p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                1 Dakikada Sakinleş
              </h2>
              <p className="mt-1 text-xs text-teal-900 dark:text-teal-200">
                Sınav öncesi kalp atışın hızlandığında bu ritimle 3–4 tur nefes al.
              </p>

              <div className="mt-6 rounded-xl border border-teal-200 bg-white py-8 text-center dark:border-teal-800/70 dark:bg-slate-900">
                <p className="text-sm font-bold text-teal-800 dark:text-teal-300">
                  {breathActive ? breathPhase.label : 'Hazır mısın?'}
                </p>
                <p className="mt-1 font-mono text-5xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {breathActive ? breathPhase.count : '4'}
                </p>
                <p className="mt-2 px-4 text-xs text-slate-600 dark:text-slate-400">
                  {breathActive
                    ? breathPhase.hint
                    : '4 sn nefes al · 4 sn tut · 4 sn ver · 4 sn bekle'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setBreathTick(0);
                  setBreathActive((prev) => !prev);
                }}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-teal-800"
              >
                {breathActive ? 'Egzersizi Durdur' : 'Nefes Egzersizini Başlat'}
              </button>
            </div>
          </div>

          {/* Cognitive Reframing Table */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Kaygı Düşüncelerini Dönüştür
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Zihnindeki olumsuz cümleleri gerçekçi ve güçlendirici bakış açılarıyla değiştir:
              </p>
              <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                {REFRAME_PAIRS.map((pair) => (
                  <div
                    key={pair.negative}
                    className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-2 sm:gap-4"
                  >
                    <p className="text-xs font-medium leading-relaxed text-red-800 sm:text-sm dark:text-red-300">
                      {pair.negative}
                    </p>
                    <p className="text-xs font-medium leading-relaxed text-emerald-800 sm:text-sm dark:text-emerald-300">
                      {pair.positive}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Sınav Sabahı Altın Kurallar
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
                  <span>
                    Alışık olduğun dengeli bir kahvaltı yap; aşırı şekerli veya ağır yiyeceklerden kaçın.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
                  <span>
                    Kimlik belgeni, kalem ve silgini bir akşam önceden hazırla; sabah telaş yaşama.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
                  <span>
                    İki oturum arasındaki molada arkadaşlarınla soruları tartışmak yerine su içip dinlen.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: LİSE TERCİHLERİ */}
      {activeTab === 'tercih' && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SCHOOL_TYPES.map((school) => (
              <div
                key={school.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {school.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {school.desc}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-[#0F2D59] dark:border-slate-800 dark:text-amber-400">
                  {school.note}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Tercih Yaparken 5 Altın Kural
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-700 md:grid-cols-2 dark:text-slate-300">
              {[
                'Puan yerine daima Türkiye geneli yüzdelik dilimini esas al.',
                'Listeni en çok istediğin okuldan başlayarak yukarıdan aşağı sırala.',
                'Ulaşım süresini, pansiyon/yurt imkânını ve yabancı dil seçeneğini kontrol et.',
                'Hem hayalindeki (yüksek), hem hedefindeki (denk), hem de güvenli okullara yer ver.',
                'Okul tercihini yalnızca arkadaşlara göre değil kendi ilgi ve hedeflerine göre yap.',
              ].map((rule) => (
                <li key={rule} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2D59] dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'calculator' })}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                LGS Puanını Hesapla
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'ranking' })}
                className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Genel Sıralamayı Gör
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: VELİ REHBERİ */}
      {activeTab === 'veli' && (
        <div className="mt-8 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Aileler İçin Destekleyici İletişim Rehberi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Sınav sürecinde öğrencinin en güçlü dayanağı, evdeki huzur ve koşulsuz destektir.
            </p>

            <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3 text-emerald-800 dark:text-emerald-300">Destekleyici Yaklaşım</th>
                    <th className="px-4 py-3 text-red-800 dark:text-red-300">Kaçınılması Gereken Yaklaşım</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-4 py-3.5 text-slate-800 dark:text-slate-200">
                      “Bugün planında zorlandığın bir konu oldu mu, nasıl yardımcı olabilirim?”
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                      “Komşunun çocuğu günde 400 soru çözüyormuş, sen hâlâ oturuyorsun.”
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 text-slate-800 dark:text-slate-200">
                      Çabayı ve düzenli ilerlemeyi takdir etmek
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                      Yalnızca tek bir deneme sonucuna göre sert tepki vermek
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 text-slate-800 dark:text-slate-200">
                      “Hangi okulu kazanırsan kazan bizim için her zaman değerlisin.”
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                      “O okulu kazanamazsan bütün emeklerimiz boşa gider.”
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 text-slate-800 dark:text-slate-200">
                      Çalışma ve dinlenme saatleri konusunda net ama sakin rutin kurmak
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                      Mola ve spor/hobi zamanlarını tamamen ortadan kaldırmak
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Accordion */}
      <section className="mt-14">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Sık Sorulan Sorular
        </h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform dark:text-slate-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
