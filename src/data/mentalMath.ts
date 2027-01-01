export type MedalTier = 'gold' | 'silver' | 'bronze' | 'none';

export interface TechniqueStep {
  expression: string;
  label: string;
}

export interface PracticeItem {
  id: number;
  prompt: string;
  answer: string;
  techCode?: string;
  hint?: string;
}

export type TechniqueVisualType =
  | 'number-line-jump'
  | 'area-split'
  | 'diff-squares-box'
  | 'power-ladder'
  | 'sqrt-line'
  | 'percent-bar';

export interface MentalTechnique {
  code: string;
  title: string;
  when: string;
  examplePrompt: string;
  steps: TechniqueStep[];
  why: string;
  extraExample: string;
  caution: string;
  summaryShortcut: string;
  visual?: TechniqueVisualType;
  tryIt: PracticeItem[];
}

export interface SpeedTestConfig {
  id: number;
  goldMinutes: number;
  silverMinutes: number;
  bronzeMinutes: number;
  minCorrectForMedal: number;
  questions: PracticeItem[];
}

export interface MentalChapter {
  id: number;
  title: string;
  shortTitle: string;
  motto: string;
  accentHex: string;
  badgeBg: string;
  headerBg: string;
  techniques: MentalTechnique[];
  practice: PracticeItem[];
  speedTest: SpeedTestConfig;
  gameTitle: string;
  gameType:
    | 'pyramids'
    | 'mult-table'
    | 'cipher-3'
    | 'coloring-hunt'
    | 'magic-squares'
    | 'triple-match'
    | 'discount-day'
    | 'cipher-8'
    | 'root-tournament'
    | 'cipher-10';
  gameHint: string;
}

export interface McqQuestion {
  id: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  techniqueRef: string;
  explanation: string;
}

export interface SpeedTestRecord {
  bestCorrect: number;
  bestTimeSec: number;
  medal: MedalTier;
  attempts: number;
  lastDate: string;
}

export interface MentalMathProgress {
  completedTechniques: string[];
  solvedTryIt: string[];
  solvedPractice: string[];
  speedTests: Record<number, SpeedTestRecord>;
  completedGames: number[];
  diagnosticBest?: { correct: number; total: number; wrongChapters: number[]; date: string };
  quizScores: Record<string, { correct: number; total: number; timeSec: number; date: string }>;
}

export const MENTAL_MATH_STORAGE_KEY = 'rlgs_mental_math_progress_v1';

export const DEFAULT_MENTAL_PROGRESS: MentalMathProgress = {
  completedTechniques: [],
  solvedTryIt: [],
  solvedPractice: [],
  speedTests: {},
  completedGames: [],
  quizScores: {},
};

export function loadMentalProgress(): MentalMathProgress {
  try {
    const raw = localStorage.getItem(MENTAL_MATH_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_MENTAL_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<MentalMathProgress>;
    return {
      completedTechniques: Array.isArray(parsed.completedTechniques) ? parsed.completedTechniques : [],
      solvedTryIt: Array.isArray(parsed.solvedTryIt) ? parsed.solvedTryIt : [],
      solvedPractice: Array.isArray(parsed.solvedPractice) ? parsed.solvedPractice : [],
      speedTests: parsed.speedTests && typeof parsed.speedTests === 'object' ? parsed.speedTests : {},
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      diagnosticBest: parsed.diagnosticBest,
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return { ...DEFAULT_MENTAL_PROGRESS };
  }
}

export function saveMentalProgress(progress: MentalMathProgress): void {
  try {
    localStorage.setItem(MENTAL_MATH_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function computeMedal(
  correct: number,
  timeSec: number,
  config: SpeedTestConfig
): MedalTier {
  if (correct < config.minCorrectForMedal) return 'none';
  if (timeSec <= config.goldMinutes * 60) return 'gold';
  if (timeSec <= config.silverMinutes * 60) return 'silver';
  if (timeSec <= config.bronzeMinutes * 60) return 'bronze';
  return 'none';
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁻': '-',
};

export function normalizeMathAnswer(raw: string): string {
  let s = raw.trim().toLocaleLowerCase('tr-TR');
  s = s.replace(/tl/gi, '');
  s = s.replace(/x\s*=\s*/gi, '');
  s = s.replace(/[−–—]/g, '-');
  s = s.replace(/[×·*]/g, 'x');
  s = s.replace(/,/g, '.');
  s = s.replace(/√\s*\(([^)]+)\)/g, '√$1');
  s = s.replace(/kok\s*/gi, '√');
  s = s.replace(/kök\s*/gi, '√');
  s = s.replace(/sqrt\s*/gi, '√');
  s = s.replace(/10\^\{([^}]+)\}/g, '10^$1');
  s = s.replace(/([0-9])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (_, base: string, exp: string) => {
    const converted = exp
      .split('')
      .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
      .join('');
    return `${base}^${converted}`;
  });
  s = s.replace(/\s+/g, '');
  // Normalize trailing decimal zeros like 1.80 -> 1.8
  if (/^-?\d+\.\d+$/.test(s)) {
    s = s.replace(/0+$/, '').replace(/\.$/, '');
  }
  return s;
}

export function isAnswerCorrect(userInput: string, expectedAnswer: string): boolean {
  const userNorm = normalizeMathAnswer(userInput);
  if (!userNorm) return false;
  const expectedNorm = normalizeMathAnswer(expectedAnswer);
  if (userNorm === expectedNorm) return true;
  // Support 1.2x10^4 vs 1.2*10^4 or 1.2x10⁴ (already converted to ^)
  // Support exact numeric equivalence for plain numbers / decimals (e.g. 12000 vs 12 000)
  if (/^-?\d+(\.\d+)?$/.test(userNorm) && /^-?\d+(\.\d+)?$/.test(expectedNorm)) {
    return Math.abs(parseFloat(userNorm) - parseFloat(expectedNorm)) < 1e-9;
  }
  return false;
}

/* ---------------- Game Datasets (Verified from PDF pp. 63–64) ---------------- */

export interface PyramidData {
  id: number;
  title: string;
  solution: [number[], number[], number[], number[]]; // rows 0(top)..3(bottom)
  givens: Record<string, boolean>; // key: "r-c"
}

export const PYRAMID_PUZZLES: PyramidData[] = [
  {
    id: 1,
    title: 'Isınma Piramidi',
    solution: [[314], [157, 157], [85, 72, 85], [38, 47, 25, 60]],
    givens: { '3-0': true, '3-1': true, '3-2': true, '3-3': true },
  },
  {
    id: 2,
    title: 'Ters Adım Piramidi',
    solution: [[423], [208, 215], [95, 113, 102], [56, 39, 74, 28]],
    givens: { '2-0': true, '2-1': true, '2-2': true, '3-0': true },
  },
  {
    id: 3,
    title: 'Zirve Piramidi',
    solution: [[463], [245, 218], [132, 113, 105], [85, 47, 66, 39]],
    givens: { '0-0': true, '1-0': true, '2-0': true, '3-0': true },
  },
  {
    id: 4,
    title: 'Negatif Sayılı Piramit',
    solution: [[72], [45, 27], [27, 18, 9], [-18, 45, -27, 36]],
    givens: { '1-1': true, '2-0': true, '3-1': true, '3-2': true },
  },
];

export interface MultTableData {
  id: number;
  title: string;
  cols: number[];
  rows: number[];
  givenCols: number[];
  givenRows: number[];
  givenCells: [number, number][];
}

export const MULT_TABLES: MultTableData[] = [
  {
    id: 1,
    title: 'Tablo 1',
    cols: [14, 6, 18, 35, 22],
    rows: [12, 15, 25, 11, 9],
    givenCols: [1],
    givenRows: [0, 2],
    givenCells: [
      [0, 0],
      [0, 3],
      [1, 1],
      [2, 2],
      [2, 4],
      [3, 1],
      [4, 1],
    ],
  },
  {
    id: 2,
    title: 'Tablo 2',
    cols: [5, 15, 8, 50, 11],
    rows: [16, 45, 13, 99, 24],
    givenCols: [2],
    givenRows: [0],
    givenCells: [
      [0, 0],
      [0, 3],
      [0, 4],
      [1, 2],
      [2, 2],
      [3, 1],
      [3, 2],
      [4, 2],
    ],
  },
];

export interface CipherItem {
  id: string;
  letter: string;
  prompt: string;
  answer: string;
  sortValue: number;
}

export interface CipherPuzzle {
  solutionPhrase: string;
  wordLengths: number[];
  clue: string;
  items: CipherItem[];
}

export const CIPHER_3: CipherPuzzle = {
  solutionPhrase: 'İKİKAREFARKI',
  wordLengths: [3, 4, 5],
  clue: 'Bu bölümde öğrendiğin bir kalıp.',
  items: [
    { id: 'c3-1', letter: 'R', prompt: '57 × 63', answer: '3591', sortValue: 3591 },
    { id: 'c3-2', letter: 'A', prompt: '98 × 90', answer: '8820', sortValue: 8820 },
    { id: 'c3-3', letter: 'A', prompt: '45 × 55', answer: '2475', sortValue: 2475 },
    { id: 'c3-4', letter: 'E', prompt: '90 × 95', answer: '8550', sortValue: 8550 },
    { id: 'c3-5', letter: 'I', prompt: '135²', answer: '18225', sortValue: 18225 },
    { id: 'c3-6', letter: 'İ', prompt: '89 × 11', answer: '979', sortValue: 979 },
    { id: 'c3-7', letter: 'İ', prompt: '74 × 11', answer: '814', sortValue: 814 },
    { id: 'c3-8', letter: 'F', prompt: '88 × 99', answer: '8712', sortValue: 8712 },
    { id: 'c3-9', letter: 'K', prompt: '26 × 34', answer: '884', sortValue: 884 },
    { id: 'c3-10', letter: 'R', prompt: '95²', answer: '9025', sortValue: 9025 },
    { id: 'c3-11', letter: 'K', prompt: '97 × 11', answer: '1067', sortValue: 1067 },
    { id: 'c3-12', letter: 'K', prompt: '105²', answer: '11025', sortValue: 11025 },
  ],
};

export const CIPHER_8: CipherPuzzle = {
  solutionPhrase: 'ÜSLÜİFADELER',
  wordLengths: [4, 8],
  clue: 'Bu bölümün konusu.',
  items: [
    { id: 'c8-1', letter: 'L', prompt: '5²', answer: '25', sortValue: 25 },
    { id: 'c8-2', letter: 'E', prompt: '4³ × 2⁶', answer: '4096', sortValue: 4096 },
    { id: 'c8-3', letter: 'D', prompt: '16² × 2³', answer: '2048', sortValue: 2048 },
    { id: 'c8-4', letter: 'L', prompt: '2³ × 5⁵', answer: '25000', sortValue: 25000 },
    { id: 'c8-5', letter: 'Ü', prompt: '16² ÷ 2⁴', answer: '16', sortValue: 16 },
    { id: 'c8-6', letter: 'A', prompt: '2⁸ + 2³', answer: '264', sortValue: 264 },
    { id: 'c8-7', letter: 'İ', prompt: '3⁴', answer: '81', sortValue: 81 },
    { id: 'c8-8', letter: 'R', prompt: '2⁷ × 5⁴', answer: '80000', sortValue: 80000 },
    { id: 'c8-9', letter: 'E', prompt: '2⁴ × 5⁵', answer: '50000', sortValue: 50000 },
    { id: 'c8-10', letter: 'Ü', prompt: '2⁵ + 2²', answer: '36', sortValue: 36 },
    { id: 'c8-11', letter: 'S', prompt: '2⁴ + 2²', answer: '20', sortValue: 20 },
    { id: 'c8-12', letter: 'F', prompt: '3⁵', answer: '243', sortValue: 243 },
  ],
};

export const CIPHER_10: CipherPuzzle = {
  solutionPhrase: 'HAREZMİCEBİR',
  wordLengths: [7, 5],
  clue: 'Bir bilim insanı ve adını onun kitabından alan matematik dalı.',
  items: [
    { id: 'c10-1', letter: 'M', prompt: '34² − 26²', answer: '480', sortValue: 480 },
    { id: 'c10-2', letter: 'R', prompt: '6x + 15 = 87', answer: '12', sortValue: 12 },
    { id: 'c10-3', letter: 'A', prompt: '3x + 4 = 16', answer: '4', sortValue: 4 },
    { id: 'c10-4', letter: 'E', prompt: '51²', answer: '2601', sortValue: 2601 },
    { id: 'c10-5', letter: 'B', prompt: '59²', answer: '3481', sortValue: 3481 },
    { id: 'c10-6', letter: 'İ', prompt: '39² − 21²', answer: '1080', sortValue: 1080 },
    { id: 'c10-7', letter: 'İ', prompt: '64² − 16²', answer: '3840', sortValue: 3840 },
    { id: 'c10-8', letter: 'E', prompt: '50,2 × 5,97 ≈ ?', answer: '300', sortValue: 300 },
    { id: 'c10-9', letter: 'R', prompt: '97²', answer: '9409', sortValue: 9409 },
    { id: 'c10-10', letter: 'Z', prompt: '40,1 × 8,98 ≈ ?', answer: '360', sortValue: 360 },
    { id: 'c10-11', letter: 'C', prompt: '39,8 × 30,02 ≈ ?', answer: '1200', sortValue: 1200 },
    { id: 'c10-12', letter: 'H', prompt: '8x − 25 = −41', answer: '-2', sortValue: -2 },
  ],
};

// Exact 8x10 grid from PDF p.26 (51 cells divisible by 9 forming a heart)
export const COLORING_HUNT_GRID: number[][] = [
  [951, 696, 981, 243, 204, 858, 126, 756, 240, 217],
  [637, 729, 432, 702, 819, 345, 675, 801, 216, 282],
  [135, 603, 747, 522, 387, 864, 558, 234, 189, 513],
  [810, 405, 342, 954, 882, 945, 891, 171, 567, 495],
  [176, 225, 936, 837, 162, 153, 441, 369, 720, 173],
  [339, 766, 648, 909, 315, 549, 873, 351, 375, 177],
  [132, 444, 464, 468, 324, 630, 459, 561, 754, 609],
  [537, 570, 300, 560, 450, 612, 724, 129, 587, 347],
];

export interface MagicSquareData {
  id: number;
  sum: number;
  solution: number[][];
  givens: [number, number][];
}

export const MAGIC_SQUARES: MagicSquareData[] = [
  {
    id: 1,
    sum: 0,
    solution: [
      [-3, 4, -1],
      [2, 0, -2],
      [1, -4, 3],
    ],
    givens: [
      [0, 0],
      [0, 1],
      [1, 1],
    ],
  },
  {
    id: 2,
    sum: -12,
    solution: [
      [-9, 3, -6],
      [-1, -4, -7],
      [-2, -11, 1],
    ],
    givens: [
      [1, 1],
      [2, 0],
      [2, 2],
    ],
  },
  {
    id: 3,
    sum: 9,
    solution: [
      [10, -2, 1],
      [-6, 3, 12],
      [5, 8, -4],
    ],
    givens: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
  },
  {
    id: 4,
    sum: -30,
    solution: [
      [-16, -8, -6],
      [0, -10, -20],
      [-14, -12, -4],
    ],
    givens: [
      [0, 2],
      [1, 1],
      [1, 2],
    ],
  },
];

export interface TripleMatchRow {
  id: string;
  fraction: string;
  decimalKey: string;
  decimal: string;
  percentKey: string;
  percent: string;
}

export const TRIPLE_MATCH_SETS: {
  fractions: { id: string; num: string; den: string; label: string }[];
  decimals: { id: string; label: string; matchId: string }[];
  percents: { id: string; label: string; matchId: string }[];
} = {
  fractions: [
    { id: '1', num: '1', den: '2', label: '1/2' },
    { id: '2', num: '1', den: '20', label: '1/20' },
    { id: '3', num: '3', den: '4', label: '3/4' },
    { id: '4', num: '9', den: '20', label: '9/20' },
    { id: '5', num: '1', den: '8', label: '1/8' },
    { id: '6', num: '6', den: '25', label: '6/25' },
    { id: '7', num: '5', den: '4', label: '5/4' },
    { id: '8', num: '3', den: '8', label: '3/8' },
    { id: '9', num: '7', den: '10', label: '7/10' },
    { id: '10', num: '2', den: '5', label: '2/5' },
  ],
  decimals: [
    { id: 'a', label: '0,7', matchId: '9' },
    { id: 'b', label: '0,4', matchId: '10' },
    { id: 'c', label: '0,5', matchId: '1' },
    { id: 'd', label: '1,25', matchId: '7' },
    { id: 'e', label: '0,24', matchId: '6' },
    { id: 'f', label: '0,375', matchId: '8' },
    { id: 'g', label: '0,125', matchId: '5' },
    { id: 'h', label: '0,45', matchId: '4' },
    { id: 'i', label: '0,05', matchId: '2' },
    { id: 'j', label: '0,75', matchId: '3' },
  ],
  percents: [
    { id: 'K', label: '%12,5', matchId: '5' },
    { id: 'L', label: '%40', matchId: '10' },
    { id: 'M', label: '%24', matchId: '6' },
    { id: 'N', label: '%50', matchId: '1' },
    { id: 'O', label: '%37,5', matchId: '8' },
    { id: 'P', label: '%125', matchId: '7' },
    { id: 'R', label: '%70', matchId: '9' },
    { id: 'S', label: '%75', matchId: '3' },
    { id: 'T', label: '%45', matchId: '4' },
    { id: 'U', label: '%5', matchId: '2' },
  ],
};

export interface DiscountItem {
  id: string;
  name: string;
  price: number;
  discountPct: number;
  discountAmount: number;
  finalPrice: number;
}

export const DISCOUNT_ITEMS: DiscountItem[] = [
  { id: 'shoe', name: 'Spor ayakkabı', price: 1200, discountPct: 25, discountAmount: 300, finalPrice: 900 },
  { id: 'bag', name: 'Sırt çantası', price: 800, discountPct: 15, discountAmount: 120, finalPrice: 680 },
  { id: 'headset', name: 'Kulaklık', price: 640, discountPct: 50, discountAmount: 320, finalPrice: 320 },
  { id: 'chess', name: 'Satranç takımı', price: 360, discountPct: 10, discountAmount: 36, finalPrice: 324 },
  { id: 'ball', name: 'Futbol topu', price: 450, discountPct: 20, discountAmount: 90, finalPrice: 360 },
  { id: 'books', name: 'Roman seti', price: 500, discountPct: 30, discountAmount: 150, finalPrice: 350 },
  { id: 'lamp', name: 'Masa lambası', price: 280, discountPct: 25, discountAmount: 70, finalPrice: 210 },
  { id: 'bottle', name: 'Matara', price: 160, discountPct: 5, discountAmount: 8, finalPrice: 152 },
];

export interface TournamentEntry {
  label: string;
  sq: number;
}

export interface RootTournamentData {
  id: number;
  title: string;
  entries: TournamentEntry[];
}

export const ROOT_TOURNAMENTS: RootTournamentData[] = [
  {
    id: 1,
    title: 'Turnuva 1',
    entries: [
      { label: '3√2', sq: 18 },
      { label: '√20', sq: 20 },
      { label: '4', sq: 16 },
      { label: '2√3', sq: 12 },
      { label: '√10', sq: 10 },
      { label: '√17', sq: 17 },
      { label: '3', sq: 9 },
      { label: '√15', sq: 15 },
    ],
  },
  {
    id: 2,
    title: 'Turnuva 2',
    entries: [
      { label: '2√7', sq: 28 },
      { label: '5', sq: 25 },
      { label: '√30', sq: 30 },
      { label: '3√3', sq: 27 },
      { label: '4√2', sq: 32 },
      { label: '√26', sq: 26 },
      { label: '6', sq: 36 },
      { label: '2√10', sq: 40 },
    ],
  },
];

/* ---------------- Başlangıç Testi (PDF p.6, answers p.63) ---------------- */

export interface DiagnosticQuestion extends PracticeItem {
  chapterId: number;
}

export const DIAGNOSTIC_TEST: DiagnosticQuestion[] = [
  { id: 1, chapterId: 1, prompt: '600 − 208', answer: '392' },
  { id: 2, chapterId: 1, prompt: '528 + 399', answer: '927' },
  { id: 3, chapterId: 2, prompt: '64 × 25', answer: '1600' },
  { id: 4, chapterId: 2, prompt: '85 × 99', answer: '8415' },
  { id: 5, chapterId: 3, prompt: '15²', answer: '225' },
  { id: 6, chapterId: 3, prompt: '98 × 102', answer: '9996' },
  { id: 7, chapterId: 4, prompt: '220 ÷ 5', answer: '44' },
  { id: 8, chapterId: 4, prompt: '197□ sayısı 6’ya bölünür: □ en az ?', answer: '4' },
  { id: 9, chapterId: 5, prompt: '−12 + 19 − 8 + 31', answer: '30' },
  { id: 10, chapterId: 5, prompt: '2 × (−5) × (−6) × (−1)', answer: '-60' },
  { id: 11, chapterId: 6, prompt: '0,125 × 56', answer: '7' },
  { id: 12, chapterId: 6, prompt: '3,2 × 0,5', answer: '1,6' },
  { id: 13, chapterId: 7, prompt: '25 sayısının %48’i', answer: '12' },
  { id: 14, chapterId: 7, prompt: '6 tanesi 36 TL → 3 tanesi ?', answer: '18' },
  { id: 15, chapterId: 8, prompt: '5³', answer: '125' },
  { id: 16, chapterId: 8, prompt: '8² ÷ 2² (2 tabanında)', answer: '2^4' },
  { id: 17, chapterId: 9, prompt: '√113 ≈ ? (tam sayı)', answer: '11' },
  { id: 18, chapterId: 9, prompt: '√448 (a√b biçiminde)', answer: '8√7' },
  { id: 19, chapterId: 10, prompt: '2x − 22 = −34 (x = ?)', answer: '-6' },
  { id: 20, chapterId: 10, prompt: '39,9 × 6,04 ≈ ?', answer: '240' },
];

/* ---------------- 10 Chapters & 40 Techniques (Verified from PDF pp. 7–69) ---------------- */

export const MENTAL_CHAPTERS: MentalChapter[] = [
  {
    id: 1,
    title: 'Toplama ve Çıkarma',
    shortTitle: 'Toplama & Çıkarma',
    motto: 'Kâğıtta sağdan, zihinde soldan başlarız.',
    accentHex: '#1d4ed8',
    badgeBg: 'bg-blue-700',
    headerBg: 'bg-blue-800',
    gameTitle: 'Sayı Piramitleri',
    gameType: 'pyramids',
    gameHint: 'Her kutu, altındaki iki kutunun toplamıdır.',
    techniques: [
      {
        code: '1.1',
        title: 'Soldan topla',
        when: 'Eldeli toplamalarda. Önce yüzlükler, sonra onluklar, en son birlikler.',
        examplePrompt: '468 + 357',
        steps: [
          { expression: '400 + 300 = 700', label: 'Yüzlükler' },
          { expression: '60 + 50 = 110 → 810', label: 'Onlukları ekle' },
          { expression: '8 + 7 = 15 → 825', label: 'Birlikleri ekle' },
        ],
        why: 'Her adımda elinde tek bir sayı kalır. Elde tutmaya gerek yoktur.',
        extraExample: '576 + 248 = 700 + 110 + 14 = 824',
        caution: 'Ara toplamı içinden söyle: 700, 810, 824.',
        summaryShortcut: '468 + 357 = 825',
        tryIt: [
          { id: 1, prompt: '165 + 299', answer: '464' },
          { id: 2, prompt: '236 + 294', answer: '530' },
          { id: 3, prompt: '255 + 230', answer: '485' },
          { id: 4, prompt: '212 + 280', answer: '492' },
        ],
      },
      {
        code: '1.2',
        title: 'Yuvarla, sonra düzelt',
        when: 'Sayılardan biri 98, 199, 298 gibi yuvarlak sayıya çok yakınsa.',
        examplePrompt: '764 + 298',
        steps: [
          { expression: '764 + 300 = 1064', label: '298 yerine 300 ekle' },
          { expression: '1064 − 2 = 1062', label: 'Fazla eklediğin 2’yi geri al' },
        ],
        why: '300 eklemek 298 eklemekten 2 fazladır. Aynı 2’yi çıkarınca sonuç değişmez.',
        extraExample: '635 + 199 = 635 + 200 − 1 = 834',
        caution: 'Fazla eklediysen çıkar, eksik eklediysen ekle. Yönü karıştırma.',
        summaryShortcut: '764 + 298 = 764 + 300 − 2',
        tryIt: [
          { id: 1, prompt: '675 + 298', answer: '973' },
          { id: 2, prompt: '749 + 99', answer: '848' },
          { id: 3, prompt: '381 + 198', answer: '579' },
          { id: 4, prompt: '581 + 197', answer: '778' },
        ],
      },
      {
        code: '1.3',
        title: 'Farkı koru',
        when: 'Çıkan sayı yuvarlak bir sayıya yakınsa.',
        examplePrompt: '823 − 497',
        steps: [
          { expression: '497 + 3 = 500', label: 'Çıkanı yuvarla' },
          { expression: '823 + 3 = 826', label: 'Eksilene de aynısını ekle' },
          { expression: '826 − 500 = 326', label: 'Kolay çıkarma' },
        ],
        why: 'İki sayıyı birlikte 3 kaydırırsan aralarındaki uzaklık aynı kalır.',
        extraExample: '642 − 398 = 644 − 400 = 244',
        caution: 'Çıkarmada iki sayı aynı yöne kayar. Birini artırıp diğerini azaltma.',
        summaryShortcut: '823 − 497 = 826 − 500',
        tryIt: [
          { id: 1, prompt: '712 − 397', answer: '315' },
          { id: 2, prompt: '544 − 397', answer: '147' },
          { id: 3, prompt: '845 − 599', answer: '246' },
          { id: 4, prompt: '611 − 398', answer: '213' },
        ],
      },
      {
        code: '1.4',
        title: 'Üstüne sayarak çıkar',
        when: '1000 gibi sıfırlı sayılardan çıkarırken ve para üstü hesaplarken.',
        examplePrompt: '1000 − 637',
        steps: [
          { expression: '637 → 700: 63', label: 'Yüzlüğe tamamla' },
          { expression: '700 → 1000: 300', label: 'Hedefe git' },
          { expression: '63 + 300 = 363', label: 'Adımları topla' },
        ],
        why: 'Çıkarma, iki sayı arasındaki uzaklıktır. Uzaklığı küçükten büyüğe de ölçebilirsin.',
        extraExample: '2000 − 1364 = 36 + 600 = 636',
        caution: '1364 → 1400 → 2000. Önce yüzlüğe, sonra hedefe git.',
        summaryShortcut: '1000 − 637 = 63 + 300',
        visual: 'number-line-jump',
        tryIt: [
          { id: 1, prompt: '2000 − 632', answer: '1368' },
          { id: 2, prompt: '800 − 509', answer: '291' },
          { id: 3, prompt: '2000 − 791', answer: '1209' },
          { id: 4, prompt: '1000 − 511', answer: '489' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '1.1', prompt: '426 + 237', answer: '663' },
      { id: 2, techCode: '1.1', prompt: '207 + 179', answer: '386' },
      { id: 3, techCode: '1.1', prompt: '293 + 179', answer: '472' },
      { id: 4, techCode: '1.1', prompt: '156 + 182', answer: '338' },
      { id: 5, techCode: '1.1', prompt: '309 + 245', answer: '554' },
      { id: 6, techCode: '1.1', prompt: '371 + 141', answer: '512' },
      { id: 7, techCode: '1.1', prompt: '367 + 265', answer: '632' },
      { id: 8, techCode: '1.1', prompt: '283 + 251', answer: '534' },
      { id: 9, techCode: '1.1', prompt: '461 + 156', answer: '617' },
      { id: 10, techCode: '1.2', prompt: '367 + 298', answer: '665' },
      { id: 11, techCode: '1.2', prompt: '826 + 99', answer: '925' },
      { id: 12, techCode: '1.2', prompt: '591 + 399', answer: '990' },
      { id: 13, techCode: '1.2', prompt: '864 + 198', answer: '1062' },
      { id: 14, techCode: '1.2', prompt: '699 + 299', answer: '998' },
      { id: 15, techCode: '1.2', prompt: '536 + 197', answer: '733' },
      { id: 16, techCode: '1.2', prompt: '411 + 197', answer: '608' },
      { id: 17, techCode: '1.2', prompt: '164 + 97', answer: '261' },
      { id: 18, techCode: '1.2', prompt: '737 + 97', answer: '834' },
      { id: 19, techCode: '1.3', prompt: '782 − 599', answer: '183' },
      { id: 20, techCode: '1.3', prompt: '768 − 398', answer: '370' },
      { id: 21, techCode: '1.3', prompt: '794 − 599', answer: '195' },
      { id: 22, techCode: '1.3', prompt: '440 − 299', answer: '141' },
      { id: 23, techCode: '1.3', prompt: '463 − 97', answer: '366' },
      { id: 24, techCode: '1.3', prompt: '884 − 599', answer: '285' },
      { id: 25, techCode: '1.3', prompt: '506 − 197', answer: '309' },
      { id: 26, techCode: '1.3', prompt: '448 − 198', answer: '250' },
      { id: 27, techCode: '1.3', prompt: '336 − 99', answer: '237' },
      { id: 28, techCode: '1.4', prompt: '1000 − 749', answer: '251' },
      { id: 29, techCode: '1.4', prompt: '600 − 185', answer: '415' },
      { id: 30, techCode: '1.4', prompt: '2000 − 695', answer: '1305' },
      { id: 31, techCode: '1.4', prompt: '1000 − 724', answer: '276' },
      { id: 32, techCode: '1.4', prompt: '1000 − 433', answer: '567' },
      { id: 33, techCode: '1.4', prompt: '1000 − 626', answer: '374' },
      { id: 34, techCode: '1.4', prompt: '2000 − 1865', answer: '135' },
      { id: 35, techCode: '1.4', prompt: '600 − 172', answer: '428' },
      { id: 36, techCode: '1.4', prompt: '1000 − 604', answer: '396' },
    ],
    speedTest: {
      id: 1,
      goldMinutes: 5,
      silverMinutes: 6,
      bronzeMinutes: 8,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '286 + 98', answer: '384' },
        { id: 2, prompt: '499 − 299', answer: '200' },
        { id: 3, prompt: '1000 − 191', answer: '809' },
        { id: 4, prompt: '495 − 298', answer: '197' },
        { id: 5, prompt: '664 − 298', answer: '366' },
        { id: 6, prompt: '2000 − 885', answer: '1115' },
        { id: 7, prompt: '500 + 273', answer: '773' },
        { id: 8, prompt: '804 + 399', answer: '1203' },
        { id: 9, prompt: '500 − 278', answer: '222' },
        { id: 10, prompt: '471 − 97', answer: '374' },
        { id: 11, prompt: '454 − 99', answer: '355' },
        { id: 12, prompt: '161 + 198', answer: '359' },
        { id: 13, prompt: '325 + 230', answer: '555' },
        { id: 14, prompt: '303 + 399', answer: '702' },
        { id: 15, prompt: '610 + 199', answer: '809' },
        { id: 16, prompt: '800 − 521', answer: '279' },
        { id: 17, prompt: '411 + 399', answer: '810' },
        { id: 18, prompt: '500 − 159', answer: '341' },
        { id: 19, prompt: '635 + 207', answer: '842' },
        { id: 20, prompt: '2000 − 1021', answer: '979' },
        { id: 21, prompt: '478 − 98', answer: '380' },
        { id: 22, prompt: '198 + 188', answer: '386' },
        { id: 23, prompt: '660 + 298', answer: '958' },
        { id: 24, prompt: '620 + 171', answer: '791' },
        { id: 25, prompt: '672 + 131', answer: '803' },
        { id: 26, prompt: '1000 − 449', answer: '551' },
        { id: 27, prompt: '299 − 97', answer: '202' },
        { id: 28, prompt: '500 − 281', answer: '219' },
        { id: 29, prompt: '1000 − 306', answer: '694' },
        { id: 30, prompt: '800 − 287', answer: '513' },
        { id: 31, prompt: '551 − 198', answer: '353' },
        { id: 32, prompt: '158 + 398', answer: '556' },
        { id: 33, prompt: '629 − 398', answer: '231' },
        { id: 34, prompt: '576 + 184', answer: '760' },
        { id: 35, prompt: '632 + 245', answer: '877' },
        { id: 36, prompt: '509 + 138', answer: '647' },
        { id: 37, prompt: '310 + 298', answer: '608' },
        { id: 38, prompt: '677 + 298', answer: '975' },
        { id: 39, prompt: '150 + 198', answer: '348' },
        { id: 40, prompt: '427 − 98', answer: '329' },
      ],
    },
  },
  {
    id: 2,
    title: 'Çarpma: Parçala ve Dengele',
    shortTitle: 'Çarpma: Parçala',
    motto: 'Zor çarpma yoktur, bölünmemiş çarpma vardır.',
    accentHex: '#b45309',
    badgeBg: 'bg-amber-700',
    headerBg: 'bg-amber-800',
    gameTitle: 'Eksik Çarpım Tablosu',
    gameType: 'mult-table',
    gameHint: 'Verilen çarpımlardan önce satır/sütun başlıklarını bul, sonra tabloyu tamamla.',
    techniques: [
      {
        code: '2.1',
        title: 'Parçala, çarp, topla',
        when: 'İki basamaklı her çarpmada işe yarar.',
        examplePrompt: '36 × 14',
        steps: [
          { expression: '36 × 10 = 360', label: 'Onluk kısım' },
          { expression: '36 × 4 = 144', label: 'Birlik kısım' },
          { expression: '360 + 144 = 504', label: 'Topla' },
        ],
        why: 'Dağılma özelliği: 36 × (10 + 4) = 36 × 10 + 36 × 4.',
        extraExample: '45 × 13 = 450 + 135 = 585',
        caution: 'Bölmesi kolay olan sayıyı parçala: 13 = 10 + 3.',
        summaryShortcut: '36 × 14 = 360 + 144',
        visual: 'area-split',
        tryIt: [
          { id: 1, prompt: '46 × 12', answer: '552' },
          { id: 2, prompt: '25 × 18', answer: '450' },
          { id: 3, prompt: '33 × 14', answer: '462' },
          { id: 4, prompt: '31 × 14', answer: '434' },
        ],
      },
      {
        code: '2.2',
        title: 'Yarıla ve ikiye katla',
        when: 'Çarpanlardan biri 5 ile bitiyor, diğeri çiftse.',
        examplePrompt: '35 × 16',
        steps: [
          { expression: '35 × 2 = 70', label: 'Birini ikiye katla' },
          { expression: '16 ÷ 2 = 8', label: 'Diğerini yarıla' },
          { expression: '70 × 8 = 560', label: 'Kolay çarpma' },
        ],
        why: 'Bir çarpanı 2 ile çarpıp diğerini 2’ye bölersen çarpım aynı kalır.',
        extraExample: '15 × 28 = 30 × 14 = 420',
        caution: 'Yalnızca çift olan çarpanı yarılayabilirsin.',
        summaryShortcut: '35 × 16 = 70 × 8',
        tryIt: [
          { id: 1, prompt: '35 × 22', answer: '770' },
          { id: 2, prompt: '35 × 14', answer: '490' },
          { id: 3, prompt: '15 × 22', answer: '330' },
          { id: 4, prompt: '55 × 22', answer: '1210' },
        ],
      },
      {
        code: '2.3',
        title: '5, 25 ve 50 ile çarp',
        when: '5 = 10 ÷ 2, 50 = 100 ÷ 2, 25 = 100 ÷ 4 olduğunu hatırla.',
        examplePrompt: '48 × 25',
        steps: [
          { expression: '48 ÷ 4 = 12', label: 'Önce 4’e böl' },
          { expression: '12 × 100 = 1200', label: 'Sonra 100 ile çarp' },
        ],
        why: '25 ile çarpmak, 100 ile çarpıp 4’e bölmektir. 5 için yarısını alıp 10 ile, 50 için yarısını alıp 100 ile çarp.',
        extraExample: '86 × 5 = 43 × 10 = 430',
        caution: 'Sayı 4’e bölünmüyorsa 25 için önce 100 ile çarp, sonra 4’e böl.',
        summaryShortcut: '48 × 25 = 12 × 100',
        tryIt: [
          { id: 1, prompt: '76 × 5', answer: '380' },
          { id: 2, prompt: '96 × 50', answer: '4800' },
          { id: 3, prompt: '26 × 50', answer: '1300' },
          { id: 4, prompt: '96 × 25', answer: '2400' },
        ],
      },
      {
        code: '2.4',
        title: '9, 99 ve 101 ile çarp',
        when: 'Çarpan 10’un veya 100’ün hemen yanındaysa.',
        examplePrompt: '47 × 99',
        steps: [
          { expression: '47 × 100 = 4700', label: 'Yuvarlak sayıyla çarp' },
          { expression: '4700 − 47 = 4653', label: 'Bir tane 47’yi geri al' },
        ],
        why: '99 tane 47, 100 tane 47’den bir eksiktir. 101 için bir tane ekle.',
        extraExample: '36 × 101 = 3600 + 36 = 3636',
        caution: '19 ile çarparken 20 ile çarp, bir tanesini çıkar.',
        summaryShortcut: '47 × 99 = 4700 − 47',
        tryIt: [
          { id: 1, prompt: '41 × 101', answer: '4141' },
          { id: 2, prompt: '65 × 19', answer: '1235' },
          { id: 3, prompt: '69 × 9', answer: '621' },
          { id: 4, prompt: '40 × 99', answer: '3960' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '2.1', prompt: '25 × 12', answer: '300' },
      { id: 2, techCode: '2.1', prompt: '31 × 16', answer: '496' },
      { id: 3, techCode: '2.1', prompt: '36 × 12', answer: '432' },
      { id: 4, techCode: '2.1', prompt: '24 × 15', answer: '360' },
      { id: 5, techCode: '2.1', prompt: '39 × 17', answer: '663' },
      { id: 6, techCode: '2.1', prompt: '18 × 16', answer: '288' },
      { id: 7, techCode: '2.1', prompt: '48 × 15', answer: '720' },
      { id: 8, techCode: '2.1', prompt: '16 × 18', answer: '288' },
      { id: 9, techCode: '2.1', prompt: '20 × 17', answer: '340' },
      { id: 10, techCode: '2.2', prompt: '45 × 28', answer: '1260' },
      { id: 11, techCode: '2.2', prompt: '15 × 14', answer: '210' },
      { id: 12, techCode: '2.2', prompt: '45 × 26', answer: '1170' },
      { id: 13, techCode: '2.2', prompt: '45 × 22', answer: '990' },
      { id: 14, techCode: '2.2', prompt: '15 × 16', answer: '240' },
      { id: 15, techCode: '2.2', prompt: '55 × 14', answer: '770' },
      { id: 16, techCode: '2.2', prompt: '55 × 26', answer: '1430' },
      { id: 17, techCode: '2.2', prompt: '45 × 24', answer: '1080' },
      { id: 18, techCode: '2.2', prompt: '45 × 18', answer: '810' },
      { id: 19, techCode: '2.3', prompt: '108 × 25', answer: '2700' },
      { id: 20, techCode: '2.3', prompt: '36 × 50', answer: '1800' },
      { id: 21, techCode: '2.3', prompt: '90 × 50', answer: '4500' },
      { id: 22, techCode: '2.3', prompt: '62 × 5', answer: '310' },
      { id: 23, techCode: '2.3', prompt: '48 × 5', answer: '240' },
      { id: 24, techCode: '2.3', prompt: '60 × 50', answer: '3000' },
      { id: 25, techCode: '2.3', prompt: '76 × 25', answer: '1900' },
      { id: 26, techCode: '2.3', prompt: '56 × 5', answer: '280' },
      { id: 27, techCode: '2.3', prompt: '54 × 50', answer: '2700' },
      { id: 28, techCode: '2.4', prompt: '32 × 99', answer: '3168' },
      { id: 29, techCode: '2.4', prompt: '22 × 99', answer: '2178' },
      { id: 30, techCode: '2.4', prompt: '46 × 101', answer: '4646' },
      { id: 31, techCode: '2.4', prompt: '43 × 99', answer: '4257' },
      { id: 32, techCode: '2.4', prompt: '28 × 101', answer: '2828' },
      { id: 33, techCode: '2.4', prompt: '30 × 99', answer: '2970' },
      { id: 34, techCode: '2.4', prompt: '56 × 19', answer: '1064' },
      { id: 35, techCode: '2.4', prompt: '12 × 9', answer: '108' },
      { id: 36, techCode: '2.4', prompt: '21 × 19', answer: '399' },
    ],
    speedTest: {
      id: 2,
      goldMinutes: 5,
      silverMinutes: 7,
      bronzeMinutes: 9,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '65 × 101', answer: '6565' },
        { id: 2, prompt: '36 × 13', answer: '468' },
        { id: 3, prompt: '85 × 9', answer: '765' },
        { id: 4, prompt: '73 × 19', answer: '1387' },
        { id: 5, prompt: '120 × 25', answer: '3000' },
        { id: 6, prompt: '17 × 13', answer: '221' },
        { id: 7, prompt: '33 × 19', answer: '627' },
        { id: 8, prompt: '46 × 5', answer: '230' },
        { id: 9, prompt: '70 × 5', answer: '350' },
        { id: 10, prompt: '45 × 16', answer: '720' },
        { id: 11, prompt: '19 × 9', answer: '171' },
        { id: 12, prompt: '52 × 25', answer: '1300' },
        { id: 13, prompt: '80 × 5', answer: '400' },
        { id: 14, prompt: '35 × 17', answer: '595' },
        { id: 15, prompt: '25 × 24', answer: '600' },
        { id: 16, prompt: '26 × 99', answer: '2574' },
        { id: 17, prompt: '14 × 99', answer: '1386' },
        { id: 18, prompt: '55 × 28', answer: '1540' },
        { id: 19, prompt: '35 × 26', answer: '910' },
        { id: 20, prompt: '78 × 5', answer: '390' },
        { id: 21, prompt: '20 × 18', answer: '360' },
        { id: 22, prompt: '32 × 12', answer: '384' },
        { id: 23, prompt: '25 × 26', answer: '650' },
        { id: 24, prompt: '18 × 19', answer: '342' },
        { id: 25, prompt: '23 × 17', answer: '391' },
        { id: 26, prompt: '25 × 22', answer: '550' },
        { id: 27, prompt: '66 × 5', answer: '330' },
        { id: 28, prompt: '42 × 13', answer: '546' },
        { id: 29, prompt: '64 × 50', answer: '3200' },
        { id: 30, prompt: '35 × 28', answer: '980' },
        { id: 31, prompt: '15 × 28', answer: '420' },
        { id: 32, prompt: '78 × 50', answer: '3900' },
        { id: 33, prompt: '22 × 12', answer: '264' },
        { id: 34, prompt: '88 × 9', answer: '792' },
        { id: 35, prompt: '44 × 25', answer: '1100' },
        { id: 36, prompt: '68 × 99', answer: '6732' },
        { id: 37, prompt: '25 × 14', answer: '350' },
        { id: 38, prompt: '55 × 18', answer: '990' },
        { id: 39, prompt: '47 × 13', answer: '611' },
        { id: 40, prompt: '15 × 24', answer: '360' },
      ],
    },
  },
  {
    id: 3,
    title: 'Çarpma: Hızlı Kalıplar',
    shortTitle: 'Hızlı Kalıplar',
    motto: 'Kalıbı gören, işlemi yarıya bitirmiştir.',
    accentHex: '#7e22ce',
    badgeBg: 'bg-purple-700',
    headerBg: 'bg-purple-800',
    gameTitle: 'Şifreyi Çöz',
    gameType: 'cipher-3',
    gameHint: 'İşlemleri çöz, küçükten büyüğe sırala ve şifreyi ortaya çıkar.',
    techniques: [
      {
        code: '3.1',
        title: '11 ile çarp',
        when: 'İki basamaklı bir sayı 11 ile çarpılıyorsa.',
        examplePrompt: '78 × 11',
        steps: [
          { expression: '7 + 8 = 15', label: 'Rakamları topla' },
          { expression: '7 | 15 | 8', label: 'Toplamı araya yaz' },
          { expression: '858', label: 'Eldeyi sola ekle: 7 + 1 = 8' },
        ],
        why: '78 × 11 = 780 + 78. Ortadaki basamakta her zaman iki rakam toplanır.',
        extraExample: '52 × 11 → 5 | 7 | 2 → 572',
        caution: 'Toplam 10 veya daha büyükse eldeyi soldaki basamağa eklemeyi unutma.',
        summaryShortcut: '78 × 11 → 7 | 15 | 8 → 858',
        tryIt: [
          { id: 1, prompt: '24 × 11', answer: '264' },
          { id: 2, prompt: '93 × 11', answer: '1023' },
          { id: 3, prompt: '29 × 11', answer: '319' },
          { id: 4, prompt: '72 × 11', answer: '792' },
        ],
      },
      {
        code: '3.2',
        title: 'Sonu 5 olan sayının karesi',
        when: '25, 65, 115 gibi sayıların karesinde.',
        examplePrompt: '65²',
        steps: [
          { expression: '6 × 7 = 42', label: 'Baştaki sayıyı bir fazlasıyla çarp' },
          { expression: '42 | 25 → 4225', label: 'Sonuna 25 yaz' },
        ],
        why: '65² = 60 × 70 + 25. Bu eşitlik sonu 5 olan her sayıda vardır.',
        extraExample: '115² → 11 × 12 = 132 → 13 225',
        caution: 'Baştaki sayı 5’ten önce kalan bütün basamaklardır: 115’te 11.',
        summaryShortcut: '65² → 6 × 7 = 42 → 4225',
        tryIt: [
          { id: 1, prompt: '75²', answer: '5625' },
          { id: 2, prompt: '205²', answer: '42025' },
          { id: 3, prompt: '65²', answer: '4225' },
          { id: 4, prompt: '45²', answer: '2025' },
        ],
      },
      {
        code: '3.3',
        title: 'İki kare farkı',
        when: 'İki sayı aynı yuvarlak sayıya eşit uzaklıktaysa.',
        examplePrompt: '48 × 52',
        steps: [
          { expression: 'Orta sayı 50, uzaklık 2', label: 'İkisi de 50’ye 2 uzakta' },
          { expression: '50² = 2500', label: 'Ortanın karesi' },
          { expression: '2500 − 2² = 2496', label: 'Uzaklığın karesini çıkar' },
        ],
        why: '(a − b) × (a + b) = a² − b². Bu, 8. sınıftaki özdeşliğin ta kendisidir.',
        extraExample: '37 × 43 = 40² − 3² = 1591',
        caution: 'İki sayının ortası tam sayı değilse bu yol uygun değildir.',
        summaryShortcut: '48 × 52 = 50² − 2²',
        visual: 'diff-squares-box',
        tryIt: [
          { id: 1, prompt: '78 × 82', answer: '6396' },
          { id: 2, prompt: '39 × 41', answer: '1599' },
          { id: 3, prompt: '28 × 32', answer: '896' },
          { id: 4, prompt: '19 × 21', answer: '399' },
        ],
      },
      {
        code: '3.4',
        title: '100’e yakın iki sayı',
        when: 'İki sayı da 90 ile 100 arasındaysa.',
        examplePrompt: '96 × 93',
        steps: [
          { expression: 'Eksikler: 4 ve 7', label: '100’e uzaklıklar' },
          { expression: '96 − 7 = 89', label: 'Birinden diğerinin eksiğini çıkar' },
          { expression: '4 × 7 = 28 → 8928', label: 'Eksikleri çarp, iki basamak yaz' },
        ],
        why: '(100 − 4) × (100 − 7) = 100 × (100 − 4 − 7) + 4 × 7.',
        extraExample: '98 × 97 → 95 | 06 → 9506',
        caution: 'Eksiklerin çarpımı tek basamaklıysa başına 0 koy: 6 değil 06.',
        summaryShortcut: '96 × 93 → 89 | 28',
        tryIt: [
          { id: 1, prompt: '89 × 95', answer: '8455' },
          { id: 2, prompt: '93 × 90', answer: '8370' },
          { id: 3, prompt: '96 × 93', answer: '8928' },
          { id: 4, prompt: '92 × 89', answer: '8188' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '3.1', prompt: '36 × 11', answer: '396' },
      { id: 2, techCode: '3.1', prompt: '57 × 11', answer: '627' },
      { id: 3, techCode: '3.1', prompt: '48 × 11', answer: '528' },
      { id: 4, techCode: '3.1', prompt: '70 × 11', answer: '770' },
      { id: 5, techCode: '3.1', prompt: '28 × 11', answer: '308' },
      { id: 6, techCode: '3.1', prompt: '43 × 11', answer: '473' },
      { id: 7, techCode: '3.1', prompt: '50 × 11', answer: '550' },
      { id: 8, techCode: '3.1', prompt: '69 × 11', answer: '759' },
      { id: 9, techCode: '3.1', prompt: '13 × 11', answer: '143' },
      { id: 10, techCode: '3.2', prompt: '35²', answer: '1225' },
      { id: 11, techCode: '3.2', prompt: '25²', answer: '625' },
      { id: 12, techCode: '3.2', prompt: '145²', answer: '21025' },
      { id: 13, techCode: '3.2', prompt: '165²', answer: '27225' },
      { id: 14, techCode: '3.2', prompt: '175²', answer: '30625' },
      { id: 15, techCode: '3.2', prompt: '115²', answer: '13225' },
      { id: 16, techCode: '3.2', prompt: '95²', answer: '9025' },
      { id: 17, techCode: '3.2', prompt: '185²', answer: '34225' },
      { id: 18, techCode: '3.2', prompt: '195²', answer: '38025' },
      { id: 19, techCode: '3.3', prompt: '95 × 105', answer: '9975' },
      { id: 20, techCode: '3.3', prompt: '37 × 43', answer: '1591' },
      { id: 21, techCode: '3.3', prompt: '38 × 42', answer: '1596' },
      { id: 22, techCode: '3.3', prompt: '94 × 106', answer: '9964' },
      { id: 23, techCode: '3.3', prompt: '35 × 45', answer: '1575' },
      { id: 24, techCode: '3.3', prompt: '36 × 44', answer: '1584' },
      { id: 25, techCode: '3.3', prompt: '49 × 51', answer: '2499' },
      { id: 26, techCode: '3.3', prompt: '58 × 62', answer: '3596' },
      { id: 27, techCode: '3.3', prompt: '46 × 54', answer: '2484' },
      { id: 28, techCode: '3.4', prompt: '89 × 99', answer: '8811' },
      { id: 29, techCode: '3.4', prompt: '92 × 93', answer: '8556' },
      { id: 30, techCode: '3.4', prompt: '98 × 97', answer: '9506' },
      { id: 31, techCode: '3.4', prompt: '91 × 89', answer: '8099' },
      { id: 32, techCode: '3.4', prompt: '95 × 99', answer: '9405' },
      { id: 33, techCode: '3.4', prompt: '90 × 99', answer: '8910' },
      { id: 34, techCode: '3.4', prompt: '93 × 98', answer: '9114' },
      { id: 35, techCode: '3.4', prompt: '98 × 96', answer: '9408' },
      { id: 36, techCode: '3.4', prompt: '92 × 98', answer: '9016' },
    ],
    speedTest: {
      id: 3,
      goldMinutes: 5,
      silverMinutes: 7,
      bronzeMinutes: 9,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '57 × 63', answer: '3591' },
        { id: 2, prompt: '41 × 11', answer: '451' },
        { id: 3, prompt: '34 × 46', answer: '1564' },
        { id: 4, prompt: '135²', answer: '18225' },
        { id: 5, prompt: '105²', answer: '11025' },
        { id: 6, prompt: '99 × 98', answer: '9702' },
        { id: 7, prompt: '83 × 11', answer: '913' },
        { id: 8, prompt: '45²', answer: '2025' },
        { id: 9, prompt: '205²', answer: '42025' },
        { id: 10, prompt: '94 × 97', answer: '9118' },
        { id: 11, prompt: '45 × 55', answer: '2475' },
        { id: 12, prompt: '99 × 96', answer: '9504' },
        { id: 13, prompt: '79 × 11', answer: '869' },
        { id: 14, prompt: '18 × 22', answer: '396' },
        { id: 15, prompt: '93 × 93', answer: '8649' },
        { id: 16, prompt: '67 × 73', answer: '4891' },
        { id: 17, prompt: '14 × 11', answer: '154' },
        { id: 18, prompt: '89 × 93', answer: '8277' },
        { id: 19, prompt: '125²', answer: '15625' },
        { id: 20, prompt: '59 × 61', answer: '3599' },
        { id: 21, prompt: '85²', answer: '7225' },
        { id: 22, prompt: '185²', answer: '34225' },
        { id: 23, prompt: '19 × 11', answer: '209' },
        { id: 24, prompt: '26 × 11', answer: '286' },
        { id: 25, prompt: '90 × 91', answer: '8190' },
        { id: 26, prompt: '88 × 94', answer: '8272' },
        { id: 27, prompt: '92 × 97', answer: '8924' },
        { id: 28, prompt: '96 × 91', answer: '8736' },
        { id: 29, prompt: '69 × 71', answer: '4899' },
        { id: 30, prompt: '47 × 11', answer: '517' },
        { id: 31, prompt: '155²', answer: '24025' },
        { id: 32, prompt: '56 × 64', answer: '3584' },
        { id: 33, prompt: '67 × 11', answer: '737' },
        { id: 34, prompt: '55²', answer: '3025' },
        { id: 35, prompt: '26 × 34', answer: '884' },
        { id: 36, prompt: '45²', answer: '2025' },
        { id: 37, prompt: '93 × 89', answer: '8277' },
        { id: 38, prompt: '66 × 11', answer: '726' },
        { id: 39, prompt: '65 × 75', answer: '4875' },
        { id: 40, prompt: '91 × 11', answer: '1001' },
      ],
    },
  },
  {
    id: 4,
    title: 'Bölme ve Bölünebilme',
    shortTitle: 'Bölme & Bölünebilme',
    motto: 'Bölmeyi çarpma gibi düşün: Kaç tane sığar?',
    accentHex: '#15803d',
    badgeBg: 'bg-green-700',
    headerBg: 'bg-green-800',
    gameTitle: 'Boyama Avı',
    gameType: 'coloring-hunt',
    gameHint: '9 ile kalansız bölünen sayıların kutularını işaretle. Gizli şekil ortaya çıkacak!',
    techniques: [
      {
        code: '4.1',
        title: 'Parçalayarak böl',
        when: 'Bölünen, bölenin kolay katlarına ayrılabiliyorsa.',
        examplePrompt: '378 ÷ 7',
        steps: [
          { expression: '378 = 350 + 28', label: '7’nin katlarına ayır' },
          { expression: '350 ÷ 7 = 50', label: 'Büyük parça' },
          { expression: '28 ÷ 7 = 4 → 54', label: 'Küçük parçayı ekle' },
        ],
        why: 'Toplamın her parçası bölünürse bölümler toplanır.',
        extraExample: '432 ÷ 6 = 420 ÷ 6 + 12 ÷ 6 = 72',
        caution: 'İlk parçayı bölenin 10, 20, 50 katı gibi büyük bir katından seç.',
        summaryShortcut: '378 ÷ 7 = 50 + 4',
        tryIt: [
          { id: 1, prompt: '540 ÷ 9', answer: '60' },
          { id: 2, prompt: '240 ÷ 4', answer: '60' },
          { id: 3, prompt: '172 ÷ 4', answer: '43' },
          { id: 4, prompt: '270 ÷ 6', answer: '45' },
        ],
      },
      {
        code: '4.2',
        title: '5 ve 25 ile böl',
        when: '5’e ve 25’e bölmeyi çarpmaya çevir.',
        examplePrompt: '345 ÷ 5',
        steps: [
          { expression: '345 × 2 = 690', label: 'İkiye katla' },
          { expression: '690 ÷ 10 = 69', label: '10’a böl' },
        ],
        why: 'Bölüneni ve böleni aynı sayıyla çarpmak bölümü değiştirmez. 25 için 4 ile çarp, 100’e böl.',
        extraExample: '675 ÷ 25 = 2700 ÷ 100 = 27',
        caution: 'İki sayıyı da aynı sayıyla çarp. Yalnızca birini çarparsan bölüm değişir.',
        summaryShortcut: '345 ÷ 5 = 690 ÷ 10',
        tryIt: [
          { id: 1, prompt: '1725 ÷ 25', answer: '69' },
          { id: 2, prompt: '525 ÷ 5', answer: '105' },
          { id: 3, prompt: '435 ÷ 5', answer: '87' },
          { id: 4, prompt: '675 ÷ 25', answer: '27' },
        ],
      },
      {
        code: '4.3',
        title: 'Bölünebilme kuralları',
        when: 'Bölme yapmadan önce kalansız bölünüp bölünmediğini anlamak için.',
        examplePrompt: '5472 sayısı 9’a bölünür mü?',
        steps: [
          { expression: '5 + 4 + 7 + 2 = 18', label: 'Rakamları topla' },
          { expression: '18, 9’un katıdır', label: 'Evet, bölünür' },
        ],
        why: '3 ve 9: rakamlar toplamı. 4: son iki basamak. 8: son üç basamak. 6: hem 2’ye hem 3’e bölünmeli.',
        extraExample: '7316 → 16, 4’ün katıdır → 4’e bölünür',
        caution: 'Rakamları toplama kuralı 4 ve 8 için çalışmaz.',
        summaryShortcut: '5472 → 18 → 9’a bölünür',
        tryIt: [
          { id: 1, prompt: '157□, 6’ya bölünür: □ en az ?', answer: '2' },
          { id: 2, prompt: '170□, 9’a bölünür: □ en az ?', answer: '1' },
          { id: 3, prompt: '126□, 3’e bölünür: □ en az ?', answer: '0' },
          { id: 4, prompt: '466□, 9’a bölünür: □ en az ?', answer: '2' },
        ],
      },
      {
        code: '4.4',
        title: 'EBOB’u farkla, EKOK’u EBOB’la bul',
        when: 'Asal çarpanlara ayırmadan hızlıca bulmak için.',
        examplePrompt: 'EBOB(84, 60) ve EKOK(84, 60)',
        steps: [
          { expression: '84 − 60 = 24', label: 'Büyükten küçüğü çıkar' },
          { expression: '60 − 24 − 24 = 12', label: 'Küçükle devam et' },
          { expression: '24 = 2 × 12 → EBOB = 12', label: 'Tam bölünce dur' },
          { expression: '84 ÷ 12 × 60 = 420', label: 'EKOK' },
        ],
        why: 'İki sayıyı bölen, farklarını da böler. Ayrıca EBOB × EKOK = iki sayının çarpımı.',
        extraExample: 'EBOB(45, 30): 45 − 30 = 15, 30 = 2 × 15 → 15',
        caution: 'EKOK için önce böl, sonra çarp: 45 ÷ 15 × 30 = 90.',
        summaryShortcut: 'EBOB(84, 60) = 12, EKOK = 420',
        tryIt: [
          { id: 1, prompt: 'EKOK(72, 54)', answer: '216' },
          { id: 2, prompt: 'EKOK(75, 60)', answer: '300' },
          { id: 3, prompt: 'EBOB(75, 45)', answer: '15' },
          { id: 4, prompt: 'EKOK(36, 27)', answer: '108' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '4.1', prompt: '308 ÷ 4', answer: '77' },
      { id: 2, techCode: '4.1', prompt: '176 ÷ 4', answer: '44' },
      { id: 3, techCode: '4.1', prompt: '288 ÷ 4', answer: '72' },
      { id: 4, techCode: '4.1', prompt: '104 ÷ 4', answer: '26' },
      { id: 5, techCode: '4.1', prompt: '306 ÷ 9', answer: '34' },
      { id: 6, techCode: '4.1', prompt: '192 ÷ 6', answer: '32' },
      { id: 7, techCode: '4.1', prompt: '518 ÷ 7', answer: '74' },
      { id: 8, techCode: '4.1', prompt: '434 ÷ 7', answer: '62' },
      { id: 9, techCode: '4.1', prompt: '186 ÷ 6', answer: '31' },
      { id: 10, techCode: '4.2', prompt: '875 ÷ 25', answer: '35' },
      { id: 11, techCode: '4.2', prompt: '600 ÷ 25', answer: '24' },
      { id: 12, techCode: '4.2', prompt: '465 ÷ 5', answer: '93' },
      { id: 13, techCode: '4.2', prompt: '950 ÷ 25', answer: '38' },
      { id: 14, techCode: '4.2', prompt: '925 ÷ 25', answer: '37' },
      { id: 15, techCode: '4.2', prompt: '350 ÷ 25', answer: '14' },
      { id: 16, techCode: '4.2', prompt: '500 ÷ 25', answer: '20' },
      { id: 17, techCode: '4.2', prompt: '310 ÷ 5', answer: '62' },
      { id: 18, techCode: '4.2', prompt: '365 ÷ 5', answer: '73' },
      { id: 19, techCode: '4.3', prompt: '367□, 6’ya bölünür: □ en az ?', answer: '2' },
      { id: 20, techCode: '4.3', prompt: '843□, 3’e bölünür: □ en az ?', answer: '0' },
      { id: 21, techCode: '4.3', prompt: '663□, 9’a bölünür: □ en az ?', answer: '3' },
      { id: 22, techCode: '4.3', prompt: '927□, 4’e bölünür: □ en az ?', answer: '2' },
      { id: 23, techCode: '4.3', prompt: '148□, 8’e bölünür: □ en az ?', answer: '0' },
      { id: 24, techCode: '4.3', prompt: '109□, 4’e bölünür: □ en az ?', answer: '2' },
      { id: 25, techCode: '4.3', prompt: '386□, 4’e bölünür: □ en az ?', answer: '0' },
      { id: 26, techCode: '4.3', prompt: '818□, 9’a bölünür: □ en az ?', answer: '1' },
      { id: 27, techCode: '4.3', prompt: '825□, 8’e bölünür: □ en az ?', answer: '6' },
      { id: 28, techCode: '4.4', prompt: 'EKOK(63, 36)', answer: '252' },
      { id: 29, techCode: '4.4', prompt: 'EBOB(63, 36)', answer: '9' },
      { id: 30, techCode: '4.4', prompt: 'EBOB(126, 90)', answer: '18' },
      { id: 31, techCode: '4.4', prompt: 'EKOK(45, 36)', answer: '180' },
      { id: 32, techCode: '4.4', prompt: 'EBOB(20, 8)', answer: '4' },
      { id: 33, techCode: '4.4', prompt: 'EBOB(84, 60)', answer: '12' },
      { id: 34, techCode: '4.4', prompt: 'EKOK(70, 28)', answer: '140' },
      { id: 35, techCode: '4.4', prompt: 'EBOB(98, 70)', answer: '14' },
      { id: 36, techCode: '4.4', prompt: 'EKOK(60, 45)', answer: '180' },
    ],
    speedTest: {
      id: 4,
      goldMinutes: 6,
      silverMinutes: 8,
      bronzeMinutes: 10,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '426□, 8’e bölünür: □ en az ?', answer: '4' },
        { id: 2, prompt: '499□, 4’e bölünür: □ en az ?', answer: '2' },
        { id: 3, prompt: '431□, 6’ya bölünür: □ en az ?', answer: '4' },
        { id: 4, prompt: 'EBOB(60, 24)', answer: '12' },
        { id: 5, prompt: '438 ÷ 6', answer: '73' },
        { id: 6, prompt: '297 ÷ 9', answer: '33' },
        { id: 7, prompt: 'EKOK(20, 12)', answer: '60' },
        { id: 8, prompt: 'EBOB(40, 32)', answer: '8' },
        { id: 9, prompt: '396□, 4’e bölünür: □ en az ?', answer: '0' },
        { id: 10, prompt: '568 ÷ 8', answer: '71' },
        { id: 11, prompt: '725 ÷ 25', answer: '29' },
        { id: 12, prompt: '818□, 4’e bölünür: □ en az ?', answer: '0' },
        { id: 13, prompt: 'EKOK(27, 18)', answer: '54' },
        { id: 14, prompt: 'EKOK(40, 32)', answer: '160' },
        { id: 15, prompt: '904□, 8’e bölünür: □ en az ?', answer: '0' },
        { id: 16, prompt: '584 ÷ 8', answer: '73' },
        { id: 17, prompt: 'EBOB(36, 30)', answer: '6' },
        { id: 18, prompt: '476 ÷ 7', answer: '68' },
        { id: 19, prompt: '1500 ÷ 25', answer: '60' },
        { id: 20, prompt: '225 ÷ 5', answer: '45' },
        { id: 21, prompt: '405 ÷ 5', answer: '81' },
        { id: 22, prompt: '230□, 3’e bölünür: □ en az ?', answer: '1' },
        { id: 23, prompt: '301 ÷ 7', answer: '43' },
        { id: 24, prompt: '1475 ÷ 25', answer: '59' },
        { id: 25, prompt: '225 ÷ 25', answer: '9' },
        { id: 26, prompt: '444□, 9’a bölünür: □ en az ?', answer: '6' },
        { id: 27, prompt: '918□, 4’e bölünür: □ en az ?', answer: '0' },
        { id: 28, prompt: 'EBOB(126, 72)', answer: '18' },
        { id: 29, prompt: '585 ÷ 9', answer: '65' },
        { id: 30, prompt: '610 ÷ 5', answer: '122' },
        { id: 31, prompt: '425 ÷ 25', answer: '17' },
        { id: 32, prompt: 'EBOB(48, 40)', answer: '8' },
        { id: 33, prompt: '144 ÷ 3', answer: '48' },
        { id: 34, prompt: '243 ÷ 9', answer: '27' },
        { id: 35, prompt: '177 ÷ 3', answer: '59' },
        { id: 36, prompt: '539□, 6’ya bölünür: □ en az ?', answer: '4' },
        { id: 37, prompt: '850 ÷ 25', answer: '34' },
        { id: 38, prompt: '525 ÷ 25', answer: '21' },
        { id: 39, prompt: 'EKOK(40, 24)', answer: '120' },
        { id: 40, prompt: 'EBOB(42, 28)', answer: '14' },
      ],
    },
  },
  {
    id: 5,
    title: 'Tam Sayılarla İşlemler',
    shortTitle: 'Tam Sayılar',
    motto: 'Önce işarete karar ver, sonra sayıya bak.',
    accentHex: '#0f2d59',
    badgeBg: 'bg-[#0F2D59]',
    headerBg: 'bg-[#0F2D59]',
    gameTitle: 'Sihirli Kareler',
    gameType: 'magic-squares',
    gameHint: 'Her satırın, sütunun ve iki köşegenin toplamı altta yazan sihirli toplama eşit olmalı.',
    techniques: [
      {
        code: '5.1',
        title: 'Artıları ve eksileri topla',
        when: 'Uzun toplama ve çıkarma zincirlerinde.',
        examplePrompt: '−18 + 25 − 12 + 15',
        steps: [
          { expression: '25 + 15 = 40', label: 'Artıları bir araya getir' },
          { expression: '18 + 12 = 30', label: 'Eksileri bir araya getir' },
          { expression: '40 − 30 = 10', label: 'Farkı al' },
        ],
        why: 'Toplamada sıra değişebilir. Yuvarlak toplam veren sayıları eşleştir.',
        extraExample: '−27 + 14 − 13 + 16 = 30 − 40 = −10',
        caution: 'Eksilerin toplamı büyükse sonuç eksi olur.',
        summaryShortcut: '−18 + 25 − 12 + 15 = 40 − 30',
        tryIt: [
          { id: 1, prompt: '−13 + 33 − 17 + 7', answer: '10' },
          { id: 2, prompt: '−12 + 21 − 8 + 9', answer: '10' },
          { id: 3, prompt: '−30 + 11 − 10 + 19', answer: '-10' },
          { id: 4, prompt: '−15 + 45 − 25 + 5', answer: '10' },
        ],
      },
      {
        code: '5.2',
        title: 'Çıkarmayı toplamaya çevir',
        when: 'Arka arkaya iki eksi gördüğünde.',
        examplePrompt: '−14 − (−36)',
        steps: [
          { expression: '−14 + 36', label: 'Çıkanın zıddını ekle' },
          { expression: '36 − 14 = 22', label: 'İşaret büyük olandan gelir' },
        ],
        why: 'Bir borcu silmek, para kazanmak gibidir: Eksiyi çıkarmak artırır.',
        extraExample: '9 − (−21) = 9 + 21 = 30',
        caution: 'İlk sayının işaretine dokunma, yalnızca çıkanın işareti değişir.',
        summaryShortcut: '−14 − (−36) = −14 + 36',
        tryIt: [
          { id: 1, prompt: '−40 − (−37)', answer: '-3' },
          { id: 2, prompt: '−35 − (−11)', answer: '-24' },
          { id: 3, prompt: '−11 − (−37)', answer: '26' },
          { id: 4, prompt: '−40 − (−45)', answer: '5' },
        ],
      },
      {
        code: '5.3',
        title: 'Önce eksileri say',
        when: 'İkiden fazla tam sayı çarpılırken.',
        examplePrompt: '(−4) × (−5) × 3 × (−5)',
        steps: [
          { expression: '3 tane eksi → sonuç eksi', label: 'Tek sayıda eksi' },
          { expression: '4 × 5 = 20', label: 'Yuvarlak çarpımı seç' },
          { expression: '20 × 15 = 300 → −300', label: 'İşareti koy' },
        ],
        why: 'Eksi sayısı çiftse sonuç pozitif, tekse negatiftir.',
        extraExample: '(−2) × 3 × (−5) × 4 = 10 × 12 = 120',
        caution: 'İki eksi var, sonuç artı. Önce 2 × 5 = 10 çarpımını yakala.',
        summaryShortcut: '3 eksi → sonuç negatif',
        tryIt: [
          { id: 1, prompt: '(−4) × 4 × (−4) × (−1)', answer: '-64' },
          { id: 2, prompt: '(−6) × 4 × (−5) × (−1)', answer: '-120' },
          { id: 3, prompt: '(−6) × 6 × 6 × (−2)', answer: '432' },
          { id: 4, prompt: '3 × (−2) × 3 × (−5)', answer: '90' },
        ],
      },
      {
        code: '5.4',
        title: 'Ortak çarpanı gör',
        when: 'Aynı sayı iki çarpımda da varsa.',
        examplePrompt: '(−17) × 38 + (−17) × 62',
        steps: [
          { expression: '38 + 62 = 100', label: 'Diğer çarpanları topla' },
          { expression: '(−17) × 100 = −1700', label: 'Tek çarpma yap' },
        ],
        why: 'Dağılma özelliğinin tersidir: a × b + a × c = a × (b + c).',
        extraExample: '(−23) × 45 + (−23) × 5 = (−23) × 50 = −1150',
        caution: 'Ortak çarpan işaretiyle birlikte aynı olmalıdır.',
        summaryShortcut: '(−17) × (38 + 62) = −1700',
        tryIt: [
          { id: 1, prompt: '(−27) × 59 + (−27) × 41', answer: '-2700' },
          { id: 2, prompt: '(−13) × 6 + (−13) × 44', answer: '-650' },
          { id: 3, prompt: '(−31) × 72 + (−31) × 28', answer: '-3100' },
          { id: 4, prompt: '(−19) × 19 + (−19) × 81', answer: '-1900' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '5.1', prompt: '−21 + 12 − 19 + 38', answer: '10' },
      { id: 2, techCode: '5.1', prompt: '−42 + 36 − 8 + 24', answer: '10' },
      { id: 3, techCode: '5.1', prompt: '−15 + 21 − 25 + 9', answer: '-10' },
      { id: 4, techCode: '5.1', prompt: '−29 + 14 − 11 + 36', answer: '10' },
      { id: 5, techCode: '5.1', prompt: '−15 + 22 − 35 + 8', answer: '-20' },
      { id: 6, techCode: '5.1', prompt: '−17 + 35 − 23 + 25', answer: '20' },
      { id: 7, techCode: '5.1', prompt: '−8 + 10 − 22 + 40', answer: '20' },
      { id: 8, techCode: '5.1', prompt: '−8 + 20 − 32 + 10', answer: '-10' },
      { id: 9, techCode: '5.1', prompt: '−30 + 19 − 10 + 11', answer: '-10' },
      { id: 10, techCode: '5.2', prompt: '−30 − (−15)', answer: '-15' },
      { id: 11, techCode: '5.2', prompt: '7 − (−12)', answer: '19' },
      { id: 12, techCode: '5.2', prompt: '2 − (−55)', answer: '57' },
      { id: 13, techCode: '5.2', prompt: '−14 − (−17)', answer: '3' },
      { id: 14, techCode: '5.2', prompt: '−21 − (−17)', answer: '-4' },
      { id: 15, techCode: '5.2', prompt: '18 − (−13)', answer: '31' },
      { id: 16, techCode: '5.2', prompt: '18 − (−34)', answer: '52' },
      { id: 17, techCode: '5.2', prompt: '−12 − (−53)', answer: '41' },
      { id: 18, techCode: '5.2', prompt: '−33 − (−42)', answer: '9' },
      { id: 19, techCode: '5.3', prompt: '(−2) × 4 × (−6) × (−2)', answer: '-96' },
      { id: 20, techCode: '5.3', prompt: '(−3) × (−3) × (−6) × (−5)', answer: '270' },
      { id: 21, techCode: '5.3', prompt: '(−5) × 4 × 3 × (−5)', answer: '300' },
      { id: 22, techCode: '5.3', prompt: '(−5) × (−5) × 3 × (−5)', answer: '-375' },
      { id: 23, techCode: '5.3', prompt: '2 × (−2) × 4 × (−1)', answer: '16' },
      { id: 24, techCode: '5.3', prompt: '(−5) × (−4) × (−3) × (−2)', answer: '120' },
      { id: 25, techCode: '5.3', prompt: '4 × 2 × (−2) × (−2)', answer: '32' },
      { id: 26, techCode: '5.3', prompt: '6 × 2 × (−4) × (−5)', answer: '240' },
      { id: 27, techCode: '5.3', prompt: '(−6) × (−4) × 4 × (−2)', answer: '-192' },
      { id: 28, techCode: '5.4', prompt: '(−14) × 53 + (−14) × 47', answer: '-1400' },
      { id: 29, techCode: '5.4', prompt: '(−20) × 64 + (−20) × 36', answer: '-2000' },
      { id: 30, techCode: '5.4', prompt: '(−29) × 36 + (−29) × 64', answer: '-2900' },
      { id: 31, techCode: '5.4', prompt: '(−16) × 24 + (−16) × 26', answer: '-800' },
      { id: 32, techCode: '5.4', prompt: '(−15) × 59 + (−15) × 41', answer: '-1500' },
      { id: 33, techCode: '5.4', prompt: '(−31) × 21 + (−31) × 29', answer: '-1550' },
      { id: 34, techCode: '5.4', prompt: '(−13) × 85 + (−13) × 15', answer: '-1300' },
      { id: 35, techCode: '5.4', prompt: '(−19) × 25 + (−19) × 25', answer: '-950' },
      { id: 36, techCode: '5.4', prompt: '(−37) × 81 + (−37) × 19', answer: '-3700' },
    ],
    speedTest: {
      id: 5,
      goldMinutes: 5,
      silverMinutes: 7,
      bronzeMinutes: 9,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '(−2) × (−3) × (−5) × (−1)', answer: '30' },
        { id: 2, prompt: '−33 − (−39)', answer: '6' },
        { id: 3, prompt: '(−20) × 56 + (−20) × 44', answer: '-2000' },
        { id: 4, prompt: '−16 + 22 − 14 + 28', answer: '20' },
        { id: 5, prompt: '(−15) × 81 + (−15) × 19', answer: '-1500' },
        { id: 6, prompt: '−14 + 18 − 26 + 12', answer: '-10' },
        { id: 7, prompt: '−26 − (−46)', answer: '20' },
        { id: 8, prompt: '(−14) × 37 + (−14) × 13', answer: '-700' },
        { id: 9, prompt: '−29 + 37 − 11 + 13', answer: '10' },
        { id: 10, prompt: '(−22) × 19 + (−22) × 31', answer: '-1100' },
        { id: 11, prompt: '−6 + 49 − 14 + 11', answer: '40' },
        { id: 12, prompt: '−14 + 19 − 16 + 21', answer: '10' },
        { id: 13, prompt: '−4 − (−30)', answer: '26' },
        { id: 14, prompt: '−24 + 42 − 6 + 8', answer: '20' },
        { id: 15, prompt: '−43 − (−6)', answer: '-37' },
        { id: 16, prompt: '(−20) × 41 + (−20) × 59', answer: '-2000' },
        { id: 17, prompt: '2 × (−3) × 6 × (−5)', answer: '180' },
        { id: 18, prompt: '(−2) × 2 × 3 × (−1)', answer: '12' },
        { id: 19, prompt: '(−2) × (−2) × 3 × (−1)', answer: '-12' },
        { id: 20, prompt: '−11 + 45 − 9 + 15', answer: '40' },
        { id: 21, prompt: '(−5) × (−5) × 3 × (−1)', answer: '-75' },
        { id: 22, prompt: '(−21) × 22 + (−21) × 28', answer: '-1050' },
        { id: 23, prompt: '5 × (−6) × (−4) × (−2)', answer: '-240' },
        { id: 24, prompt: '(−32) × 17 + (−32) × 33', answer: '-1600' },
        { id: 25, prompt: '−16 − (−20)', answer: '4' },
        { id: 26, prompt: '(−11) × 85 + (−11) × 15', answer: '-1100' },
        { id: 27, prompt: '−11 + 19 − 19 + 41', answer: '30' },
        { id: 28, prompt: '−19 − (−14)', answer: '-5' },
        { id: 29, prompt: '−22 + 11 − 8 + 39', answer: '20' },
        { id: 30, prompt: '4 × (−5) × (−3) × (−5)', answer: '-300' },
        { id: 31, prompt: '(−12) × 75 + (−12) × 25', answer: '-1200' },
        { id: 32, prompt: '−36 − (−43)', answer: '7' },
        { id: 33, prompt: '17 − (−42)', answer: '59' },
        { id: 34, prompt: '−12 − (−30)', answer: '18' },
        { id: 35, prompt: '2 × 6 × (−6) × (−2)', answer: '144' },
        { id: 36, prompt: '(−5) × 3 × 6 × (−5)', answer: '450' },
        { id: 37, prompt: '(−3) × 4 × (−3) × (−5)', answer: '-180' },
        { id: 38, prompt: '30 − (−20)', answer: '50' },
        { id: 39, prompt: '(−11) × 44 + (−11) × 6', answer: '-550' },
        { id: 40, prompt: '−10 + 25 − 20 + 15', answer: '10' },
      ],
    },
  },
  {
    id: 6,
    title: 'Kesirler ve Ondalık Sayılar',
    shortTitle: 'Kesir & Ondalık',
    motto: 'Ondalık sayının arkasındaki kesri gör.',
    accentHex: '#b45309',
    badgeBg: 'bg-amber-700',
    headerBg: 'bg-amber-800',
    gameTitle: 'Üçlü Eşleştirme',
    gameType: 'triple-match',
    gameHint: 'Aynı değeri gösteren kesir, ondalık sayı ve yüzdeyi sırayla seçip eşleştir.',
    techniques: [
      {
        code: '6.1',
        title: 'Ondalığı kesre çevir',
        when: '0,25 · 0,125 · 0,75 gibi tanıdık ondalıklarda.',
        examplePrompt: '0,125 × 64',
        steps: [
          { expression: '0,125 = 1/8', label: 'Kesir karşılığını hatırla' },
          { expression: '64 ÷ 8 = 8', label: 'Bölmeye dönüştü' },
        ],
        why: '0,5 = 1/2, 0,25 = 1/4, 0,75 = 3/4, 0,2 = 1/5, 0,125 = 1/8, 0,375 = 3/8.',
        extraExample: '0,75 × 36 = 36 ÷ 4 × 3 = 27',
        caution: 'Önce böl, sonra çarp. Sayılar küçük kalır.',
        summaryShortcut: '0,125 × 64 → 64 ÷ 8',
        tryIt: [
          { id: 1, prompt: '0,6 × 105', answer: '63' },
          { id: 2, prompt: '0,6 × 60', answer: '36' },
          { id: 3, prompt: '0,125 × 64', answer: '8' },
          { id: 4, prompt: '0,4 × 40', answer: '16' },
        ],
      },
      {
        code: '6.2',
        title: 'Kelebek yöntemi',
        when: 'Paydaları aralarında asal iki kesri toplarken ya da çıkarırken.',
        examplePrompt: '2/3 + 3/4',
        steps: [
          { expression: '2 × 4 = 8 ve 3 × 3 = 9', label: 'Çapraz çarp' },
          { expression: '3 × 4 = 12', label: 'Paydaları çarp' },
          { expression: '17/12', label: '8 + 9 = 17 paya yazılır' },
        ],
        why: 'Çapraz çarpmak, iki kesri 12 paydasında eşitlemenin kısa yoludur.',
        extraExample: '4/5 − 1/3 = 7/15',
        caution: 'Çıkarmada sırayı koru: 4 × 3 − 1 × 5 = 7.',
        summaryShortcut: '2/3 + 3/4 = 17/12',
        tryIt: [
          { id: 1, prompt: '1/4 − 1/5', answer: '1/20' },
          { id: 2, prompt: '3/4 − 3/5', answer: '3/20' },
          { id: 3, prompt: '1/5 + 5/6', answer: '31/30' },
          { id: 4, prompt: '1/2 + 4/5', answer: '13/10' },
        ],
      },
      {
        code: '6.3',
        title: 'Çarpmadan önce sadeleştir',
        when: 'Kesir çarpmalarında her zaman.',
        examplePrompt: '14/15 × 25/28',
        steps: [
          { expression: '14 ile 28 → 1 ile 2', label: 'Çapraz sadeleştir' },
          { expression: '25 ile 15 → 5 ile 3', label: 'Diğer çapraz' },
          { expression: '5/6', label: 'Kalanları çarp' },
        ],
        why: 'Önce sadeleştirirsen sayılar küçük kalır. Sonradan sadeleştirmen gerekmez.',
        extraExample: '9/16 × 8/27 = 1/6',
        caution: 'Sadeleştirme bir pay ile bir payda arasında yapılır, iki pay arasında değil.',
        summaryShortcut: '14/15 × 25/28 = 5/6',
        tryIt: [
          { id: 1, prompt: '3/25 × 10/3', answer: '2/5' },
          { id: 2, prompt: '19/14 × 7/19', answer: '1/2' },
          { id: 3, prompt: '13/15 × 3/13', answer: '1/5' },
          { id: 4, prompt: '25/21 × 14/15', answer: '10/9' },
        ],
      },
      {
        code: '6.4',
        title: 'Virgülü sona bırak',
        when: 'Ondalık çarpma ve bölmelerde.',
        examplePrompt: '3,6 × 0,5',
        steps: [
          { expression: '36 × 5 = 180', label: 'Virgülleri yok say' },
          { expression: '2 ondalık basamak', label: '1 + 1 = 2' },
          { expression: '1,80 = 1,8', label: 'Virgülü yerleştir' },
        ],
        why: 'Bölmede iki sayının virgülünü birlikte kaydır: 4,8 ÷ 0,6 = 48 ÷ 6 = 8.',
        extraExample: '7,2 ÷ 0,09 = 720 ÷ 9 = 80',
        caution: 'Bölmede iki sayının virgülünü de aynı sayıda basamak kaydır.',
        summaryShortcut: '3,6 × 0,5 → 180 → 1,8',
        tryIt: [
          { id: 1, prompt: '9,5 ÷ 0,5', answer: '19' },
          { id: 2, prompt: '1,6 × 0,5', answer: '0,8' },
          { id: 3, prompt: '2,9 × 0,08', answer: '0,232' },
          { id: 4, prompt: '17,5 ÷ 0,7', answer: '25' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '6.1', prompt: '0,4 × 80', answer: '32' },
      { id: 2, techCode: '6.1', prompt: '0,4 × 50', answer: '20' },
      { id: 3, techCode: '6.1', prompt: '0,75 × 28', answer: '21' },
      { id: 4, techCode: '6.1', prompt: '0,25 × 52', answer: '13' },
      { id: 5, techCode: '6.1', prompt: '0,25 × 76', answer: '19' },
      { id: 6, techCode: '6.1', prompt: '0,75 × 76', answer: '57' },
      { id: 7, techCode: '6.1', prompt: '0,2 × 40', answer: '8' },
      { id: 8, techCode: '6.1', prompt: '0,25 × 44', answer: '11' },
      { id: 9, techCode: '6.1', prompt: '0,375 × 96', answer: '36' },
      { id: 10, techCode: '6.2', prompt: '1/2 + 1/5', answer: '7/10' },
      { id: 11, techCode: '6.2', prompt: '2/3 + 3/5', answer: '19/15' },
      { id: 12, techCode: '6.2', prompt: '6/7 − 3/5', answer: '9/35' },
      { id: 13, techCode: '6.2', prompt: '4/5 − 1/6', answer: '19/30' },
      { id: 14, techCode: '6.2', prompt: '3/5 + 2/7', answer: '31/35' },
      { id: 15, techCode: '6.2', prompt: '1/3 − 1/5', answer: '2/15' },
      { id: 16, techCode: '6.2', prompt: '3/4 + 4/5', answer: '31/20' },
      { id: 17, techCode: '6.2', prompt: '2/3 + 1/5', answer: '13/15' },
      { id: 18, techCode: '6.2', prompt: '1/2 − 1/5', answer: '3/10' },
      { id: 19, techCode: '6.3', prompt: '20/23 × 23/8', answer: '5/2' },
      { id: 20, techCode: '6.3', prompt: '25/21 × 7/20', answer: '5/12' },
      { id: 21, techCode: '6.3', prompt: '13/5 × 5/26', answer: '1/2' },
      { id: 22, techCode: '6.3', prompt: '21/13 × 13/18', answer: '7/6' },
      { id: 23, techCode: '6.3', prompt: '12/11 × 22/9', answer: '8/3' },
      { id: 24, techCode: '6.3', prompt: '5/27 × 3/5', answer: '1/9' },
      { id: 25, techCode: '6.3', prompt: '3/20 × 25/6', answer: '5/8' },
      { id: 26, techCode: '6.3', prompt: '19/12 × 8/19', answer: '2/3' },
      { id: 27, techCode: '6.3', prompt: '13/6 × 15/26', answer: '5/4' },
      { id: 28, techCode: '6.4', prompt: '3,3 × 0,5', answer: '1,65' },
      { id: 29, techCode: '6.4', prompt: '18,9 ÷ 0,9', answer: '21' },
      { id: 30, techCode: '6.4', prompt: '4,7 × 0,9', answer: '4,23' },
      { id: 31, techCode: '6.4', prompt: '4,6 × 0,2', answer: '0,92' },
      { id: 32, techCode: '6.4', prompt: '16,8 ÷ 0,6', answer: '28' },
      { id: 33, techCode: '6.4', prompt: '3 × 0,06', answer: '0,18' },
      { id: 34, techCode: '6.4', prompt: '2,6 × 0,5', answer: '1,3' },
      { id: 35, techCode: '6.4', prompt: '0,12 ÷ 0,02', answer: '6' },
      { id: 36, techCode: '6.4', prompt: '2,6 × 0,2', answer: '0,52' },
    ],
    speedTest: {
      id: 6,
      goldMinutes: 6,
      silverMinutes: 8,
      bronzeMinutes: 10,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '0,5 × 32', answer: '16' },
        { id: 2, prompt: '22/27 × 3/11', answer: '2/9' },
        { id: 3, prompt: '3/5 + 5/6', answer: '43/30' },
        { id: 4, prompt: '5/28 × 28/15', answer: '1/3' },
        { id: 5, prompt: '0,125 × 144', answer: '18' },
        { id: 6, prompt: '1,2 × 0,02', answer: '0,024' },
        { id: 7, prompt: '0,375 × 80', answer: '30' },
        { id: 8, prompt: '4,4 × 0,02', answer: '0,088' },
        { id: 9, prompt: '4,3 × 0,2', answer: '0,86' },
        { id: 10, prompt: '0,25 × 24', answer: '6' },
        { id: 11, prompt: '24/25 × 25/8', answer: '3' },
        { id: 12, prompt: '20/13 × 26/25', answer: '8/5' },
        { id: 13, prompt: '4,7 × 0,06', answer: '0,282' },
        { id: 14, prompt: '3/4 + 2/5', answer: '23/20' },
        { id: 15, prompt: '28/3 × 27/28', answer: '9' },
        { id: 16, prompt: '0,75 × 24', answer: '18' },
        { id: 17, prompt: '3,4 × 0,08', answer: '0,272' },
        { id: 18, prompt: '4,1 × 0,08', answer: '0,328' },
        { id: 19, prompt: '0,25 × 48', answer: '12' },
        { id: 20, prompt: '2/5 − 1/4', answer: '3/20' },
        { id: 21, prompt: '1,19 ÷ 0,07', answer: '17' },
        { id: 22, prompt: '3/4 − 2/3', answer: '1/12' },
        { id: 23, prompt: '13/9 × 15/13', answer: '5/3' },
        { id: 24, prompt: '2,5 × 0,02', answer: '0,05' },
        { id: 25, prompt: '0,2 × 80', answer: '16' },
        { id: 26, prompt: '27/28 × 14/3', answer: '9/2' },
        { id: 27, prompt: '2/3 − 2/5', answer: '4/15' },
        { id: 28, prompt: '13/20 × 25/26', answer: '5/8' },
        { id: 29, prompt: '1/2 + 1/3', answer: '5/6' },
        { id: 30, prompt: '4,2 ÷ 0,7', answer: '6' },
        { id: 31, prompt: '4/5 − 1/4', answer: '11/20' },
        { id: 32, prompt: '1/2 + 2/3', answer: '7/6' },
        { id: 33, prompt: '2 × 0,5', answer: '1' },
        { id: 34, prompt: '2/5 − 2/7', answer: '4/35' },
        { id: 35, prompt: '13/28 × 21/13', answer: '3/4' },
        { id: 36, prompt: '0,2 × 65', answer: '13' },
        { id: 37, prompt: '0,25 × 88', answer: '22' },
        { id: 38, prompt: '0,2 × 100', answer: '20' },
        { id: 39, prompt: '20/11 × 11/5', answer: '4' },
        { id: 40, prompt: '1/4 + 4/5', answer: '21/20' },
      ],
    },
  },
  {
    id: 7,
    title: 'Yüzdeler ve Oran',
    shortTitle: 'Yüzdeler & Oran',
    motto: '%10’u bulan, bütün yüzdeleri bulur.',
    accentHex: '#9f1239',
    badgeBg: 'bg-rose-800',
    headerBg: 'bg-rose-900',
    gameTitle: 'İndirim Günü',
    gameType: 'discount-day',
    gameHint: 'Her ürünün indirim tutarını ve ödenecek fiyatını zihinden bul, 3 soruyu yanıtla.',
    techniques: [
      {
        code: '7.1',
        title: '%10’dan kur',
        when: '5’in ve 10’un katı olan yüzdelerde.',
        examplePrompt: '240 sayısının %35’i',
        steps: [
          { expression: '%10 → 24', label: 'Bir basamak kaydır' },
          { expression: '%30 → 72', label: '3 ile çarp' },
          { expression: '%5 → 12', label: '%10’un yarısı' },
          { expression: '72 + 12 = 84', label: 'Topla' },
        ],
        why: '%35 = %30 + %5. Yüzdeler de parçalanabilir.',
        extraExample: '360 sayısının %15’i = 36 + 18 = 54',
        caution: '%1 gerekiyorsa sayıyı 100’e böl, oradan kur.',
        summaryShortcut: '240’ın %35’i = 72 + 12',
        visual: 'percent-bar',
        tryIt: [
          { id: 1, prompt: '560 sayısının %30’u', answer: '168' },
          { id: 2, prompt: '280 sayısının %40’ı', answer: '112' },
          { id: 3, prompt: '540 sayısının %35’i', answer: '189' },
          { id: 4, prompt: '220 sayısının %35’i', answer: '77' },
        ],
      },
      {
        code: '7.2',
        title: 'Yüzdeyi yer değiştir',
        when: 'Yüzde zor, sayı 25, 50 veya 75 gibi kolaysa.',
        examplePrompt: '75 sayısının %32’si',
        steps: [
          { expression: '32 sayısının %75’i', label: 'Yer değiştir' },
          { expression: '32 ÷ 4 × 3 = 24', label: '3/4’ünü al' },
        ],
        why: 'a’nın %b’si ile b’nin %a’sı eşittir. İkisi de a × b ÷ 100 demektir.',
        extraExample: '50 sayısının %38’i = 38’in %50’si = 19',
        caution: 'Önce hangi sayının yüzdesinin kolay olduğuna bak.',
        summaryShortcut: '75’in %32’si = 32’nin %75’i',
        tryIt: [
          { id: 1, prompt: '50 sayısının %32’si', answer: '16' },
          { id: 2, prompt: '25 sayısının %32’si', answer: '8' },
          { id: 3, prompt: '20 sayısının %26’sı', answer: '5,2' },
          { id: 4, prompt: '50 sayısının %40’ı', answer: '20' },
        ],
      },
      {
        code: '7.3',
        title: 'Zammı ve indirimi tek adımda yap',
        when: 'Son fiyat sorulduğunda.',
        examplePrompt: '350 TL, %20 indirim',
        steps: [
          { expression: '%100 − %20 = %80', label: 'Geriye kalan oran' },
          { expression: '350 × 0,8 = 280 TL', label: 'Tek çarpma' },
        ],
        why: '%20 indirimli fiyat, eski fiyatın %80’idir. %20 zam için 1,2 ile çarp.',
        extraExample: '240 TL, %25 zam → 240 × 1,25 = 300 TL',
        caution: 'Art arda gelen %10 ve %20 indirim %30 etmez: 0,9 × 0,8 = 0,72.',
        summaryShortcut: '350 × 0,8 = 280',
        tryIt: [
          { id: 1, prompt: '420 TL, %10 indirim → ?', answer: '378' },
          { id: 2, prompt: '160 TL, %50 zam → ?', answer: '240' },
          { id: 3, prompt: '280 TL, %40 indirim → ?', answer: '168' },
          { id: 4, prompt: '660 TL, %25 indirim → ?', answer: '495' },
        ],
      },
      {
        code: '7.4',
        title: 'Önce birini bul',
        when: 'Doğru orantı sorularında.',
        examplePrompt: '6 kalem 90 TL, 8 kalem ?',
        steps: [
          { expression: '90 ÷ 6 = 15 TL', label: 'Bir tanesi' },
          { expression: '15 × 8 = 120 TL', label: 'İstenen kadar' },
        ],
        why: 'Doğru orantıda birim değer hiç değişmez.',
        extraExample: '4 kg 60 TL → 7 kg 105 TL',
        caution: 'Hız ile süre gibi ters orantılı durumlarda bu yol kullanılmaz.',
        summaryShortcut: '90 ÷ 6 × 8 = 120',
        tryIt: [
          { id: 1, prompt: '3 tanesi 45 TL → 7 tanesi ?', answer: '105' },
          { id: 2, prompt: '7 tanesi 105 TL → 5 tanesi ?', answer: '75' },
          { id: 3, prompt: '4 tanesi 16 TL → 7 tanesi ?', answer: '28' },
          { id: 4, prompt: '7 tanesi 105 TL → 3 tanesi ?', answer: '45' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '7.1', prompt: '140 sayısının %30’u', answer: '42' },
      { id: 2, techCode: '7.1', prompt: '280 sayısının %30’u', answer: '84' },
      { id: 3, techCode: '7.1', prompt: '600 sayısının %90’ı', answer: '540' },
      { id: 4, techCode: '7.1', prompt: '520 sayısının %90’ı', answer: '468' },
      { id: 5, techCode: '7.1', prompt: '500 sayısının %90’ı', answer: '450' },
      { id: 6, techCode: '7.1', prompt: '580 sayısının %35’i', answer: '203' },
      { id: 7, techCode: '7.1', prompt: '480 sayısının %70’i', answer: '336' },
      { id: 8, techCode: '7.1', prompt: '560 sayısının %5’i', answer: '28' },
      { id: 9, techCode: '7.1', prompt: '180 sayısının %90’ı', answer: '162' },
      { id: 10, techCode: '7.2', prompt: '20 sayısının %22’si', answer: '4,4' },
      { id: 11, techCode: '7.2', prompt: '25 sayısının %40’ı', answer: '10' },
      { id: 12, techCode: '7.2', prompt: '25 sayısının %36’sı', answer: '9' },
      { id: 13, techCode: '7.2', prompt: '75 sayısının %72’si', answer: '54' },
      { id: 14, techCode: '7.2', prompt: '20 sayısının %91’i', answer: '18,2' },
      { id: 15, techCode: '7.2', prompt: '75 sayısının %48’i', answer: '36' },
      { id: 16, techCode: '7.2', prompt: '50 sayısının %88’i', answer: '44' },
      { id: 17, techCode: '7.2', prompt: '20 sayısının %46’sı', answer: '9,2' },
      { id: 18, techCode: '7.2', prompt: '75 sayısının %52’si', answer: '39' },
      { id: 19, techCode: '7.3', prompt: '160 TL, %40 indirim → ?', answer: '96' },
      { id: 20, techCode: '7.3', prompt: '240 TL, %10 zam → ?', answer: '264' },
      { id: 21, techCode: '7.3', prompt: '140 TL, %50 indirim → ?', answer: '70' },
      { id: 22, techCode: '7.3', prompt: '680 TL, %25 indirim → ?', answer: '510' },
      { id: 23, techCode: '7.3', prompt: '320 TL, %40 indirim → ?', answer: '192' },
      { id: 24, techCode: '7.3', prompt: '600 TL, %25 zam → ?', answer: '750' },
      { id: 25, techCode: '7.3', prompt: '680 TL, %25 zam → ?', answer: '850' },
      { id: 26, techCode: '7.3', prompt: '180 TL, %10 indirim → ?', answer: '162' },
      { id: 27, techCode: '7.3', prompt: '400 TL, %10 indirim → ?', answer: '360' },
      { id: 28, techCode: '7.4', prompt: '6 tanesi 72 TL → 11 tanesi ?', answer: '132' },
      { id: 29, techCode: '7.4', prompt: '8 tanesi 40 TL → 11 tanesi ?', answer: '55' },
      { id: 30, techCode: '7.4', prompt: '4 tanesi 60 TL → 5 tanesi ?', answer: '75' },
      { id: 31, techCode: '7.4', prompt: '5 tanesi 35 TL → 6 tanesi ?', answer: '42' },
      { id: 32, techCode: '7.4', prompt: '3 tanesi 21 TL → 4 tanesi ?', answer: '28' },
      { id: 33, techCode: '7.4', prompt: '8 tanesi 32 TL → 4 tanesi ?', answer: '16' },
      { id: 34, techCode: '7.4', prompt: '6 tanesi 42 TL → 12 tanesi ?', answer: '84' },
      { id: 35, techCode: '7.4', prompt: '3 tanesi 60 TL → 10 tanesi ?', answer: '200' },
      { id: 36, techCode: '7.4', prompt: '4 tanesi 80 TL → 8 tanesi ?', answer: '160' },
    ],
    speedTest: {
      id: 7,
      goldMinutes: 6,
      silverMinutes: 8,
      bronzeMinutes: 10,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '6 tanesi 72 TL → 8 tanesi ?', answer: '96' },
        { id: 2, prompt: '50 sayısının %22’si', answer: '11' },
        { id: 3, prompt: '400 TL, %30 indirim → ?', answer: '280' },
        { id: 4, prompt: '360 sayısının %45’i', answer: '162' },
        { id: 5, prompt: '25 sayısının %84’ü', answer: '21' },
        { id: 6, prompt: '25 sayısının %60’ı', answer: '15' },
        { id: 7, prompt: '380 sayısının %70’i', answer: '266' },
        { id: 8, prompt: '560 TL, %30 zam → ?', answer: '728' },
        { id: 9, prompt: '20 sayısının %76’sı', answer: '15,2' },
        { id: 10, prompt: '25 sayısının %12’si', answer: '3' },
        { id: 11, prompt: '480 sayısının %35’i', answer: '168' },
        { id: 12, prompt: '7 tanesi 105 TL → 8 tanesi ?', answer: '120' },
        { id: 13, prompt: '200 sayısının %35’i', answer: '70' },
        { id: 14, prompt: '4 tanesi 100 TL → 9 tanesi ?', answer: '225' },
        { id: 15, prompt: '320 TL, %25 indirim → ?', answer: '240' },
        { id: 16, prompt: '3 tanesi 75 TL → 4 tanesi ?', answer: '100' },
        { id: 17, prompt: '8 tanesi 200 TL → 6 tanesi ?', answer: '150' },
        { id: 18, prompt: '680 TL, %40 indirim → ?', answer: '408' },
        { id: 19, prompt: '540 TL, %20 indirim → ?', answer: '432' },
        { id: 20, prompt: '50 sayısının %56’sı', answer: '28' },
        { id: 21, prompt: '440 TL, %50 zam → ?', answer: '660' },
        { id: 22, prompt: '260 sayısının %15’i', answer: '39' },
        { id: 23, prompt: '320 sayısının %30’u', answer: '96' },
        { id: 24, prompt: '3 tanesi 15 TL → 11 tanesi ?', answer: '55' },
        { id: 25, prompt: '50 sayısının %60’ı', answer: '30' },
        { id: 26, prompt: '340 sayısının %45’i', answer: '153' },
        { id: 27, prompt: '25 sayısının %64’ü', answer: '16' },
        { id: 28, prompt: '8 tanesi 40 TL → 7 tanesi ?', answer: '35' },
        { id: 29, prompt: '600 sayısının %15’i', answer: '90' },
        { id: 30, prompt: '460 sayısının %60’ı', answer: '276' },
        { id: 31, prompt: '280 TL, %30 zam → ?', answer: '364' },
        { id: 32, prompt: '480 TL, %10 indirim → ?', answer: '432' },
        { id: 33, prompt: '20 sayısının %42’si', answer: '8,4' },
        { id: 34, prompt: '8 tanesi 96 TL → 5 tanesi ?', answer: '60' },
        { id: 35, prompt: '6 tanesi 42 TL → 11 tanesi ?', answer: '77' },
        { id: 36, prompt: '4 tanesi 60 TL → 10 tanesi ?', answer: '150' },
        { id: 37, prompt: '720 TL, %20 indirim → ?', answer: '576' },
        { id: 38, prompt: '600 sayısının %35’i', answer: '210' },
        { id: 39, prompt: '140 TL, %10 indirim → ?', answer: '126' },
        { id: 40, prompt: '50 sayısının %78’i', answer: '39' },
      ],
    },
  },
  {
    id: 8,
    title: 'Üslü İfadeler',
    shortTitle: 'Üslü İfadeler',
    motto: 'Üs, çarpmanın kısaltmasıdır. Küçük tabanlara dön.',
    accentHex: '#0e7490',
    badgeBg: 'bg-cyan-700',
    headerBg: 'bg-cyan-800',
    gameTitle: 'Şifreyi Çöz',
    gameType: 'cipher-8',
    gameHint: 'İşlemleri çöz, küçükten büyüğe sırala ve bu bölümün başlığını ortaya çıkar.',
    techniques: [
      {
        code: '8.1',
        title: 'Kuvvet merdiveni',
        when: '2’nin, 3’ün ve 5’in kuvvetlerini hazır bilmek için.',
        examplePrompt: '2⁹',
        steps: [
          { expression: '2¹⁰ = 1024', label: 'Basamağı hatırla' },
          { expression: '1024 ÷ 2 = 512', label: 'Bir basamak in' },
        ],
        why: 'Bir kuvvetten komşusuna geçmek için tabanla çarp ya da tabana böl.',
        extraExample: '3⁵ = 3⁴ × 3 = 81 × 3 = 243',
        caution: '2⁵, 2 × 5 değildir. 2⁵ = 32.',
        summaryShortcut: '2⁹ = 1024 ÷ 2 = 512',
        visual: 'power-ladder',
        tryIt: [
          { id: 1, prompt: '2⁹', answer: '512' },
          { id: 2, prompt: '2⁴ + 2¹', answer: '18' },
          { id: 3, prompt: '5²', answer: '25' },
          { id: 4, prompt: '2⁴ + 2³', answer: '24' },
        ],
      },
      {
        code: '8.2',
        title: 'Tabanı eşitle',
        when: '4, 8, 16 → 2. · 9, 27 → 3. · 25 → 5.',
        examplePrompt: '8² × 4³',
        steps: [
          { expression: '8² = 2⁶', label: '(2³)²: üsleri çarp' },
          { expression: '4³ = 2⁶', label: '(2²)³: üsleri çarp' },
          { expression: '2⁶⁺⁶ = 2¹²', label: 'Üsleri topla' },
        ],
        why: 'Taban aynıysa çarpmada üsler toplanır, bölmede çıkarılır.',
        extraExample: '27² ÷ 3⁴ = 3⁶ ÷ 3⁴ = 3²',
        caution: 'Toplamada üsler toplanmaz: 2³ + 2⁴ = 8 + 16 = 24.',
        summaryShortcut: '8² × 4³ = 2¹²',
        tryIt: [
          { id: 1, prompt: '9³ × 3⁴ (3 tabanında)', answer: '3^10' },
          { id: 2, prompt: '27² × 3⁵ (3 tabanında)', answer: '3^11' },
          { id: 3, prompt: '4³ ÷ 2³ (2 tabanında)', answer: '2^3' },
          { id: 4, prompt: '4⁴ × 2⁷ (2 tabanında)', answer: '2^15' },
        ],
      },
      {
        code: '8.3',
        title: '2 ile 5’i eşleştir',
        when: '2’nin ve 5’in kuvvetleri birlikte geldiğinde.',
        examplePrompt: '2⁶ × 5⁴',
        steps: [
          { expression: '2⁴ × 5⁴ = 10⁴', label: 'Eşit sayıda 2 ve 5 al' },
          { expression: '2² = 4 kaldı', label: 'Artan kuvvet' },
          { expression: '4 × 10⁴ = 40 000', label: 'Sıfırları ekle' },
        ],
        why: '2 × 5 = 10 olduğundan her çift, sonuca bir sıfır ekler.',
        extraExample: '2³ × 5⁵ = 10³ × 25 = 25 000',
        caution: 'Üssü küçük olana göre eşleştir, artanı ayrıca hesapla.',
        summaryShortcut: '2⁶ × 5⁴ = 4 × 10⁴',
        tryIt: [
          { id: 1, prompt: '2² × 5²', answer: '100' },
          { id: 2, prompt: '2⁵ × 5⁴', answer: '20000' },
          { id: 3, prompt: '2⁶ × 5⁵', answer: '200000' },
          { id: 4, prompt: '2³ × 5²', answer: '200' },
        ],
      },
      {
        code: '8.4',
        title: 'Bilimsel gösterimle çarp',
        when: 'Çok büyük ve çok küçük sayılarda.',
        examplePrompt: '(3 × 10⁵) × (4 × 10⁻²)',
        steps: [
          { expression: '3 × 4 = 12', label: 'Katsayıları çarp' },
          { expression: '10⁵⁻² = 10³', label: 'Üsleri topla' },
          { expression: '12 × 10³ = 1,2 × 10⁴', label: 'Katsayıyı 1 ile 10 arasına getir' },
        ],
        why: 'Katsayıyı 10’a bölersen üssü 1 artır. Sayının değeri değişmez.',
        extraExample: '(5 × 10⁻⁴) × (6 × 10⁷) = 30 × 10³ = 3 × 10⁴',
        caution: 'Katsayı 1 olabilir ama 10 olamaz.',
        summaryShortcut: '12 × 10³ = 1,2 × 10⁴',
        tryIt: [
          { id: 1, prompt: '(5 × 10⁻³) × (7 × 10⁻⁵)', answer: '3,5×10^-7' },
          { id: 2, prompt: '(4 × 10⁻²) × (8 × 10⁻¹)', answer: '3,2×10^-2' },
          { id: 3, prompt: '(3 × 10²) × (8 × 10⁻⁴)', answer: '2,4×10^-1' },
          { id: 4, prompt: '(6 × 10⁻²) × (6 × 10⁻³)', answer: '3,6×10^-4' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '8.1', prompt: '2⁷ + 2²', answer: '132' },
      { id: 2, techCode: '8.1', prompt: '2⁵ + 2³', answer: '40' },
      { id: 3, techCode: '8.1', prompt: '3⁴', answer: '81' },
      { id: 4, techCode: '8.1', prompt: '2⁶', answer: '64' },
      { id: 5, techCode: '8.1', prompt: '2⁸ + 2¹', answer: '258' },
      { id: 6, techCode: '8.1', prompt: '2⁷', answer: '128' },
      { id: 7, techCode: '8.1', prompt: '2⁶ + 2¹', answer: '66' },
      { id: 8, techCode: '8.1', prompt: '2⁶ + 2²', answer: '68' },
      { id: 9, techCode: '8.1', prompt: '2⁵ + 2²', answer: '36' },
      { id: 10, techCode: '8.2', prompt: '9³ × 3⁷', answer: '3^13' },
      { id: 11, techCode: '8.2', prompt: '9⁴ × 3⁷', answer: '3^15' },
      { id: 12, techCode: '8.2', prompt: '4² × 2²', answer: '2^6' },
      { id: 13, techCode: '8.2', prompt: '27⁴ ÷ 3³', answer: '3^9' },
      { id: 14, techCode: '8.2', prompt: '16³ ÷ 2⁵', answer: '2^7' },
      { id: 15, techCode: '8.2', prompt: '4³ ÷ 2⁴', answer: '2^2' },
      { id: 16, techCode: '8.2', prompt: '25⁴ ÷ 5³', answer: '5^5' },
      { id: 17, techCode: '8.2', prompt: '4⁴ ÷ 2⁶', answer: '2^2' },
      { id: 18, techCode: '8.2', prompt: '25³ × 5⁵', answer: '5^11' },
      { id: 19, techCode: '8.3', prompt: '2⁷ × 5⁴', answer: '80000' },
      { id: 20, techCode: '8.3', prompt: '2³ × 5³', answer: '1000' },
      { id: 21, techCode: '8.3', prompt: '2⁶ × 5³', answer: '8000' },
      { id: 22, techCode: '8.3', prompt: '2⁶ × 5⁴', answer: '40000' },
      { id: 23, techCode: '8.3', prompt: '2⁴ × 5²', answer: '400' },
      { id: 24, techCode: '8.3', prompt: '2⁵ × 5²', answer: '800' },
      { id: 25, techCode: '8.3', prompt: '2² × 5⁴', answer: '2500' },
      { id: 26, techCode: '8.3', prompt: '2² × 5³', answer: '500' },
      { id: 27, techCode: '8.3', prompt: '2⁵ × 5³', answer: '4000' },
      { id: 28, techCode: '8.4', prompt: '(5 × 10⁻⁴) × (2 × 10⁻²)', answer: '10^-5' },
      { id: 29, techCode: '8.4', prompt: '(4 × 10⁷) × (8 × 10⁴)', answer: '3,2×10^12' },
      { id: 30, techCode: '8.4', prompt: '(3 × 10⁻⁴) × (7 × 10⁻⁵)', answer: '2,1×10^-8' },
      { id: 31, techCode: '8.4', prompt: '(3 × 10⁴) × (6 × 10⁴)', answer: '1,8×10^9' },
      { id: 32, techCode: '8.4', prompt: '(4 × 10⁻¹) × (4 × 10⁻²)', answer: '1,6×10^-2' },
      { id: 33, techCode: '8.4', prompt: '(6 × 10⁻²) × (8 × 10⁻⁴)', answer: '4,8×10^-5' },
      { id: 34, techCode: '8.4', prompt: '(5 × 10³) × (7 × 10⁵)', answer: '3,5×10^9' },
      { id: 35, techCode: '8.4', prompt: '(2 × 10⁷) × (8 × 10²)', answer: '1,6×10^10' },
      { id: 36, techCode: '8.4', prompt: '(6 × 10⁵) × (3 × 10⁻¹)', answer: '1,8×10^5' },
    ],
    speedTest: {
      id: 8,
      goldMinutes: 5,
      silverMinutes: 7,
      bronzeMinutes: 9,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '2³ × 5⁴', answer: '5000' },
        { id: 2, prompt: '(2 × 10⁶) × (6 × 10⁵)', answer: '1,2×10^12' },
        { id: 3, prompt: '(7 × 10⁸) × (5 × 10⁻⁴)', answer: '3,5×10^5' },
        { id: 4, prompt: '2⁶ + 2³', answer: '72' },
        { id: 5, prompt: '25⁴ × 5⁶', answer: '5^14' },
        { id: 6, prompt: '2³ × 5⁵', answer: '25000' },
        { id: 7, prompt: '25⁴ × 5²', answer: '5^10' },
        { id: 8, prompt: '2⁸', answer: '256' },
        { id: 9, prompt: '(3 × 10⁻⁶) × (9 × 10⁻²)', answer: '2,7×10^-7' },
        { id: 10, prompt: '16⁴ × 2⁶', answer: '2^22' },
        { id: 11, prompt: '(8 × 10²) × (8 × 10⁻⁵)', answer: '6,4×10^-2' },
        { id: 12, prompt: '2⁴ × 5³', answer: '2000' },
        { id: 13, prompt: '16⁴ ÷ 2⁷', answer: '2^9' },
        { id: 14, prompt: '27³ × 3⁶', answer: '3^15' },
        { id: 15, prompt: '2⁵ × 5⁵', answer: '100000' },
        { id: 16, prompt: '2⁷ + 2³', answer: '136' },
        { id: 17, prompt: '2⁷ × 5⁵', answer: '400000' },
        { id: 18, prompt: '2⁴ × 5⁴', answer: '10000' },
        { id: 19, prompt: '2⁷ + 2¹', answer: '130' },
        { id: 20, prompt: '2⁸ + 2²', answer: '260' },
        { id: 21, prompt: '(7 × 10³) × (6 × 10⁻¹)', answer: '4,2×10^3' },
        { id: 22, prompt: '8² × 2⁵', answer: '2^11' },
        { id: 23, prompt: '2⁴ + 2²', answer: '20' },
        { id: 24, prompt: '2⁴ × 5⁶', answer: '250000' },
        { id: 25, prompt: '(6 × 10⁻⁵) × (9 × 10⁻⁵)', answer: '5,4×10^-9' },
        { id: 26, prompt: '2¹⁰', answer: '1024' },
        { id: 27, prompt: '(8 × 10²) × (3 × 10⁵)', answer: '2,4×10^8' },
        { id: 28, prompt: '(8 × 10²) × (8 × 10³)', answer: '6,4×10^6' },
        { id: 29, prompt: '(8 × 10³) × (6 × 10⁻⁵)', answer: '4,8×10^-1' },
        { id: 30, prompt: '16⁴ ÷ 2⁴', answer: '2^12' },
        { id: 31, prompt: '2⁵ × 5⁷', answer: '2500000' },
        { id: 32, prompt: '2⁸ × 5⁵', answer: '800000' },
        { id: 33, prompt: '(7 × 10⁻⁶) × (7 × 10⁴)', answer: '4,9×10^-1' },
        { id: 34, prompt: '8³ ÷ 2⁷', answer: '2^2' },
        { id: 35, prompt: '3³', answer: '27' },
        { id: 36, prompt: '5⁴', answer: '625' },
        { id: 37, prompt: '8⁴ ÷ 2⁷', answer: '2^5' },
        { id: 38, prompt: '2⁵', answer: '32' },
        { id: 39, prompt: '25⁴ ÷ 5⁶', answer: '5^2' },
        { id: 40, prompt: '2⁴ × 5⁵', answer: '50000' },
      ],
    },
  },
  {
    id: 9,
    title: 'Kareköklü İfadeler',
    shortTitle: 'Kareköklü İfadeler',
    motto: 'Tam kareleri tanıyan, kökleri korkmadan açar.',
    accentHex: '#6d28d9',
    badgeBg: 'bg-violet-700',
    headerBg: 'bg-violet-800',
    gameTitle: 'Kök Turnuvası',
    gameType: 'root-tournament',
    gameHint: 'Her eşleşmede büyük olan sayı bir üst tura çıkar. Karelerini alıp karşılaştır!',
    techniques: [
      {
        code: '9.1',
        title: 'Kökü iki tam kare arasına al',
        when: 'Karekökün yaklaşık değeri sorulduğunda.',
        examplePrompt: '√70',
        steps: [
          { expression: '64 < 70 < 81', label: 'Komşu tam kareler' },
          { expression: '8 < √70 < 9', label: 'Köklerini al' },
          { expression: '70 − 64 = 6 , 81 − 70 = 11', label: '64’e daha yakın: yaklaşık 8' },
        ],
        why: '1’den 15’e kadar sayıların karelerini bilmek bu iş için yeterlidir.',
        extraExample: '√45: 36 < 45 < 49 → 7’ye yakın',
        caution: 'Uzaklıkları karşılaştır: 45 − 36 = 9, 49 − 45 = 4.',
        summaryShortcut: '8 < √70 < 9, 8’e yakın',
        visual: 'sqrt-line',
        tryIt: [
          { id: 1, prompt: '√97 ≈ ? (tam sayı)', answer: '10' },
          { id: 2, prompt: '√68 ≈ ? (tam sayı)', answer: '8' },
          { id: 3, prompt: '√120 ≈ ? (tam sayı)', answer: '11' },
          { id: 4, prompt: '√102 ≈ ? (tam sayı)', answer: '10' },
        ],
      },
      {
        code: '9.2',
        title: 'İçinden tam kare çıkar',
        when: 'Kökü a√b biçiminde yazarken.',
        examplePrompt: '√72',
        steps: [
          { expression: '72 = 36 × 2', label: 'En büyük tam kare çarpan' },
          { expression: '√36 × √2 = 6√2', label: '36’nın kökü dışarı çıkar' },
        ],
        why: 'En büyük tam kareyi seçersen tek adımda biter.',
        extraExample: '√200 = √100 × 2 = 10√2',
        caution: '√72 = √9 × 8 = 3√8 bitmiş sayılmaz. 8’in içinde 4 vardır.',
        summaryShortcut: '√72 = 6√2',
        tryIt: [
          { id: 1, prompt: '√175', answer: '5√7' },
          { id: 2, prompt: '√320', answer: '8√5' },
          { id: 3, prompt: '√384', answer: '8√6' },
          { id: 4, prompt: '√24', answer: '2√6' },
        ],
      },
      {
        code: '9.3',
        title: 'Çarpıp tam kare yakala',
        when: 'İki karekök çarpılırken ya da ondalık sayının kökünde.',
        examplePrompt: '√12 × √3',
        steps: [
          { expression: '√(12 × 3) = √36', label: 'Tek kök altında birleştir' },
          { expression: '6', label: 'Tam kare çıktı' },
        ],
        why: 'Ondalıkta da aynı: √1,96 = √196 ÷ √100 = 14 ÷ 10 = 1,4.',
        extraExample: '√0,49 = 7 ÷ 10 = 0,7',
        caution: '√0,9 sayısı 0,3 değildir. 0,3’ün karesi 0,09’dur.',
        summaryShortcut: '√12 × √3 = √36 = 6',
        tryIt: [
          { id: 1, prompt: '√28 × √7', answer: '14' },
          { id: 2, prompt: '√1,21', answer: '1,1' },
          { id: 3, prompt: '√0,36', answer: '0,6' },
          { id: 4, prompt: '√80 × √5', answer: '20' },
        ],
      },
      {
        code: '9.4',
        title: 'Benzer kökleri topla',
        when: 'Kök içleri aynı hâle getirilebiliyorsa.',
        examplePrompt: '√50 + √18',
        steps: [
          { expression: '5√2 + 3√2', label: 'Önce ikisini de sadeleştir' },
          { expression: '8√2', label: 'Katsayıları topla' },
        ],
        why: '3 elma + 5 elma = 8 elma gibi düşün. Kök içleri farklıysa toplanmaz.',
        extraExample: '√75 − √12 = 5√3 − 2√3 = 3√3',
        caution: '√9 + √16 = 7’dir, √25 değil.',
        summaryShortcut: '√50 + √18 = 8√2',
        tryIt: [
          { id: 1, prompt: '√147 − √48', answer: '3√3' },
          { id: 2, prompt: '√75 + √27', answer: '8√3' },
          { id: 3, prompt: '√48 + √12', answer: '6√3' },
          { id: 4, prompt: '√32 + √72', answer: '10√2' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '9.1', prompt: '√133 ≈ ? (tam sayı)', answer: '12' },
      { id: 2, techCode: '9.1', prompt: '√22 ≈ ? (tam sayı)', answer: '5' },
      { id: 3, techCode: '9.1', prompt: '√101 ≈ ? (tam sayı)', answer: '10' },
      { id: 4, techCode: '9.1', prompt: '√12 ≈ ? (tam sayı)', answer: '3' },
      { id: 5, techCode: '9.1', prompt: '√21 ≈ ? (tam sayı)', answer: '5' },
      { id: 6, techCode: '9.1', prompt: '√62 ≈ ? (tam sayı)', answer: '8' },
      { id: 7, techCode: '9.1', prompt: '√65 ≈ ? (tam sayı)', answer: '8' },
      { id: 8, techCode: '9.1', prompt: '√69 ≈ ? (tam sayı)', answer: '8' },
      { id: 9, techCode: '9.1', prompt: '√24 ≈ ? (tam sayı)', answer: '5' },
      { id: 10, techCode: '9.2', prompt: '√343', answer: '7√7' },
      { id: 11, techCode: '9.2', prompt: '√8', answer: '2√2' },
      { id: 12, techCode: '9.2', prompt: '√294', answer: '7√6' },
      { id: 13, techCode: '9.2', prompt: '√32', answer: '4√2' },
      { id: 14, techCode: '9.2', prompt: '√150', answer: '5√6' },
      { id: 15, techCode: '9.2', prompt: '√162', answer: '9√2' },
      { id: 16, techCode: '9.2', prompt: '√98', answer: '7√2' },
      { id: 17, techCode: '9.2', prompt: '√252', answer: '6√7' },
      { id: 18, techCode: '9.2', prompt: '√108', answer: '6√3' },
      { id: 19, techCode: '9.3', prompt: '√0,81', answer: '0,9' },
      { id: 20, techCode: '9.3', prompt: '√24 × √96', answer: '48' },
      { id: 21, techCode: '9.3', prompt: '√32 × √18', answer: '24' },
      { id: 22, techCode: '9.3', prompt: '√1,69', answer: '1,3' },
      { id: 23, techCode: '9.3', prompt: '√18 × √32', answer: '24' },
      { id: 24, techCode: '9.3', prompt: '√54 × √24', answer: '36' },
      { id: 25, techCode: '9.3', prompt: '√2 × √32', answer: '8' },
      { id: 26, techCode: '9.3', prompt: '√3 × √48', answer: '12' },
      { id: 27, techCode: '9.3', prompt: '√3 × √12', answer: '6' },
      { id: 28, techCode: '9.4', prompt: '√12 + √108', answer: '8√3' },
      { id: 29, techCode: '9.4', prompt: '√98 − √72', answer: '√2' },
      { id: 30, techCode: '9.4', prompt: '√48 − √27', answer: '√3' },
      { id: 31, techCode: '9.4', prompt: '√147 + √75', answer: '12√3' },
      { id: 32, techCode: '9.4', prompt: '√98 + √8', answer: '9√2' },
      { id: 33, techCode: '9.4', prompt: '√75 − √48', answer: '√3' },
      { id: 34, techCode: '9.4', prompt: '√147 − √27', answer: '4√3' },
      { id: 35, techCode: '9.4', prompt: '√98 + √72', answer: '13√2' },
      { id: 36, techCode: '9.4', prompt: '√72 + √98', answer: '13√2' },
    ],
    speedTest: {
      id: 9,
      goldMinutes: 6,
      silverMinutes: 8,
      bronzeMinutes: 10,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '√72', answer: '6√2' },
        { id: 2, prompt: '√108 + √147', answer: '13√3' },
        { id: 3, prompt: '√44 ≈ ? (tam sayı)', answer: '7' },
        { id: 4, prompt: '√80 − √45', answer: '√5' },
        { id: 5, prompt: '√78 ≈ ? (tam sayı)', answer: '9' },
        { id: 6, prompt: '√12 × √27', answer: '18' },
        { id: 7, prompt: '√45 × √20', answer: '30' },
        { id: 8, prompt: '√50 + √72', answer: '11√2' },
        { id: 9, prompt: '√20 × √80', answer: '40' },
        { id: 10, prompt: '√18', answer: '3√2' },
        { id: 11, prompt: '√96', answer: '4√6' },
        { id: 12, prompt: '√80', answer: '4√5' },
        { id: 13, prompt: '√112 × √7', answer: '28' },
        { id: 14, prompt: '√18 + √32', answer: '7√2' },
        { id: 15, prompt: '√6,25', answer: '2,5' },
        { id: 16, prompt: '√135 ≈ ? (tam sayı)', answer: '12' },
        { id: 17, prompt: '√41 ≈ ? (tam sayı)', answer: '6' },
        { id: 18, prompt: '√55 ≈ ? (tam sayı)', answer: '7' },
        { id: 19, prompt: '√112', answer: '4√7' },
        { id: 20, prompt: '√85 ≈ ? (tam sayı)', answer: '9' },
        { id: 21, prompt: '√80 × √20', answer: '40' },
        { id: 22, prompt: '√125 + √180', answer: '11√5' },
        { id: 23, prompt: '√216', answer: '6√6' },
        { id: 24, prompt: '√129 ≈ ? (tam sayı)', answer: '11' },
        { id: 25, prompt: '√61 ≈ ? (tam sayı)', answer: '8' },
        { id: 26, prompt: '√20 × √5', answer: '10' },
        { id: 27, prompt: '√99 ≈ ? (tam sayı)', answer: '10' },
        { id: 28, prompt: '√108 − √12', answer: '4√3' },
        { id: 29, prompt: '√27 ≈ ? (tam sayı)', answer: '5' },
        { id: 30, prompt: '√243', answer: '9√3' },
        { id: 31, prompt: '√1,96', answer: '1,4' },
        { id: 32, prompt: '√20', answer: '2√5' },
        { id: 33, prompt: '√405', answer: '9√5' },
        { id: 34, prompt: '√80 + √20', answer: '6√5' },
        { id: 35, prompt: '√98 + √18', answer: '10√2' },
        { id: 36, prompt: '√245', answer: '7√5' },
        { id: 37, prompt: '√5 × √20', answer: '10' },
        { id: 38, prompt: '√1,44', answer: '1,2' },
        { id: 39, prompt: '√75 − √27', answer: '2√3' },
        { id: 40, prompt: '√80 − √20', answer: '2√5' },
      ],
    },
  },
  {
    id: 10,
    title: 'Cebir, Denklem ve Tahmin',
    shortTitle: 'Cebir & Tahmin',
    motto: 'Özdeşlikler, zihinden işlemin gizli motorudur.',
    accentHex: '#92400e',
    badgeBg: 'bg-amber-800',
    headerBg: 'bg-amber-900',
    gameTitle: 'Şifreyi Çöz',
    gameType: 'cipher-10',
    gameHint: 'İşlemleri çöz, küçükten büyüğe sırala ve bilim insanı ile matematik dalını bul.',
    techniques: [
      {
        code: '10.1',
        title: 'Tam kareyi aç',
        when: 'Yuvarlak sayıya yakın sayıların karesinde.',
        examplePrompt: '103²',
        steps: [
          { expression: '100² = 10 000', label: 'Yuvarlak kısmın karesi' },
          { expression: '2 × 100 × 3 = 600', label: 'Çarpımın iki katı' },
          { expression: '3² = 9 → 10 609', label: 'Hepsini topla' },
        ],
        why: '(a + b)² = a² + 2ab + b². 97 için eksili hâlini kullan: 10 000 − 600 + 9 = 9409.',
        extraExample: '49² = 2500 − 100 + 1 = 2401',
        caution: 'Ortadaki terimi unutma: 49², 50² − 1² değildir.',
        summaryShortcut: '103² = 10 000 + 600 + 9',
        tryIt: [
          { id: 1, prompt: '57²', answer: '3249' },
          { id: 2, prompt: '201²', answer: '40401' },
          { id: 3, prompt: '62²', answer: '3844' },
          { id: 4, prompt: '39²', answer: '1521' },
        ],
      },
      {
        code: '10.2',
        title: 'Karelerin farkını çarpıma çevir',
        when: 'İki kare birbirinden çıkarılıyorsa.',
        examplePrompt: '75² − 25²',
        steps: [
          { expression: '75 − 25 = 50', label: 'Fark' },
          { expression: '75 + 25 = 100', label: 'Toplam' },
          { expression: '50 × 100 = 5000', label: 'Çarp' },
        ],
        why: 'a² − b² = (a − b) × (a + b). Kareleri tek tek hesaplamana gerek yok.',
        extraExample: '87² − 13² = 74 × 100 = 7400',
        caution: '(a − b)² ile a² − b² aynı şey değildir.',
        summaryShortcut: '75² − 25² = 50 × 100',
        tryIt: [
          { id: 1, prompt: '75² − 5²', answer: '5600' },
          { id: 2, prompt: '56² − 24²', answer: '2560' },
          { id: 3, prompt: '75² − 25²', answer: '5000' },
          { id: 4, prompt: '60² − 40²', answer: '2000' },
        ],
      },
      {
        code: '10.3',
        title: 'Denklemi geri sar',
        when: 'Birinci dereceden denklemlerde.',
        examplePrompt: '3x − 7 = 20',
        steps: [
          { expression: '20 + 7 = 27', label: 'Son işlemi tersine çevir' },
          { expression: '27 ÷ 3 = 9', label: 'İlk işlemi tersine çevir' },
          { expression: 'x = 9', label: 'Yerine koy, kontrol et' },
        ],
        why: 'x önce 3 ile çarpılmış, sonra 7 çıkarılmış. Geri dönerken sıra tersine döner.',
        extraExample: '5x + 12 = −8 → −20 → x = −4',
        caution: 'Bulduğun x’i denklemde yerine koy. 5 saniyelik kontrol hatayı yakalar.',
        summaryShortcut: '3x − 7 = 20 → 27 → x = 9',
        tryIt: [
          { id: 1, prompt: '4x + 16 = 0', answer: '-4' },
          { id: 2, prompt: '8x − 24 = 40', answer: '8' },
          { id: 3, prompt: '2x + 12 = 14', answer: '1' },
          { id: 4, prompt: '9x + 10 = 127', answer: '13' },
        ],
      },
      {
        code: '10.4',
        title: 'Tahminle ele',
        when: 'Şıklar birbirinden uzaksa ya da sonucu kontrol ederken.',
        examplePrompt: '4,98 × 20,3',
        steps: [
          { expression: '4,98 ≈ 5', label: 'Yuvarla' },
          { expression: '20,3 ≈ 20', label: 'Yuvarla' },
          { expression: '5 × 20 = 100', label: 'Sonuç 100 civarında' },
        ],
        why: 'Birini yukarı, diğerini aşağı yuvarlarsan hatalar birbirini dengeler. Gerçek sonuç 101,094.',
        extraExample: '59,6 × 5,03 ≈ 60 × 5 = 300',
        caution: 'Şıklar birbirine çok yakınsa tahmin yetmez, tam hesap yap.',
        summaryShortcut: '4,98 × 20,3 ≈ 100',
        tryIt: [
          { id: 1, prompt: '60,3 × 6,96 ≈ ?', answer: '420' },
          { id: 2, prompt: '19,7 × 7,02 ≈ ?', answer: '140' },
          { id: 3, prompt: '50,2 × 6,98 ≈ ?', answer: '350' },
          { id: 4, prompt: '19,7 × 6,02 ≈ ?', answer: '120' },
        ],
      },
    ],
    practice: [
      { id: 1, techCode: '10.1', prompt: '72²', answer: '5184' },
      { id: 2, techCode: '10.1', prompt: '32²', answer: '1024' },
      { id: 3, techCode: '10.1', prompt: '48²', answer: '2304' },
      { id: 4, techCode: '10.1', prompt: '99²', answer: '9801' },
      { id: 5, techCode: '10.1', prompt: '98²', answer: '9604' },
      { id: 6, techCode: '10.1', prompt: '28²', answer: '784' },
      { id: 7, techCode: '10.1', prompt: '27²', answer: '729' },
      { id: 8, techCode: '10.1', prompt: '71²', answer: '5041' },
      { id: 9, techCode: '10.1', prompt: '103²', answer: '10609' },
      { id: 10, techCode: '10.2', prompt: '79² − 21²', answer: '5800' },
      { id: 11, techCode: '10.2', prompt: '44² − 6²', answer: '1900' },
      { id: 12, techCode: '10.2', prompt: '83² − 17²', answer: '6600' },
      { id: 13, techCode: '10.2', prompt: '40² − 10²', answer: '1500' },
      { id: 14, techCode: '10.2', prompt: '36² − 14²', answer: '1100' },
      { id: 15, techCode: '10.2', prompt: '58² − 22²', answer: '2880' },
      { id: 16, techCode: '10.2', prompt: '28² − 22²', answer: '300' },
      { id: 17, techCode: '10.2', prompt: '91² − 9²', answer: '8200' },
      { id: 18, techCode: '10.2', prompt: '34² − 16²', answer: '900' },
      { id: 19, techCode: '10.3', prompt: '4x + 14 = −2', answer: '-4' },
      { id: 20, techCode: '10.3', prompt: '9x − 15 = 21', answer: '4' },
      { id: 21, techCode: '10.3', prompt: '3x + 22 = 61', answer: '13' },
      { id: 22, techCode: '10.3', prompt: '7x − 14 = 77', answer: '13' },
      { id: 23, techCode: '10.3', prompt: '5x − 13 = 2', answer: '3' },
      { id: 24, techCode: '10.3', prompt: '4x + 4 = −12', answer: '-4' },
      { id: 25, techCode: '10.3', prompt: '9x + 16 = 133', answer: '13' },
      { id: 26, techCode: '10.3', prompt: '2x + 18 = 46', answer: '14' },
      { id: 27, techCode: '10.3', prompt: '4x + 25 = 13', answer: '-3' },
      { id: 28, techCode: '10.4', prompt: '59,8 × 9,02 ≈ ?', answer: '540' },
      { id: 29, techCode: '10.4', prompt: '39,9 × 9,03 ≈ ?', answer: '360' },
      { id: 30, techCode: '10.4', prompt: '19,8 × 5,04 ≈ ?', answer: '100' },
      { id: 31, techCode: '10.4', prompt: '20,2 × 4,96 ≈ ?', answer: '100' },
      { id: 32, techCode: '10.4', prompt: '19,7 × 6,03 ≈ ?', answer: '120' },
      { id: 33, techCode: '10.4', prompt: '60,3 × 6,97 ≈ ?', answer: '420' },
      { id: 34, techCode: '10.4', prompt: '40,3 × 8,96 ≈ ?', answer: '360' },
      { id: 35, techCode: '10.4', prompt: '80,1 × 4,98 ≈ ?', answer: '400' },
      { id: 36, techCode: '10.4', prompt: '79,8 × 8,04 ≈ ?', answer: '640' },
    ],
    speedTest: {
      id: 10,
      goldMinutes: 6,
      silverMinutes: 8,
      bronzeMinutes: 10,
      minCorrectForMedal: 35,
      questions: [
        { id: 1, prompt: '3x − 10 = 11', answer: '7' },
        { id: 2, prompt: '4x − 5 = 7', answer: '3' },
        { id: 3, prompt: '29² − 21²', answer: '400' },
        { id: 4, prompt: '4x + 3 = 59', answer: '14' },
        { id: 5, prompt: '20,3 × 5,98 ≈ ?', answer: '120' },
        { id: 6, prompt: '65² − 35²', answer: '3000' },
        { id: 7, prompt: '29,8 × 5,04 ≈ ?', answer: '150' },
        { id: 8, prompt: '53²', answer: '2809' },
        { id: 9, prompt: '29,7 × 5,03 ≈ ?', answer: '150' },
        { id: 10, prompt: '59²', answer: '3481' },
        { id: 11, prompt: '79,8 × 5,03 ≈ ?', answer: '400' },
        { id: 12, prompt: '59,7 × 20,04 ≈ ?', answer: '1200' },
        { id: 13, prompt: '58²', answer: '3364' },
        { id: 14, prompt: '59,8 × 30,02 ≈ ?', answer: '1800' },
        { id: 15, prompt: '69²', answer: '4761' },
        { id: 16, prompt: '53² − 47²', answer: '600' },
        { id: 17, prompt: '195² − 5²', answer: '38000' },
        { id: 18, prompt: '29²', answer: '841' },
        { id: 19, prompt: '2x − 3 = 3', answer: '3' },
        { id: 20, prompt: '79,8 × 5,04 ≈ ?', answer: '400' },
        { id: 21, prompt: '50,1 × 5,96 ≈ ?', answer: '300' },
        { id: 22, prompt: '51² − 29²', answer: '1760' },
        { id: 23, prompt: '42²', answer: '1764' },
        { id: 24, prompt: '114² − 86²', answer: '5600' },
        { id: 25, prompt: '2x − 8 = 0', answer: '4' },
        { id: 26, prompt: '30,2 × 7,97 ≈ ?', answer: '240' },
        { id: 27, prompt: '8x − 25 = 63', answer: '11' },
        { id: 28, prompt: '35² − 15²', answer: '1000' },
        { id: 29, prompt: '3x − 16 = 5', answer: '7' },
        { id: 30, prompt: '47²', answer: '2209' },
        { id: 31, prompt: '2x + 16 = 44', answer: '14' },
        { id: 32, prompt: '153² − 47²', answer: '21200' },
        { id: 33, prompt: '102²', answer: '10404' },
        { id: 34, prompt: '40,2 × 7,97 ≈ ?', answer: '320' },
        { id: 35, prompt: '2x + 24 = 22', answer: '-1' },
        { id: 36, prompt: '4x + 13 = 9', answer: '-1' },
        { id: 37, prompt: '97²', answer: '9409' },
        { id: 38, prompt: '46² − 4²', answer: '2100' },
        { id: 39, prompt: '199²', answer: '39601' },
        { id: 40, prompt: '82² − 18²', answer: '6400' },
      ],
    },
  },
];

/* ---------------- Yeni Nesil Sorular (PDF pp. 57–58, answers p. 63) ---------------- */

export const NEW_GEN_QUESTIONS: McqQuestion[] = [
  {
    id: 1,
    prompt: 'Kantinde bir tost 49 TL, bir ayran 19 TL’dir. Elif 4 tost ve 4 ayran alıp 300 TL veriyor. Elif kaç TL para üstü alır?',
    options: ['24', '28', '32', '38'],
    correctIndex: 1,
    techniqueRef: '1.2 / 2.4',
    explanation: '4 × (49 + 19) = 4 × 68 = 272 TL. 300 − 272 = 28 TL.',
  },
  {
    id: 2,
    prompt: 'Bir tiyatro salonunda 25 sıra, her sırada 36 koltuk vardır. Koltukların %90’ı doluysa kaç koltuk boştur?',
    options: ['80', '85', '90', '95'],
    correctIndex: 2,
    techniqueRef: '2.3 / 7.1',
    explanation: '25 × 36 = 9 × 100 = 900 koltuk. %10’u boştur: 900 ÷ 10 = 90.',
  },
  {
    id: 3,
    prompt: 'Kenarı 52 m olan kare biçimindeki bahçenin içine, kenarı 48 m olan kare biçiminde bir gölet yapılıyor. Bahçenin gölet dışında kalan alanı kaç metrekaredir?',
    options: ['16', '200', '400', '496'],
    correctIndex: 2,
    techniqueRef: '10.2',
    explanation: '52² − 48² = (52 − 48) × (52 + 48) = 4 × 100 = 400 m².',
  },
  {
    id: 4,
    prompt: '84 cm ve 60 cm uzunluğundaki iki şerit, hiç artmayacak biçimde, birbirine eş ve en uzun parçalara ayrılıyor. Toplam kaç parça elde edilir?',
    options: ['10', '12', '14', '24'],
    correctIndex: 1,
    techniqueRef: '4.4',
    explanation: 'EBOB(84, 60) = 12. 84 ÷ 12 = 7, 60 ÷ 12 = 5. Toplam 7 + 5 = 12 parça.',
  },
  {
    id: 5,
    prompt: 'Bir dağ evinde sabah sıcaklık −8 °C’dir. Öğleye kadar sıcaklık 13 °C artıyor, geceye kadar ise 17 °C azalıyor. Gece sıcaklık kaç °C olur?',
    options: ['−22', '−12', '−4', '12'],
    correctIndex: 1,
    techniqueRef: '5.1',
    explanation: 'Artı: 13. Eksiler: 8 + 17 = 25. 13 − 25 = −12 °C.',
  },
  {
    id: 6,
    prompt: '3/8’i dolu olan bir su deposuna 45 litre su eklenince deponun 3/4’ü doluyor. Deponun tamamı kaç litre su alır?',
    options: ['90', '105', '120', '135'],
    correctIndex: 2,
    techniqueRef: '6.2',
    explanation: '3/4 − 3/8 = 3/8’i 45 L ise 1/8’i 15 L’dir. Tamamı 8 × 15 = 120 L.',
  },
  {
    id: 7,
    prompt: 'Etiket fiyatı 400 TL olan bir ayakkabıya önce %25 indirim, sonra indirimli fiyat üzerinden %20 indirim yapılıyor. Ayakkabının son fiyatı kaç TL’dir?',
    options: ['180', '220', '240', '260'],
    correctIndex: 2,
    techniqueRef: '7.3',
    explanation: '400 × 0,75 = 300 TL. Sonra 300 × 0,8 = 240 TL.',
  },
  {
    id: 8,
    prompt: 'Bir bakteri kolonisindeki bakteri sayısı her saat 2 katına çıkıyor. Başlangıçta 2⁵ bakteri olduğuna göre 6 saat sonra kaç bakteri olur?',
    options: ['2¹⁰', '2¹¹', '2¹²', '2³⁰'],
    correctIndex: 1,
    techniqueRef: '8.2',
    explanation: '2⁵ × 2⁶ = 2⁵⁺⁶ = 2¹¹.',
  },
  {
    id: 9,
    prompt: 'Işık bir saniyede yaklaşık 3 × 10⁵ km yol alır. Işığın 4 × 10² saniyede aldığı yolun bilimsel gösterimi kaç kilometredir?',
    options: ['1,2 × 10⁷', '1,2 × 10⁸', '12 × 10⁷', '7 × 10⁷'],
    correctIndex: 1,
    techniqueRef: '8.4',
    explanation: '(3 × 10⁵) × (4 × 10²) = 12 × 10⁷ = 1,2 × 10⁸ km.',
  },
  {
    id: 10,
    prompt: 'Alanı 75 cm² olan kare biçimindeki bir kartın çevresi kaç santimetredir?',
    options: ['5√3', '10√3', '20√3', '25√3'],
    correctIndex: 2,
    techniqueRef: '9.2',
    explanation: 'Bir kenar √75 = 5√3 cm. Çevre = 4 × 5√3 = 20√3 cm.',
  },
  {
    id: 11,
    prompt: 'Kısa kenarı √8 m, uzun kenarı √18 m olan dikdörtgen biçimindeki bir halının çevresi kaç metredir?',
    options: ['5√2', '10√2', '12√2', '2√26'],
    correctIndex: 1,
    techniqueRef: '9.4',
    explanation: '√8 = 2√2, √18 = 3√2. Çevre = 2 × (2√2 + 3√2) = 10√2 m.',
  },
  {
    id: 12,
    prompt: 'Bir taksimetre 50 TL ile açılıyor ve her kilometrede 30 TL yazıyor. Yolculuğun sonunda 260 TL ödeyen bir yolcu kaç kilometre gitmiştir?',
    options: ['6', '7', '8', '9'],
    correctIndex: 1,
    techniqueRef: '10.3',
    explanation: '30x + 50 = 260 → 30x = 210 → x = 7 km.',
  },
];

/* ---------------- Genel Deneme 1 & 2 (PDF pp. 59–60, answers p. 63) ---------------- */

export const GENERAL_EXAM_1: McqQuestion[] = [
  { id: 1, prompt: '178 + 300', options: ['475', '476', '478', '481'], correctIndex: 2, techniqueRef: '1.1', explanation: '478' },
  { id: 2, prompt: '304 − 98', options: ['204', '206', '209', '210'], correctIndex: 1, techniqueRef: '1.3', explanation: '306 − 100 = 206' },
  { id: 3, prompt: '48 × 99', options: ['4653', '4752', '4851', '4949'], correctIndex: 1, techniqueRef: '2.4', explanation: '4800 − 48 = 4752' },
  { id: 4, prompt: '27 × 17', options: ['456', '459', '464', '465'], correctIndex: 1, techniqueRef: '2.1', explanation: '270 + 189 = 459' },
  { id: 5, prompt: '54 × 66', options: ['3564', '3575', '3599', '4864'], correctIndex: 0, techniqueRef: '3.3', explanation: '60² − 6² = 3600 − 36 = 3564' },
  { id: 6, prompt: '195²', options: ['18 225', '21 025', '34 225', '38 025'], correctIndex: 3, techniqueRef: '3.2', explanation: '19 × 20 = 380 → 38 025' },
  { id: 7, prompt: '250 ÷ 5', options: ['48', '49', '50', '51'], correctIndex: 2, techniqueRef: '4.2', explanation: '500 ÷ 10 = 50' },
  { id: 8, prompt: 'EKOK(56, 40)', options: ['225', '280', '300', '336'], correctIndex: 1, techniqueRef: '4.4', explanation: 'EBOB = 8 → 56 ÷ 8 × 40 = 280' },
  { id: 9, prompt: '−37 − (−14)', options: ['−27', '−26', '−23', '−20'], correctIndex: 2, techniqueRef: '5.2', explanation: '−37 + 14 = −23' },
  { id: 10, prompt: '(−6) × 3 × 6 × (−2)', options: ['180', '192', '200', '216'], correctIndex: 3, techniqueRef: '5.3', explanation: '2 eksi (+) · 36 × 6 = 216' },
  { id: 11, prompt: '17/21 × 18/17', options: ['6/7', '7/8', '8/9', '9/10'], correctIndex: 0, techniqueRef: '6.3', explanation: '17’ler gider, 18/21 = 6/7' },
  { id: 12, prompt: '0,75 × 84', options: ['54', '60', '63', '69'], correctIndex: 2, techniqueRef: '6.1', explanation: '84 ÷ 4 × 3 = 63' },
  { id: 13, prompt: '9 tanesi 45 TL → 7 tanesi ?', options: ['28 TL', '32 TL', '35 TL', '44 TL'], correctIndex: 2, techniqueRef: '7.4', explanation: '45 ÷ 9 = 5 → 5 × 7 = 35 TL' },
  { id: 14, prompt: '20 sayısının %66’sı', options: ['12,4', '13,2', '13,6', '14,4'], correctIndex: 1, techniqueRef: '7.2', explanation: '66’nın %20’si = 66 ÷ 5 = 13,2' },
  { id: 15, prompt: '3⁵', options: ['132', '243', '256', '264'], correctIndex: 1, techniqueRef: '8.1', explanation: '81 × 3 = 243' },
  { id: 16, prompt: '2⁵ × 5⁶', options: ['80 000', '250 000', '500 000', '800 000'], correctIndex: 2, techniqueRef: '8.3', explanation: '5 × 10⁵ = 500 000' },
  { id: 17, prompt: '√12', options: ['2√3', '3√2', '2√6', '3√3'], correctIndex: 0, techniqueRef: '9.2', explanation: '√(4 × 3) = 2√3' },
  { id: 18, prompt: '√32 ≈ ? (tam sayı)', options: ['4', '5', '6', '9'], correctIndex: 2, techniqueRef: '9.1', explanation: '25 < 32 < 36, 36’ya yakın → 6' },
  { id: 19, prompt: '4x − 5 = 43', options: ['x = 9', 'x = 11', 'x = 12', 'x = 13'], correctIndex: 2, techniqueRef: '10.3', explanation: '43 + 5 = 48 → 48 ÷ 4 = 12' },
  { id: 20, prompt: '60,3 × 19,97 ≈ ?', options: ['720', '1200', '1500', '1600'], correctIndex: 1, techniqueRef: '10.4', explanation: '60 × 20 = 1200' },
];

export const GENERAL_EXAM_2: McqQuestion[] = [
  { id: 1, prompt: '248 + 197', options: ['443', '445', '446', '452'], correctIndex: 1, techniqueRef: '1.2', explanation: '248 + 200 − 3 = 445' },
  { id: 2, prompt: '190 + 190', options: ['379', '380', '384', '385'], correctIndex: 1, techniqueRef: '1.1', explanation: '200 + 180 = 380' },
  { id: 3, prompt: '112 × 25', options: ['2700', '2800', '3100', '3200'], correctIndex: 1, techniqueRef: '2.3', explanation: '112 ÷ 4 × 100 = 2800' },
  { id: 4, prompt: '32 × 16', options: ['504', '512', '516', '518'], correctIndex: 1, techniqueRef: '2.1', explanation: '320 + 192 = 512' },
  { id: 5, prompt: '48 × 52', options: ['2464', '2491', '2496', '3575'], correctIndex: 2, techniqueRef: '3.3', explanation: '50² − 2² = 2496' },
  { id: 6, prompt: '91 × 96', options: ['8722', '8730', '8736', '8820'], correctIndex: 2, techniqueRef: '3.4', explanation: '91 − 4 = 87 · 9 × 4 = 36 → 8736' },
  { id: 7, prompt: '392 ÷ 7', options: ['53', '56', '59', '60'], correctIndex: 1, techniqueRef: '4.1', explanation: '350 ÷ 7 + 42 ÷ 7 = 56' },
  { id: 8, prompt: 'EBOB(90, 75)', options: ['9', '15', '18', '24'], correctIndex: 1, techniqueRef: '4.4', explanation: '90 − 75 = 15, 75 = 5 × 15 → 15' },
  { id: 9, prompt: '(−24) × 83 + (−24) × 17', options: ['−2800', '−2600', '−2400', '−2200'], correctIndex: 2, techniqueRef: '5.4', explanation: '(−24) × 100 = −2400' },
  { id: 10, prompt: '5 × 6 × 2 × (−1)', options: ['−72', '−60', '−50', '−48'], correctIndex: 1, techniqueRef: '5.3', explanation: '1 eksi (−) · 10 × 6 = −60' },
  { id: 11, prompt: '1/3 + 3/4', options: ['21/20', '13/12', '38/35', '23/21'], correctIndex: 1, techniqueRef: '6.2', explanation: '(4 + 9) / 12 = 13/12' },
  { id: 12, prompt: '0,4 × 85', options: ['33', '34', '38', '40'], correctIndex: 1, techniqueRef: '6.1', explanation: '85 × 2 ÷ 5 = 34' },
  { id: 13, prompt: '240 sayısının %60’ı', options: ['144', '147', '150', '152'], correctIndex: 0, techniqueRef: '7.1', explanation: '24 × 6 = 144' },
  { id: 14, prompt: '25 sayısının %28’i', options: ['6', '7', '8', '12'], correctIndex: 1, techniqueRef: '7.2', explanation: '28’in %25’i = 28 ÷ 4 = 7' },
  { id: 15, prompt: '2⁸ + 2³', options: ['132', '256', '258', '264'], correctIndex: 3, techniqueRef: '8.1', explanation: '256 + 8 = 264' },
  { id: 16, prompt: '2⁵ × 5⁷', options: ['80 000', '100 000', '500 000', '2 500 000'], correctIndex: 3, techniqueRef: '8.3', explanation: '25 × 10⁵ = 2 500 000' },
  { id: 17, prompt: '√245 − √20', options: ['7√2', '5√5', '7√3', '6√5'], correctIndex: 1, techniqueRef: '9.4', explanation: '7√5 − 2√5 = 5√5' },
  { id: 18, prompt: '√75', options: ['6√2', '5√3', '4√6', '6√3'], correctIndex: 1, techniqueRef: '9.2', explanation: '√(25 × 3) = 5√3' },
  { id: 19, prompt: '51²', options: ['2209', '2304', '2601', '2809'], correctIndex: 2, techniqueRef: '10.1', explanation: '2500 + 100 + 1 = 2601' },
  { id: 20, prompt: '30,1 × 19,97 ≈ ?', options: ['450', '540', '560', '600'], correctIndex: 3, techniqueRef: '10.4', explanation: '30 × 20 = 600' },
];

/* ---------------- Hızlı Başvuru Tabloları (PDF p. 62) ---------------- */

export const PERFECT_SQUARES = Array.from({ length: 25 }, (_, i) => {
  const n = i + 1;
  return { base: n, value: n * n };
});

export const PERFECT_CUBES = Array.from({ length: 10 }, (_, i) => {
  const n = i + 1;
  return { base: n, value: n * n * n };
});

export const POWERS_TABLE = [
  { base: 2, items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((e) => ({ e, v: 2 ** e })) },
  { base: 3, items: [1, 2, 3, 4, 5].map((e) => ({ e, v: 3 ** e })) },
  { base: 5, items: [1, 2, 3, 4, 5].map((e) => ({ e, v: 5 ** e })) },
];

export const FDP_REFERENCE: { frac: string; dec: string; pct: string }[] = [
  { frac: '1/2', dec: '0,5', pct: '%50' },
  { frac: '1/4', dec: '0,25', pct: '%25' },
  { frac: '3/4', dec: '0,75', pct: '%75' },
  { frac: '1/5', dec: '0,2', pct: '%20' },
  { frac: '2/5', dec: '0,4', pct: '%40' },
  { frac: '3/5', dec: '0,6', pct: '%60' },
  { frac: '4/5', dec: '0,8', pct: '%80' },
  { frac: '1/8', dec: '0,125', pct: '%12,5' },
  { frac: '3/8', dec: '0,375', pct: '%37,5' },
  { frac: '5/8', dec: '0,625', pct: '%62,5' },
  { frac: '7/8', dec: '0,875', pct: '%87,5' },
  { frac: '1/20', dec: '0,05', pct: '%5' },
  { frac: '1/25', dec: '0,04', pct: '%4' },
  { frac: '1/40', dec: '0,025', pct: '%2,5' },
  { frac: '1/50', dec: '0,02', pct: '%2' },
];
