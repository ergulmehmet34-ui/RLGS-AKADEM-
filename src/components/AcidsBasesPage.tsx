import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import MatterUnitNav from './MatterUnitNav';

interface AcidsBasesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type PhClass = 'acid' | 'neutral' | 'base';

const PH_PRESETS: { pH: number; name: string; note: string }[] = [
  { pH: 1, name: 'Mide Asidi (HCl)', note: 'Güçlü asit; besinlerin sindiriminde görev alır.' },
  { pH: 2, name: 'Limon Suyu', note: 'Sitrik asit içerir; ekşidir ve mermeri aşındırabilir.' },
  { pH: 3, name: 'Sirke', note: 'Asetik asit (CH₃COOH) çözeltisidir.' },
  { pH: 4, name: 'Domates / Portakal', note: 'Zayıf asidik özellik gösteren gıdalardır.' },
  { pH: 5, name: 'Kahve / Yağmur Suyu', note: 'Hafif asidiktir; asit yağmuru pH 5,6’nın altındadır.' },
  { pH: 6, name: 'Süt', note: 'Laktik asit içerdiği için çok hafif asidiktir.' },
  { pH: 7, name: 'Saf Su', note: 'Nötr maddedir; H⁺ ve OH⁻ iyon dengesi eşittir.' },
  { pH: 8, name: 'Deniz Suyu', note: 'Hafif bazik özellik taşır.' },
  { pH: 9, name: 'Kabartma Tozu', note: 'Zayıf bazik çözelti oluşturur.' },
  { pH: 10, name: 'Diş Macunu', note: 'Ağızdaki asitleri nötrleştirerek çürümeyi önler.' },
  { pH: 11, name: 'Amonyak (NH₃)', note: 'İstisna: Yapısında OH olmamasına rağmen suda baz özelliği gösterir.' },
  { pH: 13, name: 'Çamaşır Suyu', note: 'Kuvvetli bazdır; cildi tahriş eder ve eldivenle kullanılmalıdır.' },
  { pH: 14, name: 'Lavabo Açıcı (NaOH)', note: 'Çok kuvvetli bazdır; cam ve porseleni matlaştırır.' },
];

const PH_SCALE_COLORS = [
  '#DC2626', // 0
  '#E11D48', // 1
  '#EA580C', // 2
  '#F97316', // 3
  '#F59E0B', // 4
  '#EAB308', // 5
  '#84CC16', // 6
  '#10B981', // 7
  '#14B8A6', // 8
  '#06B6D4', // 9
  '#0EA5E9', // 10
  '#2563EB', // 11
  '#4F46E5', // 12
  '#6D28D9', // 13
  '#7C3AED', // 14
];

function getPhMeta(pH: number) {
  if (pH < 7) {
    return {
      kind: 'acid' as PhClass,
      label: pH <= 2 ? 'Kuvvetli Asit' : pH <= 4 ? 'Orta / Zayıf Asit' : 'Zayıf Asit',
      ion: 'H⁺ iyonu baskındır',
      litmus: { text: 'Kırmızı', bg: 'bg-red-100 border-red-300 text-red-900' },
      phenol: { text: 'Renksiz', bg: 'bg-slate-100 border-slate-300 text-slate-800' },
      methyl: { text: 'Kırmızı', bg: 'bg-red-100 border-red-300 text-red-900' },
      cabbage: { text: pH <= 2 ? 'Kırmızı' : 'Pembe', bg: 'bg-pink-100 border-pink-300 text-pink-900' },
    };
  }
  if (pH === 7) {
    return {
      kind: 'neutral' as PhClass,
      label: 'Nötr Madde',
      ion: 'H⁺ ve OH⁻ dengededir',
      litmus: { text: 'Renk Değişmez', bg: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
      phenol: { text: 'Renksiz', bg: 'bg-slate-100 border-slate-300 text-slate-800' },
      methyl: { text: 'Turuncu', bg: 'bg-amber-100 border-amber-300 text-amber-900' },
      cabbage: { text: 'Mor', bg: 'bg-purple-100 border-purple-300 text-purple-900' },
    };
  }
  return {
    kind: 'base' as PhClass,
    label: pH >= 12 ? 'Kuvvetli Baz' : pH >= 10 ? 'Orta / Kuvvetli Baz' : 'Zayıf Baz',
    ion: 'OH⁻ iyonu baskındır',
    litmus: { text: 'Mavi', bg: 'bg-blue-100 border-blue-300 text-blue-900' },
    phenol: { text: 'Pembe', bg: 'bg-pink-100 border-pink-300 text-pink-900' },
    methyl: { text: 'Sarı', bg: 'bg-yellow-100 border-yellow-300 text-yellow-900' },
    cabbage: { text: pH >= 12 ? 'Sarı / Yeşil' : 'Mavi / Yeşil', bg: 'bg-teal-100 border-teal-300 text-teal-900' },
  };
}

interface ClassifyItem {
  id: string;
  substance: string;
  answer: PhClass;
  explanation: string;
}

const CLASSIFY_ITEMS: ClassifyItem[] = [
  { id: 'ab-1', substance: 'Tuz ruhu (HCl)', answer: 'acid', explanation: 'Suda H⁺ iyonu veren kuvvetli bir asittir.' },
  { id: 'ab-2', substance: 'Amonyak (NH₃)', answer: 'base', explanation: 'Yapısında OH olmamasına rağmen suda OH⁻ oluşturur; bazdır.' },
  { id: 'ab-3', substance: 'Saf su (H₂O)', answer: 'neutral', explanation: 'pH değeri 7’dir; asidik ya da bazik özellik göstermez.' },
  { id: 'ab-4', substance: 'Limon suyu', answer: 'acid', explanation: 'Sitrik asit içerir; mavi turnusolu kırmızıya çevirir.' },
  { id: 'ab-5', substance: 'Sabunlu su', answer: 'base', explanation: 'Ele kayganlık verir; kırmızı turnusolu maviye çevirir.' },
  { id: 'ab-6', substance: 'Sofra tuzu çözeltisi (NaCl)', answer: 'neutral', explanation: 'Asit ve bazın nötralleşme ürünüdür; pH değeri 7’dir.' },
  { id: 'ab-7', substance: 'Sirke (CH₃COOH)', answer: 'acid', explanation: 'Ekşi tatlı organik bir asittir (asetik asit).' },
  { id: 'ab-8', substance: 'Diş macunu', answer: 'base', explanation: 'Ağızda oluşan asitleri nötrleştirmek için bazik üretilir.' },
];

interface AcidBaseQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const ACIDS_BASES_QUIZ: AcidBaseQuizQ[] = [
  {
    id: 'abq-1',
    stem: 'Sulu çözeltisinde OH⁻ (hidroksit) iyonu oluşturan ve ele kayganlık hissi veren maddeler hakkında hangisi doğrudur?',
    options: [
      'Mavi turnusol kâğıdını kırmızıya çevirirler.',
      'pH değerleri 0 ile 7 arasındadır.',
      'Fenolftalein damlatıldığında pembe renk verirler.',
      'Metallerle tepkimeye girerek H₂ gazı çıkarırlar.',
    ],
    correctIndex: 2,
    explanation:
      'Tanımlanan maddeler bazdır. Bazların pH’ı 7–14 arasındadır, kırmızı turnusolu maviye ve fenolftaleini pembeye çevirirler.',
  },
  {
    id: 'abq-2',
    stem: 'Aşağıdaki maddelerden hangisi yapısında OH⁻ grubu bulundurmamasına rağmen sulu çözeltisi bazik özellik gösterir?',
    options: ['HCl (Tuz ruhu)', 'NH₃ (Amonyak)', 'NaOH (Sodyum hidroksit)', 'H₂SO₄ (Sülfürik asit)'],
    correctIndex: 1,
    explanation:
      'Amonyak (NH₃), LGS’de en sık sorulan istisna bazdır; suyla etkileştiğinde OH⁻ iyonu oluşturur.',
  },
  {
    id: 'abq-3',
    stem: 'K, L ve M sıvılarının pH değerleri sırasıyla 2, 7 ve 13 olarak ölçülüyor. Buna göre aşağıdaki yorumlardan hangisi doğrudur?',
    options: [
      'L sıvısı kuvvetli asittir.',
      'M sıvısı mavi turnusolu kırmızıya çevirir.',
      'K sıvısı mermer tezgâhı aşındırabilir; M sıvısı ise camı matlaştırabilir.',
      'K sıvısının asitliği, pH’ı 5 olan bir sıvıdan daha zayıftır.',
    ],
    correctIndex: 2,
    explanation:
      'pH 2 kuvvetli asit (mermeri/metali aşındırır), pH 7 nötr, pH 13 ise kuvvetli bazdır (cam ve porseleni matlaştırır).',
  },
  {
    id: 'abq-4',
    stem: 'Bir asit ile bir baz uygun oranlarda karıştırıldığında gerçekleşen HCl + NaOH → NaCl + H₂O tepkimesine ne ad verilir?',
    options: ['Yanma tepkimesi', 'Nötralleşme tepkimesi', 'Fiziksel çözünme', 'Çürüme olayı'],
    correctIndex: 1,
    explanation:
      'Asit ve bazın tepkimeye girerek tuz ve su oluşturmasına nötralleşme tepkimesi denir.',
  },
  {
    id: 'abq-5',
    stem: 'Fosil yakıtların yanması sonucu havaya karışan CO₂, SO₂ ve NO₂ gazlarının yağmur damlalarıyla birleşmesi aşağıdakilerden hangisine yol açar?',
    options: [
      'Asit yağmurlarının oluşmasına',
      'Havanın bazik hâle gelmesine',
      'Yalnızca tuz oluşumuna',
      'Suyun pH değerinin 14’e çıkmasına',
    ],
    correctIndex: 0,
    explanation:
      'CO₂, SO₂ ve NO₂ gazları su buharıyla asit oluşturarak pH’ı düşük asit yağmurlarına neden olur; tarihi mermer eserlere ve ormanlara zarar verir.',
  },
  {
    id: 'abq-6',
    stem: 'Asitler ve bazların ortak özelliği aşağıdakilerden hangisidir?',
    options: [
      'Tatlarının ekşi olması',
      'Sulu çözeltilerinin elektrik akımını iletmesi',
      'Mermer yüzeyleri aşındırmaları',
      'Fenolftaleini pembe renge çevirmeleri',
    ],
    correctIndex: 1,
    explanation:
      'Hem asitler hem bazlar suda iyonlarına ayrıştıkları için sulu çözeltileri elektrik akımını iletir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function AcidsBasesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AcidsBasesPageProps) {
  const [pH, setPH] = useState<number>(2);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, PhClass>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');
  const meta = getPhMeta(pH);
  const exactPreset = PH_PRESETS.find((p) => p.pH === pH);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = CLASSIFY_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = ACIDS_BASES_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = ACIDS_BASES_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const classLabel: Record<PhClass, string> = {
    acid: 'Asit',
    neutral: 'Nötr',
    base: 'Baz',
  };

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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Asitler ve Bazlar</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Asitler ve Bazlar
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            0–14 pH cetvelinde günlük hayat maddelerini test et; turnusol, fenolftalein,
            metil oranj ve mor lahana suyu ayıraç renklerini canlı gözlemle.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-4')}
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

      <MatterUnitNav active="acids-bases" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">pH Ölçeği</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
            0–6 Asit · 7 Nötr · 8–14 Baz
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Ortak Özellik</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Sulu çözelti elektriği iletir
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Nötralleşme</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Asit + Baz → Tuz + Su
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive pH Scale & Indicators */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli pH Cetveli ve Ayıraç Simülatörü
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Kaydırıcıyı hareket ettir veya bir madde seçerek ayıraçlarda oluşan renk
            değişimlerini karşılaştır.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums dark:text-slate-100">
                pH = {pH}
              </span>
              <span className="ml-3 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-bold text-emerald-800 dark:border-slate-800 dark:bg-slate-950 dark:text-emerald-300">
                {meta.label}
              </span>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{meta.ion}</span>
          </div>

          {/* 0..14 Visual Scale */}
          <div className="mt-4 overflow-x-auto">
            <div className="grid min-w-[420px] grid-cols-[repeat(15,minmax(0,1fr))] gap-0.5 overflow-hidden rounded-lg">
              {PH_SCALE_COLORS.map((hex, value) => (
                <button
                  key={`ph-${value}`}
                  type="button"
                  onClick={() => setPH(value)}
                  style={{ backgroundColor: hex }}
                  className={`flex h-11 items-center justify-center font-mono text-[11px] font-bold text-white transition-transform ${
                    pH === value ? 'ring-2 ring-slate-900 ring-inset scale-[1.06] z-10' : 'opacity-85 hover:opacity-100'
                  }`}
                  aria-label={`pH ${value}`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={14}
            value={pH}
            onChange={(e) => setPH(Number(e.target.value))}
            aria-label="pH değeri seçici"
            className="mt-3 w-full accent-emerald-700"
          />

          {/* Quick daily life chips */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {PH_PRESETS.map((preset) => {
              const active = preset.pH === pH;
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setPH(preset.pH)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {preset.name} ({preset.pH})
                </button>
              );
            })}
          </div>

          {exactPreset && (
            <p className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">{exactPreset.name}: </strong>
              {exactPreset.note}
            </p>
          )}

          {/* Indicator Readouts */}
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className={`rounded-lg border p-3.5 text-center ${meta.litmus.bg}`}>
              <p className="text-[11px] font-medium opacity-80">Turnusol Kâğıdı</p>
              <p className="mt-1 font-display text-sm font-bold">{meta.litmus.text}</p>
            </div>
            <div className={`rounded-lg border p-3.5 text-center ${meta.phenol.bg}`}>
              <p className="text-[11px] font-medium opacity-80">Fenolftalein</p>
              <p className="mt-1 font-display text-sm font-bold">{meta.phenol.text}</p>
            </div>
            <div className={`rounded-lg border p-3.5 text-center ${meta.methyl.bg}`}>
              <p className="text-[11px] font-medium opacity-80">Metil Oranj</p>
              <p className="mt-1 font-display text-sm font-bold">{meta.methyl.text}</p>
            </div>
            <div className={`rounded-lg border p-3.5 text-center ${meta.cabbage.bg}`}>
              <p className="text-[11px] font-medium opacity-80">Mor Lahana Suyu</p>
              <p className="mt-1 font-display text-sm font-bold">{meta.cabbage.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Comparison Table + Formulas + Acid Rain */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[460px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Özellik</th>
                <th className="px-4 py-3 font-semibold text-red-800 dark:text-red-300">Asitler</th>
                <th className="px-4 py-3 font-semibold text-blue-900 dark:text-blue-200">Bazlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                ['Suda verdiği iyon', 'H⁺ (hidrojen)', 'OH⁻ (hidroksit)'],
                ['Tat (tadılarak denenmez)', 'Ekşi', 'Acı'],
                ['Ele kayganlık hissi', 'Vermez', 'Verir'],
                ['Aşındırma etkisi', 'Metaller ve mermer (H₂ gazı çıkar)', 'Cam ve porseleni matlaştırır'],
                ['Turnusol kâğıdı', 'Maviyi kırmızıya çevirir', 'Kırmızıyı maviye çevirir'],
                ['Sulu çözelti elektriği', 'İletir (ortak özellik)', 'İletir (ortak özellik)'],
              ].map(([prop, acid, base]) => (
                <tr key={prop}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">{prop}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{acid}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{base}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Bilmen Gereken Formüller
            </h3>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="rounded-lg border border-red-100 bg-red-50/60 p-3">
                <p className="font-bold text-red-900 dark:text-red-200">Yaygın Asitler</p>
                <p className="mt-1 font-mono text-red-950 dark:text-red-100">
                  HCl (Tuz ruhu) · H₂SO₄ (Zaç yağı) · HNO₃ (Kezzap)
                </p>
              </div>
              <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-3 dark:bg-blue-950/30">
                <p className="font-bold text-blue-900 dark:text-blue-200">Yaygın Bazlar</p>
                <p className="mt-1 font-mono text-blue-950 dark:text-blue-100">
                  NaOH (Sud kostik) · KOH · Ca(OH)₂ · NH₃ (Amonyak*)
                </p>
              </div>
              <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-3 dark:bg-emerald-950/30">
                <p className="font-bold text-emerald-900 dark:text-emerald-200">Nötralleşme Tepkimesi</p>
                <p className="mt-1 font-mono text-emerald-950 dark:text-emerald-100">
                  HCl + NaOH → NaCl (tuz) + H₂O (su)
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
            <strong className="font-bold">Asit Yağmurları: </strong>
            Fosil yakıtların yanmasıyla çıkan <strong>CO₂, SO₂ ve NO₂</strong> gazları
            yağmur suyuyla birleşip asit oluşturur. Tarihi mermer eserleri, metal araçları
            ve bitki örtüsünü aşındırır.
          </div>
        </div>
      </section>

      {/* SECTION 3: Classification Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Sınıflandırma: Asit mi, Nötr mü, Baz mı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen 8 günlük hayat maddesini doğru sınıfıyla eşleştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{CLASSIFY_ITEMS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {CLASSIFY_ITEMS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.substance}</p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {(['acid', 'neutral', 'base'] as const).map((cat) => {
                    const selected = chosen === cat;
                    const correctOpt = cat === item.answer;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (correctOpt) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={cat}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: cat,
                          }))
                        }
                        className={`h-8 rounded-md border px-1 text-[11px] font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {classLabel[cat]}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-[11px] leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{item.explanation}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Asitler ve Bazlar Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{ACIDS_BASES_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 dark:text-emerald-300"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {ACIDS_BASES_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'chemical-reactions' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Kimyasal Tepkimeler
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'specific-heat' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Öz Isı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
