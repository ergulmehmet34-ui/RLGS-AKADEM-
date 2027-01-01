import { QUIZ_QUESTIONS } from '../data/questions';
import { QuizQuestion, SubjectSlug } from '../types/lgs';

export interface DuelPayload {
  questionIds: string[];
  senderScore?: number;
  senderName: string;
  title: string;
  subjectSlug?: SubjectSlug;
}

const MAX_NAME_LEN = 24;
const MAX_TITLE_LEN = 48;

export function sanitizeNickname(raw: string): string {
  return raw
    .replace(/[<>"'`]/g, '')
    .trim()
    .slice(0, MAX_NAME_LEN);
}

function sanitizeTitle(raw: string): string {
  return raw
    .replace(/[<>"'`]/g, '')
    .trim()
    .slice(0, MAX_TITLE_LEN);
}

export function pickDuelQuestions(options: {
  subjectSlug?: SubjectSlug | 'karma';
  count: 5 | 10;
}): QuizQuestion[] {
  const pool =
    !options.subjectSlug || options.subjectSlug === 'karma'
      ? [...QUIZ_QUESTIONS]
      : QUIZ_QUESTIONS.filter((q) => q.subjectSlug === options.subjectSlug);

  // Fisher-Yates shuffle on copy
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(options.count, pool.length));
}

export function buildDuelUrl(payload: {
  questionIds: string[];
  score?: number;
  senderName?: string;
  title?: string;
  subjectSlug?: SubjectSlug;
}): string {
  const validSet = new Set(QUIZ_QUESTIONS.map((q) => q.id));
  const ids = payload.questionIds.filter((id) => validSet.has(id)).slice(0, 10);

  const params = new URLSearchParams();
  if (ids.length > 0) params.set('q', ids.join(','));
  if (typeof payload.score === 'number' && Number.isFinite(payload.score)) {
    params.set('s', String(Math.max(0, Math.min(ids.length, Math.round(payload.score)))));
  }
  const cleanName = sanitizeNickname(payload.senderName ?? '');
  if (cleanName) params.set('n', cleanName);

  const cleanTitle = sanitizeTitle(payload.title ?? '');
  if (cleanTitle) params.set('t', cleanTitle);

  if (payload.subjectSlug) params.set('d', payload.subjectSlug);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/duello?${params.toString()}`;
}

export function parseDuelFromSearch(search: string): DuelPayload | null {
  try {
    const params = new URLSearchParams(search);
    const rawIds = params.get('q');
    if (!rawIds) return null;

    const validMap = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
    const uniqueIds: string[] = [];
    const seen = new Set<string>();

    for (const part of rawIds.split(',')) {
      const id = part.trim();
      if (!id || seen.has(id) || !validMap.has(id)) continue;
      seen.add(id);
      uniqueIds.push(id);
      if (uniqueIds.length >= 10) break;
    }

    if (uniqueIds.length === 0) return null;

    const rawScore = params.get('s');
    const parsedScore =
      rawScore !== null && /^\d+$/.test(rawScore)
        ? Math.min(uniqueIds.length, parseInt(rawScore, 10))
        : undefined;

    const senderName = sanitizeNickname(params.get('n') ?? '') || 'Arkadaşın';
    const title = sanitizeTitle(params.get('t') ?? '') || 'Arkadaş Düellosu';
    const rawSubject = params.get('d');
    const validSubjects: SubjectSlug[] = [
      'turkce',
      'matematik',
      'fen-bilimleri',
      'inkilap-tarihi',
      'din-kulturu',
      'ingilizce',
    ];
    const subjectSlug = validSubjects.includes(rawSubject as SubjectSlug)
      ? (rawSubject as SubjectSlug)
      : undefined;

    return {
      questionIds: uniqueIds,
      senderScore: parsedScore,
      senderName,
      title,
      subjectSlug,
    };
  } catch {
    return null;
  }
}

export function resolveDuelQuestions(questionIds: string[]): QuizQuestion[] {
  const map = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
  return questionIds
    .map((id) => map.get(id))
    .filter((q): q is QuizQuestion => Boolean(q));
}
