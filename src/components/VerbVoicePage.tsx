import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface VerbVoicePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface LabSentence {
  id: string;
  sentence: string;
  predicate: string;
  isVerb: boolean;
  subjectVoice: 'Etken' | 'Edilgen' | 'Aranmaz';
  objectVoice: 'Geçişli' | 'Geçişsiz' | 'Aranmaz';
  subjectLabel: string;
  bySomeoneTest: string;
  onuTest: string;
  summary: string;
}

const LAB_SENTENCES: LabSentence[] = [
  {
    id: 'lv-1',
    sentence: 'Öğrenciler sınıfı hızla temizledi.',
    predicate: 'temizledi',
    isVerb: true,
    subjectVoice: 'Etken',
    objectVoice: 'Geçişli',
    subjectLabel: 'Gerçek özne: “Öğrenciler”',
    bySomeoneTest: 'Hayır — işi yapan bizzat öğrencilerdir; -l/-n eki yok.',
    onuTest: 'Evet — “onu temizledi” anlamlıdır (nesne: sınıfı).',
    summary: 'Etken – Geçişli',
  },
  {
    id: 'lv-2',
    sentence: 'Sınıf tören öncesinde temizlendi.',
    predicate: 'temizlendi',
    isVerb: true,
    subjectVoice: 'Edilgen',
    objectVoice: 'Geçişsiz',
    subjectLabel: 'Sözde özne: “Sınıf”',
    bySomeoneTest: 'Evet — “başkası tarafından temizlendi” anlamı ve -n eki var.',
    onuTest: 'Hayır — “onu temizlendi” anlamsızdır.',
    summary: 'Edilgen – Geçişsiz',
  },
  {
    id: 'lv-3',
    sentence: 'Küçük çocuk çimlerde neşeyle koştu.',
    predicate: 'koştu',
    isVerb: true,
    subjectVoice: 'Etken',
    objectVoice: 'Geçişsiz',
    subjectLabel: 'Gerçek özne: “Küçük çocuk”',
    bySomeoneTest: 'Hayır — işi yapan bellidir; -l/-n edilgenlik eki yoktur.',
    onuTest: 'Hayır — “onu koştu” anlamsızdır, nesne alamaz.',
    summary: 'Etken – Geçişsiz',
  },
  {
    id: 'lv-4',
    sentence: 'Taze ekmekler fırından yeni çıkarıldı.',
    predicate: 'çıkarıldı',
    isVerb: true,
    subjectVoice: 'Edilgen',
    objectVoice: 'Geçişsiz',
    subjectLabel: 'Sözde özne: “Taze ekmekler”',
    bySomeoneTest: 'Evet — “başkası tarafından çıkarıldı” anlamı ve -ıl eki var.',
    onuTest: 'Hayır — “onu çıkarıldı” anlamsızdır.',
    summary: 'Edilgen – Geçişsiz',
  },
  {
    id: 'lv-5',
    sentence: 'Mert bütün akşam dikkatle okudu.',
    predicate: 'okudu',
    isVerb: true,
    subjectVoice: 'Etken',
    objectVoice: 'Geçişli',
    subjectLabel: 'Gerçek özne: “Mert”',
    bySomeoneTest: 'Hayır — eylemi gerçekleştiren Mert’tir.',
    onuTest: 'Evet — cümlede nesne yazılmamış olsa bile “onu okudu” anlamlıdır.',
    summary: 'Etken – Geçişli (nesnesiz yazılmış)',
  },
  {
    id: 'lv-6',
    sentence: 'Bu mahalledeki sokaklar çok genişti.',
    predicate: 'genişti',
    isVerb: false,
    subjectVoice: 'Aranmaz',
    objectVoice: 'Aranmaz',
    subjectLabel: 'Yüklem isim soylu (“geniş”)',
    bySomeoneTest: 'İsim cümlelerinde özne–yüklem çatısı aranmaz.',
    onuTest: 'İsim cümlelerinde nesne–yüklem çatısı aranmaz.',
    summary: 'Çatı özelliği aranmaz (İsim cümlesi)',
  },
];

interface VoiceDrillItem {
  id: string;
  sentence: string;
  axis: 'Özne–Yüklem' | 'Nesne–Yüklem';
  options: [string, string];
  answer: string;
  explanation: string;
}

const VOICE_DRILLS: VoiceDrillItem[] = [
  {
    id: 'vd-1',
    sentence: 'Okulun bahçesine yeni fidanlar dikildi.',
    axis: 'Özne–Yüklem',
    options: ['Etken', 'Edilgen'],
    answer: 'Edilgen',
    explanation: '“Dikildi” fiili -il eki almıştır; fidanlar işi kendi yapmaz, başkası tarafından dikilir (sözde özne).',
  },
  {
    id: 'vd-2',
    sentence: 'Yazar son romanını üç yılda tamamladı.',
    axis: 'Özne–Yüklem',
    options: ['Etken', 'Edilgen'],
    answer: 'Etken',
    explanation: 'İşi yapan belli (“yazar” gerçek özne) ve edilgenlik eki yoktur.',
  },
  {
    id: 'vd-3',
    sentence: 'Kardeşim bütün gün koltukta uyudu.',
    axis: 'Nesne–Yüklem',
    options: ['Geçişli', 'Geçişsiz'],
    answer: 'Geçişsiz',
    explanation: '“Onu uyudu” ifadesi anlamsızdır; fiil nesne alamadığı için geçişsizdir.',
  },
  {
    id: 'vd-4',
    sentence: 'Dedesi ona eski bir saat hediye etti.',
    axis: 'Nesne–Yüklem',
    options: ['Geçişli', 'Geçişsiz'],
    answer: 'Geçişli',
    explanation: '“Onu hediye etti” anlamlıdır; cümlede belirtisiz nesne (“eski bir saat”) vardır.',
  },
  {
    id: 'vd-5',
    sentence: 'Serginin kapıları saat onda açıldı.',
    axis: 'Özne–Yüklem',
    options: ['Etken', 'Edilgen'],
    answer: 'Edilgen',
    explanation: 'Kapılar kendi kendine değil başkası tarafından açıldığı için edilgendir.',
  },
  {
    id: 'vd-6',
    sentence: 'Bütün soruları çözmeden dışarı çıkmadı.',
    axis: 'Nesne–Yüklem',
    options: ['Geçişli', 'Geçişsiz'],
    answer: 'Geçişsiz',
    explanation: '“Onu çıkmadı” anlamsızdır; yüklem nesne almadığı için geçişsizdir.',
  },
];

interface VoiceQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const VOICE_QUIZ: VoiceQuizQ[] = [
  {
    id: 'vvq-1',
    stem: 'Aşağıdaki cümlelerin hangisinde fiilde çatı özelliği aranmaz?',
    options: [
      'Çocuklar bahçede neşeyle oynadı.',
      'Yeni kütüphane geçen hafta açıldı.',
      'Bu köyün havası gerçekten çok temizdi.',
      'Kardeşim tüm ödevlerini bitirdi.',
    ],
    correctIndex: 2,
    explanation:
      '“Temizdi” yüklemi isim soylu olduğu için isim cümlesidir; isim cümlelerinde fiilde çatı aranmaz.',
  },
  {
    id: 'vvq-2',
    stem: 'Aşağıdaki cümlelerin hangisinin yüklemi özne–yüklem ilişkisine göre edilgendir?',
    options: [
      'Öğretmen sınav kâğıtlarını dağıttı.',
      'Bütün camlar fırtınadan önce kapatıldı.',
      'Annem akşama nefis bir çorba pişirdi.',
      'Dün akşam uzun süre kitap okuduk.',
    ],
    correctIndex: 1,
    explanation:
      '“Kapatıldı” fiili -ıl ekini almış ve başkası tarafından yapılma anlamı taşıdığı için edilgendir.',
  },
  {
    id: 'vvq-3',
    stem: '“Salonun duvarları maviye boyandı.” cümlesindeki sözde özne aşağıdakilerden hangisidir?',
    options: ['Salonun', 'maviye', 'Salonun duvarları', 'boyandı'],
    correctIndex: 2,
    explanation:
      'Edilgen fiilde “Boyanan ne?” sorusunun yanıtı “Salonun duvarları” söz öbeğidir (tamlama bölünmez).',
  },
  {
    id: 'vvq-4',
    stem: 'Aşağıdaki cümlelerin hangisinin yüklemi nesne–yüklem ilişkisine göre geçişlidir?',
    options: [
      'Bebek bütün gece mışıl mışıl uyudu.',
      'Yağmurun altında uzun süre yürüdük.',
      'Akşam serinliğinde parkta oturdular.',
      'Bu güzel şarkıyı hep beraber söyledik.',
    ],
    correctIndex: 3,
    explanation:
      '“Onu söyledik” anlamlıdır ve “bu güzel şarkıyı” belirtili nesnedir. Diğer fiiller “onu” kabul etmez.',
  },
  {
    id: 'vvq-5',
    stem: 'Aşağıdaki cümlelerin hangisinde nesne cümlede açıkça yazılmadığı hâlde yüklem geçişlidir?',
    options: [
      'Yazar sessizce kalemini bıraktı.',
      'Usta sabahtan beri dikkatle dinliyor.',
      'Güneş bulutların arasından gülümsedi.',
      'Tren istasyona zamanında ulaştı.',
    ],
    correctIndex: 1,
    explanation:
      '“Dinliyor” fiili “onu dinliyor” testini geçer; cümlede nesne yazılmamış olsa bile geçişlidir.',
  },
  {
    id: 'vvq-6',
    stem: '“Bütün hazırlıklar günler öncesinden tamamlandı.” cümlesinin çatı özelliği aşağıdakilerden hangisidir?',
    options: [
      'Etken – Geçişli',
      'Etken – Geçişsiz',
      'Edilgen – Geçişli',
      'Edilgen – Geçişsiz',
    ],
    correctIndex: 3,
    explanation:
      'Başkası tarafından yapılma ve -n eki olduğu için edilgen; “onu tamamlandı” anlamsız olduğu için geçişsizdir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function VerbVoicePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: VerbVoicePageProps) {
  const [guideTab, setGuideTab] = useState<'subject' | 'object'>('subject');
  const [labIdx, setLabIdx] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('tr-5');
  const activeLab = LAB_SENTENCES[labIdx];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = VOICE_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = VOICE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = VOICE_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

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
        <span className="text-slate-900 dark:text-slate-100">Fiilde Çatı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">
            Türkçe · 5. Ünite · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Fiilde Çatı (Fiillerde Çatı)
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Özne–yüklem ilişkisine göre etken ve edilgen fiilleri, nesne–yüklem
            ilişkisine göre geçişli ve geçişsiz fiilleri “başkası tarafından” ve
            “onu” testleriyle uygulamalı öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-5')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Özne Testi</p>
          <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Etken · Edilgen (-l/-n)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Nesne Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            “Onu” + Yüklem
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Tabbed Guide */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Çatı Özellikleri Rehberi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Çatı özelliği yalnızca yüklemi <strong>fiil</strong> olan cümlelerde aranır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Çatı ilişkisi"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={guideTab === 'subject'}
              onClick={() => setGuideTab('subject')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                guideTab === 'subject'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Özne–Yüklem
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={guideTab === 'object'}
              onClick={() => setGuideTab('object')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                guideTab === 'object'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Nesne–Yüklem
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {guideTab === 'subject' ? (
            <>
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                  Gerçek veya Gizli Özne
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Etken Fiil
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  İşi yapan varlık (özne) bellidir. Fiilde edilgenlik eki (-l/-n)
                  bulunmaz. Gizli özneler de etken sayılır.
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-sm italic text-slate-800 dark:border-slate-800 dark:text-slate-200">
                  “Öğrenciler duvarı maviye <strong>boyadı</strong>.” · “(Biz) Dün müzeyi{' '}
                  <strong>gezdik</strong>.”
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
                  Ek: -l / -n · Sözde Özne
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Edilgen Fiil
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  İşi yapan belli değildir; eylem “başkası tarafından” gerçekleştirilir.
                  İşten etkilenen ögeye <strong>sözde özne</strong> denir.
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-sm italic text-slate-800 dark:border-slate-800 dark:text-slate-200">
                  “Duvar maviye <strong>boyandı</strong>.” (Sözde özne: duvar)
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  “Onu” Testi: Anlamlı ✓
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Geçişli Fiil
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Nesne alabilen fiillerdir. Cümlede nesne açıkça yazılmamış olsa bile
                  başına “onu” getirilebiliyorsa geçişlidir.
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-sm italic text-slate-800 dark:border-slate-800 dark:text-slate-200">
                  “Dün bu kitabı <strong>bitirdim</strong>.” · “Akşama kadar{' '}
                  <strong>bekledim</strong>.” (onu ✓)
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                  “Onu” Testi: Anlamsız ✗
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Geçişsiz Fiil
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Nesne alamayan fiillerdir. Başına “onu” sözcüğü getirildiğinde anlamsız
                  bir ifade oluşur. Edilgen fiillerin tamamı geçişsizdir.
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-sm italic text-slate-800 dark:border-slate-800 dark:text-slate-200">
                  “Bebek mışıl mışıl <strong>uyudu</strong>.” (onu uyudu ✗)
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* SECTION 2: Interactive 3-Step Diagnostic Lab */}
      <section className="mt-12">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            2. Etkileşimli 3 Adımlı Çatı Denetleyici
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Bir cümle seçerek yüklemin isim/fiil kontrolünü, “başkası tarafından” testini
            ve “onu” testini canlı olarak incele.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-2">
            {LAB_SENTENCES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setLabIdx(idx)}
                className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                  idx === labIdx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Örnek {idx + 1}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-800/70">
            <p className="text-xs font-medium text-blue-800 dark:text-blue-300">İncelenen Cümle</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 sm:text-xl dark:text-slate-100">
              “{activeLab.sentence}”
            </p>
            <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
              Yüklem: <strong className="text-slate-900 dark:text-slate-100">{activeLab.predicate}</strong>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              Sonuç:{' '}
              <strong className="text-[#0F2D59] dark:text-amber-400">{activeLab.summary}</strong>
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Adım 1 · Sözcük Türü
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {activeLab.isVerb ? 'Fiil Cümlesi ✓' : 'İsim Cümlesi ✗'}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeLab.isVerb
                  ? 'Yüklem çekimli bir fiil olduğu için çatı özelliği aranır.'
                  : 'Yüklem isim soylu olduğu için bu cümlede çatı aranmaz.'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Adım 2 · Özne–Yüklem
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                {activeLab.subjectVoice}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                {activeLab.subjectLabel}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeLab.bySomeoneTest}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Adım 3 · Nesne–Yüklem (“Onu”)
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-emerald-800 dark:text-emerald-300">
                {activeLab.objectVoice}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeLab.onuTest}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Quick Classifier */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Çatı Belirleme Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her cümlede belirtilen ilişkiye göre doğru çatı özelliğini seç.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{VOICE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {VOICE_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-medium text-blue-800 dark:text-blue-300">{item.axis}</p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    “{item.sentence}”
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.options.map((opt) => {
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
                          setDrillAnswers((prev) => ({ ...prev, [item.id]: opt }))
                        }
                        className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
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
                      <strong>
                        {isCorrect
                          ? 'Doğru: '
                          : `Yanlış (Doğru: ${item.answer}): `}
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

      {/* SECTION 4: Exam Traps */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. LGS’de En Çok Çıkan 3 Çatı Tuzağı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-red-700 dark:text-red-400">Tuzak 01</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              İsim Cümlesinde Çatı Yoktur
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “Bugün hava oldukça serindi.” gibi isim cümleleri “etken/edilgen” veya
              “geçişli/geçişsiz” olarak sınıflandırılmaz.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Tuzak 02</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Gizli Özne = Etken Çatı
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Öznenin cümlede yazılmayıp kişi ekinden anlaşılması edilgenlik değildir;
              “(Ben) Çantamı hazırladım.” etkendir.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">Tuzak 03</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Nesnesiz Yazılan Geçişli Fiil
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “Balkonda oturup bekledi.” cümlesinde nesne yazılmasa bile “onu bekledi”
              anlamlı olduğu için yüklem geçişlidir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Fiilde Çatı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{VOICE_QUIZ.length} yanıtlandı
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
          {VOICE_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'sentence-elements' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Cümlenin Ögeleri
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'verbal-logic' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Sözel Mantık
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
