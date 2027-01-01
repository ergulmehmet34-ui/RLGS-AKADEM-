import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SentenceTypesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'cozumleyici' | 'siniflandirma' | 'test';

const FOUR_AXES = [
  {
    title: '1. Yüklemin Türüne Göre',
    items: [
      {
        label: 'Fiil (Eylem) Cümlesi',
        desc: 'Yüklemi çekimli bir fiildir (-mak/-mek alabilir). Örnek: “Öğrenciler erkenden sınıfa girdi.”',
      },
      {
        label: 'İsim (Ad) Cümlesi',
        desc: 'Yüklemi isim, zamir, sıfat veya fiilimsidir. Örnek: “En güzel mevsim ilkbahardır.” / “Amacım okumaktır.”',
      },
    ],
    trap: 'Sesteş köklere dikkat: “Eve vaktinde vardı.” (fiil) · “Çantada üç kalem vardı.” (isim).',
  },
  {
    title: '2. Yüklemin Yerine Göre',
    items: [
      {
        label: 'Kurallı (Düz) Cümle',
        desc: 'Yüklem cümlenin en sonundadır. Örnek: “Bütün gün kütüphanede çalıştı.”',
      },
      {
        label: 'Devrik (Kuralsız) Cümle',
        desc: 'Yüklem başta ya da ortadadır. Örnek: “Geldi sonunda beklenen bahar.”',
      },
      {
        label: 'Eksiltili Cümle',
        desc: 'Yüklem söylenmemiş, okura bırakılmıştır (…). Örnek: “Önümüzde uçsuz bucaksız bir deniz…”',
      },
    ],
    trap: 'Devrik cümlede anlam bozulmaz; yalnızca yüklem sonda değildir.',
  },
  {
    title: '3. Anlamına Göre',
    items: [
      {
        label: 'Olumlu Cümle',
        desc: 'Bildirilen iş/oluş gerçekleşir ya da vardır. Örnek: “Dün akşam yağmur yağdı.”',
      },
      {
        label: 'Olumsuz Cümle',
        desc: '-ma/-me, -maz, değil, yok gibi olumsuzluk ögeleriyle yargı gerçekleşmez. Örnek: “Bu soruyu çözemedim.”',
      },
      {
        label: 'Soru ve Ünlem Cümlesi',
        desc: 'Soru yanıtı ister veya duygu/heyecan bildirir.',
      },
    ],
    trap: 'Biçimce olumsuz, anlamca olumlu olabilir: “Seni sevmiyor değilim.” (= seviyorum). Biçimce olumlu, anlamca olumsuz: “Ne aradı ne sordu.” (= aramadı, sormadı).',
  },
  {
    title: '4. Yapısına Göre',
    items: [
      {
        label: 'Tek Yüklemli (Basit)',
        desc: 'Tek yüklem vardır, içinde fiilimsi yoktur. Örnek: “Dün iki saat kitap okudum.”',
      },
      {
        label: 'Fiilimsi Bulunan (Birleşik)',
        desc: 'Tek yüklemle birlikte en az bir fiilimsi (yan cümlecik) içerir. Örnek: “Koşarak içeri girdi.”',
      },
      {
        label: 'Birden Çok Yüklemli (Sıralı)',
        desc: 'En az iki yüklem virgül (,) veya noktalı virgül (;) ile ayrılır. Örnek: “Geldi, oturdu, çay içti.”',
      },
      {
        label: 'Bağlaçlı (Bağlı) Cümle',
        desc: 'En az iki yüklem “ve, ama, çünkü, fakat” gibi bir bağlaçla bağlanır. Örnek: “Çok çalıştı fakat yetişemedi.”',
      },
    ],
    trap: 'Bir cümlede “ve” varsa mutlaka bağlı değildir; yüklemleri değil yalnızca isimleri bağlıyorsa bağlı cümle sayılmaz.',
  },
];

interface AnalyzerCase {
  id: number;
  sentence: string;
  predicate: string;
  typeByPredicate: string;
  typeByOrder: string;
  typeByMeaning: string;
  typeByStructure: string;
  note: string;
}

const ANALYZER_CASES: AnalyzerCase[] = [
  {
    id: 1,
    sentence: 'Yağmur dinince bahçedeki çiçekler taze bir koku yaydı.',
    predicate: 'yaydı',
    typeByPredicate: 'Fiil Cümlesi',
    typeByOrder: 'Kurallı (Sonda)',
    typeByMeaning: 'Olumlu',
    typeByStructure: 'Fiilimsi Bulunan (din-ince)',
    note: '“dinince” zarf-fiildir; yüklem sonda ve olumlu çekimli bir fiildir.',
  },
  {
    id: 2,
    sentence: 'En büyük hedefim, yeni bir dil öğrenmektir.',
    predicate: 'öğrenmektir',
    typeByPredicate: 'İsim Cümlesi (Fiilimsi yüklem!)',
    typeByOrder: 'Kurallı (Sonda)',
    typeByMeaning: 'Olumlu',
    typeByStructure: 'Fiilimsi Bulunan',
    note: 'İsim-fiil (-mek) ek eylem alarak yüklem olduğu için bu cümle isim cümlesidir.',
  },
  {
    id: 3,
    sentence: 'Anlatmadım hiç kimseye bu sessiz kırgınlığımı.',
    predicate: 'Anlatmadım',
    typeByPredicate: 'Fiil Cümlesi',
    typeByOrder: 'Devrik (Başta)',
    typeByMeaning: 'Olumsuz (-ma)',
    typeByStructure: 'Tek Yüklemli',
    note: 'Yüklem en başta olduğu için devriktir; fiilimsi veya ikinci yüklem yoktur.',
  },
  {
    id: 4,
    sentence: 'Hava çok soğuktu ama yürüyüşten vazgeçmedik.',
    predicate: 'soğuktu / vazgeçmedik',
    typeByPredicate: 'İsim + Fiil (Bağlı)',
    typeByOrder: 'Kurallı',
    typeByMeaning: 'Olumlu + Olumsuz',
    typeByStructure: 'Bağlacı Olan (ama)',
    note: 'İki ayrı yüklem “ama” bağlacıyla bağlandığı için bağlı cümledir.',
  },
  {
    id: 5,
    sentence: 'Çantasını topladı, defterlerini masanın üzerine bıraktı.',
    predicate: 'topladı / bıraktı',
    typeByPredicate: 'Fiil Cümlesi',
    typeByOrder: 'Kurallı',
    typeByMeaning: 'Olumlu',
    typeByStructure: 'Birden Çok Yüklemli (Sıralı)',
    note: 'İki yüklem virgülle bağlandığı için sıralı cümledir.',
  },
  {
    id: 6,
    sentence: 'Bu kütüphanede aradığın kitabı bulamamak mümkün değil.',
    predicate: 'değil',
    typeByPredicate: 'İsim Cümlesi',
    typeByOrder: 'Kurallı',
    typeByMeaning: 'Biçimce Olumsuz · Anlamca Olumlu',
    typeByStructure: 'Fiilimsi Bulunan (aradığın, bulamamak)',
    note: '“Mümkün değil” = “kesinlikle bulursun” anlamı taşıdığından anlamca olumludur.',
  },
];

interface ClassifyCase {
  id: number;
  sentence: string;
  question: string;
  options: string[];
  correct: string;
  note: string;
}

const CLASSIFY_CASES: ClassifyCase[] = [
  {
    id: 1,
    sentence: '“Akşam yemeğinden sonra misafirler evlerine vardı.”',
    question: 'Yüklemin türüne göre?',
    options: ['Fiil Cümlesi', 'İsim Cümlesi'],
    correct: 'Fiil Cümlesi',
    note: '“Ulaşmak” anlamında kullanıldığı için fiil cümlesidir.',
  },
  {
    id: 2,
    sentence: '“Dolabın üst rafında eski fotoğraflar vardı.”',
    question: 'Yüklemin türüne göre?',
    options: ['Fiil Cümlesi', 'İsim Cümlesi'],
    correct: 'İsim Cümlesi',
    note: '“Mevcut, bulunuyor” anlamındaki “var” isimdir.',
  },
  {
    id: 3,
    sentence: '“Görünürde uçsuz bucaksız, sakin bir ova…”',
    question: 'Yüklemin yerine göre?',
    options: ['Kurallı', 'Devrik', 'Eksiltili'],
    correct: 'Eksiltili',
    note: 'Yüklem söylenmediği için eksiltili cümledir.',
  },
  {
    id: 4,
    sentence: '“Ne aradı bizi ne de küçük bir haber gönderdi.”',
    question: 'Anlamına göre?',
    options: ['Olumlu', 'Anlamca Olumsuz', 'Soru'],
    correct: 'Anlamca Olumsuz',
    note: 'Biçimce olumlu görünse de “ne… ne…” bağlacı cümleyi anlamca olumsuz yapar.',
  },
  {
    id: 5,
    sentence: '“Bu kadar çalıştıktan sonra başarılı olmaman mümkün mü?”',
    question: 'Anlamına göre?',
    options: ['Anlamca Olumlu', 'Olumsuz', 'Ünlem'],
    correct: 'Anlamca Olumlu',
    note: 'Sözde soru cümlesidir; “kesinlikle başarılı olursun” anlamı verir.',
  },
  {
    id: 6,
    sentence: '“Sessizce kapıyı açıp odaya girdi.”',
    question: 'Yapısına göre?',
    options: ['Tek Yüklemli', 'Fiilimsi Bulunan', 'Sıralı', 'Bağlı'],
    correct: 'Fiilimsi Bulunan',
    note: '“aç-ıp” zarf-fiildir; tek yüklem + fiilimsi vardır.',
  },
  {
    id: 7,
    sentence: '“Sabah erken kalktı; kahvaltısını yapıp dışarı çıktı.”',
    question: 'Yapısına göre?',
    options: ['Tek Yüklemli', 'Fiilimsi Bulunan', 'Sıralı', 'Bağlı'],
    correct: 'Sıralı',
    note: '“kalktı” ve “çıktı” yüklemleri noktalı virgülle sıralanmıştır.',
  },
  {
    id: 8,
    sentence: '“Dışarı çıkmak istedim fakat yağmur başladı.”',
    question: 'Yapısına göre?',
    options: ['Tek Yüklemli', 'Fiilimsi Bulunan', 'Sıralı', 'Bağlı'],
    correct: 'Bağlı',
    note: 'İki yüklem “fakat” bağlacıyla bağlanmıştır.',
  },
  {
    id: 9,
    sentence: '“Kışın sıcak çay ve taze simit güzel gider.”',
    question: 'Yapısına göre?',
    options: ['Tek Yüklemli', 'Fiilimsi Bulunan', 'Sıralı', 'Bağlı'],
    correct: 'Tek Yüklemli',
    note: '“ve” bağlacı yüklemleri değil yalnızca isimleri bağlar; cümle tek yüklemlidir.',
  },
  {
    id: 10,
    sentence: '“Bırakın da biraz nefes alayım.”',
    question: 'Yüklemin yerine göre?',
    options: ['Kurallı', 'Devrik', 'Eksiltili'],
    correct: 'Kurallı',
    note: 'İkinci cümlede yüklem sonda; “al-ayım” sonda olduğu için kurallıdır.',
  },
];

interface QuizItem {
  id: number;
  sentence?: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    sentence: '“Bence bu sorunun cevabı kesinlikle senin düşündüğün gibidir.”',
    stem: 'Bu cümlenin yükleminin türüne ve yerine göre özelliği nedir?',
    options: [
      'Fiil – Kurallı',
      'İsim – Kurallı',
      'Fiil – Devrik',
      'İsim – Devrik',
    ],
    correctIndex: 1,
    explanation: '“düşündüğün gibidir” ek eylem almış isim öbeğidir ve sondadır.',
  },
  {
    id: 2,
    sentence: '“Okula giderken cüzdanını evde unuttuğunu fark etti.”',
    stem: 'Bu cümle yapısına göre aşağıdakilerden hangisidir?',
    options: [
      'Tek yüklemli (Basit)',
      'Fiilimsi bulunan (Birleşik)',
      'Birden çok yüklemli (Sıralı)',
      'Bağlaçlı (Bağlı)',
    ],
    correctIndex: 1,
    explanation: '“giderken” ve “unuttuğunu” fiilimsileri vardır; tek yüklemlidir.',
  },
  {
    id: 3,
    sentence: '“Hava kararır kararmaz eve döndük, hemen yemeğimizi yedik.”',
    stem: 'Bu cümle yapısına göre aşağıdakilerden hangisidir?',
    options: ['Sıralı', 'Bağlı', 'Tek yüklemli', 'Eksiltili'],
    correctIndex: 0,
    explanation: '“döndük” ve “yedik” yüklemleri virgülle ayrıldığı için sıralıdır.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki cümlelerden hangisi biçimce olumsuz olduğu hâlde anlamca olumludur?',
    options: [
      'Dün akşam hiç dışarı çıkmadım.',
      'Bu projeye katkı sağlamıyor değilim.',
      'Ne kitabı okudu ne ödevini yazdı.',
      'Kışın bazı kuşlar sıcak ülkelere göç eder.',
    ],
    correctIndex: 1,
    explanation: '“Katkı sağlamıyor değilim” = “katkı sağlıyorum” anlamca olumludur.',
  },
  {
    id: 5,
    sentence: '“Bıraktım bütün yorgunluğumu deniz kıyısında.”',
    stem: 'Bu cümlenin özellikleri hangi seçenekte doğru verilmiştir?',
    options: [
      'Fiil · Devrik · Olumlu · Tek yüklemli',
      'İsim · Devrik · Olumlu · Sıralı',
      'Fiil · Kurallı · Olumsuz · Fiilimsi bulunan',
      'İsim · Kurallı · Olumlu · Bağlı',
    ],
    correctIndex: 0,
    explanation:
      'Yüklem “Bıraktım” fiildir, baştadır (devrik), olumludur ve fiilimsi yoktur.',
  },
  {
    id: 6,
    stem: 'Hangi seçenekte bağlaç iki yüklemi bağladığı için bağlı cümle vardır?',
    options: [
      'Kalem ve defterini masaya koydu.',
      'Elma ile armut aynı sepetteydi.',
      'Erken yattım ancak sabaha kadar uyuyamadım.',
      'Ali veya Ayşe yarın sunum yapacak.',
    ],
    correctIndex: 2,
    explanation: '“yattım” ve “uyuyamadım” iki ayrı yüklemdir; “ancak” bağlacıyla bağlanmıştır.',
  },
  {
    id: 7,
    sentence: '“En sevdiğim etkinlik, arkadaşlarımla doğa yürüyüşü yapmaktır.”',
    stem: 'Bu cümlenin yükleminin türü nedir?',
    options: ['Fiil', 'İsim (fiilimsi yüklem)', 'Bağlaç', 'Ünlem'],
    correctIndex: 1,
    explanation: 'İsim-fiil eki (-mak) alan sözcük yüklem olduğunda isim cümlesi sayılır.',
  },
  {
    id: 8,
    sentence: '“Ağaçların gölgesinde tatlı bir esinti…”',
    stem: 'Bu cümle yükleminin yerine göre aşağıdakilerden hangisidir?',
    options: ['Kurallı', 'Devrik', 'Eksiltili', 'Sıralı'],
    correctIndex: 2,
    explanation: 'Yüklem söylenmediği için eksiltili cümledir.',
  },
];

export default function SentenceTypesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SentenceTypesPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [caseIdx, setCaseIdx] = useState(0);
  const [revealedAxes, setRevealedAxes] = useState<boolean>(false);
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-7');
  const currentCase = ANALYZER_CASES[caseIdx];

  const classifyScore = useMemo(
    () =>
      CLASSIFY_CASES.reduce(
        (sum, c) => sum + (classifyAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [classifyAnswers]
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
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-7' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 7. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 7. Ünite · Dil Bilgisi
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Cümle Türleri
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Cümleleri yüklemin türüne, yüklemin yerine, anlamına ve yapısına
            göre 4 eksende çözümle; sesteş yüklem ve biçim–anlam tuzaklarını
            uygulamalı alıştırmalarla aş.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-7')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              7. Ünite Tamamlandı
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
            { id: 'rehber', label: '4 Temel Başlık', icon: BookOpen },
            { id: 'cozumleyici', label: 'Cümle Çözümleyici (6)', icon: SlidersHorizontal },
            { id: 'siniflandirma', label: 'Sınıflandırma (10)', icon: Compass },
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

      {/* TAB 1: Konu Rehberi */}
      {activeTab === 'rehber' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FOUR_AXES.map((axis) => (
            <section
              key={axis.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-1 w-10 rounded-full bg-[#BE123C]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {axis.title}
              </h2>
              <div className="mt-3 space-y-2.5">
                {axis.items.map((item) => (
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
                <strong>Dikkat:</strong> {axis.trap}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: 4 Eksenli Çözümleyici */}
      {activeTab === 'cozumleyici' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {ANALYZER_CASES.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCaseIdx(idx);
                  setRevealedAxes(false);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === caseIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Cümle {c.id}
              </button>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
              4 Eksenli Çözümleme · Cümle {currentCase.id}
            </p>
            <blockquote className="mt-3 rounded-xl border border-slate-200 bg-[#F9F8F6] p-5 font-display text-lg font-bold leading-snug text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100">
              “{currentCase.sentence}”
            </blockquote>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setRevealedAxes((p) => !p)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#BE123C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239]"
              >
                {revealedAxes ? 'Çözümlemeyi Gizle' : '4 Eksende Çözümlemeyi Göster'}
              </button>
            </div>

            {revealedAxes && (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/50">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Yüklemin Türü
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                      {currentCase.typeByPredicate}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/50">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Yüklemin Yeri
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                      {currentCase.typeByOrder}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/50">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Anlamına Göre
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                      {currentCase.typeByMeaning}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/50">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Yapısına Göre
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                      {currentCase.typeByStructure}
                    </p>
                  </div>
                </div>
                <p className="rounded-lg bg-emerald-50 p-3.5 text-xs leading-relaxed text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                  <strong>Yüklem:</strong> {currentCase.predicate} — {currentCase.note}
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: Hızlı Sınıflandırma */}
      {activeTab === 'siniflandirma' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {classifyScore}/{CLASSIFY_CASES.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setClassifyAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CLASSIFY_CASES.map((item) => {
              const userPick = classifyAnswers[item.id];
              const isRight = userPick === item.correct;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-[11px] font-bold text-[#BE123C] dark:text-rose-400">
                    {item.id}. {item.question}
                  </p>
                  <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3 text-xs font-medium text-slate-800 italic dark:bg-slate-800/60 dark:text-slate-200">
                    {item.sentence}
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
                            setClassifyAnswers((prev) => ({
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
                  {q.sentence && (
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium text-slate-800 italic dark:bg-slate-800/60 dark:text-slate-200">
                      {q.sentence}
                    </p>
                  )}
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
