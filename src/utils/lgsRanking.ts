import { QuizResultRecord, SubjectSlug } from '../types/lgs';
import { calculateLGSNet } from './storage';

export type RankedExamMode =
  | 'aralik-genel-1'
  | 'genel-unite-1'
  | 'karma-tum'
  | 'yeni-nesil-1-2'
  | 'yeni-nesil-7-sinif';

// Synced verbatim with firebase-blueprint.json & firestore.rules
export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 24;
export const USERNAME_REGEX = /^[a-zA-Z0-9çÇğĞıİöÖşŞüÜ_\- ]+$/;

/**
 * 8. Sınıf Genel Deneme – 1 (10 Aralık'a kadar işlenen konular)
 * Bugünden haftaya Pazar 20:00'ye kadar canlıdır; cevap anahtarı ve çözümler
 * 3 Ocak 2027 Pazar, 20:00 TSİ tarihinde açılır.
 */
export const ARALIK_GENEL_1_ANSWER_RELEASE_ISO = '2027-01-03T20:00:00+03:00';
export const ARALIK_GENEL_1_ANSWER_RELEASE_LABEL = '3 Ocak 2027 Pazar, 20:00';

/**
 * Yeni Nesil Genel Denemelerin (8. Sınıf 1–2. Ünite ve 7. Sınıf 2. Yazılıya Kadar)
 * cevap anahtarı ve ayrıntılı çözümleri Pazar günü (27 Aralık 2026 Pazar, 18:00 TSİ)
 * tarihine kadar gizli tutulur.
 */
export const YENI_NESIL_12_ANSWER_RELEASE_ISO = '2026-12-27T18:00:00+03:00';
export const YENI_NESIL_12_ANSWER_RELEASE_LABEL = '27 Aralık 2026 Pazar, 18:00';

export interface ExamReleaseInfo {
  releaseIso: string | null;
  releaseLabel: string | null;
  isLive: boolean;
  isEnded: boolean;
  answersLocked: boolean;
}

export function getExamReleaseInfo(mode: string | undefined): ExamReleaseInfo {
  const now = Date.now();
  if (mode === 'aralik-genel-1') {
    const isLive = now < new Date(ARALIK_GENEL_1_ANSWER_RELEASE_ISO).getTime();
    return {
      releaseIso: ARALIK_GENEL_1_ANSWER_RELEASE_ISO,
      releaseLabel: ARALIK_GENEL_1_ANSWER_RELEASE_LABEL,
      isLive,
      isEnded: !isLive,
      answersLocked: isLive,
    };
  }
  if (mode === 'yeni-nesil-1-2' || mode === 'yeni-nesil-7-sinif') {
    const isLive = now < new Date(YENI_NESIL_12_ANSWER_RELEASE_ISO).getTime();
    return {
      releaseIso: YENI_NESIL_12_ANSWER_RELEASE_ISO,
      releaseLabel: YENI_NESIL_12_ANSWER_RELEASE_LABEL,
      isLive,
      isEnded: !isLive,
      answersLocked: isLive,
    };
  }
  if (mode === 'genel-unite-1' || mode === 'karma-tum') {
    return {
      releaseIso: null,
      releaseLabel: null,
      isLive: false,
      isEnded: true,
      answersLocked: false,
    };
  }
  return {
    releaseIso: null,
    releaseLabel: null,
    isLive: false,
    isEnded: false,
    answersLocked: false,
  };
}

export function getAnswerReleaseLabel(mode: string | undefined): string {
  return getExamReleaseInfo(mode).releaseLabel ?? YENI_NESIL_12_ANSWER_RELEASE_LABEL;
}

export function isAnswerKeyLocked(mode: string | undefined): boolean {
  return getExamReleaseInfo(mode).answersLocked;
}

export function isRankedExamMode(mode: string | undefined): mode is RankedExamMode {
  return (
    mode === 'aralik-genel-1' ||
    mode === 'genel-unite-1' ||
    mode === 'karma-tum' ||
    mode === 'yeni-nesil-1-2' ||
    mode === 'yeni-nesil-7-sinif'
  );
}

export function validateUsername(raw: string): { valid: boolean; cleaned: string; error?: string } {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (cleaned.length < USERNAME_MIN_LENGTH) {
    return {
      valid: false,
      cleaned,
      error: `Kullanıcı adı en az ${USERNAME_MIN_LENGTH} karakter olmalıdır.`,
    };
  }
  if (cleaned.length > USERNAME_MAX_LENGTH) {
    return {
      valid: false,
      cleaned,
      error: `Kullanıcı adı en fazla ${USERNAME_MAX_LENGTH} karakter olmalıdır.`,
    };
  }
  if (!USERNAME_REGEX.test(cleaned)) {
    return {
      valid: false,
      cleaned,
      error: 'Sadece harf, rakam, boşluk, alt çizgi (_) ve tire (-) kullanabilirsiniz.',
    };
  }
  return { valid: true, cleaned };
}

const SUBJECT_COEFFICIENTS: Record<SubjectSlug, number> = {
  turkce: 4,
  matematik: 4,
  'fen-bilimleri': 4,
  'inkilap-tarihi': 1,
  'din-kulturu': 1,
  ingilizce: 1,
};

/**
 * Calculates an indicative 100–500 LGS score scaled proportionally to the
 * actual question count of each subject in the completed general exam.
 * For the 90-question LGS format (20/20/20/10/10/10), maxWeighted = 270.
 */
export function calculateExamLGSScore(
  breakdown: QuizResultRecord['subjectBreakdown']
): {
  score: number;
  subjectNets: Record<SubjectSlug, number>;
  sozelNet: number;
  sayisalNet: number;
} {
  const slugs: SubjectSlug[] = [
    'turkce',
    'matematik',
    'fen-bilimleri',
    'inkilap-tarihi',
    'din-kulturu',
    'ingilizce',
  ];

  const subjectNets: Record<SubjectSlug, number> = {
    turkce: 0,
    matematik: 0,
    'fen-bilimleri': 0,
    'inkilap-tarihi': 0,
    'din-kulturu': 0,
    ingilizce: 0,
  };

  let weightedNet = 0;
  let maxWeighted = 0;
  let sozelNet = 0;
  let sayisalNet = 0;

  for (const slug of slugs) {
    const entry = breakdown[slug];
    if (!entry || entry.total <= 0) continue;
    const net = calculateLGSNet(entry.correct, entry.wrong);
    subjectNets[slug] = net;
    const coeff = SUBJECT_COEFFICIENTS[slug];
    weightedNet += net * coeff;
    maxWeighted += entry.total * coeff;

    if (slug === 'matematik' || slug === 'fen-bilimleri') {
      sayisalNet += net;
    } else {
      sozelNet += net;
    }
  }

  const normalized = maxWeighted > 0 ? Math.max(0, Math.min(1, weightedNet / maxWeighted)) : 0;
  // Typical LGS baseline distribution (~194 points for 0 net, 500 points for full net)
  const rawScore = 194 + normalized * 306;
  const score = Math.min(500, Math.max(100, Number(rawScore.toFixed(2))));

  return {
    score,
    subjectNets,
    sozelNet: Number(sozelNet.toFixed(2)),
    sayisalNet: Number(sayisalNet.toFixed(2)),
  };
}

/**
 * Indicative Turkey-wide LGS percentile band lookup table based on
 * typical MEB score-to-percentile distributions (interpolated smoothly).
 */
const MEB_PERCENTILE_ANCHORS: [number, number][] = [
  [500, 0.01],
  [495, 0.05],
  [490, 0.14],
  [485, 0.3],
  [480, 0.55],
  [470, 1.2],
  [460, 2.05],
  [450, 3.1],
  [440, 4.4],
  [425, 6.9],
  [410, 10.1],
  [390, 15.2],
  [370, 21.5],
  [350, 29.0],
  [330, 37.5],
  [310, 47.0],
  [290, 57.5],
  [270, 68.0],
  [250, 78.5],
  [225, 89.0],
  [200, 96.5],
  [100, 99.99],
];

export function estimateTurkeyPercentile(score: number): number {
  const clamped = Math.min(500, Math.max(100, score));
  for (let i = 0; i < MEB_PERCENTILE_ANCHORS.length - 1; i++) {
    const [highScore, highPct] = MEB_PERCENTILE_ANCHORS[i];
    const [lowScore, lowPct] = MEB_PERCENTILE_ANCHORS[i + 1];
    if (clamped <= highScore && clamped >= lowScore) {
      const ratio = (highScore - clamped) / (highScore - lowScore);
      return Number((highPct + ratio * (lowPct - highPct)).toFixed(2));
    }
  }
  return 99.99;
}

export function computeSitePercentile(rank: number, totalParticipants: number): number {
  if (totalParticipants <= 0) return 0;
  return Math.max(0.01, Math.min(100, Number(((rank / totalParticipants) * 100).toFixed(2))));
}

export function formatPercentile(pct: number): string {
  return `%${pct.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatScore(score: number): string {
  return score.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export interface LeaderboardEntry {
  id: string;
  userId: string;
  username: string;
  examMode: RankedExamMode;
  examTitle: string;
  score: number;
  totalNet: number;
  correct: number;
  wrong: number;
  blank: number;
  durationSeconds: number;
  turkceNet: number;
  matematikNet: number;
  fenNet: number;
  inkilapNet: number;
  dinNet: number;
  ingilizceNet: number;
  createdAtMs: number;
}

export function sortLeaderboardEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.totalNet !== a.totalNet) return b.totalNet - a.totalNet;
    if (a.durationSeconds !== b.durationSeconds) return a.durationSeconds - b.durationSeconds;
    return a.createdAtMs - b.createdAtMs;
  });
}

export function keepBestPerStudent(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  const sorted = sortLeaderboardEntries(entries);
  const seen = new Set<string>();
  const best: LeaderboardEntry[] = [];
  for (const item of sorted) {
    if (!seen.has(item.userId)) {
      seen.add(item.userId);
      best.push(item);
    }
  }
  return best;
}
