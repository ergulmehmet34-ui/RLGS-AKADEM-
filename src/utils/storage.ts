import { StudentProgressState, StudyTask, SubjectSlug } from '../types/lgs';

const STORAGE_KEY = 'rlgs_akademi_progress_v1';

export const DEFAULT_STUDY_TASKS: StudyTask[] = [
  {
    id: 'task-1',
    day: 'Pazartesi',
    subjectSlug: 'turkce',
    title: 'Paragrafta Ana Düşünce — 20 soru',
    minutes: 35,
    completed: false,
  },
  {
    id: 'task-2',
    day: 'Pazartesi',
    subjectSlug: 'matematik',
    title: 'Çarpanlar ve Katlar konu tekrarı',
    minutes: 45,
    completed: false,
  },
  {
    id: 'task-3',
    day: 'Salı',
    subjectSlug: 'fen-bilimleri',
    title: 'Mevsimler ve İklim yeni nesil test',
    minutes: 40,
    completed: false,
  },
  {
    id: 'task-4',
    day: 'Salı',
    subjectSlug: 'inkilap-tarihi',
    title: 'Bir Kahraman Doğuyor özet çıkarımı',
    minutes: 30,
    completed: false,
  },
  {
    id: 'task-5',
    day: 'Çarşamba',
    subjectSlug: 'matematik',
    title: 'Üslü İfadeler problem çözümü',
    minutes: 50,
    completed: false,
  },
  {
    id: 'task-6',
    day: 'Çarşamba',
    subjectSlug: 'ingilizce',
    title: 'Friendship ünitesi kelime tekrarı',
    minutes: 25,
    completed: false,
  },
  {
    id: 'task-7',
    day: 'Perşembe',
    subjectSlug: 'turkce',
    title: 'Fiilimsiler ve yazım kuralları testi',
    minutes: 35,
    completed: false,
  },
  {
    id: 'task-8',
    day: 'Perşembe',
    subjectSlug: 'din-kulturu',
    title: 'Kader İnancı kavram haritası',
    minutes: 25,
    completed: false,
  },
  {
    id: 'task-9',
    day: 'Cuma',
    subjectSlug: 'fen-bilimleri',
    title: 'DNA ve Genetik Kod çaprazlama alıştırmaları',
    minutes: 45,
    completed: false,
  },
  {
    id: 'task-10',
    day: 'Cumartesi',
    subjectSlug: 'matematik',
    title: 'Sayısal mini deneme ve yanlış analizi',
    minutes: 60,
    completed: false,
  },
  {
    id: 'task-11',
    day: 'Pazar',
    subjectSlug: 'turkce',
    title: 'Haftalık genel tekrar ve kitap okuma',
    minutes: 40,
    completed: false,
  },
];

export const INITIAL_PROGRESS_STATE: StudentProgressState = {
  completedUnitIds: [],
  notesBySubject: {},
  quizHistory: [],
  studyTasks: DEFAULT_STUDY_TASKS,
  wrongQuestions: [],
  targetScore: 450,
};

export function loadProgress(): StudentProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      completedUnitIds: Array.isArray(parsed.completedUnitIds)
        ? parsed.completedUnitIds
        : [],
      notesBySubject:
        parsed.notesBySubject && typeof parsed.notesBySubject === 'object'
          ? parsed.notesBySubject
          : {},
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      studyTasks: Array.isArray(parsed.studyTasks)
        ? parsed.studyTasks
        : DEFAULT_STUDY_TASKS,
      wrongQuestions: Array.isArray(parsed.wrongQuestions)
        ? parsed.wrongQuestions
        : [],
      targetScore:
        typeof parsed.targetScore === 'number' &&
        parsed.targetScore >= 100 &&
        parsed.targetScore <= 500
          ? parsed.targetScore
          : 450,
    };
  } catch {
    return INITIAL_PROGRESS_STATE;
  }
}

export function saveProgress(state: StudentProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode failures cleanly
  }
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getSubjectRouteSlug(slug: SubjectSlug): string {
  return `/ders/${slug}`;
}

export function calculateLGSNet(correct: number, wrong: number): number {
  return Math.max(0, Number((correct - wrong / 3).toFixed(2)));
}

/**
 * Estimates an indicative LGS placement score (100–500 scale) using official MEB
 * subject coefficients (Türkçe 4, Matematik 4, Fen 4, İnkılap 1, Din 1, İngilizce 1).
 * Actual yearly MEB results vary slightly according to standard deviation and mean.
 */
export function estimateLGSScore(nets: Record<SubjectSlug, number>): number {
  const weightedSum =
    nets.turkce * 4 +
    nets.matematik * 4 +
    nets['fen-bilimleri'] * 4 +
    nets['inkilap-tarihi'] * 1 +
    nets['din-kulturu'] * 1 +
    nets.ingilizce * 1;

  // Max weighted net sum = 20*4 + 20*4 + 20*4 + 10*1 + 10*1 + 10*1 = 270
  const maxWeighted = 270;
  const normalized = Math.max(0, Math.min(1, weightedSum / maxWeighted));
  // Baseline ~194 points for 0 nets in typical LGS distributions up to 500
  const estimated = 194 + normalized * 306;
  return Math.min(500, Math.max(100, Number(estimated.toFixed(2))));
}
