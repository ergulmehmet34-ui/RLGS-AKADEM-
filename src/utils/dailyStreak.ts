import { QUIZ_QUESTIONS } from '../data/questions';
import { QuizQuestion, SubjectSlug } from '../types/lgs';

const STREAK_STORAGE_KEY = 'rlgs_daily_streak_v1';

export interface DailyChallengeRecord {
  date: string;
  correct: number;
  total: number;
  questionIds: string[];
  completedAt: string;
}

export interface DailyStreakState {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  activeDates: string[];
  dailyResults: Record<string, DailyChallengeRecord>;
}

const INITIAL_STREAK_STATE: DailyStreakState = {
  currentStreak: 0,
  bestStreak: 0,
  lastActiveDate: null,
  activeDates: [],
  dailyResults: {},
};

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getPreviousDateKey(dateKey: string, daysAgo: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() - daysAgo);
  return getLocalDateKey(dt);
}

function computeEffectiveStreak(
  stored: DailyStreakState,
  today: string
): number {
  if (!stored.lastActiveDate) return 0;
  const yesterday = getPreviousDateKey(today, 1);
  if (stored.lastActiveDate === today || stored.lastActiveDate === yesterday) {
    return stored.currentStreak;
  }
  return 0;
}

export function loadDailyStreak(): DailyStreakState {
  if (typeof window === 'undefined') return INITIAL_STREAK_STATE;
  try {
    const raw = window.localStorage.getItem(STREAK_STORAGE_KEY);
    if (!raw) return INITIAL_STREAK_STATE;
    const parsed = JSON.parse(raw) as Partial<DailyStreakState>;
    const today = getLocalDateKey();
    const state: DailyStreakState = {
      currentStreak:
        typeof parsed.currentStreak === 'number' && parsed.currentStreak >= 0
          ? parsed.currentStreak
          : 0,
      bestStreak:
        typeof parsed.bestStreak === 'number' && parsed.bestStreak >= 0
          ? parsed.bestStreak
          : 0,
      lastActiveDate:
        typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      activeDates: Array.isArray(parsed.activeDates)
        ? parsed.activeDates.filter((d): d is string => typeof d === 'string')
        : [],
      dailyResults:
        parsed.dailyResults && typeof parsed.dailyResults === 'object'
          ? (parsed.dailyResults as Record<string, DailyChallengeRecord>)
          : {},
    };
    return {
      ...state,
      currentStreak: computeEffectiveStreak(state, today),
    };
  } catch {
    return INITIAL_STREAK_STATE;
  }
}

function saveDailyStreak(state: DailyStreakState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function recordStudyActivity(dateKey: string = getLocalDateKey()): DailyStreakState {
  const prev = loadDailyStreak();
  const yesterday = getPreviousDateKey(dateKey, 1);

  let nextStreak = prev.currentStreak;
  if (prev.lastActiveDate === dateKey) {
    nextStreak = Math.max(1, prev.currentStreak);
  } else if (prev.lastActiveDate === yesterday) {
    nextStreak = prev.currentStreak + 1;
  } else {
    nextStreak = 1;
  }

  const nextBest = Math.max(prev.bestStreak, nextStreak);
  const nextActiveDates = Array.from(new Set([dateKey, ...prev.activeDates])).slice(0, 60);

  const nextState: DailyStreakState = {
    ...prev,
    currentStreak: nextStreak,
    bestStreak: nextBest,
    lastActiveDate: dateKey,
    activeDates: nextActiveDates,
  };
  saveDailyStreak(nextState);
  return nextState;
}

export function saveDailyChallengeResult(
  correct: number,
  total: number,
  questionIds: string[],
  dateKey: string = getLocalDateKey()
): DailyStreakState {
  const updated = recordStudyActivity(dateKey);
  const prunedResults: Record<string, DailyChallengeRecord> = {
    ...updated.dailyResults,
    [dateKey]: {
      date: dateKey,
      correct,
      total,
      questionIds,
      completedAt: new Date().toISOString(),
    },
  };

  // Keep only latest 30 daily challenge records
  const keys = Object.keys(prunedResults).sort().slice(-30);
  const trimmed: Record<string, DailyChallengeRecord> = {};
  for (const key of keys) {
    trimmed[key] = prunedResults[key];
  }

  const nextState: DailyStreakState = {
    ...updated,
    dailyResults: trimmed,
  };
  saveDailyStreak(nextState);
  return nextState;
}

export function getLast7DaysStatus(state: DailyStreakState): {
  dateKey: string;
  label: string;
  active: boolean;
  isToday: boolean;
}[] {
  const dayNames = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const activeSet = new Set(state.activeDates);

  const result = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const key = getLocalDateKey(dt);
    result.push({
      dateKey: key,
      label: dayNames[dt.getDay()],
      active: activeSet.has(key),
      isToday: key === todayKey,
    });
  }
  return result;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getDailyQuestionSet(dateKey: string = getLocalDateKey()): QuizQuestion[] {
  if (QUIZ_QUESTIONS.length <= 5) return [...QUIZ_QUESTIONS];

  const subjectOrder: SubjectSlug[] = [
    'turkce',
    'matematik',
    'fen-bilimleri',
    'inkilap-tarihi',
    'ingilizce',
    'din-kulturu',
  ];

  const seed = hashSeed(`rlgs-daily-${dateKey}`);
  const picked: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  // Rotate starting subject daily so all 6 subjects show up evenly across the week
  const startIdx = seed % subjectOrder.length;
  for (let i = 0; i < subjectOrder.length && picked.length < 5; i += 1) {
    const slug = subjectOrder[(startIdx + i) % subjectOrder.length];
    const pool = QUIZ_QUESTIONS.filter((q) => q.subjectSlug === slug && !usedIds.has(q.id));
    if (pool.length === 0) continue;
    const pick = pool[(seed + i * 7) % pool.length];
    picked.push(pick);
    usedIds.add(pick.id);
  }

  // Fallback fill if any subject pool was empty
  if (picked.length < 5) {
    for (const q of QUIZ_QUESTIONS) {
      if (picked.length >= 5) break;
      if (!usedIds.has(q.id)) {
        picked.push(q);
        usedIds.add(q.id);
      }
    }
  }

  return picked;
}
