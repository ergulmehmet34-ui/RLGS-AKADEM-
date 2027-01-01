export type SubjectSlug =
  | 'turkce'
  | 'matematik'
  | 'fen-bilimleri'
  | 'inkilap-tarihi'
  | 'din-kulturu'
  | 'ingilizce';

export type SessionType = 'sozel' | 'sayisal';

export type PageRoute =
  | { name: 'home' }
  | { name: 'subjects' }
  | { name: 'subject-detail'; slug: SubjectSlug; unitId?: string }
  | { name: 'exams'; mode?: string }
  | { name: 'exam-print'; mode: 'yeni-nesil-1-2' | 'yeni-nesil-7-sinif' }
  | { name: 'calculator' }
  | { name: 'planner' }
  | { name: 'mistakes' }
  | { name: 'duel' }
  | { name: 'new-year-gifts' }
  | { name: 'printables'; itemId?: string }
  | { name: 'booklets'; bookletId?: string }
  | { name: 'mental-math'; chapterId?: number }
  | { name: 'step-up-8'; unitId?: number }
  | { name: 'science-life'; experimentId?: number }
  | { name: 'science-path'; stopId?: number }
  | { name: 'kesif-ing-8'; stopId?: number }
  | { name: 'kesif-mat-8'; stopId?: number }
  | { name: 'kesif-tr-8'; stopId?: number }
  | { name: 'seasons' }
  | { name: 'climate' }
  | { name: 'dna' }
  | { name: 'factors' }
  | { name: 'positive-factors' }
  | { name: 'prime-factor-algorithm' }
  | { name: 'coprime-numbers' }
  | { name: 'exponents' }
  | { name: 'exponents-ordering' }
  | { name: 'decimal-expansion' }
  | { name: 'powers-of-ten' }
  | { name: 'exponents-add-sub' }
  | { name: 'word-meaning' }
  | { name: 'word-relations' }
  | { name: 'polysemy' }
  | { name: 'word-groups' }
  | { name: 'turkish-equivalents' }
  | { name: 'figures-of-speech' }
  | { name: 'paragraph' }
  | { name: 'square-roots' }
  | { name: 'square-root-factors' }
  | { name: 'verbal-logic' }
  | { name: 'sentence-meaning' }
  | { name: 'sentence-building' }
  | { name: 'direct-indirect-speech' }
  | { name: 'sentence-expression-traits' }
  | { name: 'verbals' }
  | { name: 'topic-title-keywords' }
  | { name: 'main-idea-emotion' }
  | { name: 'supporting-ideas' }
  | { name: 'questions-in-text' }
  | { name: 'story-elements' }
  | { name: 'real-fictional-elements' }
  | { name: 'transition-expressions' }
  | { name: 'text-building' }
  | { name: 'paragraph-structure' }
  | { name: 'expression-methods' }
  | { name: 'text-comparison' }
  | { name: 'text-types' }
  | { name: 'visual-reading' }
  | { name: 'sentence-types' }
  | { name: 'spelling-rules' }
  | { name: 'punctuation' }
  | { name: 'expression-errors' }
  | { name: 'sentence-elements' }
  | { name: 'verb-voice' }
  | { name: 'data-analysis' }
  | { name: 'line-bar-graphs' }
  | { name: 'pie-charts' }
  | { name: 'simple-probability' }
  | { name: 'algebraic-expressions' }
  | { name: 'identities' }
  | { name: 'linear-equations' }
  | { name: 'triangles-similarity' }
  | { name: 'transformation-solid-geometry' }
  | { name: 'solid-pressure' }
  | { name: 'liquid-pressure' }
  | { name: 'atmospheric-pressure' }
  | { name: 'gas-pressure' }
  | { name: 'periodic-history' }
  | { name: 'periodic-properties' }
  | { name: 'element-properties' }
  | { name: 'physical-chemical-changes' }
  | { name: 'dna-structure-replication' }
  | { name: 'chemical-reactions' }
  | { name: 'acids-bases' }
  | { name: 'specific-heat' }
  | { name: 'phase-changes' }
  | { name: 'simple-machines-overview' }
  | { name: 'pulleys' }
  | { name: 'inclined-plane-screw' }
  | { name: 'gears-belts' }
  | { name: 'wheel-axle' }
  | { name: 'compound-machines' }
  | { name: 'a-hero-is-born' }
  | { name: 'destiny-and-decree' }
  | { name: 'friendship' }
  | { name: 'teen-life' }
  | { name: 'in-the-kitchen' }
  | { name: 'phone-internet' }
  | { name: 'adventures' }
  | { name: 'tourism' }
  | { name: 'chores' }
  | { name: 'science-unit' }
  | { name: 'natural-forces' }
  | { name: 'national-awakening' }
  | { name: 'national-epic' }
  | { name: 'ataturkism' }
  | { name: 'democratization' }
  | { name: 'foreign-policy' }
  | { name: 'ataturk-death-aftermath' }
  | { name: 'zakat-and-charity' }
  | { name: 'religion-and-life' }
  | { name: 'prophet-example' }
  | { name: 'quran-characteristics' }
  | { name: 'food-chain' }
  | { name: 'matter-cycles' }
  | { name: 'sustainable-development' }
  | { name: 'electric-charges' }
  | { name: 'charged-bodies-electroscope' }
  | { name: 'electric-energy-conversion' }
  | { name: 'ranking'; mode?: string }
  | { name: 'fen-written-exam-1-2' }
  | { name: 'turkce-written-exam-1-2' }
  | { name: 'matematik-written-exam-1-2' }
  | { name: 'inkilap-written-exam-1-2' }
  | { name: 'din-written-exam-1-2' }
  | { name: 'ingilizce-written-exam-1-2' }
  | { name: 'ingilizce-listening-exam-1-2' }
  | { name: 'grade7-hub' }
  | { name: 'grade7-turkce-written-exam-1-2' }
  | { name: 'grade7-matematik-written-exam-1-2' }
  | { name: 'grade7-fen-written-exam-1-2' }
  | { name: 'grade7-sosyal-written-exam-1-2' }
  | { name: 'grade7-din-written-exam-1-2' }
  | { name: 'grade7-ingilizce-written-exam-1-2' }
  | { name: 'guidance' }
  | { name: 'holiday-student-guide' }
  | { name: 'holiday-parent-guide' }
  | { name: 'experiments' }
  | { name: 'hydraulic-press-lab' }
  | { name: 'gas-pressure-lab' }
  | { name: 'liquid-manometer-lab' }
  | { name: 'levers-lab' }
  | { name: 'square-area-side-lab' }
  | { name: 'prime-factor-animation-lab' }
  | { name: 'ebob-ekok-lab' }
  | { name: 'identities-area-lab' }
  | { name: 'sqrt-number-line-lab' }
  | { name: 'pythagoras-water-lab' }
  | { name: 'cylinder-cone-unfold-lab' }
  | { name: 'slope-linear-lab' }
  | { name: 'seasons-light-angle-lab' }
  | { name: 'dna-replication-lab' }
  | { name: 'chemical-reaction-mass-lab' }
  | { name: 'specific-heat-race-lab' }
  | { name: 'pulley-block-lab' }
  | { name: 'electroscope-electron-lab' }
  | { name: 'photosynthesis-rate-lab' }
  | { name: 'unit-conversion-lab' };

export interface SolvedExample {
  question: string;
  solution: string;
  answer: string;
}

export interface CurriculumUnit {
  id: string;
  order: number;
  title: string;
  durationMinutes: number;
  summary: string;
  keyPoints: string[];
  formulas?: { label: string; expression: string }[];
  example: SolvedExample;
}

export interface SubjectInfo {
  slug: SubjectSlug;
  name: string;
  shortName: string;
  session: SessionType;
  sessionLabel: string;
  questionCount: number;
  coefficient: number;
  description: string;
  accentHex: string;
  accentBg: string;
  accentText: string;
  image?: string;
  units: CurriculumUnit[];
}

export type QuestionVisual =
  | {
      kind: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
      footnote?: string;
    }
  | {
      kind: 'bar-chart';
      title: string;
      unit: string;
      labels: string[];
      series: { name: string; color: string; values: number[] }[];
      note?: string;
    }
  | {
      kind: 'line-chart';
      title: string;
      unit: string;
      labels: string[];
      series: { name: string; color: string; values: number[] }[];
      note?: string;
    }
  | {
      kind: 'pie-chart';
      title: string;
      slices: { label: string; value: number; color: string; display?: string }[];
      note?: string;
    }
  | {
      kind: 'rect-grid';
      title: string;
      viewW: number;
      viewH: number;
      rects: {
        x: number;
        y: number;
        w: number;
        h: number;
        label: string;
        sub?: string;
        fill?: string;
        stroke?: string;
      }[];
      dimensions?: {
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        text: string;
        tx: number;
        ty: number;
      }[];
      note?: string;
    }
  | {
      kind: 'number-line';
      title: string;
      min: number;
      max: number;
      ticks: { val: number; label: string; color?: string }[];
      highlight?: { from: number; to: number; label: string };
      note?: string;
    }
  | {
      kind: 'earth-orbit';
      title: string;
      activePositions?: ('jun' | 'sep' | 'dec' | 'mar')[];
      note?: string;
    }
  | {
      kind: 'dna-strand';
      title: string;
      topStrand: string[];
      bottomStrand: string[];
      note?: string;
    }
  | {
      kind: 'card-row';
      title: string;
      cards: { label: string; value: string; sub?: string; highlight?: boolean }[];
      note?: string;
    }
  | {
      kind: 'quote-box';
      title?: string;
      author?: string;
      text: string;
      note?: string;
    }
  | {
      kind: 'chat';
      title: string;
      messages: { sender: string; text: string; time?: string; align?: 'left' | 'right' }[];
      note?: string;
    }
  | {
      kind: 'science-diagram';
      diagramId: string;
      title: string;
      note?: string;
    }
  | {
      kind: 'image';
      src: string;
      alt: string;
      title?: string;
      note?: string;
      secondarySrc?: string;
      secondaryAlt?: string;
      size?: 'compact' | 'normal' | 'wide';
    };

export interface QuizQuestion {
  id: string;
  subjectSlug: SubjectSlug;
  unitId: string;
  difficulty: 'Temel' | 'Orta' | 'Zor';
  context?: string;
  visual?: QuestionVisual;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface QuizResultRecord {
  id: string;
  date: string;
  title: string;
  subjectSlug?:
    | SubjectSlug
    | 'karma-sozel'
    | 'karma-sayisal'
    | 'karma-tum'
    | 'genel-unite-1'
    | 'fen-1-deneme-1'
    | 'mat-1-deneme-1'
    | 'tr-1-deneme-1'
    | 'yeni-nesil-1-2'
    | 'yeni-nesil-7-sinif'
    | 'aralik-genel-1';
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  durationSeconds: number;
  lgsScore?: number;
  turkeyPercentile?: number;
  subjectBreakdown: Record<
    string,
    { correct: number; wrong: number; blank: number; total: number }
  >;
}

export type DayOfWeek =
  | 'Pazartesi'
  | 'Salı'
  | 'Çarşamba'
  | 'Perşembe'
  | 'Cuma'
  | 'Cumartesi'
  | 'Pazar';

export interface StudyTask {
  id: string;
  day: DayOfWeek;
  subjectSlug: SubjectSlug;
  title: string;
  minutes: number;
  completed: boolean;
}

export interface WrongQuestionRecord {
  id: string;
  subjectSlug: SubjectSlug;
  unitId?: string;
  sourceTitle: string;
  stem: string;
  visual?: QuestionVisual;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  wrongChoiceIndex: number;
  explanation: string;
  addedAt: string;
  lastWrongAt: string;
  wrongCount: number;
  mastered: boolean;
}

export interface StudentProgressState {
  completedUnitIds: string[];
  notesBySubject: Partial<Record<SubjectSlug, string>>;
  quizHistory: QuizResultRecord[];
  studyTasks: StudyTask[];
  wrongQuestions: WrongQuestionRecord[];
  targetScore: number;
}
