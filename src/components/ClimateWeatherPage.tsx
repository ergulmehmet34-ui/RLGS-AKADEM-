import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  CloudRain,
  CloudSnow,
  Droplets,
  Sun,
  Wind,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import BookletTopicTestsSection from './BookletTopicTestsSection';
import { FEN1_IH_TESTS } from '../data/bookletFen1Tests';

interface ClimateWeatherPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface PrecipitationItem {
  id: string;
  name: string;
  zone: 'high' | 'low';
  zoneLabel: string;
  phaseChange: string;
  tempCondition: string;
  description: string;
  exampleNote: string;
}

const PRECIPITATION_TYPES: PrecipitationItem[] = [
  {
    id: 'yagmur',
    name: 'Yağmur',
    zone: 'high',
    zoneLabel: 'Gökyüzüne Yakın',
    phaseChange: 'Yoğuşma (Gaz → Sıvı)',
    tempCondition: '0°C üstü hava katmanı',
    description:
      'Yükselen su buharının atmosferin soğuk katmanlarında yoğuşarak su damlacıkları hâlinde yeryüzüne düşmesidir.',
    exampleNote: 'LGS Notu: Damlacıklar bulut içinde birleşip ağırlaştığında yağmur olarak iner.',
  },
  {
    id: 'kar',
    name: 'Kar',
    zone: 'high',
    zoneLabel: 'Gökyüzüne Yakın',
    phaseChange: 'Kırağılaşma / Donma (Gaz → Katı)',
    tempCondition: '0°C ve altı',
    description:
      'Buluttaki su buharının 0°C’nin altındaki soğuk hava katmanında buz kristallerine dönüşerek yeryüzüne düşmesidir.',
    exampleNote: 'LGS Notu: Su buharı sıvı hâle geçmeden doğrudan katı kristallere dönüşebilir.',
  },
  {
    id: 'dolu',
    name: 'Dolu',
    zone: 'high',
    zoneLabel: 'Gökyüzüne Yakın',
    phaseChange: 'Ani Donma (Sıvı → Katı)',
    tempCondition: 'Güçlü yükselen hava + 0°C altı üst tabaka',
    description:
      'Isınarak hızla yükselen su damlacıklarının soğuk üst tabakada aniden donarak buz toplarına dönüşmesi ve yere düşmesidir.',
    exampleNote: 'LGS Notu: Genellikle ilkbahar ve yaz aylarındaki ani konveksiyonel hava olaylarında görülür.',
  },
  {
    id: 'cig',
    name: 'Çiğ',
    zone: 'low',
    zoneLabel: 'Yeryüzüne Yakın',
    phaseChange: 'Yoğuşma (Gaz → Sıvı)',
    tempCondition: '0°C üstü soğuk yüzeyler',
    description:
      'Yeryüzüne yakın su buharının gece soğuyan yaprak, toprak ve araç camları gibi yüzeylerde su damlacıkları oluşturmasıdır.',
    exampleNote: 'LGS Notu: Yağmurdan farkı gökyüzünde değil doğrudan soğuk zemin yüzeyinde oluşmasıdır.',
  },
  {
    id: 'kiragi',
    name: 'Kırağı',
    zone: 'low',
    zoneLabel: 'Yeryüzüne Yakın',
    phaseChange: 'Kırağılaşma (Gaz → Katı)',
    tempCondition: '0°C altı soğuk yüzeyler',
    description:
      'Havadaki su buharının 0°C’nin altındaki yüzeylere temas ederek sıvı hâle geçmeden doğrudan ince buz kristallerine dönüşmesidir.',
    exampleNote: 'LGS Notu: Soğuk sonbahar ve kış sabahlarında çimenler üzerinde beyaz ince tabaka olarak görülür.',
  },
  {
    id: 'sis',
    name: 'Sis',
    zone: 'low',
    zoneLabel: 'Yeryüzüne Yakın',
    phaseChange: 'Yoğuşma (Gaz → Çok küçük sıvı damlacıkları)',
    tempCondition: 'Sıcak-soğuk hava teması, yüksek nem',
    description:
      'Yeryüzüne temas eden nemli havanın soğuyarak çok küçük su damlacıkları ve kristaller hâlinde havada asılı kalmasıdır.',
    exampleNote: 'LGS Notu: Görüş mesafesini düşürür; bir nevi yere inmiş bulut olarak düşünülebilir.',
  },
];

interface ClassificationItem {
  id: string;
  statement: string;
  answer: 'iklim' | 'hava';
  reason: string;
}

const CLASSIFICATION_ITEMS: ClassificationItem[] = [
  {
    id: 'c1',
    statement: '“Antalya’da yazlar sıcak ve kurak, kışlar ılık ve yağışlı geçer.”',
    answer: 'iklim',
    reason: 'Uzun yıllar boyunca gözlemlenen genel ortalama durumu ifade eder.',
  },
  {
    id: 'c2',
    statement: '“Yarın öğleden sonra İstanbul’un kuzeyinde sağanak yağış bekleniyor.”',
    answer: 'hava',
    reason: 'Kısa süreli, dar alanlı ve tahmine dayalı bir atmosfer olayıdır.',
  },
  {
    id: 'c3',
    statement: '“Rize, Türkiye’nin en fazla yağış alan ili olarak bilinir.”',
    answer: 'iklim',
    reason: 'Onlarca yıllık düzenli ölçümlerin kesinleşmiş ortalamasıdır.',
  },
  {
    id: 'c4',
    statement: '“Bu sabah yoğun sis nedeniyle feribot seferleri geçici olarak durduruldu.”',
    answer: 'hava',
    reason: 'Günlük ve kısa sürede değişebilen yerel bir hava olayıdır.',
  },
  {
    id: 'c5',
    statement: '“İç Anadolu Bölgesi’nde karasal iklim etkileri hâkimdir.”',
    answer: 'iklim',
    reason: 'Geniş bir coğrafi bölgenin kalıcı ortalama koşullarını tanımlar.',
  },
  {
    id: 'c6',
    statement: '“Hafta sonu batıdan gelen rüzgârla sıcaklık 6°C düşebilir.”',
    answer: 'hava',
    reason: 'Değişkenlik gösteren kısa vadeli bir meteorolojik tahmindir.',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const CLIMATE_QUIZ: QuizItem[] = [
  {
    id: 'cq-1',
    stem: 'Rüzgârın oluşum yönü ile ilgili aşağıdakilerden hangisi her zaman doğrudur?',
    options: [
      'Alçak basınç alanından yüksek basınç alanına doğru eser.',
      'Sıcak bölgeden soğuk bölgeye doğru eser.',
      'Yüksek basınç (soğuk) alanından alçak basınç (sıcak) alanına doğru eser.',
      'Yalnızca gece saatlerinde denizden karaya doğru eser.',
    ],
    correctIndex: 2,
    explanation:
      'Soğuk havada tanecikler birbirine yaklaşarak alçalır (yüksek basınç). Sıcak havada tanecikler yükselir (alçak basınç). Rüzgâr daima yüksek basınçtan alçak basınca doğru yatay yönde eser.',
  },
  {
    id: 'cq-2',
    stem: 'Bir bölgede yükselici hava hareketi gözlemleniyorsa o bölge hakkında aşağıdakilerden hangisi söylenebilir?',
    options: [
      'Yüksek basınç alanıdır ve yağış ihtimali düşüktür.',
      'Alçak basınç alanıdır, bulut oluşumu ve yağış ihtimali yüksektir.',
      'Hava çevresine göre çok soğuktur ve gökyüzü tamamen açıktır.',
      'Rüzgâr bu bölgeden çevreye doğru eser.',
    ],
    correctIndex: 1,
    explanation:
      'Isınan hava yükselir ve yerde alçak basınç alanı oluşur. Yükselen nemli hava soğuyarak yoğuştuğu için bulutlanma ve yağış görülme ihtimali yüksektir.',
  },
  {
    id: 'cq-3',
    stem: 'Aşağıdaki eşleştirmelerden hangisi bilim dalı ve uzmanlık alanı açısından doğrudur?',
    options: [
      'Klimatoloji — Günlük hava tahminleri yapar',
      'Meteorolog — 35–40 yıllık ortalama verileri kesinleştirir',
      'Klimatolog — Uzun yıllar ortalamasına dayalı iklim verilerini inceler',
      'Meteoroloji — Yalnızca küresel ısınmayı araştırır',
    ],
    correctIndex: 2,
    explanation:
      'İklim bilimi klimatoloji, uzmanı klimatologdur. Hava olaylarını ve kısa vadeli tahminleri inceleyen bilim dalı ise meteoroloji, uzmanı meteorologdur.',
  },
  {
    id: 'cq-4',
    stem: 'Aşağıdaki yağış ve yoğuşma türlerinden hangisi yeryüzüne yakın katmanda oluşur ve sıvı hâle geçmeden gerçekleşir?',
    options: ['Yağmur', 'Çiğ', 'Kırağı', 'Dolu'],
    correctIndex: 2,
    explanation:
      'Kırağı, yeryüzüne yakın su buharının 0°C’nin altındaki yüzeylere temas ederek doğrudan buz kristallerine dönüşmesidir (kırağılaşma).',
  },
  {
    id: 'cq-5',
    stem: 'Küresel iklim değişikliğini yavaşlatmak amacıyla alınabilecek önlemlerden hangisi en etkilidir?',
    options: [
      'Fosil yakıt kullanımını artırarak sanayiyi hızlandırmak',
      'Yenilenebilir enerji kaynaklarına (güneş, rüzgâr) geçişi yaygınlaştırmak',
      'Orman alanlarını tarım ve konut alanına dönüştürmek',
      'Bireysel araç kullanımını teşvik etmek',
    ],
    correctIndex: 1,
    explanation:
      'Fosil yakıtlar sera gazı salınımını artırarak küresel ısınmayı hızlandırır. Güneş ve rüzgâr gibi temiz yenilenebilir enerji kaynakları sera etkisini azaltmada temel çözümdür.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ClimateWeatherPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ClimateWeatherPageProps) {
  const [tempA, setTempA] = useState(14);
  const [tempB, setTempB] = useState(30);
  const [selectedPrecipId, setSelectedPrecipId] = useState<string>('yagmur');
  const [precipFilter, setPrecipFilter] = useState<'all' | 'high' | 'low'>('all');
  const [classAnswers, setClassAnswers] = useState<Record<string, 'iklim' | 'hava'>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const sim = useMemo(() => {
    const delta = tempB - tempA;
    const absDelta = Math.abs(delta);
    const isBalanced = absDelta <= 1;
    const aIsHigh = delta > 1; // A is colder → High pressure at A, Low pressure at B
    const windSpeedLabel =
      absDelta <= 1
        ? 'Durgun hava'
        : absDelta <= 7
          ? 'Hafif esinti'
          : absDelta <= 15
            ? 'Orta şiddette rüzgâr'
            : 'Kuvvetli rüzgâr';

    return {
      delta,
      absDelta,
      isBalanced,
      aIsHigh,
      windDirectionText: isBalanced
        ? 'Basınçlar eşit — rüzgâr oluşmaz'
        : aIsHigh
          ? 'Rüzgâr: A → B (Y.B. → A.B.)'
          : 'Rüzgâr: B → A (Y.B. → A.B.)',
      windSpeedLabel,
      regionA: {
        pressure: isBalanced ? 'Dengede' : aIsHigh ? 'Yüksek Basınç (Y.B.)' : 'Alçak Basınç (A.B.)',
        movement: isBalanced ? 'Yatay / Sakin' : aIsHigh ? 'Alçalıcı hava' : 'Yükselici hava',
        weather: isBalanced ? 'Parçalı az bulutlu' : aIsHigh ? 'Açık ve güneşli' : 'Bulutlu / yağış ihtimali',
      },
      regionB: {
        pressure: isBalanced ? 'Dengede' : aIsHigh ? 'Alçak Basınç (A.B.)' : 'Yüksek Basınç (Y.B.)',
        movement: isBalanced ? 'Yatay / Sakin' : aIsHigh ? 'Yükselici hava' : 'Alçalıcı hava',
        weather: isBalanced ? 'Parçalı az bulutlu' : aIsHigh ? 'Bulutlu / yağış ihtimali' : 'Açık ve güneşli',
      },
    };
  }, [tempA, tempB]);

  const filteredPrecip = useMemo(() => {
    if (precipFilter === 'all') return PRECIPITATION_TYPES;
    return PRECIPITATION_TYPES.filter((p) => p.zone === precipFilter);
  }, [precipFilter]);

  const activePrecip =
    PRECIPITATION_TYPES.find((p) => p.id === selectedPrecipId) ?? PRECIPITATION_TYPES[0];

  const isUnitDone = progress.completedUnitIds.includes('fen-1');
  const classAnswered = Object.keys(classAnswers).length;
  const classCorrect = CLASSIFICATION_ITEMS.filter(
    (item) => classAnswers[item.id] === item.answer
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = CLIMATE_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
        <span className="text-slate-900 dark:text-slate-100">İklim ve Hava Olayları</span>
      </div>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            8. Sınıf Fen Bilimleri · 1. Ünite Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            İklim ve Hava Olayları
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Sıcaklık farkının alçak ve yüksek basınç alanlarını nasıl oluşturduğunu, rüzgârın
            yönünü, yağış türlerini ve iklim ile hava olayı arasındaki temel farkları
            uygulamalı olarak keşfet.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'seasons' })}
            className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Mevsimlerin Oluşumu
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('fen-1')}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap ${
              isUnitDone
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            {isUnitDone ? 'Ünite Tamamlandı' : 'Tamamlandı İşaretle'}
          </button>
        </div>
      </div>

      {/* TWO-ZONE WIND & PRESSURE SIMULATOR */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <Wind className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Basınç ve Rüzgâr Simülatörü
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-800 tabular-nums dark:text-slate-200">
                ΔT = {sim.absDelta}°C
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTempA(14);
                  setTempB(30);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Gündüz (B sıcak)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTempA(28);
                  setTempB(10);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Gece (A sıcak)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTempA(20);
                  setTempB(20);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Eşitle
              </button>
            </div>
          </div>

          {/* Interactive Cross-Section SVG */}
          <div className="relative flex-1 bg-slate-50 dark:bg-slate-800/70">
            <svg
              viewBox="0 0 720 340"
              className="h-full w-full min-h-[260px]"
              role="img"
              aria-label="İki bölge arasındaki sıcaklık farkına göre yüksek basınç, alçak basınç ve rüzgâr yönü şeması"
            >
              {/* Sky backdrop split smoothly */}
              <rect
                x="0"
                y="0"
                width="360"
                height="265"
                fill={
                  sim.isBalanced ? '#EFF6FF' : sim.aIsHigh ? '#E0F2FE' : '#FEF3C7'
                }
                fillOpacity="0.65"
              />
              <rect
                x="360"
                y="0"
                width="360"
                height="265"
                fill={
                  sim.isBalanced ? '#EFF6FF' : sim.aIsHigh ? '#FEF3C7' : '#E0F2FE'
                }
                fillOpacity="0.65"
              />

              {/* Ground */}
              <rect x="0" y="265" width="360" height="75" fill="#CBD5E1" />
              <rect x="360" y="265" width="360" height="75" fill="#94A3B8" fillOpacity="0.55" />
              <line x1="0" y1="265" x2="720" y2="265" stroke="#64748B" strokeWidth="1.5" />
              <line
                x1="360"
                y1="0"
                x2="360"
                y2="340"
                stroke="#94A3B8"
                strokeDasharray="5 5"
                strokeWidth="1"
              />

              {/* Region A Sky Graphic */}
              {!sim.isBalanced && sim.aIsHigh && (
                <g transform="translate(180, 74)">
                  <circle r="24" fill="#FBBF24" />
                  <circle r="34" fill="#FDE68A" fillOpacity="0.35" />
                </g>
              )}
              {!sim.isBalanced && !sim.aIsHigh && (
                <g transform="translate(180, 74)">
                  <path
                    d="M -46 10 A 18 18 0 0 1 -28 -8 A 24 24 0 0 1 18 -10 A 18 18 0 0 1 46 10 Z"
                    fill="#64748B"
                    fillOpacity="0.72"
                  />
                  <line x1="-22" y1="18" x2="-28" y2="34" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="0" y1="20" x2="-6" y2="36" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="22" y1="18" x2="16" y2="34" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              )}

              {/* Region B Sky Graphic */}
              {!sim.isBalanced && !sim.aIsHigh && (
                <g transform="translate(540, 74)">
                  <circle r="24" fill="#FBBF24" />
                  <circle r="34" fill="#FDE68A" fillOpacity="0.35" />
                </g>
              )}
              {!sim.isBalanced && sim.aIsHigh && (
                <g transform="translate(540, 74)">
                  <path
                    d="M -46 10 A 18 18 0 0 1 -28 -8 A 24 24 0 0 1 18 -10 A 18 18 0 0 1 46 10 Z"
                    fill="#64748B"
                    fillOpacity="0.72"
                  />
                  <line x1="-22" y1="18" x2="-28" y2="34" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="0" y1="20" x2="-6" y2="36" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="22" y1="18" x2="16" y2="34" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              )}

              {/* Vertical Air Arrows — Region A */}
              {!sim.isBalanced && (
                <g stroke={sim.aIsHigh ? '#0369A1' : '#DC2626'} strokeWidth="3.2" strokeLinecap="round">
                  {sim.aIsHigh ? (
                    <>
                      <line x1="150" y1="128" x2="150" y2="215" />
                      <polyline points="142,205 150,217 158,205" fill="none" />
                      <line x1="210" y1="128" x2="210" y2="215" />
                      <polyline points="202,205 210,217 218,205" fill="none" />
                    </>
                  ) : (
                    <>
                      <line x1="150" y1="218" x2="150" y2="128" />
                      <polyline points="142,138 150,126 158,138" fill="none" />
                      <line x1="210" y1="218" x2="210" y2="128" />
                      <polyline points="202,138 210,126 218,138" fill="none" />
                    </>
                  )}
                </g>
              )}

              {/* Vertical Air Arrows — Region B */}
              {!sim.isBalanced && (
                <g stroke={sim.aIsHigh ? '#DC2626' : '#0369A1'} strokeWidth="3.2" strokeLinecap="round">
                  {sim.aIsHigh ? (
                    <>
                      <line x1="510" y1="218" x2="510" y2="128" />
                      <polyline points="502,138 510,126 518,138" fill="none" />
                      <line x1="570" y1="218" x2="570" y2="128" />
                      <polyline points="562,138 570,126 578,138" fill="none" />
                    </>
                  ) : (
                    <>
                      <line x1="510" y1="128" x2="510" y2="215" />
                      <polyline points="502,205 510,217 518,205" fill="none" />
                      <line x1="570" y1="128" x2="570" y2="215" />
                      <polyline points="562,205 570,217 578,205" fill="none" />
                    </>
                  )}
                </g>
              )}

              {/* Horizontal Wind Arrow */}
              {!sim.isBalanced && (
                <g>
                  <line
                    x1={sim.aIsHigh ? 255 : 465}
                    y1="232"
                    x2={sim.aIsHigh ? 465 : 255}
                    y2="232"
                    stroke="#0F2D59"
                    strokeWidth={Math.min(7, 2.5 + sim.absDelta * 0.14)}
                    strokeLinecap="round"
                  />
                  {sim.aIsHigh ? (
                    <polyline
                      points="450,220 468,232 450,244"
                      fill="none"
                      stroke="#0F2D59"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <polyline
                      points="270,220 252,232 270,244"
                      fill="none"
                      stroke="#0F2D59"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  <rect x="306" y="196" width="108" height="24" rx="6" fill="#0F2D59" />
                  <text
                    x="360"
                    y="212"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    Rüzgâr {sim.aIsHigh ? '→' : '←'}
                  </text>
                </g>
              )}

              {sim.isBalanced && (
                <g>
                  <rect x="255" y="148" width="210" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
                  <text
                    x="360"
                    y="170"
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="12"
                    fontWeight="600"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Sıcaklıklar eşit · Rüzgâr oluşmaz
                  </text>
                </g>
              )}

              {/* Ground Region Labels */}
              <text
                x="180"
                y="296"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="14"
                fontWeight="700"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                A Bölgesi · {tempA}°C
              </text>
              <text
                x="180"
                y="318"
                textAnchor="middle"
                fill="#334155"
                fontSize="12"
                fontWeight="600"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {sim.regionA.pressure}
              </text>

              <text
                x="540"
                y="296"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="14"
                fontWeight="700"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                B Bölgesi · {tempB}°C
              </text>
              <text
                x="540"
                y="318"
                textAnchor="middle"
                fill="#334155"
                fontSize="12"
                fontWeight="600"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {sim.regionB.pressure}
              </text>
            </svg>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 gap-5 border-t border-slate-100 bg-white px-5 py-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="temp-a-slider" className="font-semibold text-slate-800 dark:text-slate-200">
                  A Bölgesi Sıcaklığı
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {tempA}°C
                </span>
              </div>
              <input
                id="temp-a-slider"
                type="range"
                min={0}
                max={40}
                value={tempA}
                onChange={(e) => setTempA(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F2D59]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="temp-b-slider" className="font-semibold text-slate-800 dark:text-slate-200">
                  B Bölgesi Sıcaklığı
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {tempB}°C
                </span>
              </div>
              <input
                id="temp-b-slider"
                type="range"
                min={0}
                max={40}
                value={tempB}
                onChange={(e) => setTempB(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F2D59]"
              />
            </div>
          </div>
        </div>

        {/* Right Live Readout Deck */}
        <aside className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Canlı Basınç Analizi</p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {sim.windDirectionText}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{sim.windSpeedLabel}</p>

            <div className="mt-5 space-y-3">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">A Bölgesi</span>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {tempA}°C
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {sim.regionA.pressure}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {sim.regionA.movement} · {sim.regionA.weather}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">B Bölgesi</span>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {tempB}°C
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {sim.regionB.pressure}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {sim.regionB.movement} · {sim.regionB.weather}
                </p>
              </div>
            </div>
          </div>

          <p className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <strong>Kural:</strong> Sıcaklık arttıkça hava genleşip yükselir (Alçak Basınç).
            Sıcaklık düştükçe hava sıkışıp alçalır (Yüksek Basınç). Rüzgâr her zaman{' '}
            <strong>soğuk (Y.B.) bölgeden sıcak (A.B.) bölgeye</strong> doğru eser.
          </p>
        </aside>
      </section>

      {/* SECTION 2: Precipitation Types Explorer */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hava Olayları</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Yağış ve Yoğuşma Türleri
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Oluşum katmanı filtresi"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'all', label: 'Tümü (6)' },
                { id: 'high', label: 'Gökyüzüne Yakın (3)' },
                { id: 'low', label: 'Yeryüzüne Yakın (3)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={precipFilter === tab.id}
                onClick={() => {
                  setPrecipFilter(tab.id);
                  const first = PRECIPITATION_TYPES.find(
                    (p) => tab.id === 'all' || p.zone === tab.id
                  );
                  if (first) setSelectedPrecipId(first.id);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  precipFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
            {filteredPrecip.map((item) => {
              const active = item.id === activePrecip.id;
              const Icon =
                item.id === 'yagmur'
                  ? CloudRain
                  : item.id === 'kar'
                    ? CloudSnow
                    : item.id === 'dolu'
                      ? Cloud
                      : item.id === 'cig'
                        ? Droplets
                        : item.id === 'kiragi'
                          ? CloudSnow
                          : Sun;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPrecipId(item.id)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-blue-50/50 text-slate-950'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-600'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${active ? 'text-[#0F2D59] dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span className="mt-3 font-display text-base font-bold">
                    {item.name}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.zoneLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {activePrecip.zoneLabel} · {activePrecip.phaseChange}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              {activePrecip.name}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activePrecip.description}
            </p>
            <dl className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-xs dark:border-slate-700/80">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Sıcaklık Koşulu</dt>
                <dd className="font-medium text-slate-900 text-right dark:text-slate-100">
                  {activePrecip.tempCondition}
                </dd>
              </div>
              <div className="pt-1 text-slate-600 dark:text-slate-400">{activePrecip.exampleNote}</div>
            </dl>
          </div>
        </div>
      </section>

      {/* SECTION 3: Climate vs Weather Comparison Table */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          İklim ve Hava Olayı Karşılaştırma Tablosu
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Özellik</th>
                <th className="px-5 py-3.5">İklim</th>
                <th className="px-5 py-3.5">Hava Olayları</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Zaman Aralığı</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Uzun yıllar (35–40 yıl ortalaması)</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Kısa süreli (saatlik, günlük, haftalık)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Kapsadığı Alan</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Geniş coğrafi bölgeler</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Dar alanlar (il, ilçe, mahalle)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Kesinlik Durumu</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Kesinlik bildirir, değişimi yavaştır</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Tahmine dayalıdır, değişkenlik yüksektir</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Bilim Dalı</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Klimatoloji</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Meteoroloji</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Uzman Unvanı</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Klimatolog (İklim bilimci)</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">Meteorolog (Hava tahmin uzmanı)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">İfade Biçimi</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">“kurak, yağışlı, ılıman, soğuk”</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">“güneşli, sisli, rüzgârlı, sağanak”</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 4: Interactive Statement Classifier */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İklim mi, Hava Olayı mı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {classAnswered} / {CLASSIFICATION_ITEMS.length} sınıflandırıldı
              {classAnswered > 0 ? ` · ${classCorrect} doğru` : ''}
            </p>
          </div>
          {classAnswered > 0 && (
            <button
              type="button"
              onClick={() => setClassAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CLASSIFICATION_ITEMS.map((item) => {
            const chosen = classAnswers[item.id];
            const isAnswered = chosen !== undefined;
            const isRight = chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  {item.statement}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  {(['iklim', 'hava'] as const).map((choice) => {
                    const selected = chosen === choice;
                    const label = choice === 'iklim' ? 'İklim' : 'Hava Olayı';
                    let btnStyle =
                      'border-slate-300 bg-white text-slate-800 hover:bg-slate-50';
                    if (isAnswered) {
                      if (item.answer === choice) {
                        btnStyle = 'border-emerald-300 bg-emerald-50 text-emerald-800';
                      } else if (selected) {
                        btnStyle = 'border-red-300 bg-red-50 text-red-800';
                      } else {
                        btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setClassAnswers((prev) => ({ ...prev, [item.id]: choice }))
                        }
                        className={`h-9 flex-1 rounded-lg border text-xs font-semibold transition-colors disabled:cursor-default ${btnStyle}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong className={isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isRight ? 'Doğru: ' : 'Yanlış: '}
                    </strong>
                    {item.reason}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Greenhouse Effect & Global Climate Change */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Güncel Çevre Bilinci</p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Sera Etkisi ve Küresel İklim Değişikliği
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              01. Nedenleri
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Kömür, petrol ve doğal gaz gibi fosil yakıtların yakılmasıyla atmosferde
              karbondioksit (CO₂) ve metan gibi sera gazlarının birikmesi.
            </p>
          </div>
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              02. Etkileri
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Buzulların erimesi, deniz seviyesinin yükselmesi, kuraklık, sel ve aşırı
              hava olaylarının sıklığının artması.
            </p>
          </div>
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              03. Çözüm Önerileri
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Güneş ve rüzgâr gibi yenilenebilir enerjilerin tercih edilmesi, enerji
              tasarrufu, geri dönüşüm ve ormanların korunması.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: Mini LGS Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İklim ve Hava Olayları Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered} / {CLIMATE_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </p>
          </div>
          {quizAnswered > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Testi Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {CLIMATE_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Fen Bilimleri (İklim ve Hava Olayları)
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isCorrect
                        ? 'Doğru. '
                        : `Yanlış (Doğru: ${OPTION_LETTERS[q.correctIndex]}). `}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <BookletTopicTestsSection
        storageKey="rlgs-booklet-fen1-ih"
        sectionTitle="Kitapçık Konu Testleri · İklim ve Hava Hareketleri"
        sectionSubtitle="Fen Bilimleri 1. Ünite kitapçığındaki 3 konu testi (24 soru · tüm şekiller, tablolar ve konuşmalarla)"
        tests={FEN1_IH_TESTS}
        accentHex="#047857"
      />

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'seasons' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Mevsimlerin Oluşumu
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'dna' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: DNA ve Genetik Kod
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
