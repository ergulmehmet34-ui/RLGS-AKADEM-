import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import SimpleMachinesUnitNav from './SimpleMachinesUnitNav';

interface PulleysPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type PulleySystemId =
  | 'fixed'
  | 'movable'
  | 'palanga-down-2'
  | 'palanga-up-3'
  | 'palanga-down-4';

interface PulleyConfig {
  id: PulleySystemId;
  label: string;
  shortLabel: string;
  loadStrands: number;
  movableCount: number;
  fixedCount: number;
  directionChange: string;
  pullDirection: 'down' | 'up';
  formulaIdeal: string;
  formulaWithWeight: string;
  description: string;
}

const PULLEY_CONFIGS: PulleyConfig[] = [
  {
    id: 'fixed',
    label: 'Sabit Makara',
    shortLabel: 'Sabit',
    loadStrands: 1,
    movableCount: 0,
    fixedCount: 1,
    directionChange: 'Evet (aşağı çekilir)',
    pullDirection: 'down',
    formulaIdeal: 'F = P',
    formulaWithWeight: 'F = P (makara ağırlığı etkilemez)',
    description:
      'Kuvvetten ve yoldan kazanç yoktur. Sadece kuvvetin yönünü değiştirerek yükü yukarı kaldırmayı kolaylaştırır.',
  },
  {
    id: 'movable',
    label: 'Hareketli Makara',
    shortLabel: 'Hareketli',
    loadStrands: 2,
    movableCount: 1,
    fixedCount: 0,
    directionChange: 'Hayır (yukarı çekilir)',
    pullDirection: 'up',
    formulaIdeal: 'F = P / 2',
    formulaWithWeight: 'F = (P + G) / 2',
    description:
      'Yük iki ip tarafından taşındığı için kuvvetten 2 kat kazanç, yoldan 2 kat kayıp vardır. Yön değiştirmez.',
  },
  {
    id: 'palanga-down-2',
    label: 'Palanga (1 Sabit + 1 Hareketli, İp Aşağı)',
    shortLabel: 'Palanga (2 ip ↓)',
    loadStrands: 2,
    movableCount: 1,
    fixedCount: 1,
    directionChange: 'Evet (aşağı çekilir)',
    pullDirection: 'down',
    formulaIdeal: 'F = P / 2',
    formulaWithWeight: 'F = (P + G) / 2',
    description:
      'İp yukarıdaki sabit makaradan aşağı indiği için yükü 2 ip taşır. Kuvvet kazancı 2’dir ve kuvvetin yönü değişir.',
  },
  {
    id: 'palanga-up-3',
    label: 'Palanga (1 Sabit + 1 Hareketli, İp Yukarı)',
    shortLabel: 'Palanga (3 ip ↑)',
    loadStrands: 3,
    movableCount: 1,
    fixedCount: 1,
    directionChange: 'Hayır (yukarı çekilir)',
    pullDirection: 'up',
    formulaIdeal: 'F = P / 3',
    formulaWithWeight: 'F = (P + G) / 3',
    description:
      'İp hareketli makaraya bağlı olup yukarı çekildiği için yükü 3 ip taşır. Kuvvet kazancı 3 katına çıkar.',
  },
  {
    id: 'palanga-down-4',
    label: 'Palanga (2 Sabit + 2 Hareketli, İp Aşağı)',
    shortLabel: 'Palanga (4 ip ↓)',
    loadStrands: 4,
    movableCount: 2,
    fixedCount: 2,
    directionChange: 'Evet (aşağı çekilir)',
    pullDirection: 'down',
    formulaIdeal: 'F = P / 4',
    formulaWithWeight: 'F = (P + 2G) / 4',
    description:
      'İki hareketli makarayı toplam 4 ip taşır. Kuvvetten 4 kat kazanç sağlanır; ip yükün yükselmesinin 4 katı çekilir.',
  },
];

const COMPARISON_ROWS = [
  {
    type: 'Sabit Makara',
    gain: '1 (yok)',
    distance: 's = h',
    direction: 'Değiştirir',
    weightEffect: 'F’yi etkilemez',
  },
  {
    type: 'Hareketli Makara',
    gain: '2',
    distance: 's = 2h',
    direction: 'Değiştirmez',
    weightEffect: 'F = (P + G) / 2',
  },
  {
    type: 'Palanga (ip aşağı)',
    gain: 'n (makara sayısı)',
    distance: 's = n · h',
    direction: 'Değiştirir',
    weightEffect: 'Hareketli makara eklenir',
  },
  {
    type: 'Palanga (ip yukarı)',
    gain: 'n + 1',
    distance: 's = (n + 1) · h',
    direction: 'Değiştirmez',
    weightEffect: 'Hareketli makara eklenir',
  },
];

const EVERYDAY_EXAMPLES = [
  {
    title: 'Bayrak Direği',
    body: 'Tepedeki sabit makara sayesinde ipi aşağı çekerek bayrağı rahatça yukarı çıkarırız; kuvvetin yönü değişir.',
  },
  {
    title: 'İnşaat Vinç Kancası',
    body: 'Kancadaki hareketli makara ve çelik halatlar tonlarca ağırlıktaki blokları çok daha küçük kuvvetle taşır.',
  },
  {
    title: 'Yelkenli Gemi Arması',
    body: 'Halat ve makara palangaları, rüzgâr dolu ağır yelkenleri tek bir denizcinin kuvvetiyle germeyi sağlar.',
  },
  {
    title: 'Atölye Caraskalı',
    body: 'Zincirli palanga düzenekleri, araç motoru gibi çok ağır parçaları güvenli ve kontrollü biçimde kaldırır.',
  },
];

interface PulleyDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const PULLEY_DRILLS: PulleyDrill[] = [
  {
    id: 'pld-1',
    prompt: 'Ağırlıksız bir sabit makara ile 80 N yükü kaldırmak için en az kaç N kuvvet gerekir?',
    options: ['40 N', '80 N', '160 N'],
    correctIndex: 1,
    explanation: 'Sabit makarada kuvvetten kazanç yoktur: F = P = 80 N.',
  },
  {
    id: 'pld-2',
    prompt: 'Bir hareketli makarada yükün 2 m yükselmesi için ip kaç metre çekilmelidir?',
    options: ['1 m', '2 m', '4 m'],
    correctIndex: 2,
    explanation: 'Kuvvetten 2 kat kazanç varsa yoldan 2 kat kayıp olur: s = 2 × 2 = 4 m.',
  },
  {
    id: 'pld-3',
    prompt: 'Sabit makaranın kendi ağırlığı 10 N artırılırsa yükü kaldıran F kuvveti nasıl değişir?',
    options: ['Değişmez', '10 N artar', '5 N artar'],
    correctIndex: 0,
    explanation: 'Sabit makaranın ağırlığı tavana bağlı ip tarafından taşınır; uygulanan F kuvvetini etkilemez.',
  },
  {
    id: 'pld-4',
    prompt: 'Ağırlığı 10 N olan hareketli makara ile 50 N yükü kaldırmak için en az kaç N kuvvet gerekir?',
    options: ['25 N', '30 N', '60 N'],
    correctIndex: 1,
    explanation: 'Hareketli makara ağırlığı yüke eklenir: F = (50 + 10) / 2 = 30 N.',
  },
  {
    id: 'pld-5',
    prompt: '1 sabit + 1 hareketli makaralı palangada kuvvet yukarı uygulanıyorsa kuvvet kazancı kaçtır?',
    options: ['2', '3', '4'],
    correctIndex: 1,
    explanation: 'İp yukarı doğru çekildiğinde yükü 3 ip taşır; KK = 3 (n + 1).',
  },
  {
    id: 'pld-6',
    prompt: 'Palangada yükü taşıyan ip sayısı arttıkça kuvvetin büyüklüğü nasıl değişir?',
    options: ['Artar', 'Değişmez', 'Azalır'],
    correctIndex: 2,
    explanation: 'Yük daha fazla ip arasında paylaşıldığı için her ipe düşen kuvvet (F) azalır.',
  },
];

interface PulleyQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const PULLEY_QUIZ: PulleyQuizQ[] = [
  {
    id: 'plq-1',
    stem: 'Sürtünmelerin ve makara ağırlığının önemsenmediği bir hareketli makarada 120 N ağırlığındaki yük 3 metre yukarı çıkarılıyor. Uygulanan kuvvet ve çekilen ip miktarı hangisidir?',
    options: [
      'F = 60 N, ip = 6 m',
      'F = 120 N, ip = 3 m',
      'F = 60 N, ip = 3 m',
      'F = 240 N, ip = 1,5 m',
    ],
    correctIndex: 0,
    explanation:
      'Hareketli makarada KK = 2 olduğundan F = 120 / 2 = 60 N olur. Aynı oranda yoldan kayıp olacağı için ip s = 3 × 2 = 6 m çekilir.',
  },
  {
    id: 'plq-2',
    stem: 'Yükü taşıyan ip sayısının 4 olduğu sürtünmesiz ve ağırlıksız bir palangada 200 N’luk yük dengede tutuluyor. Uygulanan kuvvet (F) ve kuvvet kazancı (KK) kaçtır?',
    options: [
      'F = 100 N, KK = 2',
      'F = 50 N, KK = 4',
      'F = 200 N, KK = 1',
      'F = 40 N, KK = 5',
    ],
    correctIndex: 1,
    explanation:
      'Yükü 4 ip paylaştığından F = 200 / 4 = 50 N ve KK = P / F = 200 / 50 = 4 olur.',
  },
  {
    id: 'plq-3',
    stem: 'Ağırlığı 10 N olan bir hareketli makaraya 50 N’luk yük asılmıştır. Bu yükü sabit hızla yukarı çekmek için gereken en az kuvvet kaç N’dur? (Sürtünme önemsizdir.)',
    options: ['25 N', '30 N', '35 N', '60 N'],
    correctIndex: 1,
    explanation:
      'Hareketli makara yükle birlikte yükseldiği için ağırlığı hesaba katılır: F = (P + G) / 2 = (50 + 10) / 2 = 30 N.',
  },
  {
    id: 'plq-4',
    stem: 'Bir sabit makarada kendi ağırlığı 20 N olan bir makara yerine 40 N olan başka bir makara kullanılıyor. Aynı 100 N’luk yükü kaldırmak için gereken F kuvveti ve tavan bağlantısına binen kuvvet nasıl değişir?',
    options: [
      'F 20 N artar, tavan bağlantısı değişmez.',
      'F değişmez (100 N), tavan bağlantısındaki gerilme 20 N artar.',
      'İkisi de değişmez.',
      'İkisi de 20 N azalır.',
    ],
    correctIndex: 1,
    explanation:
      'Sabit makaranın ağırlığı F kuvvetini değiştirmez (F = 100 N). Tavana asılı ip hem iki taraftaki 100 N’luk ip gerilmesini hem makara ağırlığını taşıdığından 20 N artar.',
  },
  {
    id: 'plq-5',
    stem: '1 sabit ve 1 hareketli makaradan oluşan ağırlıksız bir palangada ip yukarı doğru çekilmektedir. 180 N’luk yükü dengelemek için kaç N kuvvet gerekir?',
    options: ['45 N', '60 N', '90 N', '180 N'],
    correctIndex: 1,
    explanation:
      'Palangada ip yukarı doğru çekildiğinde yükü (makara sayısı + 1) = 3 ip taşır: F = 180 / 3 = 60 N.',
  },
  {
    id: 'plq-6',
    stem: 'Bir işçi kuvvetten kazanç sağlamak istemiyor, yalnızca ağır olmayan bir malzemeyi aşağı doğru çekerek balkona çıkarmak istiyor. Hangi makara düzeneğini seçmelidir?',
    options: [
      'Sabit makara',
      'Hareketli makara',
      '2 sabit + 2 hareketli palanga',
      'Tek başına eğik düzlem',
    ],
    correctIndex: 0,
    explanation:
      'Sabit makara kuvvetten kazanç sağlamaz (F = P); yalnızca kuvvetin yönünü değiştirerek aşağı çekme kolaylığı sunar.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function PulleyDiagram({
  systemId,
  loadN,
  forceN,
  includeWeight,
}: {
  systemId: PulleySystemId;
  loadN: number;
  forceN: number;
  includeWeight: boolean;
}) {
  const fLabel = `F = ${Number.isInteger(forceN) ? forceN : forceN.toFixed(1).replace('.', ',')} N`;
  const pLabel = `P = ${loadN} N`;

  return (
    <svg
      viewBox="0 0 360 285"
      className="h-auto w-full max-w-[360px] mx-auto"
      role="img"
      aria-label="Makara düzeneği şeması"
    >
      {/* Ceiling bar */}
      <rect x="40" y="16" width="280" height="10" rx="2" fill="#334155" />
      <line x1="60" y1="16" x2="72" y2="6" stroke="#64748B" strokeWidth="2" />
      <line x1="110" y1="16" x2="122" y2="6" stroke="#64748B" strokeWidth="2" />
      <line x1="160" y1="16" x2="172" y2="6" stroke="#64748B" strokeWidth="2" />
      <line x1="210" y1="16" x2="222" y2="6" stroke="#64748B" strokeWidth="2" />
      <line x1="260" y1="16" x2="272" y2="6" stroke="#64748B" strokeWidth="2" />

      {systemId === 'fixed' && (
        <>
          {/* Hanger */}
          <line x1="170" y1="26" x2="170" y2="78" stroke="#475569" strokeWidth="4" />
          {/* Rope left (load) */}
          <line x1="142" y1="78" x2="142" y2="195" stroke="#047857" strokeWidth="3.5" />
          {/* Rope right (force down) */}
          <line x1="198" y1="78" x2="198" y2="175" stroke="#0F2D59" strokeWidth="3.5" />
          {/* Arrow down */}
          <polygon points="198,192 190,174 206,174" fill="#0F2D59" />
          <text x="212" y="185" fontSize="13" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            {fLabel}
          </text>
          {/* Fixed pulley */}
          <circle cx="170" cy="78" r="28" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
          <circle cx="170" cy="78" r="6" fill="#334155" />
          {/* Load */}
          <rect x="114" y="195" width="56" height="44" rx="4" fill="#047857" />
          <text x="142" y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
            {pLabel}
          </text>
        </>
      )}

      {systemId === 'movable' && (
        <>
          {/* Rope left tied to ceiling */}
          <line x1="142" y1="26" x2="142" y2="145" stroke="#047857" strokeWidth="3.5" />
          {/* Rope right going up (force) */}
          <line x1="198" y1="145" x2="198" y2="56" stroke="#0F2D59" strokeWidth="3.5" />
          {/* Arrow up */}
          <polygon points="198,38 190,56 206,56" fill="#0F2D59" />
          <text x="212" y="54" fontSize="13" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            {fLabel}
          </text>
          {/* Movable pulley */}
          <circle cx="170" cy="145" r="28" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
          <circle cx="170" cy="145" r="6" fill="#B45309" />
          {includeWeight && (
            <text x="125" y="150" textAnchor="end" fontSize="11" fontWeight="600" fill="#B45309">
              G=20N
            </text>
          )}
          {/* Hook & Load */}
          <line x1="170" y1="173" x2="170" y2="200" stroke="#475569" strokeWidth="3.5" />
          <rect x="138" y="200" width="64" height="44" rx="4" fill="#047857" />
          <text x="170" y="227" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
            {pLabel}
          </text>
        </>
      )}

      {systemId === 'palanga-down-2' && (
        <>
          {/* Hanger to fixed pulley */}
          <line x1="190" y1="26" x2="190" y2="68" stroke="#475569" strokeWidth="4" />
          {/* Strand 1: ceiling anchor to movable left edge */}
          <line x1="118" y1="26" x2="118" y2="156" stroke="#047857" strokeWidth="3.5" />
          {/* Wrap under movable pulley */}
          <path d="M 118 156 A 24 24 0 0 0 166 156" fill="none" stroke="#047857" strokeWidth="3.5" />
          {/* Strand 2: straight up from movable right edge to fixed left edge */}
          <line x1="166" y1="156" x2="166" y2="68" stroke="#047857" strokeWidth="3.5" />
          {/* Wrap over fixed pulley */}
          <path d="M 166 68 A 24 24 0 0 1 214 68" fill="none" stroke="#0F2D59" strokeWidth="3.5" />
          {/* Free end pulling down */}
          <line x1="214" y1="68" x2="214" y2="165" stroke="#0F2D59" strokeWidth="3.5" />
          <polygon points="214,182 206,164 222,164" fill="#0F2D59" />
          <text x="226" y="176" fontSize="13" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            {fLabel}
          </text>
          {/* Fixed pulley */}
          <circle cx="190" cy="68" r="24" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
          <circle cx="190" cy="68" r="5" fill="#334155" />
          {/* Movable pulley */}
          <circle cx="142" cy="156" r="24" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
          <circle cx="142" cy="156" r="5" fill="#B45309" />
          {includeWeight && (
            <text x="108" y="160" textAnchor="end" fontSize="11" fontWeight="600" fill="#B45309">
              G=20N
            </text>
          )}
          {/* Load */}
          <line x1="142" y1="180" x2="142" y2="204" stroke="#475569" strokeWidth="3.5" />
          <rect x="110" y="204" width="64" height="44" rx="4" fill="#047857" />
          <text x="142" y="231" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
            {pLabel}
          </text>
          <text x="40" y="102" fontSize="10" fontWeight="700" fill="#047857">
            2 taşıyıcı ip
          </text>
        </>
      )}

      {systemId === 'palanga-up-3' && (
        <>
          {/* Hanger to fixed pulley */}
          <line x1="150" y1="26" x2="150" y2="68" stroke="#475569" strokeWidth="4" />
          {/* Strand 1: tied to top hook of movable pulley (174, 134) straight up to fixed right (174, 68) */}
          <line x1="174" y1="134" x2="174" y2="68" stroke="#047857" strokeWidth="3.5" />
          {/* Wrap over fixed pulley */}
          <path d="M 126 68 A 24 24 0 0 1 174 68" fill="none" stroke="#047857" strokeWidth="3.5" />
          {/* Strand 2: fixed left (126, 68) down to movable left (150, 158) */}
          <line x1="126" y1="68" x2="150" y2="158" stroke="#047857" strokeWidth="3.5" />
          {/* Wrap under movable pulley */}
          <path d="M 150 158 A 24 24 0 0 0 198 158" fill="none" stroke="#047857" strokeWidth="3.5" />
          {/* Strand 3 (force UP): movable right (198, 158) straight up to force arrow */}
          <line x1="198" y1="158" x2="198" y2="56" stroke="#0F2D59" strokeWidth="3.5" />
          <polygon points="198,38 190,56 206,56" fill="#0F2D59" />
          <text x="212" y="54" fontSize="13" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            {fLabel}
          </text>
          {/* Fixed pulley */}
          <circle cx="150" cy="68" r="24" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
          <circle cx="150" cy="68" r="5" fill="#334155" />
          {/* Movable pulley */}
          <circle cx="174" cy="158" r="24" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
          <circle cx="174" cy="158" r="5" fill="#B45309" />
          <circle cx="174" cy="134" r="3.5" fill="#047857" />
          {includeWeight && (
            <text x="136" y="164" textAnchor="end" fontSize="11" fontWeight="600" fill="#B45309">
              G=20N
            </text>
          )}
          {/* Load */}
          <line x1="174" y1="182" x2="174" y2="204" stroke="#475569" strokeWidth="3.5" />
          <rect x="142" y="204" width="64" height="44" rx="4" fill="#047857" />
          <text x="174" y="231" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
            {pLabel}
          </text>
          <text x="48" y="114" fontSize="10" fontWeight="700" fill="#047857">
            3 taşıyıcı ip
          </text>
        </>
      )}

      {systemId === 'palanga-down-4' && (
        <>
          {/* Fixed pulleys hangers */}
          <line x1="170" y1="26" x2="170" y2="62" stroke="#475569" strokeWidth="4" />
          {/* 4 vertical load-bearing strands clearly spaced */}
          <line x1="126" y1="62" x2="126" y2="170" stroke="#047857" strokeWidth="3" />
          <line x1="148" y1="62" x2="148" y2="170" stroke="#047857" strokeWidth="3" />
          <line x1="170" y1="62" x2="170" y2="170" stroke="#047857" strokeWidth="3" />
          <line x1="192" y1="62" x2="192" y2="170" stroke="#047857" strokeWidth="3" />
          {/* Free rope end pulling DOWN from outer fixed pulley */}
          <line x1="216" y1="62" x2="216" y2="165" stroke="#0F2D59" strokeWidth="3.5" />
          <polygon points="216,182 208,164 224,164" fill="#0F2D59" />
          <text x="230" y="176" fontSize="13" fontWeight="700" fill="#0F2D59" fontFamily="monospace">
            {fLabel}
          </text>
          {/* Upper fixed pulley block */}
          <rect x="116" y="42" width="110" height="40" rx="20" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
          <circle cx="148" cy="62" r="5" fill="#334155" />
          <circle cx="192" cy="62" r="5" fill="#334155" />
          {/* Lower movable pulley block */}
          <rect x="116" y="150" width="88" height="40" rx="20" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
          <circle cx="138" cy="170" r="5" fill="#B45309" />
          <circle cx="182" cy="170" r="5" fill="#B45309" />
          {includeWeight && (
            <text x="108" y="174" textAnchor="end" fontSize="10" fontWeight="600" fill="#B45309">
              2G=40N
            </text>
          )}
          {/* Load */}
          <line x1="160" y1="190" x2="160" y2="210" stroke="#475569" strokeWidth="3.5" />
          <rect x="128" y="210" width="64" height="44" rx="4" fill="#047857" />
          <text x="160" y="237" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
            {pLabel}
          </text>
          <text x="58" y="120" fontSize="10" fontWeight="700" fill="#047857">
            4 taşıyıcı ip
          </text>
        </>
      )}
    </svg>
  );
}

export default function PulleysPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PulleysPageProps) {
  const [systemId, setSystemId] = useState<PulleySystemId>('palanga-up-3');
  const [loadN, setLoadN] = useState(120);
  const [heightM, setHeightM] = useState(2);
  const [includeWeight, setIncludeWeight] = useState(false);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-5');
  const config =
    PULLEY_CONFIGS.find((c) => c.id === systemId) ?? PULLEY_CONFIGS[3];

  const pulleyWeightTotal = includeWeight ? config.movableCount * 20 : 0;
  const forceN = (loadN + pulleyWeightTotal) / config.loadStrands;
  const pullDistM = heightM * config.loadStrands;
  const workLoadJ = loadN * heightM;
  const workInputJ = forceN * pullDistM;
  const mechGain = loadN / forceN;

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = PULLEY_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = PULLEY_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = PULLEY_QUIZ.filter(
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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Makaralar ve Palangalar</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 5. Ünite: Basit Makineler · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Makaralar ve Palangalar
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Sabit makara, hareketli makara ve palanga düzeneklerinde ip sayısının kuvvet
            kazancına etkisini, ip çekme miktarını ve makara ağırlığının rolünü canlı
            şema üzerinde dene.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-5')}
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

      <SimpleMachinesUnitNav active="pulleys" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Sabit Makara</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            F = P · Yön değişir
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Hareketli Makara</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            F = P / 2 · s = 2h
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Palanga Kuralı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            F = P / taşıyıcı ip
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Pulley & Palanga Simulator */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Etkileşimli Makara ve Palanga Laboratuvarı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Düzeneği seç, yükü ve yüksekliği ayarla; makara ağırlığını açıp kapatarak
            uygulanan kuvvetin nasıl değiştiğini incele.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PULLEY_CONFIGS.map((c) => {
            const active = c.id === systemId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSystemId(c.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {c.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
          {/* Diagram */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
            <PulleyDiagram
              systemId={config.id}
              loadN={loadN}
              forceN={forceN}
              includeWeight={includeWeight}
            />
            <p className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">{config.label}</p>
          </div>

          {/* Controls & Readouts */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="pulley-load" className="font-semibold text-slate-800 dark:text-slate-200">
                    Yük Ağırlığı (P)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {loadN} N
                  </span>
                </div>
                <input
                  id="pulley-load"
                  type="range"
                  min={60}
                  max={360}
                  step={60}
                  value={loadN}
                  onChange={(e) => setLoadN(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="pulley-height" className="font-semibold text-slate-800 dark:text-slate-200">
                    Yükün Çıkarılacağı Yükseklik (h)
                  </label>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {heightM} m
                  </span>
                </div>
                <input
                  id="pulley-height"
                  type="range"
                  min={1}
                  max={4}
                  step={1}
                  value={heightM}
                  onChange={(e) => setHeightM(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F2D59]"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={includeWeight}
                  onChange={(e) => setIncludeWeight(e.target.checked)}
                  className="h-4 w-4 accent-amber-600"
                />
                <span>
                  Makara ağırlığını dahil et (her hareketli makara = 20 N)
                </span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-800/70">
                <p className="text-[11px] font-medium text-emerald-900 dark:text-emerald-200">
                  Uygulanan Kuvvet (F)
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                  {Number.isInteger(forceN) ? forceN : forceN.toFixed(1).replace('.', ',')} N
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-emerald-800 dark:text-emerald-300">
                  {includeWeight ? config.formulaWithWeight : config.formulaIdeal}
                </p>
              </div>

              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-800/70">
                <p className="text-[11px] font-medium text-blue-900 dark:text-blue-200">
                  Çekilen İp Miktarı (s)
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-blue-950 tabular-nums dark:text-blue-100">
                  {pullDistM} m
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-blue-800 dark:text-blue-300">
                  s = {config.loadStrands} × h
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Kuvvet Kazancı (P / F)</p>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {Number.isInteger(mechGain) ? mechGain : mechGain.toFixed(2).replace('.', ',')} kat
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Kuvvetin Yönü</p>
                <p className="mt-0.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                  {config.directionChange}
                </p>
              </div>
            </div>

            <p className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <strong className="text-[#0F2D59] dark:text-amber-400">Açıklama: </strong>
              {config.description}{' '}
              {includeWeight && config.movableCount > 0
                ? `Makara ağırlığı nedeniyle yapılan toplam iş ${workInputJ.toFixed(0)} J (yük üzerinde ${workLoadJ} J).`
                : `Sürtünmesiz ortamda yapılan iş ${workLoadJ} J olarak korunur.`}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Comparison Table & Everyday Examples */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[440px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Düzenek</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Kuvvet Kazancı</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">İp Yolu</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Yön</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Ağırlık Etkisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.type}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">{row.type}</td>
                  <td className="px-3 py-3 font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                    {row.gain}
                  </td>
                  <td className="px-3 py-3 font-mono text-slate-700 dark:text-slate-300">{row.distance}</td>
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-400">{row.direction}</td>
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-400">{row.weightEffect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
          {EVERYDAY_EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">{ex.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{ex.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Makara Hesaplama Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Taşıyıcı ip sayısı, ip çekme miktarı ve makara ağırlığı kurallarını test et.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{PULLEY_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PULLEY_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {item.prompt}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {item.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === item.correctIndex;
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
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: optIdx,
                          }))
                        }
                        className={`min-h-[36px] rounded-md border px-1.5 py-1 text-[11px] font-semibold leading-tight transition-colors disabled:cursor-default ${cls}`}
                      >
                        {opt}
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
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : 'Açıklama: '}</strong>
                      {item.explanation}
                    </span>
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
              4. Makaralar ve Palangalar Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{PULLEY_QUIZ.length} yanıtlandı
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
          {PULLEY_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'simple-machines-overview' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Genel Avantajlar
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'inclined-plane-screw' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Eğik Düzlem ve Vida
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
