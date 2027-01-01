export interface VideoChapter {
  id: string;
  label: string;
  timeLabel: string;
  seconds: number;
  highlight?: boolean;
}

export interface TranscriptLine {
  speaker: 'Man' | 'Emma' | 'Jack' | 'SFX';
  text: string;
}

export interface RecipeOrderStep {
  id: string;
  text: string;
  correctOrder: 1 | 2 | 3 | 4 | 5;
}

export interface BlankNoteItem {
  id: string;
  before: string;
  after: string;
  accepted: string[];
  displayAnswer: string;
  points: number;
  explanationTr: string;
}

export interface TrueFalseItem {
  id: string;
  statement: string;
  correct: 'T' | 'F';
  points: number;
  explanationTr: string;
}

export const LISTENING_EXAM_MEDIA = {
  title: '8. Sınıf İngilizce 1. Dönem 2. Dinleme Sınavı',
  englishTitle: 'English Listening Exam',
  subtitle: '2026–2027 · 8th Grade · 1st Term, 2nd Listening Exam',
  durationLabel: '12:44',
  totalPoints: 100,
  videoUrl: '/assets/ingilizce-2-dinleme-ios.mp4',
  originalVideoUrl: '/assets/aistudio/8_Sinif_Ingilizce_2_Dinleme_Sinavi_104ac9fb.mp4',
  audioUrl: '/assets/ingilizce-2-dinleme-audio.m4a',
  posterUrl: '/assets/ingilizce-2-dinleme-poster.jpg',
  pdfUrl:
    '/assets/aistudio/8._S_n_f_I_ngilizce_2._Dinleme_S_nav____O_g_renci_Ka_g__d__1a2d3584.pdf',
  pdfDownloadName: '8-Sinif-Ingilizce-1-Donem-2-Dinleme-Sinavi.pdf',
  storageKey: 'rlgs_ing_listening_exam_2_v1',
};

export const VIDEO_CHAPTERS: VideoChapter[] = [
  { id: 'intro', label: 'Giriş', timeLabel: '00:00', seconds: 0 },
  { id: 'read', label: 'Soruları Oku', timeLabel: '00:20', seconds: 20 },
  {
    id: 'listen1',
    label: '1. Dinleme',
    timeLabel: '01:25',
    seconds: 85,
    highlight: true,
  },
  { id: 'secA', label: 'Bölüm A', timeLabel: '03:19', seconds: 199 },
  {
    id: 'listen2',
    label: '2. Dinleme',
    timeLabel: '04:25',
    seconds: 265,
    highlight: true,
  },
  { id: 'secB', label: 'Bölüm B', timeLabel: '06:19', seconds: 379 },
  { id: 'secC', label: 'Bölüm C', timeLabel: '08:25', seconds: 505 },
  { id: 'check', label: 'Kontrol', timeLabel: '11:32', seconds: 692 },
  { id: 'end', label: 'Bitiş', timeLabel: '12:36', seconds: 756 },
];

export const LISTENING_TRANSCRIPT: TranscriptLine[] = [
  { speaker: 'SFX', text: '[Phone rings]' },
  { speaker: 'Man', text: 'Hello?' },
  {
    speaker: 'Emma',
    text: 'Good afternoon. This is Emma speaking. May I speak to Jack, please?',
  },
  {
    speaker: 'Man',
    text: "Hello, Emma. Hang on a minute, please. I'll get him. Jack, Emma is on the phone.",
  },
  { speaker: 'Jack', text: 'Hi, Emma! How are you?' },
  {
    speaker: 'Emma',
    text: "I'm fine, thanks. I called you this morning, but your line was engaged.",
  },
  { speaker: 'Jack', text: 'Oh, sorry. I was talking to my grandmother.' },
  {
    speaker: 'Emma',
    text: "That's okay. Jack, I need your help. We're having a class party tomorrow. I want to make your banana pancakes, but I'm terrible at cooking.",
  },
  {
    speaker: 'Jack',
    text: "Don't worry, Emma. I can teach you. It's very easy. Do you have a pen?",
  },
  { speaker: 'Emma', text: "Yes, I do. I'm ready." },
  { speaker: 'Jack', text: 'Okay. First, mash three bananas in a bowl.' },
  { speaker: 'Emma', text: 'Three bananas. Okay.' },
  {
    speaker: 'Jack',
    text: 'Second, add two eggs, a cup of milk, and a cup of flour. Then mix them well.',
  },
  { speaker: 'Emma', text: 'Do I need any sugar?' },
  { speaker: 'Jack', text: "No, you don't. The bananas are sweet." },
  { speaker: 'Emma', text: 'Great! What is next?' },
  {
    speaker: 'Jack',
    text: 'After that, pour some of the mixture into a hot pan. Cook it for two minutes on each side.',
  },
  { speaker: 'Emma', text: 'Two minutes on each side. I see.' },
  {
    speaker: 'Jack',
    text: 'Finally, put some honey on top. But be careful, the pan is very hot. Ask your mother to help you.',
  },
  {
    speaker: 'Emma',
    text: 'Thank you, Jack. Can you come to my house this evening? We can cook together.',
  },
  {
    speaker: 'Jack',
    text: "I'd love to, but I can't. I have a guitar lesson at six o'clock. But you can call me back at eight o'clock. I can answer your questions.",
  },
  {
    speaker: 'Emma',
    text: 'Thanks a lot, Jack. Talk to you soon. Goodbye.',
  },
  { speaker: 'Jack', text: 'Goodbye, Emma. Good luck!' },
];

export const Q1_MAIN_IDEA = {
  prompt: '1. What is the phone call mainly about?',
  points: 15,
  options: [
    { key: 'A', text: 'Planning a birthday party at a restaurant' },
    { key: 'B', text: 'Learning how to make pancakes' },
    { key: 'C', text: 'Buying food at the supermarket' },
    { key: 'D', text: 'Learning how to play the guitar' },
  ] as const,
  correctKey: 'B' as const,
  explanationTr:
    'Emma, yarınki sınıf partisi için muzlu pankek yapmak istiyor ve yemek yapmada kötü olduğu için Jack’ten tarif öğrenmek amacıyla arıyor.',
};

export const Q2_RECIPE_STEPS: RecipeOrderStep[] = [
  {
    id: 'pour',
    text: 'Pour some of the mixture into a hot pan.',
    correctOrder: 3,
  },
  {
    id: 'topping',
    text: 'Put the topping on the pancakes.',
    correctOrder: 5,
  },
  {
    id: 'mash',
    text: 'Mash the bananas.',
    correctOrder: 1,
  },
  {
    id: 'cook',
    text: 'Cook both sides.',
    correctOrder: 4,
  },
  {
    id: 'add_mix',
    text: 'Add the other ingredients and mix them.',
    correctOrder: 2,
  },
];

export const Q3_BLANKS: BlankNoteItem[] = [
  {
    id: 'b1',
    before: 'Mash',
    after: 'bananas.',
    accepted: ['three', '3'],
    displayAnswer: 'three (3)',
    points: 3,
    explanationTr: 'Jack ilk adımda üç muz ezmesini söyler (“mash three bananas”).',
  },
  {
    id: 'b2',
    before: 'Add two',
    after: '.',
    accepted: ['eggs', 'egg'],
    displayAnswer: 'eggs',
    points: 3,
    explanationTr: 'İkinci adımda iki yumurta eklenir (“add two eggs”).',
  },
  {
    id: 'b3',
    before: 'Add a cup of',
    after: 'and a cup of flour.',
    accepted: ['milk'],
    displayAnswer: 'milk',
    points: 3,
    explanationTr: 'Bir bardak süt ve bir bardak un eklenir (“a cup of milk and a cup of flour”).',
  },
  {
    id: 'b4',
    before: 'Cook for',
    after: 'minutes on each side.',
    accepted: ['two', '2'],
    displayAnswer: 'two (2)',
    points: 3,
    explanationTr: 'Her iki yüzü ikişer dakika pişirilir (“for two minutes on each side”).',
  },
  {
    id: 'b5',
    before: 'Put some',
    after: 'on top.',
    accepted: ['honey'],
    displayAnswer: 'honey',
    points: 3,
    explanationTr: 'Üzerine biraz bal konur (“put some honey on top”).',
  },
  {
    id: 'b6',
    before: 'Call Jack back at',
    after: "o'clock.",
    accepted: ['eight', '8', '8:00', '08:00'],
    displayAnswer: 'eight (8)',
    points: 3,
    explanationTr: 'Jack, saat sekizde geri arayabileceğini söyler (“call me back at eight o’clock”).',
  },
];

export const Q4_TRUE_FALSE: TrueFalseItem[] = [
  {
    id: 'tf1',
    statement: 'Jack answers the phone first.',
    correct: 'F',
    points: 3,
    explanationTr:
      'Yanlış (F): Telefonu ilk olarak bir adam (babası) açıyor ve Jack’e sesleniyor.',
  },
  {
    id: 'tf2',
    statement: "Jack's line was engaged in the morning.",
    correct: 'T',
    points: 3,
    explanationTr:
      'Doğru (T): Emma sabah aradığını ama hattın meşgul olduğunu (“your line was engaged”) söylüyor.',
  },
  {
    id: 'tf3',
    statement: "Emma's class party is tomorrow.",
    correct: 'T',
    points: 3,
    explanationTr:
      'Doğru (T): Emma “We’re having a class party tomorrow.” diyor.',
  },
  {
    id: 'tf4',
    statement: 'Emma is good at cooking.',
    correct: 'F',
    points: 3,
    explanationTr:
      'Yanlış (F): Emma yemek yapmada çok kötü olduğunu (“I’m terrible at cooking”) belirtiyor.',
  },
];

export const Q5_OPEN_ENDED = {
  prompt: "5. Why can't Jack go to Emma's house this evening?",
  points: 10,
  sampleAnswer: "He has a guitar lesson at six o'clock (6:00).",
  explanationTr:
    'Jack akşam gelemeyeceğini, çünkü saat 6’da gitar dersi olduğunu (“I have a guitar lesson at six o’clock”) söyler.',
  keyHints: ['guitar', 'lesson', 'six', '6'],
};

export const Q6A_ADJECTIVE = {
  prompt: '6. a) What kind of friend is Jack? Write ONE adjective.',
  points: 15,
  accepted: [
    'helpful',
    'kind',
    'supportive',
    'caring',
    'nice',
    'good',
    'thoughtful',
    'friendly',
    'polite',
    'responsible',
    'generous',
    'sweet',
    'patient',
  ],
  sampleAnswer: 'helpful (veya kind / supportive / caring / thoughtful)',
  explanationTr:
    'Jack’in arkadaşlık tutumunu anlatan olumlu bir sıfat (tek kelime) yazılması beklenir.',
};

export const Q6B_DETAIL = {
  prompt: 'b) How do you know? Write ONE detail from the conversation.',
  points: 15,
  sampleAnswers: [
    'He teaches Emma the pancake recipe step by step.',
    'He tells her to be careful with the hot pan and ask her mother for help.',
    "He says she can call him back at eight o'clock if she has questions.",
  ],
  explanationTr:
    'Metinden Jack’in yardımseverliğini veya düşünceliliğini kanıtlayan bir ayrıntı (örneğin tarifi adım adım öğretmesi, sıcak tava konusunda uyarması veya 8’de geri arayabileceğini söylemesi) yazılmalıdır.',
  cueWords: [
    'teach',
    'recipe',
    'step',
    'pancake',
    'careful',
    'hot pan',
    'pan',
    'mother',
    'mom',
    'call',
    'eight',
    '8',
    'question',
    'help',
    'worry',
    'luck',
  ],
};

export function normalizeEnglishToken(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'’`]/g, '')
    .replace(/\s+/g, ' ');
}

export function evaluateQ5SuggestedScore(answer: string): number {
  const norm = normalizeEnglishToken(answer);
  if (!norm) return 0;
  const hasGuitar = norm.includes('guitar');
  const hasLesson = norm.includes('lesson') || norm.includes('class');
  const hasTime = norm.includes('six') || norm.includes('6');
  if (hasGuitar && hasLesson) return 10;
  if (hasGuitar || (hasLesson && hasTime)) return 5;
  return 0;
}

export function evaluateQ6aIsMatch(answer: string): boolean {
  const norm = normalizeEnglishToken(answer);
  if (!norm) return false;
  const words = norm.split(' ');
  return words.length <= 2 && Q6A_ADJECTIVE.accepted.some((adj) => norm === adj || words.includes(adj));
}

export function evaluateQ6bSuggestedScore(answer: string): number {
  const norm = normalizeEnglishToken(answer);
  if (!norm) return 0;
  const matched = Q6B_DETAIL.cueWords.filter((cue) => norm.includes(cue));
  if (norm.split(' ').length >= 4 && matched.length >= 2) return 15;
  if (matched.length >= 1 && norm.split(' ').length >= 2) return 8;
  return 0;
}
