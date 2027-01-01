import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface VisualReadingPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'grafik' | 'infografik' | 'test';

const STEPS = [
  {
    step: '01',
    title: 'Başlığı ve Birimi Oku',
    desc: 'Grafik neyi gösteriyor? Sayılar adet mi, dakika mı, yoksa yüzde (%) mi? Önce bunu netleştir.',
  },
  {
    step: '02',
    title: 'Renk Göstergesini Kontrol Et',
    desc: 'Birden fazla seri varsa (örneğin Kız / Erkek) renklerin veya sembollerin hangisine ait olduğunu doğrula.',
  },
  {
    step: '03',
    title: 'Uç Değerlere ve Eğilime Bak',
    desc: 'En yüksek, en düşük değerleri ve en sert artış / azalış aralıklarını işaretle.',
  },
  {
    step: '04',
    title: 'Veri Dışına Çıkma',
    desc: 'Görselde yazmayan nedenleri, gelecek tahminlerini veya kişisel yorumları “kesin bilgi” olarak kabul etme.',
  },
];

const CHART_CHECKS = [
  {
    id: 'bar',
    title: 'Sütun Grafiği · Haftalık Ortalama Okuma Süresi (Saat)',
    subtitle: 'Sınıflara göre günlük ortalama değil, haftalık toplam okuma saati verilmiştir.',
    statements: [
      {
        id: 'b1',
        text: 'En fazla okuma süresi 8-C sınıfına aittir.',
        answer: true,
        note: 'Doğru! 8-C sınıfı 10 saat ile grafikteki en yüksek sütundur.',
      },
      {
        id: 'b2',
        text: '8-B sınıfı, 8-A sınıfından daha fazla kitap okumuştur.',
        answer: false,
        note: 'Yanlış! Grafik kitap sayısını değil okuma süresini (saat) gösterir; ayrıca 8-B (5 sa) < 8-A (7 sa).',
      },
      {
        id: 'b3',
        text: '8-C sınıfının okuma süresi, 8-B sınıfının tam iki katıdır.',
        answer: true,
        note: 'Doğru! 10 saat ÷ 5 saat = 2 kat.',
      },
    ],
  },
  {
    id: 'line',
    title: 'Çizgi Grafiği · Kütüphane Ziyaretçi Sayısı (Ocak–Haziran)',
    subtitle: 'Altı aylık dönem boyunca aynı kütüphaneye gelen aylık ziyaretçi sayıları:',
    statements: [
      {
        id: 'l1',
        text: 'Ziyaretçi sayısında en büyük artış Mart–Nisan arasındadır.',
        answer: true,
        note: 'Doğru! 140 → 230 (+90 kişi) en dik yükseliştir.',
      },
      {
        id: 'l2',
        text: 'Altı ay boyunca ziyaretçi sayısı sürekli artmıştır.',
        answer: false,
        note: 'Yanlış! Şubat–Mart (180 → 140) ve Mayıs–Haziran (250 → 210) aralıklarında düşüş vardır.',
      },
      {
        id: 'l3',
        text: 'En az ziyaretçi Ocak ayında, en fazla ziyaretçi Mayıs ayında gelmiştir.',
        answer: true,
        note: 'Doğru! Ocak: 120 kişi (en düşük), Mayıs: 250 kişi (en yüksek).',
      },
    ],
  },
  {
    id: 'pie',
    title: 'Daire Grafiği · Okul Kitaplığındaki Tür Dağılımı (%)',
    subtitle: 'Toplam 400 kitabın türlere göre yüzdesel dağılımı:',
    statements: [
      {
        id: 'p1',
        text: 'Roman sayısı, Öykü ve Şiir sayılarının toplamına eşittir.',
        answer: true,
        note: 'Doğru! Roman %40 = Öykü (%25) + Şiir (%15).',
      },
      {
        id: 'p2',
        text: 'Kitaplıkta tam 80 adet Bilim kitabı vardır.',
        answer: true,
        note: 'Doğru! 400 × %20 = 80 kitap.',
      },
      {
        id: 'p3',
        text: 'Öğrenciler en çok Roman okumaktan hoşlanır.',
        answer: false,
        note: 'Yanlış! Grafik ödünç alma veya beğeniyi değil, yalnızca kitaplıktaki sayısal dağılımı gösterir.',
      },
    ],
  },
];

const POSTER_CHECKS = [
  {
    id: 'i1',
    text: 'Fuar hafta sonu da dâhil olmak üzere üç gün açık kalacaktır.',
    answer: true,
    note: 'Doğru! Cuma, Cumartesi ve Pazar olmak üzere 3 gün.',
  },
  {
    id: 'i2',
    text: 'Yazar söyleşisine katılmak için önceden ücret ödemek gerekir.',
    answer: false,
    note: 'Yanlış! Afişte tüm etkinliklerin ücretsiz olduğu açıkça yazıyor.',
  },
  {
    id: 'i3',
    text: 'İlkokul öğrencileri de kitap değişim köşesinden yararlanabilir.',
    answer: false,
    note: 'Yanlış! Kitap değişim köşesi 5–8. sınıflar için belirtilmiştir.',
  },
];

const ENERGY_CHECKS = [
  {
    id: 'e1',
    text: 'LED ampul aynı parlaklıkta klasik ampule göre çok daha az enerji harcar.',
    answer: true,
    note: 'Doğru! Yıllık 15 kWh vs. 90 kWh.',
  },
  {
    id: 'e2',
    text: 'Tasarruflu ampulün ömrü, LED ampulden daha uzundur.',
    answer: false,
    note: 'Yanlış! LED 25.000 saat, tasarruflu ampul 10.000 saattir.',
  },
  {
    id: 'e3',
    text: 'Klasik ampulün yıllık tüketimi, LED ampulün 6 katıdır.',
    answer: true,
    note: 'Doğru! 90 ÷ 15 = 6 kat.',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  visualType: 'bar' | 'line' | 'pie' | 'table' | 'poster' | 'ratio';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    visualType: 'bar',
    stem: 'Yukarıdaki haftalık okuma süresi sütun grafiğine göre aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'En çok kitap bitiren sınıf 8-C’dir.',
      '8-D sınıfı, 8-B sınıfından 3 saat fazla okumuştur.',
      '8-A sınıfı yalnızca roman okumuştur.',
      '8-B sınıfında hiç okuma yapılmamıştır.',
    ],
    correctIndex: 1,
    explanation: '8-D (8 sa) − 8-B (5 sa) = 3 saat fark grafikten doğrudan okunur.',
  },
  {
    id: 2,
    visualType: 'line',
    stem: 'Kütüphane ziyaretçi çizgi grafiğinde hangi iki ay arasında ziyaretçi sayısı azalmıştır?',
    options: [
      'Ocak – Şubat',
      'Mart – Nisan',
      'Nisan – Mayıs',
      'Mayıs – Haziran',
    ],
    correctIndex: 3,
    explanation: 'Mayıs’ta 250 olan sayı Haziran’da 210’a düşmüştür.',
  },
  {
    id: 3,
    visualType: 'pie',
    stem: '400 kitaplık okul kitaplığı daire grafiğine göre Öykü kitaplarının sayısı kaçtır?',
    options: ['60', '80', '100', '160'],
    correctIndex: 2,
    explanation: '400 × %25 = 100 adet Öykü kitabı.',
  },
  {
    id: 4,
    visualType: 'table',
    stem: 'Aynı parlaklıkta 1 klasik ampul yerine 1 LED ampul kullanıldığında yılda kaç kWh tasarruf edilir?',
    options: ['15 kWh', '35 kWh', '60 kWh', '75 kWh'],
    correctIndex: 3,
    explanation: '90 kWh − 15 kWh = 75 kWh yıllık tasarruf sağlanır.',
  },
  {
    id: 5,
    visualType: 'poster',
    stem: 'Afişte verilen bilgilere göre aşağıdakilerden hangisine ulaşılamaz?',
    options: [
      'Etkinliklerin başlangıç ve bitiş saatlerine',
      'Fuarın düzenleneceği gün sayısına',
      'Söyleşiye gelecek yazarın yaşına',
      'Kitap değişim köşesinin hedef sınıf düzeyine',
    ],
    correctIndex: 2,
    explanation: 'Afişte saat, gün sayısı ve sınıf düzeyi var; yazarın yaşı yer almıyor.',
  },
  {
    id: 6,
    visualType: 'ratio',
    stem: 'Bir ankette 200 öğrencinin %35’i voleybol, %45’i basketbol, %20’si satranç seçtiyse aşağıdakilerden hangisi yanlıştır?',
    options: [
      'Basketbol seçenlerin sayısı 90’dır.',
      'Voleybol seçenler, satranç seçenlerden 30 kişi fazladır.',
      'En az tercih edilen etkinlik satrançtır.',
      'Ankete katılan kız öğrencilerin sayısı erkeklerden fazladır.',
    ],
    correctIndex: 3,
    explanation:
      'Verilerde cinsiyet dağılımı paylaşılmadığı için D seçeneğine ulaşılamaz.',
  },
];

function BarSvg() {
  const data = [
    { label: '8-A', val: 7 },
    { label: '8-B', val: 5 },
    { label: '8-C', val: 10 },
    { label: '8-D', val: 8 },
  ];
  return (
    <svg viewBox="0 0 420 175" className="mx-auto h-auto w-full max-w-[440px]">
      <rect x="0" y="0" width="420" height="175" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
      {[0, 2, 4, 6, 8, 10, 12].map((t) => {
        const y = 142 - (t / 12) * 112;
        return (
          <g key={t}>
            <line x1="42" y1={y} x2="394" y2={y} stroke={t === 0 ? '#334155' : '#E2E8F0'} strokeWidth={t === 0 ? '1.5' : '1'} />
            <text x="34" y={y + 3.5} textAnchor="end" fontSize="9.5" fill="#64748B">{t}</text>
          </g>
        );
      })}
      {data.map((d, i) => {
        const x = 68 + i * 82;
        const h = (d.val / 12) * 112;
        return (
          <g key={d.label}>
            <rect x={x} y={142 - h} width="38" height={h} rx="3" fill={d.label === '8-C' ? '#BE123C' : '#0F2D59'} />
            <text x={x + 19} y={136 - h} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
              {d.val} sa
            </text>
            <text x={x + 19} y="159" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LineSvg() {
  const pts = [
    { m: 'Oca', v: 120 },
    { m: 'Şub', v: 180 },
    { m: 'Mar', v: 140 },
    { m: 'Nis', v: 230 },
    { m: 'May', v: 250 },
    { m: 'Haz', v: 210 },
  ];
  const coords = pts.map((p, i) => ({
    x: 56 + i * 64,
    y: 142 - (p.v / 280) * 110,
    ...p,
  }));
  return (
    <svg viewBox="0 0 430 175" className="mx-auto h-auto w-full max-w-[440px]">
      <rect x="0" y="0" width="430" height="175" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
      {[0, 70, 140, 210, 280].map((t) => {
        const y = 142 - (t / 280) * 110;
        return (
          <g key={t}>
            <line x1="42" y1={y} x2="404" y2={y} stroke={t === 0 ? '#334155' : '#E2E8F0'} strokeWidth={t === 0 ? '1.5' : '1'} />
            <text x="36" y={y + 3.5} textAnchor="end" fontSize="9.5" fill="#64748B">{t}</text>
          </g>
        );
      })}
      <polyline
        fill="none"
        stroke="#BE123C"
        strokeWidth="2.5"
        points={coords.map((c) => `${c.x},${c.y}`).join(' ')}
      />
      {coords.map((c) => (
        <g key={c.m}>
          <circle cx={c.x} cy={c.y} r="4.5" fill="#BE123C" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={c.x} y={c.y - 9} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
            {c.v}
          </text>
          <text x={c.x} y="159" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
            {c.m}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PieSvg() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-700 dark:bg-slate-800/40">
      <svg viewBox="0 0 180 180" className="h-40 w-40">
        {/* Roman 40% (0..144 deg) */}
        <path d="M90 90 L90 12 A78 78 0 0 1 135.8 153.1 Z" fill="#BE123C" />
        {/* Öykü 25% (144..234 deg) */}
        <path d="M90 90 L135.8 153.1 A78 78 0 0 1 26.9 135.8 Z" fill="#0F2D59" />
        {/* Bilim 20% (234..306 deg) */}
        <path d="M90 90 L26.9 135.8 A78 78 0 0 1 26.9 44.2 Z" fill="#047857" />
        {/* Şiir 15% (306..360 deg) */}
        <path d="M90 90 L26.9 44.2 A78 78 0 0 1 90 12 Z" fill="#D97706" />
        <circle cx="90" cy="90" r="26" fill="#FFFFFF" />
        <text x="90" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">
          400
        </text>
      </svg>
      <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-xs bg-[#BE123C]" /> Roman: %40</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-xs bg-[#0F2D59]" /> Öykü: %25</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-xs bg-[#047857]" /> Bilim: %20</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-xs bg-[#D97706]" /> Şiir: %15</li>
      </ul>
    </div>
  );
}

function PosterMini() {
  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-4 text-xs leading-relaxed text-slate-800 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-slate-200">
      <p className="font-display text-sm font-extrabold text-[#BE123C] dark:text-rose-400">
        Okul Kitap Fuarı ve Yazar Söyleşisi
      </p>
      <p className="mt-1"><strong>Tarih:</strong> Cuma – Cumartesi – Pazar · <strong>Saat:</strong> 10.00–17.00</p>
      <p><strong>Giriş & Söyleşiler:</strong> Tüm etkinlikler ücretsizdir.</p>
      <p><strong>Kitap Değişim Köşesi:</strong> 5–8. sınıf öğrencilerine açıktır.</p>
    </div>
  );
}

function EnergyTableMini() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[380px] border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Ampul Türü</th>
            <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Yıllık Tüketim</th>
            <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Ortalama Ömür</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-200 px-3 py-2 font-semibold dark:border-slate-700">LED Ampul</td>
            <td className="border border-slate-200 px-3 py-2 font-mono dark:border-slate-700">15 kWh</td>
            <td className="border border-slate-200 px-3 py-2 font-mono dark:border-slate-700">25.000 saat</td>
          </tr>
          <tr className="bg-slate-50/50 dark:bg-slate-800/30">
            <td className="border border-slate-200 px-3 py-2 font-semibold dark:border-slate-700">Tasarruflu Ampul</td>
            <td className="border border-slate-200 px-3 py-2 font-mono dark:border-slate-700">25 kWh</td>
            <td className="border border-slate-200 px-3 py-2 font-mono dark:border-slate-700">10.000 saat</td>
          </tr>
          <tr>
            <td className="border border-slate-200 px-3 py-2 font-semibold dark:border-slate-700">Klasik Ampul</td>
            <td className="border border-slate-200 px-3 py-2 font-mono dark:border-slate-700">90 kWh</td>
            <td className="border border-slate-200 px-3 py-2 font-mono dark:border-slate-700">1.000 saat</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function VisualReadingPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: VisualReadingPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-3');

  const quizScore = useMemo(
    () =>
      QUIZ_ITEMS.reduce(
        (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [quizAnswers]
  );

  const renderTFList = (
    items: { id: string; text: string; answer: boolean; note: string }[]
  ) => (
    <div className="mt-4 space-y-2.5">
      {items.map((item) => {
        const picked = tfAnswers[item.id];
        const answered = picked !== undefined;
        const isCorrect = picked === item.answer;
        return (
          <div
            key={item.id}
            className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                {item.text}
              </p>
              <div className="flex shrink-0 gap-2">
                {[
                  { val: true, label: 'Doğru' },
                  { val: false, label: 'Yanlış' },
                ].map((btn) => {
                  const isSel = picked === btn.val;
                  return (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() =>
                        setTfAnswers((prev) => ({ ...prev, [item.id]: btn.val }))
                      }
                      className={`rounded-md border px-3 py-1 text-[11px] font-bold transition-colors ${
                        isSel
                          ? isCorrect
                            ? 'border-emerald-500 bg-emerald-600 text-white'
                            : 'border-red-500 bg-red-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>
            {answered && (
              <p className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                )}
                <span>{item.note}</span>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-3' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 3. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 3. Ünite · Paragraf ve Metinde Anlam
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Görsel Okuma ve Grafik Yorumlama
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Sütun, çizgi ve daire grafikleriyle tablo ve afişlerden yalnızca
            veriye dayalı doğru çıkarım yapmayı uygulamalı alıştırmalarla öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              3. Ünite Tamamlandı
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
            { id: 'rehber', label: 'Konu Rehberi', icon: BookOpen },
            { id: 'grafik', label: 'Grafik Atölyesi (3)', icon: BarChart3 },
            { id: 'infografik', label: 'Tablo ve Afiş (2)', icon: FileSpreadsheet },
            { id: 'test', label: 'Mini Test (6 Soru)', icon: CheckCircle2 },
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
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <article
                key={s.step}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-xs font-bold text-[#BE123C] dark:text-rose-400">
                  {s.step}
                </span>
                <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {s.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {s.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Grafik Türleri Ne Zaman Kullanılır?
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <li><strong>Sütun Grafiği:</strong> Farklı kategorileri (sınıf, şehir, ürün) doğrudan karşılaştırmak için.</li>
                <li><strong>Çizgi Grafiği:</strong> Zaman içindeki artış ve azalış eğilimlerini izlemek için.</li>
                <li><strong>Daire Grafiği:</strong> Bir bütünün içindeki yüzdelik pay ve oranları göstermek için.</li>
                <li><strong>Tablo & İnfografik:</strong> Tarih, kural ve sayısal verileri tek bakışta sentezlemek için.</li>
              </ul>
            </section>
            <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/25">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                En Büyük LGS Tuzağı: Varsayım Eklemek
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Grafikte <strong>“nedeni”</strong>, <strong>“cinsiyet dağılımı”</strong>{' '}
                ya da <strong>“beğeni düzeyi”</strong> yazmıyorsa bunları kesin
                bilgi olarak seçemezsin. Yalnızca doğrudan ölçülebilen ve
                yazılı olan veriye sadık kal.
              </p>
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: Grafik Atölyesi */}
      {activeTab === 'grafik' && (
        <div className="mt-6 space-y-6">
          {CHART_CHECKS.map((block) => (
            <section
              key={block.id}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {block.title}
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {block.subtitle}
              </p>
              <div className="mt-4">
                {block.id === 'bar' && <BarSvg />}
                {block.id === 'line' && <LineSvg />}
                {block.id === 'pie' && <PieSvg />}
              </div>
              {renderTFList(block.statements)}
            </section>
          ))}
        </div>
      )}

      {/* TAB 3: Tablo ve Afiş */}
      {activeTab === 'infografik' && (
        <div className="mt-6 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              1. Okul Kitap Fuarı Afişi
            </h2>
            <div className="mt-3">
              <PosterMini />
            </div>
            {renderTFList(POSTER_CHECKS)}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              2. Ampul Enerji Tüketimi Tablosu
            </h2>
            <div className="mt-3">
              <EnergyTableMini />
            </div>
            {renderTFList(ENERGY_CHECKS)}
          </section>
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
                  <div className="mt-3">
                    {q.visualType === 'bar' && <BarSvg />}
                    {q.visualType === 'line' && <LineSvg />}
                    {q.visualType === 'pie' && <PieSvg />}
                    {q.visualType === 'table' && <EnergyTableMini />}
                    {q.visualType === 'poster' && <PosterMini />}
                  </div>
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
