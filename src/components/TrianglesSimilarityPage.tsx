import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  RotateCcw,
  Ruler,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TrianglesSimilarityPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'konu' | 'lab' | 'av' | 'test';
type LabMode = 'esitsizlik' | 'benzerlik' | 'pisagor';

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function fmtTr(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const cleaned = Math.abs(n) < 1e-9 ? 0 : n;
  return cleaned
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

const PRIMITIVE_TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
];

function detectSpecialTriple(a: number, b: number, c: number): string | null {
  const sorted = [a, b, c].sort((x, y) => x - y);
  if (
    Math.abs(sorted[0] - Math.round(sorted[0])) > 1e-6 ||
    Math.abs(sorted[1] - Math.round(sorted[1])) > 1e-6 ||
    Math.abs(sorted[2] - Math.round(sorted[2])) > 1e-6
  ) {
    return null;
  }
  const s = sorted.map((v) => Math.round(v));
  if (s[0] * s[0] + s[1] * s[1] !== s[2] * s[2]) return null;
  const g = gcd(gcd(s[0], s[1]), s[2]);
  const p = [s[0] / g, s[1] / g, s[2] / g];
  const found = PRIMITIVE_TRIPLES.find(
    (t) => t[0] === p[0] && t[1] === p[1] && t[2] === p[2]
  );
  if (found) {
    return g === 1
      ? `${found[0]}-${found[1]}-${found[2]} özel dik üçgeni`
      : `${found[0]}-${found[1]}-${found[2]} özel üçgeninin ${g} katı`;
  }
  return 'Tam sayı kenarlı Pisagor üçlüsü';
}

const SUMMARY_CARDS = [
  {
    title: '1. Üçgenin Yardımcı Elemanları',
    subtitle: 'Yükseklik · Açıortay · Kenarortay',
    items: [
      {
        label: 'Yükseklik (h)',
        desc: 'Bir köşeden karşı kenara veya uzantısına çizilen dik doğru parçasıdır. Geniş açılı üçgende iki yükseklik üçgenin dışındadır; dik üçgende dik kenarlar aynı zamanda yüksekliktir.',
      },
      {
        label: 'Açıortay (n)',
        desc: 'Bir açıyı iki eş parçaya bölen doğru parçasıdır. Her üçgende iç açıortaylar üçgenin içinde tek noktada kesişir.',
      },
      {
        label: 'Kenarortay (V)',
        desc: 'Bir köşeyi karşı kenarın orta noktasına birleştiren doğru parçasıdır. Ağırlık merkezinde kesişirler.',
      },
      {
        label: 'İkizkenar İpucu (YAKI)',
        desc: 'İkizkenar üçgende tepe açısından tabana indirilen yükseklik, açıortay ve kenarortay aynı doğru parçasıdır. Eşkenar üçgende bu durum üç köşe için de geçerlidir.',
      },
    ],
  },
  {
    title: '2. Üçgen Eşitsizliği ve Açı–Kenar Bağıntısı',
    subtitle: 'Çizilebilirlik ve sıralama kuralları',
    items: [
      {
        label: 'Üçgen Eşitsizliği',
        desc: 'Herhangi bir kenarın uzunluğu, diğer iki kenarın farkının mutlak değerinden büyük, toplamından küçüktür: |b − c| < a < b + c.',
      },
      {
        label: 'Açı–Kenar Sıralaması',
        desc: 'Bir üçgende büyük açı karşısında uzun kenar, küçük açı karşısında kısa kenar bulunur. Eşit açıların karşısındaki kenarlar da eşittir.',
      },
      {
        label: 'Dik Üçgende En Uzun Kenar',
        desc: 'Dik açı (90°) bir dik üçgenin en büyük açısı olduğundan karşısındaki kenar (hipotenüs) daima en uzun kenardır.',
      },
    ],
  },
  {
    title: '3. Tek ve Belirli Üçgen Çizimi',
    subtitle: 'Ne zaman tek bir üçgen çizilir?',
    items: [
      {
        label: 'KKK (Kenar–Kenar–Kenar)',
        desc: 'Üç kenar uzunluğu verilip üçgen eşitsizliği sağlanıyorsa tek bir üçgen çizilir.',
      },
      {
        label: 'KAK (Kenar–Açı–Kenar)',
        desc: 'İki kenar uzunluğu ve bu iki kenarın arasındaki açı verilirse tek bir üçgen çizilir.',
      },
      {
        label: 'AKA (Açı–Kenar–Açı)',
        desc: 'Bir kenar uzunluğu ve uçlarındaki iki açı verilirse tek bir üçgen çizilir.',
      },
      {
        label: 'Dikkat: AAA Tuzak!',
        desc: 'Yalnızca üç açısı bilinen üçgen tek değildir; açıları aynı, kenarları farklı sonsuz sayıda benzer üçgen çizilebilir.',
      },
    ],
  },
  {
    title: '4. Pisagor Bağıntısı',
    subtitle: 'Dik üçgende kenar hesabı',
    items: [
      {
        label: 'Temel Bağıntı',
        desc: 'Bir dik üçgende dik kenarların kareleri toplamı, hipotenüsün karesine eşittir: a² + b² = c².',
      },
      {
        label: 'Sık Çıkan Özel Dik Üçgenler',
        desc: '3-4-5, 5-12-13, 8-15-17, 7-24-25 ve bu üçlülerin aynı pozitif tam sayı katları (örn. 6-8-10, 9-12-15, 10-24-26).',
      },
      {
        label: 'Hızlı İpucu',
        desc: 'İki kenarı ikizkenar dik üçgen olan üçgende (a, a) hipotenüs a√2 uzunluğundadır.',
      },
    ],
  },
  {
    title: '5. Eşlik (≅) ve Benzerlik (∼)',
    subtitle: 'Köşe sırası, oran ve alan ilişkisi',
    items: [
      {
        label: 'Eş Üçgenler (△ABC ≅ △DEF)',
        desc: 'Karşılıklı açıları ve karşılıklı kenar uzunlukları birebir eşit üçgenlerdir. Benzerlik oranı k = 1’dir. Kurallar: KKK, KAK, AKA.',
      },
      {
        label: 'Benzer Üçgenler (△ABC ∼ △DEF)',
        desc: 'Karşılıklı açıları eşit, karşılıklı kenarları orantılıdır: |AB|/|DE| = |BC|/|EF| = |AC|/|DF| = k. Kurallar: AA, KAK, KKK.',
      },
      {
        label: 'Köşe Sırası Kuralı',
        desc: '△ABC ∼ △DEF yazımında A ↔ D, B ↔ E, C ↔ F köşeleri karşılıklıdır; oran her zaman aynı sırayla yazılır.',
      },
      {
        label: 'Çevre ve Alan Oranı',
        desc: 'Benzerlik oranı k ise çevreler ve karşılıklı yardımcı elemanlar oranı k, alanlar oranı ise k² dir.',
      },
    ],
  },
];

interface DrillItem {
  id: number;
  badge: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 1,
    badge: 'Üçgen Eşitsizliği',
    prompt: 'Kenar uzunlukları 5 cm, 7 cm ve 13 cm olan bir üçgen çizilebilir mi?',
    options: ['Evet, çizilebilir', 'Hayır, çizilemez (5 + 7 < 13)'],
    correctIndex: 1,
    explanation: 'Üçgen eşitsizliğine göre en uzun kenar diğer iki kenarın toplamından küçük olmalıdır: 5 + 7 = 12 < 13 olduğundan çizilemez.',
  },
  {
    id: 2,
    badge: 'Köşe Sırası',
    prompt: '△ABC ≅ △PRK ve s(∠B) = 72° ise s(∠R) kaç derecedir?',
    options: ['72°', '108°', '18°'],
    correctIndex: 0,
    explanation: 'Eşlik yazımında 2. sıradaki köşeler karşılıklıdır: B ↔ R. Bu nedenle s(∠R) = s(∠B) = 72° dir.',
  },
  {
    id: 3,
    badge: 'Alan Oranı',
    prompt: 'Benzerlik oranı k = 3 olan iki üçgenin alanları oranı kaçtır?',
    options: ['3', '6', '9'],
    correctIndex: 2,
    explanation: 'Benzer çokgenlerde çevre oranı k, alan oranı k² dir. k = 3 için k² = 9 kat olur.',
  },
  {
    id: 4,
    badge: 'Özel Dik Üçgen',
    prompt: 'Dik kenarları 8 cm ve 15 cm olan bir dik üçgenin hipotenüsü kaç cm’dir?',
    options: ['16 cm', '17 cm', '23 cm'],
    correctIndex: 1,
    explanation: '8-15-17 özel dik üçgeni: 8² + 15² = 64 + 225 = 289 = 17².',
  },
  {
    id: 5,
    badge: 'Üçgen Çizimi',
    prompt: 's(∠A) = 45°, s(∠B) = 60°, s(∠C) = 75° bilgileriyle tek ve belirli bir üçgen çizilebilir mi?',
    options: ['Evet, tek bir üçgen', 'Hayır, sonsuz benzer üçgen'],
    correctIndex: 1,
    explanation: 'AAA bilgisi açıları sabitler ama boyutu belirlemez; bu nedenle birbirine benzer sonsuz sayıda üçgen çizilebilir.',
  },
  {
    id: 6,
    badge: 'Yardımcı Eleman',
    prompt: 'İkizkenar üçgende tepe açısından tabana indirilen yükseklik aynı zamanda hangi elemanlardır?',
    options: ['Sadece açıortay', 'Açıortay ve kenarortay', 'Sadece kenarortay'],
    correctIndex: 1,
    explanation: 'İkizkenar üçgende tepe açısına ait yükseklik, açıortay ve kenarortay birbiriyle çakışır.',
  },
  {
    id: 7,
    badge: 'Çevre Oranı',
    prompt: '△ABC ∼ △DEF, |AB| = 6 cm, |DE| = 9 cm ve Çevre(△ABC) = 20 cm ise Çevre(△DEF) kaç cm’dir?',
    options: ['25 cm', '30 cm', '45 cm'],
    correctIndex: 1,
    explanation: 'Benzerlik oranı k = |AB| / |DE| = 6 / 9 = 2 / 3. Çevre oranı da k olduğundan 20 / Çevre(DEF) = 2 / 3 ⇒ Çevre(DEF) = 30 cm.',
  },
  {
    id: 8,
    badge: 'Açı–Kenar',
    prompt: 's(∠A) = 90° olan dik △ABC üçgeninde en uzun kenar hangisidir?',
    options: ['[AB]', '[AC]', '[BC]'],
    correctIndex: 2,
    explanation: 'En büyük açı olan 90° lik A açısının karşısındaki [BC] kenarı (hipotenüs) en uzun kenardır.',
  },
  {
    id: 9,
    badge: 'Eşlik Şartı',
    prompt: 'Benzerlik oranı k = 1 olan iki üçgen için hangisi kesinlikle doğrudur?',
    options: ['Sadece çevreleri eşittir', 'Üçgenler eştir (≅)', 'Biri diğerinden büyüktür'],
    correctIndex: 1,
    explanation: 'Benzerlik oranı k = 1 olduğunda karşılıklı hem açılar hem kenar uzunlukları eşit olur; bu üçgenler eştir (≅).',
  },
  {
    id: 10,
    badge: 'Temel Benzerlik',
    prompt: '△ABC içinde DE ∥ BC, |AD| = 3 cm, |DB| = 3 cm ve |BC| = 14 cm ise |DE| kaç cm’dir?',
    options: ['6 cm', '7 cm', '10 cm'],
    correctIndex: 1,
    explanation: 'D noktası [AB] nin orta noktasıdır (3/6 = 1/2). Temel benzerlikten |DE| = |BC| / 2 = 14 / 2 = 7 cm.',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  diagram?: 'tales' | 'isosceles-height' | 'right-triangle';
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    stem: 'İki kenar uzunluğu 7 cm ve 12 cm olan bir üçgenin üçüncü kenarının santimetre cinsinden alabileceği en küçük ve en büyük tam sayı değerlerinin toplamı kaçtır?',
    options: ['22', '24', '26', '28'],
    correctIndex: 1,
    explanation:
      'Üçgen eşitsizliği: 12 − 7 < x < 12 + 7 ⇒ 5 < x < 19. En küçük tam sayı 6, en büyük tam sayı 18’dir. Toplam: 6 + 18 = 24.',
  },
  {
    id: 2,
    stem: 'Bir △ABC üçgeninde s(∠A) = 65° ve s(∠B) = 48° olduğuna göre bu üçgenin kenar uzunluklarının küçükten büyüğe sıralaması hangisidir?',
    options: [
      '|AB| < |BC| < |AC|',
      '|AC| < |BC| < |AB|',
      '|BC| < |AC| < |AB|',
      '|AC| < |AB| < |BC|',
    ],
    correctIndex: 1,
    explanation:
      's(∠C) = 180° − (65° + 48°) = 67°. Açılar: s(∠B) < s(∠A) < s(∠C) ⇒ karşılarındaki kenarlar: |AC| < |BC| < |AB|.',
  },
  {
    id: 3,
    stem: 'Dik kenar uzunlukları 9 cm ve 12 cm olan bir dik üçgenin çevresi kaç santimetredir?',
    options: ['30 cm', '33 cm', '36 cm', '42 cm'],
    correctIndex: 2,
    explanation:
      '3-4-5 özel dik üçgeninin 3 katı olan 9-12-15 üçgeninde hipotenüs 15 cm’dir. Çevre = 9 + 12 + 15 = 36 cm.',
    diagram: 'right-triangle',
  },
  {
    id: 4,
    stem: 'Aşağıdaki bilgilerden hangisi verildiğinde tek ve belirli bir △ABC üçgeni çizilemez?',
    options: [
      '|AB| = 6 cm, |BC| = 8 cm, |AC| = 10 cm',
      '|AB| = 7 cm, s(∠A) = 50°, |AC| = 9 cm',
      's(∠A) = 60°, s(∠B) = 50°, s(∠C) = 70°',
      's(∠A) = 40°, |AB| = 8 cm, s(∠B) = 70°',
    ],
    correctIndex: 2,
    explanation:
      'KKK, KAK ve AKA koşulları tek bir üçgen belirler. Sadece üç açısı (AAA) verilen sonsuz sayıda benzer üçgen çizilebilir.',
  },
  {
    id: 5,
    stem: '△ABC ≅ △DEF olduğuna göre |AB| = 8 cm, |EF| = 11 cm ve |DF| = 9 cm ise △ABC üçgeninin çevresi kaç cm’dir?',
    options: ['26 cm', '27 cm', '28 cm', '30 cm'],
    correctIndex: 2,
    explanation:
      'Köşe sırasından |BC| = |EF| = 11 cm ve |AC| = |DF| = 9 cm bulunur. |AB| = 8 cm olduğundan Çevre(△ABC) = 8 + 11 + 9 = 28 cm.',
  },
  {
    id: 6,
    stem: '△ABC ∼ △KLM ve benzerlik oranı k = 2/3’tür. Alan(△ABC) = 24 cm² olduğuna göre Alan(△KLM) kaç cm²’dir?',
    options: ['36 cm²', '48 cm²', '54 cm²', '60 cm²'],
    correctIndex: 2,
    explanation:
      'Alanlar oranı k² = (2/3)² = 4/9’dur. 24 / Alan(△KLM) = 4/9 ⇒ Alan(△KLM) = (24 × 9) / 4 = 54 cm².',
  },
  {
    id: 7,
    stem: 'Şekildeki △ABC üçgeninde DE ∥ BC, |AD| = 4 cm, |DB| = 6 cm ve |DE| = 6 cm olduğuna göre |BC| kaç cm’dir?',
    options: ['9 cm', '12 cm', '15 cm', '18 cm'],
    correctIndex: 2,
    explanation:
      'DE ∥ BC olduğundan △ADE ∼ △ABC. |AB| = 4 + 6 = 10 cm. Orantı: |AD| / |AB| = |DE| / |BC| ⇒ 4 / 10 = 6 / |BC| ⇒ |BC| = 15 cm.',
    diagram: 'tales',
  },
  {
    id: 8,
    stem: 'İkizkenar △ABC üçgeninde |AB| = |AC| = 13 cm ve |BC| = 10 cm’dir. [BC] tabanına ait [AH] yüksekliği kaç cm’dir?',
    options: ['10 cm', '11 cm', '12 cm', '14 cm'],
    correctIndex: 2,
    explanation:
      'İkizkenar üçgende tabana indirilen yükseklik aynı zamanda kenarortaydır: |BH| = |HC| = 5 cm. △ABH dik üçgeninde 5-12-13 özel üçgeninden |AH| = 12 cm.',
    diagram: 'isosceles-height',
  },
];

function AuxiliaryDiagramSvg() {
  return (
    <svg
      viewBox="0 0 360 190"
      className="h-auto w-full max-w-md rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-800 dark:bg-slate-950/60"
      role="img"
      aria-label="Üçgende yükseklik, açıortay ve kenarortay gösterimi"
    >
      {/* Triangle ABC */}
      <polygon
        points="45,155 315,155 125,30"
        fill="rgba(15,45,89,0.06)"
        stroke="#0F2D59"
        strokeWidth="2"
        className="dark:stroke-sky-300"
      />
      {/* Altitude (Yükseklik) from A(125,30) to (125,155) */}
      <line x1="125" y1="30" x2="125" y2="155" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="125" y="143" width="12" height="12" fill="none" stroke="#DC2626" strokeWidth="1.5" />
      {/* Median (Kenarortay) from A(125,30) to midpoint of BC(180,155) */}
      <line x1="125" y1="30" x2="180" y2="155" stroke="#059669" strokeWidth="2" />
      <circle cx="180" cy="155" r="3" fill="#059669" />
      {/* Angle bisector (Açıortay) approx from A(125,30) to (151,155) */}
      <line x1="125" y1="30" x2="151" y2="155" stroke="#D97706" strokeWidth="2" />
      {/* Vertices */}
      <text x="120" y="20" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">A</text>
      <text x="30" y="160" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">B</text>
      <text x="322" y="160" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">C</text>
      {/* Legend */}
      <line x1="220" y1="30" x2="244" y2="30" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
      <text x="250" y="34" className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300">Yükseklik (h)</text>
      <line x1="220" y1="50" x2="244" y2="50" stroke="#D97706" strokeWidth="2" />
      <text x="250" y="54" className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300">Açıortay (n)</text>
      <line x1="220" y1="70" x2="244" y2="70" stroke="#059669" strokeWidth="2" />
      <text x="250" y="74" className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300">Kenarortay (V)</text>
      <text x="114" y="172" className="fill-red-600 text-[10px] font-semibold dark:fill-red-400">H</text>
      <text x="147" y="172" className="fill-amber-600 text-[10px] font-semibold dark:fill-amber-400">N</text>
      <text x="176" y="172" className="fill-emerald-600 text-[10px] font-semibold dark:fill-emerald-400">M</text>
    </svg>
  );
}

function QuizDiagramSvg({ kind }: { kind: NonNullable<QuizItem['diagram']> }) {
  if (kind === 'right-triangle') {
    return (
      <svg
        viewBox="0 0 260 155"
        className="mt-3 h-auto w-full max-w-[260px] rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-700 dark:bg-slate-950/60"
        role="img"
        aria-label="9 cm ve 12 cm dik kenarlı dik üçgen"
      >
        <polygon
          points="50,125 210,125 50,30"
          fill="rgba(15,45,89,0.08)"
          stroke="#0F2D59"
          strokeWidth="2"
          className="dark:stroke-sky-300"
        />
        <rect x="50" y="112" width="13" height="13" fill="none" stroke="#0F2D59" strokeWidth="1.5" className="dark:stroke-sky-300" />
        <text x="16" y="82" className="fill-slate-800 text-xs font-semibold dark:fill-slate-200">9 cm</text>
        <text x="114" y="143" className="fill-slate-800 text-xs font-semibold dark:fill-slate-200">12 cm</text>
        <text x="136" y="68" className="fill-amber-700 text-xs font-bold dark:fill-amber-400">?</text>
      </svg>
    );
  }
  if (kind === 'tales') {
    return (
      <svg
        viewBox="0 0 280 175"
        className="mt-3 h-auto w-full max-w-[280px] rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-700 dark:bg-slate-950/60"
        role="img"
        aria-label="DE paralel BC temel benzerlik üçgeni"
      >
        <polygon
          points="140,22 45,148 235,148"
          fill="rgba(15,45,89,0.06)"
          stroke="#0F2D59"
          strokeWidth="2"
          className="dark:stroke-sky-300"
        />
        <line x1="102" y1="72" x2="178" y2="72" stroke="#D97706" strokeWidth="2.5" />
        <text x="136" y="15" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">A</text>
        <text x="30" y="154" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">B</text>
        <text x="242" y="154" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">C</text>
        <text x="86" y="72" className="fill-amber-700 text-xs font-bold dark:fill-amber-400">D</text>
        <text x="184" y="72" className="fill-amber-700 text-xs font-bold dark:fill-amber-400">E</text>
        <text x="90" y="49" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">4</text>
        <text x="58" y="116" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">6</text>
        <text x="136" y="66" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-400">6</text>
        <text x="134" y="165" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">?</text>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 280 170"
      className="mt-3 h-auto w-full max-w-[280px] rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-700 dark:bg-slate-950/60"
      role="img"
      aria-label="İkizkenar üçgende taban yüksekliği"
    >
      <polygon
        points="140,22 65,140 215,140"
        fill="rgba(15,45,89,0.06)"
        stroke="#0F2D59"
        strokeWidth="2"
        className="dark:stroke-sky-300"
      />
      <line x1="140" y1="22" x2="140" y2="140" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="140" y="128" width="12" height="12" fill="none" stroke="#DC2626" strokeWidth="1.5" />
      <text x="136" y="15" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">A</text>
      <text x="50" y="145" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">B</text>
      <text x="222" y="145" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">C</text>
      <text x="136" y="157" className="fill-red-600 text-xs font-bold dark:fill-red-400">H</text>
      <text x="72" y="80" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">13 cm</text>
      <text x="184" y="80" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">13 cm</text>
      <text x="145" y="92" className="fill-red-600 text-[11px] font-bold dark:fill-red-400">h = ?</text>
      <text x="122" y="168" className="fill-slate-600 text-[10px] dark:fill-slate-400">BC = 10 cm</text>
    </svg>
  );
}

export default function TrianglesSimilarityPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TrianglesSimilarityPageProps) {
  const isCompleted = progress.completedUnitIds.includes('mat-7');
  const [activeTab, setActiveTab] = useState<StudioTab>('konu');
  const [labMode, setLabMode] = useState<LabMode>('esitsizlik');

  // Lab A: Triangle Inequality & Angle-Side
  const [sideA, setSideA] = useState(6);
  const [sideB, setSideB] = useState(8);
  const [sideC, setSideC] = useState(10);

  // Lab B: Similarity Simulator (right triangle base)
  const [simBase, setSimBase] = useState<readonly [number, number]>([3, 4]);
  const [simK, setSimK] = useState(1.5);

  // Lab C: Pythagoras Calculator
  const [pythMode, setPythMode] = useState<'hyp' | 'leg'>('hyp');
  const [pythX, setPythX] = useState(6);
  const [pythY, setPythY] = useState(8);

  // Drill state
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Derived Triangle Inequality geometry
  const triStats = useMemo(() => {
    const a = sideA; // BC
    const b = sideB; // AC
    const c = sideC; // AB
    const valid = a + b > c && a + c > b && b + c > a;
    if (!valid) {
      return {
        valid: false as const,
        reason:
          a + b <= c
            ? `${a} + ${b} = ${a + b} ≤ ${c} olduğu için kenarlar birleşemez.`
            : a + c <= b
              ? `${a} + ${c} = ${a + c} ≤ ${b} olduğu için kenarlar birleşemez.`
              : `${b} + ${c} = ${b + c} ≤ ${a} olduğu için kenarlar birleşemez.`,
      };
    }
    const radToDeg = 180 / Math.PI;
    const cosA = Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)));
    const cosB = Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)));
    const angleA = Math.acos(cosA) * radToDeg;
    const angleB = Math.acos(cosB) * radToDeg;
    const angleC = 180 - angleA - angleB;

    const sideType =
      a === b && b === c
        ? 'Eşkenar Üçgen'
        : a === b || b === c || a === c
          ? 'İkizkenar Üçgen'
          : 'Çeşitkenar Üçgen';

    const maxAngle = Math.max(angleA, angleB, angleC);
    const angleType =
      Math.abs(maxAngle - 90) < 0.1
        ? 'Dik Açılı'
        : maxAngle > 90
          ? 'Geniş Açılı'
          : 'Dar Açılı';

    const ordered = [
      { angle: '∠A', deg: angleA, opp: '|BC|', len: a },
      { angle: '∠B', deg: angleB, opp: '|AC|', len: b },
      { angle: '∠C', deg: angleC, opp: '|AB|', len: c },
    ].sort((x, y) => x.len - y.len);

    // Compute SVG coordinates inside 340 x 210
    const xB = 0;
    const yB = 0;
    const xC = a;
    const yC = 0;
    const xA = c * cosB;
    const yA = c * Math.sin(Math.acos(cosB));

    const minX = Math.min(xA, xB, xC);
    const maxX = Math.max(xA, xB, xC);
    const minY = Math.min(yA, yB, yC);
    const maxY = Math.max(yA, yB, yC);
    const w = maxX - minX || 1;
    const h = maxY - minY || 1;
    const pad = 34;
    const scale = Math.min((340 - pad * 2) / w, (210 - pad * 2) / h);
    const offsetX = (340 - w * scale) / 2;
    const offsetY = (210 - h * scale) / 2;

    const mapX = (x: number) => offsetX + (x - minX) * scale;
    const mapY = (y: number) => 210 - (offsetY + (y - minY) * scale);

    return {
      valid: true as const,
      angleA,
      angleB,
      angleC,
      sideType,
      angleType,
      ordered,
      pts: {
        A: { x: mapX(xA), y: mapY(yA) },
        B: { x: mapX(xB), y: mapY(yB) },
        C: { x: mapX(xC), y: mapY(yC) },
      },
      perimeter: a + b + c,
      rangeForA: [Math.abs(b - c), b + c] as [number, number],
    };
  }, [sideA, sideB, sideC]);

  // Derived Similarity Simulator stats
  const simStats = useMemo(() => {
    const a1 = simBase[0];
    const b1 = simBase[1];
    const c1 = Math.sqrt(a1 * a1 + b1 * b1);
    const a2 = a1 * simK;
    const b2 = b1 * simK;
    const c2 = c1 * simK;
    const p1 = a1 + b1 + c1;
    const p2 = a2 + b2 + c2;
    const area1 = (a1 * b1) / 2;
    const area2 = (a2 * b2) / 2;
    return { a1, b1, c1, a2, b2, c2, p1, p2, area1, area2, kSq: simK * simK };
  }, [simBase, simK]);

  // Derived Pythagoras stats
  const pythStats = useMemo(() => {
    if (pythMode === 'hyp') {
      const a = pythX;
      const b = pythY;
      const cSq = a * a + b * b;
      const c = Math.sqrt(cSq);
      return {
        valid: true as const,
        a,
        b,
        c,
        unknownSq: cSq,
        isExact: Math.abs(c - Math.round(c)) < 1e-6,
        triple: detectSpecialTriple(a, b, c),
      };
    }
    const leg = pythX;
    const hyp = pythY;
    if (hyp <= leg) {
      return {
        valid: false as const,
        reason: 'Hipotenüs uzunluğu dik kenar uzunluğundan mutlaka büyük olmalıdır.',
      };
    }
    const bSq = hyp * hyp - leg * leg;
    const b = Math.sqrt(bSq);
    return {
      valid: true as const,
      a: leg,
      b,
      c: hyp,
      unknownSq: bSq,
      isExact: Math.abs(b - Math.round(b)) < 1e-6,
      triple: detectSpecialTriple(leg, b, hyp),
    };
  }, [pythMode, pythX, pythY]);

  const drillAnsweredCount = Object.keys(drillAnswers).length;
  const drillCorrectCount = DRILL_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizCorrectCount = QUIZ_ITEMS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Matematik
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">
          Üçgenler, Eşlik ve Benzerlik
        </span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-sky-300">
            Matematik · 7. Ünite · Etkileşimli Geometri Laboratuvarı
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Üçgenler, Eşlik ve Benzerlik
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Üçgenin yardımcı elemanlarını, üçgen eşitsizliğini, Pisagor bağıntısını,
            eşlik (<span className="font-mono font-semibold text-slate-800 dark:text-slate-200">≅</span>) ve
            benzerlik (<span className="font-mono font-semibold text-slate-800 dark:text-slate-200">∼</span>)
            kurallarını canlı çizimlerle keşfet ve çözümlü sorularla pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-7')}
          className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border px-4 text-xs font-semibold transition-colors lg:self-auto ${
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
          <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Üçgen Eşitsizliği</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            |b − c| &lt; a &lt; b + c
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Pisagor Bağıntısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            a² + b² = c²
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Benzerlik · Alan</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            k · k²
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma sekmeleri"
        className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {(
          [
            { id: 'konu', label: 'Konu Özeti (5)', icon: BookOpen },
            { id: 'lab', label: 'Geometri Labı', icon: Compass },
            { id: 'av', label: 'Eşlik & Benzerlik Avı (10)', icon: Layers },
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
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Özeti */}
      {activeTab === 'konu' && (
        <section className="mt-8 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {SUMMARY_CARDS.map((card, idx) => (
              <article
                key={card.title}
                className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                  idx === 0 || idx === 4 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex flex-col gap-1 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {card.title}
                  </h2>
                  <p className="text-xs font-medium text-[#0F2D59] dark:text-sky-300">
                    {card.subtitle}
                  </p>
                </div>

                {idx === 0 ? (
                  <div className="mt-4 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
                    <ul className="space-y-3">
                      {card.items.map((item) => (
                        <li
                          key={item.label}
                          className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                            {item.desc}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <AuxiliaryDiagramSvg />
                  </div>
                ) : (
                  <ul className={`mt-4 grid gap-3 ${idx === 4 ? 'md:grid-cols-2' : ''}`}>
                    {card.items.map((item) => (
                      <li
                        key={item.label}
                        className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50"
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-[#0F2D59]/20 bg-white p-5 sm:p-6 dark:border-sky-400/20 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Özel Dik Üçgenler Tablosu
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PRIMITIVE_TRIPLES.map(([x, y, z]) => (
                <div
                  key={`${x}-${y}-${z}`}
                  className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-center dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <p className="font-mono text-base font-bold text-[#0F2D59] dark:text-sky-300">
                    {x} – {y} – {z}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    Katları: {x * 2}-{y * 2}-{z * 2}, {x * 3}-{y * 3}-{z * 3}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: İnteraktif Geometri Labı */}
      {activeTab === 'lab' && (
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'esitsizlik', label: 'Üçgen Eşitsizliği & Açı–Kenar' },
                { id: 'benzerlik', label: 'Benzerlik Oranı Simülatörü' },
                { id: 'pisagor', label: 'Pisagor Hesaplayıcı' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setLabMode(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  labMode === m.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                {m.label}
              </button>
            ))}
          </div>

          {labMode === 'esitsizlik' && (
            <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Kenarları Değiştir, Üçgeni Test Et
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                    Kaydırıcılarla üç kenarı ayarla. Üçgen eşitsizliği sağlanıyorsa canlı
                    çizim ve açı–kenar sıralaması otomatik hesaplanır.
                  </p>
                </div>

                {[
                  { label: 'a = |BC|', val: sideA, set: setSideA },
                  { label: 'b = |AC|', val: sideB, set: setSideB },
                  { label: 'c = |AB|', val: sideC, set: setSideC },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex items-center justify-between text-sm font-medium text-slate-800 dark:text-slate-200">
                      <span>{s.label}</span>
                      <span className="font-mono font-bold tabular-nums text-[#0F2D59] dark:text-sky-300">
                        {s.val} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={15}
                      step={1}
                      value={s.val}
                      onChange={(e) => s.set(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                    />
                  </div>
                ))}

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: '6-8-10 (Dik)', vals: [6, 8, 10] },
                    { label: '7-7-7 (Eşkenar)', vals: [7, 7, 7] },
                    { label: '3-4-9 (Çizilemez)', vals: [3, 4, 9] },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setSideA(preset.vals[0]);
                        setSideB(preset.vals[1]);
                        setSideC(preset.vals[2]);
                      }}
                      className="rounded-md border border-slate-200 bg-[#F9F8F6] px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4">
                {triStats.valid ? (
                  <>
                    <svg
                      viewBox="0 0 340 210"
                      className="h-auto w-full rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-800 dark:bg-slate-950/60"
                      role="img"
                      aria-label="Canlı üçgen çizimi"
                    >
                      <polygon
                        points={`${triStats.pts.A.x},${triStats.pts.A.y} ${triStats.pts.B.x},${triStats.pts.B.y} ${triStats.pts.C.x},${triStats.pts.C.y}`}
                        fill="rgba(15,45,89,0.09)"
                        stroke="#0F2D59"
                        strokeWidth="2.5"
                        className="dark:stroke-sky-300"
                      />
                      <text x={triStats.pts.A.x} y={triStats.pts.A.y - 10} textAnchor="middle" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">
                        A ({fmtTr(triStats.angleA, 1)}°)
                      </text>
                      <text x={triStats.pts.B.x - 10} y={triStats.pts.B.y + 18} textAnchor="start" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">
                        B ({fmtTr(triStats.angleB, 1)}°)
                      </text>
                      <text x={triStats.pts.C.x + 10} y={triStats.pts.C.y + 18} textAnchor="end" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">
                        C ({fmtTr(triStats.angleC, 1)}°)
                      </text>
                      <text
                        x={(triStats.pts.B.x + triStats.pts.C.x) / 2}
                        y={(triStats.pts.B.y + triStats.pts.C.y) / 2 + 18}
                        textAnchor="middle"
                        className="fill-[#0F2D59] text-xs font-bold dark:fill-sky-300"
                      >
                        a = {sideA}
                      </text>
                      <text
                        x={(triStats.pts.A.x + triStats.pts.C.x) / 2 + 14}
                        y={(triStats.pts.A.y + triStats.pts.C.y) / 2}
                        textAnchor="start"
                        className="fill-[#0F2D59] text-xs font-bold dark:fill-sky-300"
                      >
                        b = {sideB}
                      </text>
                      <text
                        x={(triStats.pts.A.x + triStats.pts.B.x) / 2 - 14}
                        y={(triStats.pts.A.y + triStats.pts.B.y) / 2}
                        textAnchor="end"
                        className="fill-[#0F2D59] text-xs font-bold dark:fill-sky-300"
                      >
                        c = {sideC}
                      </text>
                    </svg>

                    <div className="space-y-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950 sm:text-sm dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <p className="font-semibold">
                        ✓ Üçgen çizilebilir · {triStats.sideType} · {triStats.angleType}
                      </p>
                      <p className="font-mono text-xs">
                        b ve c sabitken a aralığı: {triStats.rangeForA[0]} &lt; a &lt;{' '}
                        {triStats.rangeForA[1]} · Çevre = {triStats.perimeter} cm
                      </p>
                      <p className="text-xs">
                        Açı–Kenar sıralaması:{' '}
                        <span className="font-mono font-semibold">
                          {triStats.ordered.map((o) => `${o.opp} (${o.len})`).join(' ≤ ')}
                        </span>
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-lg border border-rose-200 bg-rose-50/70 p-6 text-center dark:border-rose-800/60 dark:bg-rose-950/30">
                    <XCircle className="h-9 w-9 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-bold text-rose-900 dark:text-rose-200">
                      Bu kenarlarla üçgen çizilemez!
                    </p>
                    <p className="mt-2 max-w-sm text-xs leading-relaxed text-rose-800 sm:text-sm dark:text-rose-300">
                      {triStats.reason}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {labMode === 'benzerlik' && (
            <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Benzerlik Oranı Simülatörü (△ABC ∼ △DEF)
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                    <span className="font-mono font-semibold">k</span> oranını değiştirerek
                    kenarların, çevrenin ve alanın nasıl ölçeklendiğini canlı gör.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { label: '3-4-5', val: [3, 4] as const },
                      { label: '6-8-10', val: [6, 8] as const },
                      { label: '5-12-13', val: [5, 12] as const },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setSimBase(p.val)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        simBase[0] === p.val[0] && simBase[1] === p.val[1]
                          ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                          : 'border border-slate-200 bg-[#F9F8F6] text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-medium text-slate-800 dark:text-slate-200">
                  <span>Benzerlik oranı (k = |DE| / |AB|)</span>
                  <span className="font-mono font-bold tabular-nums text-[#0F2D59] dark:text-sky-300">
                    k = {fmtTr(simK, 2)} {simK === 1 ? '(Eş Üçgen ≅)' : ''}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.5}
                  step={0.25}
                  value={simK}
                  onChange={(e) => setSimK(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Kaynak Üçgen · △ABC
                  </p>
                  <svg viewBox="0 0 280 185" className="mt-2 h-auto w-full" role="img" aria-label="Kaynak dik üçgen ABC">
                    {(() => {
                      const maxDim = Math.max(simStats.a1, simStats.b1) * 2.5;
                      const px = 120 / maxDim;
                      const h = simStats.a1 * px;
                      const w = simStats.b1 * px;
                      const x0 = 55;
                      const y0 = 150;
                      return (
                        <>
                          <polygon
                            points={`${x0},${y0} ${x0 + w},${y0} ${x0},${y0 - h}`}
                            fill="rgba(15,45,89,0.12)"
                            stroke="#0F2D59"
                            strokeWidth="2"
                            className="dark:stroke-sky-300"
                          />
                          <rect x={x0} y={y0 - 9} width="9" height="9" fill="none" stroke="#0F2D59" strokeWidth="1.2" className="dark:stroke-sky-300" />
                          <text x={x0 - 12} y={y0 - h - 4} className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">A</text>
                          <text x={x0 - 12} y={y0 + 12} className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">B</text>
                          <text x={x0 + w + 6} y={y0 + 12} className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">C</text>
                          <text x={x0 - 8} y={y0 - h / 2} textAnchor="end" className="fill-[#0F2D59] text-[11px] font-semibold dark:fill-sky-300">{fmtTr(simStats.a1)}</text>
                          <text x={x0 + w / 2} y={y0 + 16} textAnchor="middle" className="fill-[#0F2D59] text-[11px] font-semibold dark:fill-sky-300">{fmtTr(simStats.b1)}</text>
                          <text x={x0 + w / 2 + 8} y={y0 - h / 2 - 4} className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">{fmtTr(simStats.c1)}</text>
                        </>
                      );
                    })()}
                  </svg>
                  <p className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                    Çevre = {fmtTr(simStats.p1)} · Alan = {fmtTr(simStats.area1)} br²
                  </p>
                </div>

                <div className="rounded-lg border border-amber-200/80 bg-[#F9F8F6] p-4 dark:border-amber-800/50 dark:bg-slate-950/60">
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Benzer Üçgen · △DEF (k = {fmtTr(simK)})
                  </p>
                  <svg viewBox="0 0 280 185" className="mt-2 h-auto w-full" role="img" aria-label="Benzer dik üçgen DEF">
                    {(() => {
                      const maxDim = Math.max(simStats.a1, simStats.b1) * 2.5;
                      const px = 120 / maxDim;
                      const h = simStats.a2 * px;
                      const w = simStats.b2 * px;
                      const x0 = 55;
                      const y0 = 150;
                      return (
                        <>
                          <polygon
                            points={`${x0},${y0} ${x0 + w},${y0} ${x0},${y0 - h}`}
                            fill="rgba(217,119,6,0.14)"
                            stroke="#D97706"
                            strokeWidth="2"
                          />
                          <rect x={x0} y={y0 - 9} width="9" height="9" fill="none" stroke="#D97706" strokeWidth="1.2" />
                          <text x={x0 - 12} y={y0 - h - 4} className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">D</text>
                          <text x={x0 - 12} y={y0 + 12} className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">E</text>
                          <text x={x0 + w + 6} y={y0 + 12} className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">F</text>
                          <text x={x0 - 8} y={y0 - h / 2} textAnchor="end" className="fill-amber-700 text-[11px] font-semibold dark:fill-amber-400">{fmtTr(simStats.a2)}</text>
                          <text x={x0 + w / 2} y={y0 + 16} textAnchor="middle" className="fill-amber-700 text-[11px] font-semibold dark:fill-amber-400">{fmtTr(simStats.b2)}</text>
                          <text x={x0 + w / 2 + 8} y={y0 - h / 2 - 4} className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">{fmtTr(simStats.c2)}</text>
                        </>
                      );
                    })()}
                  </svg>
                  <p className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                    Çevre = {fmtTr(simStats.p2)} ({fmtTr(simK)}×) · Alan = {fmtTr(simStats.area2)} br² ({fmtTr(simStats.kSq)}×)
                  </p>
                </div>
              </div>
            </div>
          )}

          {labMode === 'pisagor' && (
            <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Pisagor Bağıntısı Hesaplayıcı
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                    Hipotenüsü (<span className="font-mono">c</span>) veya bilinmeyen dik
                    kenarı (<span className="font-mono">b</span>) adım adım bul.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPythMode('hyp');
                      setPythX(6);
                      setPythY(8);
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      pythMode === 'hyp'
                        ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'border border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Hipotenüs (c) Bul
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPythMode('leg');
                      setPythX(5);
                      setPythY(13);
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      pythMode === 'leg'
                        ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'border border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Dik Kenar (b) Bul
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {pythMode === 'hyp' ? '1. Dik Kenar (a)' : 'Bilinen Dik Kenar (a)'}
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={pythX}
                      onChange={(e) => setPythX(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {pythMode === 'hyp' ? '2. Dik Kenar (b)' : 'Hipotenüs (c)'}
                    <input
                      type="number"
                      min={1}
                      max={150}
                      value={pythY}
                      onChange={(e) => setPythY(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                {pythStats.valid ? (
                  <div className="space-y-3 rounded-lg border border-slate-200 bg-[#F9F8F6] p-5 dark:border-slate-800 dark:bg-slate-800/50">
                    <p className="font-mono text-xs text-slate-600 dark:text-slate-300">
                      {pythMode === 'hyp'
                        ? `c² = ${pythStats.a}² + ${pythStats.b}² = ${pythStats.a * pythStats.a} + ${pythStats.b * pythStats.b} = ${pythStats.unknownSq}`
                        : `b² = ${pythStats.c}² − ${pythStats.a}² = ${pythStats.c * pythStats.c} − ${pythStats.a * pythStats.a} = ${pythStats.unknownSq}`}
                    </p>
                    <p className="font-mono text-2xl font-extrabold text-[#0F2D59] dark:text-sky-300">
                      {pythMode === 'hyp' ? 'c' : 'b'} ={' '}
                      {pythStats.isExact
                        ? fmtTr(pythMode === 'hyp' ? pythStats.c : pythStats.b, 0)
                        : `√${pythStats.unknownSq} ≈ ${fmtTr(pythMode === 'hyp' ? pythStats.c : pythStats.b, 2)}`}
                    </p>
                    {pythStats.triple && (
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        ★ {pythStats.triple}
                      </p>
                    )}
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Kenarlar: {fmtTr(pythStats.a)} – {fmtTr(pythStats.b)} –{' '}
                      {fmtTr(pythStats.c)}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 p-5 text-sm font-medium text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200">
                    {pythStats.reason}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Eşlik ve Benzerlik Avı (10) */}
      {activeTab === 'av' && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              İlerleme: {drillAnsweredCount} / {DRILL_ITEMS.length} · Doğru:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {drillCorrectCount}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setDrillAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {DRILL_ITEMS.map((item) => {
              const selected = drillAnswers[item.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === item.correctIndex;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0F2D59] dark:text-sky-300">
                    {item.id}. {item.badge}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.prompt}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.options.map((opt, idx) => {
                      const chosen = selected === idx;
                      const correctOpt = idx === item.correctIndex;
                      let cls =
                        'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls =
                            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setDrillAnswers((prev) => ({ ...prev, [item.id]: idx }))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    >
                      {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 4: Mini Test (8 Soru) */}
      {activeTab === 'test' && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Çözülen: {quizAnsweredCount} / {QUIZ_ITEMS.length} · Doğru:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {quizCorrectCount}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_ITEMS.map((q) => {
              const selected = quizAnswers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-semibold text-[#0F2D59] dark:text-sky-300">
                    Soru {q.id}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                    {q.stem}
                  </h3>
                  {q.diagram && <QuizDiagramSvg kind={q.diagram} />}

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const chosen = selected === idx;
                      const correctOpt = idx === q.correctIndex;
                      let cls =
                        'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls =
                            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${cls}`}
                        >
                          <span className="font-mono font-bold">{letter})</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed sm:text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <p>
                        <strong className="font-semibold">
                          {isCorrect ? 'Doğru! ' : 'Çözüm: '}
                        </strong>
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2D59] hover:underline dark:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Matematik ünitelerine dön
        </button>
      </div>
    </div>
  );
}
