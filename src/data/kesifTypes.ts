export type KesifBookId = 'ing-8' | 'mat-8' | 'tr-8';

export type KesifRouteName = 'kesif-ing-8' | 'kesif-mat-8' | 'kesif-tr-8';

export interface KesifInfoBlock {
  title: string;
  subtitle: string;
  lines: string[];
}

export interface KesifWordItem {
  term: string;
  meaning: string;
}

export interface KesifFlashcard {
  id: number;
  front: string;
  subtitle?: string;
  backTitle: string;
  backText: string;
  example: string;
}

export interface KesifColorOption {
  code: string;
  label: string;
  cellClass: string;
  swatchClass: string;
  textClass?: string;
}

export interface KesifPixelGridData {
  kind: 'pixel-grid';
  instruction: string;
  legend: KesifColorOption[];
  rows: { expr: string; answer: string }[][];
  hiddenImageName: string;
}

export interface KesifPictureLabelData {
  kind: 'picture-label';
  instruction: string;
  colorGuide: string;
  wordBox: string[];
  items: {
    id: number;
    iconKey: string;
    answer: string;
    colorLabel?: string;
    targetFill?: string;
  }[];
}

export interface KesifBarPieData {
  kind: 'bar-pie';
  instruction: string;
  rows: {
    label: string;
    value: number;
    colorKey: 'red' | 'orange' | 'blue' | 'green';
    colorLabel: string;
    swatchClass: string;
    fillHex: string;
    sectorId: number;
    angle: number;
  }[];
  total: number;
  percentQuestion: string;
  percentAnswer: string;
}

export interface KesifSpinnerBagData {
  kind: 'spinner-bag';
  instruction: string;
  spinnerClues: string[];
  spinnerSlices: number;
  spinnerCounts: {
    key: string;
    label: string;
    count: number;
    swatchClass: string;
    fillHex: string;
  }[];
  spinnerQuestion: string;
  spinnerAnswer: string;
  bagClues: string[];
  bagTotal: number;
  bagCounts: {
    key: string;
    label: string;
    count: number;
    swatchClass: string;
    fillHex: string;
  }[];
  bagQuestion: string;
  bagAnswer: string;
}

export interface KesifNumberLinesData {
  kind: 'number-lines';
  instruction: string;
  items: {
    id: number;
    expr: string;
    boundary: number;
    boundary2?: number;
    inclusive?: boolean;
    inclusive2?: boolean;
    direction: 'left' | 'right' | 'between';
    summary: string;
  }[];
}

export interface KesifTriangleElementsData {
  kind: 'triangle-elements';
  instruction: string;
  options: {
    code: string;
    label: string;
    swatchClass: string;
    strokeHex: string;
  }[];
  items: {
    id: number;
    label: string;
    answer: string;
  }[];
  hypotenuseQuestion: string;
  hypotenuseAnswer: string;
}

export interface KesifCongruenceGridData {
  kind: 'congruence-grid';
  instruction: string;
  shapes: {
    id: number;
    dims: string;
    role: 'congruent' | 'similar' | 'none';
  }[];
  congruentPair: [number, number];
  similarPair: [number, number];
  ratio: string;
}

export interface KesifCoordinateReflectData {
  kind: 'coordinate-reflect';
  instruction: string;
  basePoints: {
    A: [number, number];
    B: [number, number];
    C: [number, number];
  };
  transforms: {
    key: 'x' | 'y' | 'yx';
    label: string;
    swatchClass: string;
    fillHex: string;
    strokeHex: string;
    points: {
      A: [number, number];
      B: [number, number];
      C: [number, number];
    };
  }[];
}

export interface KesifSolidNetData {
  kind: 'solid-net';
  instruction: string;
  partOptions: string[];
  parts: {
    id: number;
    answer: string;
  }[];
  netTargets: {
    id: 'top' | 'middle' | 'bottom';
    label: string;
    answer: 'taban' | 'yanal';
  }[];
}

export interface KesifCardClassifyData {
  kind: 'card-classify';
  visualType: 'fish' | 'cloud' | 'leaf' | 'book' | 'sign' | 'balloon' | 'traffic-light';
  instruction: string;
  categories: {
    code: string;
    label: string;
    swatchClass: string;
    activeClass: string;
  }[];
  items: {
    id: number;
    text: string;
    answer: string;
    extraOptions?: string[];
    extraAnswer?: string;
  }[];
  extraInstruction?: string;
}

export interface KesifParagraphHighlightData {
  kind: 'paragraph-highlight';
  instruction: string;
  title: string;
  categories: {
    code: string;
    label: string;
    swatchClass: string;
    activeClass: string;
  }[];
  sentences: {
    id: number;
    text: string;
    answer: string;
  }[];
  topicQuestion: string;
  topicSample: string;
  titleSample: string;
}

export interface KesifTrainWagonsData {
  kind: 'train-wagons';
  instruction: string;
  categories: {
    code: string;
    label: string;
    swatchClass: string;
    activeClass: string;
  }[];
  trains: {
    id: number;
    wagons: { text: string; answer: string }[];
  }[];
  hiddenSentenceNo: number;
  hiddenSubject: string;
}

export interface KesifPunctuationFillData {
  kind: 'punctuation-fill';
  instruction: string;
  legend: {
    symbol: string;
    label: string;
    swatchClass: string;
    activeClass: string;
  }[];
  sentences: {
    id: number;
    parts: string[];
    answers: string[];
  }[];
  rememberNotes: string[];
}

export interface KesifLogicHousesData {
  kind: 'logic-houses';
  instruction: string;
  clues: string[];
  people: string[];
  colors: {
    code: string;
    label: string;
    swatchClass: string;
    fillHex: string;
  }[];
  houses: {
    number: number;
    person: string;
    colorCode: string;
  }[];
  q1: string;
  q1Answer: string;
  q2: string;
  q2Answer: string;
}

export type KesifColorizeData =
  | KesifPixelGridData
  | KesifPictureLabelData
  | KesifBarPieData
  | KesifSpinnerBagData
  | KesifNumberLinesData
  | KesifTriangleElementsData
  | KesifCongruenceGridData
  | KesifCoordinateReflectData
  | KesifSolidNetData
  | KesifCardClassifyData
  | KesifParagraphHighlightData
  | KesifTrainWagonsData
  | KesifPunctuationFillData
  | KesifLogicHousesData;

export interface KesifBuildData {
  instruction: string;
  options: string[];
  items: {
    id: number;
    prompt: string;
    answer: string;
  }[];
}

export interface KesifTrueFalseItem {
  id: number;
  statement: string;
  answer: boolean;
}

export interface KesifScrambleCode {
  kind: 'scramble';
  instruction: string;
  hint: string;
  scrambled: string[];
  answer: string;
}

export interface KesifMathCode {
  kind: 'math-code';
  instruction: string;
  keyItems: { value: string; letter: string }[];
  questions: {
    id: number;
    prompt: string;
    valueAnswer: string;
    letterAnswer: string;
  }[];
  answer: string;
}

export interface KesifLetterHunt {
  kind: 'letter-hunt';
  instruction: string;
  questions: {
    id: number;
    prompt: string;
    options: { label: string; letter: string }[];
    answerLetter: string;
  }[];
  answer: string;
}

export type KesifCodeTask =
  | KesifScrambleCode
  | KesifMathCode
  | KesifLetterHunt;

export type KesifMcqDiagramType =
  | 'rect-panel'
  | 'bacteria-tree'
  | 'two-squares'
  | 'line-pages'
  | 'marble-bag'
  | 'garden-diff'
  | 'taxi-graph'
  | 'elevator'
  | 'ladder-wall'
  | 'tree-shadow'
  | 'coord-k'
  | 'cylinder-glass'
  | 'book-dict'
  | 'chat-bubbles'
  | 'envelope'
  | 'feather-ink'
  | 'sun'
  | 'newspaper'
  | 'runner'
  | 'train-mini'
  | 'signpost'
  | 'pencil'
  | 'punct-four'
  | 'traffic-light'
  | 'books-bar';

export interface KesifMcq {
  kind: 'mcq';
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  diagram?: KesifMcqDiagramType;
}

export interface KesifWritingPrompt {
  kind: 'writing';
  title: string;
  prompt: string;
  sampleNote: string;
}

export interface KesifStop {
  id: number;
  unitTag: string;
  title: string;
  subtitle: string;
  tagline: string;
  colorHex: string;
  headerBgClass: string;
  badgeBgClass: string;
  softBgClass: string;
  borderClass: string;
  textClass: string;
  discoverBlocks: KesifInfoBlock[];
  wordBoxTitle: string;
  wordBox: KesifWordItem[];
  colorize: KesifColorizeData;
  build: KesifBuildData;
  trueFalse: KesifTrueFalseItem[];
  codeTask: KesifCodeTask;
  partC: KesifMcq | KesifWritingPrompt;
  flashcards: KesifFlashcard[];
  answerSummary: {
    colorize: string;
    build: string;
    tf: string;
    code: string;
    partC: string;
  };
}

export interface KesifBook {
  id: KesifBookId;
  bookletId: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  gradeLabel: string;
  totalLabel: string;
  pdfUrl: string;
  downloadName: string;
  storageKey: string;
  accentBarClass: string;
  accentTextClass: string;
  accentSoftClass: string;
  accentBorderClass: string;
  accentBtnClass: string;
  routeName: KesifRouteName;
  isEnglish?: boolean;
  introTitle: string;
  introDesc: string;
  stops: KesifStop[];
}
