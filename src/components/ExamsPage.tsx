import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Flag,
  Headphones,
  Lock,
  LogIn,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useStudentAuth } from '../contexts/AuthContext';
import ShareBar from './ShareBar';
import { downloadScoreCardPng } from '../utils/scoreCard';
import { BRANCH_SOZEL_QUESTIONS } from '../data/branchExamsSozel';
import { BRANCH_SAYISAL_QUESTIONS } from '../data/branchExamsSayisal';
import { KARMA_SOZEL_QUESTIONS } from '../data/karmaExamSozel';
import { KARMA_SAYISAL_QUESTIONS } from '../data/karmaExamSayisal';
import { UNIT1_SOZEL_QUESTIONS } from '../data/unit1ExamSozel';
import { UNIT1_SAYISAL_QUESTIONS } from '../data/unit1ExamSayisal';
import { YENI_NESIL_12_SOZEL } from '../data/yeniNesil12Sozel';
import { YENI_NESIL_12_SAYISAL } from '../data/yeniNesil12Sayisal';
import { YENI_NESIL_7_SOZEL } from '../data/yeniNesil7Sozel';
import { YENI_NESIL_7_SAYISAL } from '../data/yeniNesil7Sayisal';
import { ARALIK_GENEL_1_SOZEL } from '../data/aralikGenel1Sozel';
import { ARALIK_GENEL_1_SAYISAL } from '../data/aralikGenel1Sayisal';
import { FEN_UNIT1_DENEME1_QUESTIONS } from '../data/fenUnit1Deneme1';
import { MAT1_DENEME_1_QUESTIONS } from '../data/bookletMat1Tests';
import { TR1_DENEME_1_QUESTIONS } from '../data/bookletTr1Tests';
import { SUBJECTS, getSubjectBySlug } from '../data/subjects';
import { WRITTEN_EXAMS_1_2 } from '../data/writtenExams';
import { LISTENING_EXAM_MEDIA } from '../data/englishListeningExam';
import {
  fetchLeaderboard,
  submitExamResult,
} from '../services/rankingService';
import {
  PageRoute,
  QuizQuestion,
  QuizResultRecord,
  StudentProgressState,
  SubjectSlug,
  WrongQuestionRecord,
} from '../types/lgs';
import {
  calculateExamLGSScore,
  computeSitePercentile,
  estimateTurkeyPercentile,
  formatPercentile,
  formatScore,
  getAnswerReleaseLabel,
  getExamReleaseInfo,
  isAnswerKeyLocked,
  isRankedExamMode,
  keepBestPerStudent,
} from '../utils/lgsRanking';
import { calculateLGSNet, formatDuration } from '../utils/storage';
import QuestionVisualBlock from './QuestionVisualBlock';
import StudentUsernameCard from './StudentUsernameCard';

interface ExamsPageProps {
  initialMode?: string;
  progress: StudentProgressState;
  onSaveResult: (result: QuizResultRecord) => void;
  onRecordWrongQuestions?: (
    items: Omit<
      WrongQuestionRecord,
      'addedAt' | 'lastWrongAt' | 'wrongCount' | 'mastered'
    >[]
  ) => void;
  onNavigate?: (route: PageRoute) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type ExamMode =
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

const UNIT1_ALL_QUESTIONS: QuizQuestion[] = [
  ...UNIT1_SOZEL_QUESTIONS,
  ...UNIT1_SAYISAL_QUESTIONS,
];

const YENI_NESIL_12_ALL: QuizQuestion[] = [
  ...YENI_NESIL_12_SOZEL,
  ...YENI_NESIL_12_SAYISAL,
];

const YENI_NESIL_7_ALL: QuizQuestion[] = [
  ...YENI_NESIL_7_SOZEL,
  ...YENI_NESIL_7_SAYISAL,
];

const ARALIK_GENEL_1_ALL: QuizQuestion[] = [
  ...ARALIK_GENEL_1_SOZEL,
  ...ARALIK_GENEL_1_SAYISAL,
];

function getModeSubjectLabel(mode: ExamMode | null, slug: string): string {
  if (mode === 'yeni-nesil-7-sinif' && slug === 'inkilap-tarihi') {
    return 'Sosyal Bilgiler';
  }
  return getSubjectBySlug(slug)?.shortName ?? slug;
}

const BRANCH_ALL_QUESTIONS: QuizQuestion[] = [
  ...BRANCH_SOZEL_QUESTIONS,
  ...BRANCH_SAYISAL_QUESTIONS,
];

function getBranchQuestions(slug: SubjectSlug): QuizQuestion[] {
  return BRANCH_ALL_QUESTIONS.filter((q) => q.subjectSlug === slug);
}

const KARMA_ALL_QUESTIONS: QuizQuestion[] = [
  ...KARMA_SOZEL_QUESTIONS,
  ...KARMA_SAYISAL_QUESTIONS,
];

function getQuestionsForMode(mode: ExamMode): {
  title: string;
  questions: QuizQuestion[];
} {
  if (mode === 'aralik-genel-1') {
    return {
      title: '8. Sınıf Genel Deneme – 1 (10 Aralık’a Kadar · 90 Soru)',
      questions: ARALIK_GENEL_1_ALL,
    };
  }
  if (mode === 'yeni-nesil-7-sinif') {
    return {
      title: '7. Sınıf Yeni Nesil Genel Deneme (2. Yazılıya Kadar · 90 Soru)',
      questions: YENI_NESIL_7_ALL,
    };
  }
  if (mode === 'yeni-nesil-1-2') {
    return {
      title: 'Yeni Nesil 1–2. Ünite Genel Deneme (90 Soru)',
      questions: YENI_NESIL_12_ALL,
    };
  }
  if (mode === 'fen-1-deneme-1') {
    return {
      title: 'Fen Bilimleri 1. Ünite Denemesi · Mevsimler ve İklim (20 Soru)',
      questions: FEN_UNIT1_DENEME1_QUESTIONS,
    };
  }
  if (mode === 'mat-1-deneme-1') {
    return {
      title: 'Matematik 1. Ünite Denemesi · Çarpanlar, Katlar ve Üslü İfadeler (20 Soru)',
      questions: MAT1_DENEME_1_QUESTIONS,
    };
  }
  if (mode === 'tr-1-deneme-1') {
    return {
      title: 'Türkçe 1. Ünite Denemesi · Erdemler ve Fiilimsiler (20 Soru)',
      questions: TR1_DENEME_1_QUESTIONS,
    };
  }
  if (mode === 'genel-unite-1') {
    return {
      title: '1. Ünite Genel Deneme (Sözel + Sayısal)',
      questions: UNIT1_ALL_QUESTIONS,
    };
  }
  if (mode === 'karma-tum') {
    return {
      title: 'Tüm Dersler Karma Deneme (1–3. Ünite · 90 Soru)',
      questions: KARMA_ALL_QUESTIONS,
    };
  }
  if (mode === 'karma-sozel') {
    return {
      title: '1. Oturum · Sözel Bölüm Denemesi (1–3. Ünite · 50 Soru)',
      questions: KARMA_SOZEL_QUESTIONS,
    };
  }
  if (mode === 'karma-sayisal') {
    return {
      title: '2. Oturum · Sayısal Bölüm Denemesi (1–3. Ünite · 40 Soru)',
      questions: KARMA_SAYISAL_QUESTIONS,
    };
  }
  const subject = getSubjectBySlug(mode);
  return {
    title: `${subject?.name ?? mode} Branş Denemesi (1–2. Ünite)`,
    questions: getBranchQuestions(mode),
  };
}

export default function ExamsPage({
  initialMode,
  progress,
  onSaveResult,
  onRecordWrongQuestions,
  onNavigate,
}: ExamsPageProps) {
  const {
    user,
    profile,
    authReady,
    profileLoading,
    authError,
    signInGoogle,
    updateUsername,
  } = useStudentAuth();
  const [activeMode, setActiveMode] = useState<ExamMode | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [completedResult, setCompletedResult] = useState<QuizResultRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<SubjectSlug | 'all'>('all');
  const [submittingRank, setSubmittingRank] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState(false);
  const [rankSubmitError, setRankSubmitError] = useState<string | null>(null);
  const [rankStanding, setRankStanding] = useState<{
    resultId: string;
    rank: number;
    total: number;
    sitePct: number;
    score: number;
    turkeyPct: number;
  } | null>(null);

  useEffect(() => {
    if (
      initialMode === 'aralik-genel-1' ||
      initialMode === 'yeni-nesil-7-sinif' ||
      initialMode === 'yeni-nesil-1-2' ||
      initialMode === 'genel-unite-1' ||
      initialMode === 'fen-1-deneme-1' ||
      initialMode === 'mat-1-deneme-1' ||
      initialMode === 'tr-1-deneme-1' ||
      initialMode === 'karma-tum' ||
      initialMode === 'karma-sozel' ||
      initialMode === 'karma-sayisal' ||
      SUBJECTS.some((s) => s.slug === initialMode)
    ) {
      startExam(initialMode as ExamMode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode]);

  useEffect(() => {
    if (
      !activeMode ||
      completedResult ||
      !timerRunning ||
      (isRankedExamMode(activeMode) && !user)
    )
      return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeMode, completedResult, timerRunning, user]);

  const examBundle = useMemo(
    () => (activeMode ? getQuestionsForMode(activeMode) : null),
    [activeMode]
  );

  const startExam = (mode: ExamMode) => {
    setActiveMode(mode);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setElapsedSeconds(0);
    setTimerRunning(true);
    setShowConfirmFinish(false);
    setCompletedResult(null);
    setReviewFilter('all');
    setRankStanding(null);
    setRankSubmitError(null);
  };

  const finishExam = () => {
    if (!activeMode || !examBundle) return;

    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const breakdown: QuizResultRecord['subjectBreakdown'] = {};

    examBundle.questions.forEach((q) => {
      if (!breakdown[q.subjectSlug]) {
        breakdown[q.subjectSlug] = { correct: 0, wrong: 0, blank: 0, total: 0 };
      }
      breakdown[q.subjectSlug].total += 1;
      const ans = answers[q.id];
      if (ans === undefined) {
        blank += 1;
        breakdown[q.subjectSlug].blank += 1;
      } else if (ans === q.correctIndex) {
        correct += 1;
        breakdown[q.subjectSlug].correct += 1;
      } else {
        wrong += 1;
        breakdown[q.subjectSlug].wrong += 1;
      }
    });

    const lgsStats = isRankedExamMode(activeMode) ? calculateExamLGSScore(breakdown) : null;
    const turkeyPct = lgsStats ? estimateTurkeyPercentile(lgsStats.score) : undefined;

    const record: QuizResultRecord = {
      id: `exam-${Date.now()}`,
      date: new Date().toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      title: examBundle.title,
      subjectSlug: activeMode,
      total: examBundle.questions.length,
      correct,
      wrong,
      blank,
      net: calculateLGSNet(correct, wrong),
      durationSeconds: elapsedSeconds,
      lgsScore: lgsStats?.score,
      turkeyPercentile: turkeyPct,
      subjectBreakdown: breakdown,
    };

    const answerKeyLocked = isAnswerKeyLocked(activeMode);
    if (!answerKeyLocked && onRecordWrongQuestions) {
      const wrongItems: Omit<
        WrongQuestionRecord,
        'addedAt' | 'lastWrongAt' | 'wrongCount' | 'mastered'
      >[] = [];
      examBundle.questions.forEach((q) => {
        const ans = answers[q.id];
        if (ans !== undefined && ans !== q.correctIndex) {
          wrongItems.push({
            id: q.id,
            subjectSlug: q.subjectSlug,
            unitId: q.unitId,
            sourceTitle: examBundle.title,
            stem: q.stem,
            visual: q.visual,
            options: q.options,
            correctIndex: q.correctIndex,
            wrongChoiceIndex: ans,
            explanation: q.explanation,
          });
        }
      });
      if (wrongItems.length > 0) {
        onRecordWrongQuestions(wrongItems);
      }
    }

    setCompletedResult(record);
    setTimerRunning(false);
    setShowConfirmFinish(false);
    setRankStanding(null);
    setRankSubmitError(null);
    onSaveResult(record);
  };

  const handlePublishToLeaderboard = async () => {
    if (!completedResult || !activeMode || !isRankedExamMode(activeMode)) return;
    if (!user) {
      setRankSubmitError('Önce Google hesabınla giriş yapmalısın.');
      return;
    }

    setSubmittingRank(true);
    setRankSubmitError(null);
    try {
      let activeUsername = profile?.username;
      if (!activeUsername) {
        const fallbackRaw = (user.displayName || user.email?.split('@')[0] || `Ogrenci_${user.uid.slice(0, 6)}`)
          .replace(/[^a-zA-Z0-9çÇğĞıİöÖşŞüÜ_\- ]/g, '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 24)
          .trim();
        const saved = await updateUsername(
          fallbackRaw.length >= 3 ? fallbackRaw : `Ogrenci_${user.uid.slice(0, 6)}`,
          progress.targetScore
        );
        activeUsername = saved.username;
      }
      const lgsStats = calculateExamLGSScore(completedResult.subjectBreakdown);
      const turkeyPct = estimateTurkeyPercentile(lgsStats.score);
      const resultId = await submitExamResult({
        username: activeUsername,
        examMode: activeMode,
        examTitle: completedResult.title,
        score: lgsStats.score,
        totalNet: completedResult.net,
        correct: completedResult.correct,
        wrong: completedResult.wrong,
        blank: completedResult.blank,
        durationSeconds: completedResult.durationSeconds,
        turkceNet: lgsStats.subjectNets.turkce,
        matematikNet: lgsStats.subjectNets.matematik,
        fenNet: lgsStats.subjectNets['fen-bilimleri'],
        inkilapNet: lgsStats.subjectNets['inkilap-tarihi'],
        dinNet: lgsStats.subjectNets['din-kulturu'],
        ingilizceNet: lgsStats.subjectNets.ingilizce,
      });

      const allEntries = await fetchLeaderboard(activeMode);
      const ranked = keepBestPerStudent(allEntries);
      const myIdx = ranked.findIndex((item) => item.userId === user.uid);
      const rank = myIdx >= 0 ? myIdx + 1 : 1;
      const total = Math.max(1, ranked.length);
      const sitePct = computeSitePercentile(rank, total);

      setRankStanding({
        resultId,
        rank,
        total,
        sitePct,
        score: lgsStats.score,
        turkeyPct,
      });
    } catch (error) {
      setRankSubmitError(
        error instanceof Error
          ? error.message
          : 'Sonuç sıralamaya kaydedilemedi. Lütfen tekrar dene.'
      );
    } finally {
      setSubmittingRank(false);
    }
  };

  // Selection Hub
  if (!activeMode || !examBundle) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Etkileşimli Değerlendirme</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              Denemeler ve Branş Testleri
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Oturum bazlı karma deneme veya tek ders testi başlat. Sınav bitiminde 3 yanlış
              1 doğru kuralına göre netlerin hesaplanır ve çözümler açılır.
            </p>
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate({ name: 'mistakes' })}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300"
            >
              Yanlış Defteri ({progress.wrongQuestions.filter((q) => !q.mastered).length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {user && (
          <div className="mt-6">
            <StudentUsernameCard compact targetScore={progress.targetScore} />
          </div>
        )}

        {/* Featured 8. Sınıf İngilizce 2. Dinleme Sınavı (Video + PDF + İnteraktif) */}
        {onNavigate && (
          <div className="mt-8 rounded-2xl border border-amber-300/70 bg-gradient-to-br from-[#0F2D59] via-[#15396e] to-[#1e4b85] p-6 text-white shadow-sm sm:p-7 dark:border-amber-500/40">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wide text-amber-300 uppercase tabular-nums">
                  <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                  Yeni · Video + PDF + İnteraktif · 100 Puan · {LISTENING_EXAM_MEDIA.durationLabel}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {LISTENING_EXAM_MEDIA.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  {LISTENING_EXAM_MEDIA.subtitle}. Telefon konuşmasını videosuyla iki kez dinle,
                  bölüm geçişleriyle hızlıca tekrar et, öğrenci kâğıdını PDF olarak indir ve
                  Section A–B–C sorularını etkileşimli çözüp puanını hemen gör.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 shrink-0 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'ingilizce-listening-exam-1-2' })}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  İnteraktif Çöz &amp; İzle
                </button>
                <a
                  href={LISTENING_EXAM_MEDIA.pdfUrl}
                  download={LISTENING_EXAM_MEDIA.pdfDownloadName}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Öğrenci Kâğıdı PDF İndir
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Featured 8. Sınıf Genel Deneme – 1 (Canlı: Yeşil / Bitti: Mavi) */}
        {(() => {
          const info = getExamReleaseInfo('aralik-genel-1');
          const isLive = info.isLive;
          return (
            <div
              className={`mt-8 rounded-2xl border p-6 text-white sm:p-8 ${
                isLive
                  ? 'border-emerald-700/20 bg-[#064E3B]'
                  : 'border-[#0F2D59]/20 bg-[#0F2D59]'
              }`}
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p
                    className={`font-mono text-xs font-medium tracking-wide uppercase tabular-nums ${
                      isLive ? 'text-emerald-200' : 'text-blue-200'
                    }`}
                  >
                    {isLive
                      ? `Canlı Deneme · ${info.releaseLabel}’ye kadar · 90 Soru · Google Girişli`
                      : 'Süresi Bitti · 90 Soru · 10 Aralık’a Kadar · Tam LGS Formatı'}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    8. Sınıf Genel Deneme – 1
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isLive ? 'text-emerald-50' : 'text-blue-100'
                    }`}
                  >
                    10 Aralık’a kadar işlenen tüm konuları kapsayan 90 soruluk genel
                    deneme. Google hesabınla girip çözebilir, puanını, yüzdelik dilimini
                    ve ortak sıralamadaki yerini anında görebilirsin.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                      <p
                        className={`text-xs font-semibold ${
                          isLive ? 'text-emerald-100' : 'text-blue-100'
                        }`}
                      >
                        Sözel Bölüm (50 Soru · 75 dk)
                      </p>
                      <p className="mt-1 font-mono text-xs text-white/90 tabular-nums">
                        Türkçe 20 · İnkılap 10 · Din 10 · İngilizce 10
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                      <p
                        className={`text-xs font-semibold ${
                          isLive ? 'text-emerald-100' : 'text-blue-100'
                        }`}
                      >
                        Sayısal Bölüm (40 Soru · 80 dk)
                      </p>
                      <p className="mt-1 font-mono text-xs text-white/90 tabular-nums">
                        Matematik 20 · Fen Bilimleri 20
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startExam('aralik-genel-1')}
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold transition-colors whitespace-nowrap dark:bg-slate-900 ${
                      isLive
                        ? 'text-[#064E3B] hover:bg-emerald-50 dark:text-emerald-300'
                        : 'text-[#0F2D59] hover:bg-blue-50 dark:text-amber-400'
                    }`}
                  >
                    Genel Denemeyi Başlat
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'ranking', mode: 'aralik-genel-1' })}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                    >
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      Genel Sıralamayı Gör
                    </button>
                  )}
                  {info.answersLocked ? (
                    <p className="flex items-center justify-center gap-1 text-center text-[11px] text-emerald-100/90">
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      Cevaplar: {info.releaseLabel}
                    </p>
                  ) : (
                    <p className="text-center text-[11px] font-medium text-blue-100/90">
                      Süresi Bitti · Cevaplar Açık
                    </p>
                  )}
                </div>
              </div>

              {/* Yazdırılabilir PDF Kitapçıklar — Doğrudan Denemenin Altında */}
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="mb-3 text-xs font-semibold tracking-wide text-white/85 uppercase">
                  Yazdırılabilir PDF Kitapçıklar (Orijinal Şekiller · Optik Formlu)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href="/assets/aistudio/RLGS_Akademi_Sozel_Deneme_1_Guncel.pdf"
                    download="RLGS-Akademi-8-Sinif-Genel-Deneme-1-Sozel.pdf"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white transition-colors hover:bg-white/20"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="h-5 w-5 shrink-0 text-emerald-200" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">
                          Sözel Bölüm PDF Kitapçık
                        </p>
                        <p className="text-xs text-white/80 tabular-nums">
                          50 soru · 13 sayfa · Güncel sürüm
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-white/15 px-3 text-xs font-semibold text-white">
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      İndir
                    </span>
                  </a>

                  <a
                    href="/assets/aistudio/RLGS_Akademi_Sayisal_Deneme_1_Guncel.pdf"
                    download="RLGS-Akademi-8-Sinif-Genel-Deneme-1-Sayisal.pdf"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white transition-colors hover:bg-white/20"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="h-5 w-5 shrink-0 text-emerald-200" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">
                          Sayısal Bölüm PDF Kitapçık
                        </p>
                        <p className="text-xs text-white/80 tabular-nums">
                          40 soru · 12 sayfa · Güncel sürüm
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-white/15 px-3 text-xs font-semibold text-white">
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      İndir
                    </span>
                  </a>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Featured Yeni Nesil 1–2. Ünite Full General Mock Exam (Canlı: Yeşil / Bitti: Mavi) */}
        {(() => {
          const info = getExamReleaseInfo('yeni-nesil-1-2');
          const isLive = info.isLive;
          return (
            <div
              className={`mt-6 rounded-2xl border p-6 text-white sm:p-8 ${
                isLive
                  ? 'border-emerald-700/20 bg-[#064E3B]'
                  : 'border-[#0F2D59]/20 bg-[#0F2D59]'
              }`}
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p
                    className={`font-mono text-xs font-medium tracking-wide uppercase tabular-nums ${
                      isLive ? 'text-emerald-200' : 'text-blue-200'
                    }`}
                  >
                    {isLive
                      ? `Canlı Deneme · ${info.releaseLabel}’ye kadar · 90 Soru · Yeni Nesil LGS`
                      : 'Süresi Bitti · 90 Soru · 1–2. Üniteler · Yeni Nesil LGS'}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Yeni Nesil 1–2. Ünite Genel Deneme
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isLive ? 'text-emerald-50' : 'text-blue-100'
                    }`}
                  >
                    Gerçek LGS tarzında grafik, kroki, veri tablosu, alıntı ve mesajlaşma
                    senaryolarıyla hazırlanmış tam sürüm deneme. Çok adımlı yorumlama ve
                    problem çözme becerini ölç.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                      <p
                        className={`text-xs font-semibold ${
                          isLive ? 'text-emerald-100' : 'text-blue-100'
                        }`}
                      >
                        Sözel Bölüm (50 Soru)
                      </p>
                      <p className="mt-1 font-mono text-xs text-white/90 tabular-nums">
                        Türkçe 20 · İnkılap 10 · Din 10 · İngilizce 10
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                      <p
                        className={`text-xs font-semibold ${
                          isLive ? 'text-emerald-100' : 'text-blue-100'
                        }`}
                      >
                        Sayısal Bölüm (40 Soru)
                      </p>
                      <p className="mt-1 font-mono text-xs text-white/90 tabular-nums">
                        Matematik 20 · Fen Bilimleri 20
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startExam('yeni-nesil-1-2')}
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold transition-colors whitespace-nowrap dark:bg-slate-900 ${
                      isLive
                        ? 'text-[#064E3B] hover:bg-emerald-50 dark:text-emerald-300'
                        : 'text-[#0F2D59] hover:bg-blue-50 dark:text-amber-400'
                    }`}
                  >
                    Yeni Nesil Denemeyi Başlat
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {onNavigate && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'ranking', mode: 'yeni-nesil-1-2' })}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                      >
                        <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                        Genel Sıralamayı Gör
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ name: 'exam-print', mode: 'yeni-nesil-1-2' })
                        }
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                      >
                        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                        PDF Yazdır
                      </button>
                    </>
                  )}
                  {info.answersLocked ? (
                    <p className="flex items-center justify-center gap-1 text-center text-[11px] text-emerald-100/90">
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      Cevaplar: {info.releaseLabel}
                    </p>
                  ) : (
                    <p className="text-center text-[11px] font-medium text-blue-100/90">
                      Süresi Bitti · Cevaplar Açık
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Featured Unit 1 Full General Mock Exam (Süresi Bitti: Mavi) */}
        <div className="mt-6 rounded-2xl border border-[#0F2D59]/20 bg-[#0F2D59] p-6 text-white sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wide text-blue-200 uppercase tabular-nums">
                Süresi Bitti · 90 Soru · 6 Ders · 1. Üniteler · Tam LGS Formatı
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                1. Ünite Genel Deneme
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Her dersin 1. ünitesini kapsayan tam sürüm deneme sınavı. Sözel ve Sayısal
                bölümleri tek oturumda çöz, ders bazlı net analizini ve ayrıntılı çözümleri anında gör.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <p className="text-xs font-semibold text-blue-100">
                    Sözel Bölüm (50 Soru)
                  </p>
                  <p className="mt-1 font-mono text-xs text-white/90 tabular-nums">
                    Türkçe 20 · İnkılap 10 · Din 10 · İngilizce 10
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <p className="text-xs font-semibold text-blue-100">
                    Sayısal Bölüm (40 Soru)
                  </p>
                  <p className="mt-1 font-mono text-xs text-white/90 tabular-nums">
                    Matematik 20 · Fen Bilimleri 20
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => startExam('genel-unite-1')}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#0F2D59] transition-colors hover:bg-blue-50 whitespace-nowrap dark:bg-slate-900 dark:text-amber-400"
              >
                Genel Denemeyi Başlat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'ranking', mode: 'genel-unite-1' })}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  Genel Sıralamayı Gör
                </button>
              )}
              <p className="text-center text-[11px] font-medium text-blue-100/90">
                Süresi Bitti · Cevaplar Açık
              </p>
            </div>
          </div>
        </div>

        {/* MEB Open-Ended Written Exams Hub (All 6 Subjects) */}
        {onNavigate && (
          <section className="mt-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  MEB Senaryoları · Açık Uçlu · 100 Puan
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
                  1. Dönem 2. Yazılı Örnekleri (Tüm Dersler)
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Her derste 3 farklı MEB senaryosu, örnek cevap anahtarı ve yazdırma desteği
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Fen Bilimleri (existing dedicated page) */}
              <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-800/70">
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-emerald-800 uppercase dark:text-emerald-300">
                    3 Senaryo · 100 Puan
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Fen Bilimleri
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Mevsimler, DNA ve Kalıtım, Basınç ile Madde ve Endüstri konularında
                    kazanım kodlu açık uçlu sorular.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'fen-written-exam-1-2' })}
                  className="mt-5 inline-flex h-9 w-fit items-center gap-1.5 rounded-lg bg-[#047857] px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  Yazılıyı Aç
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Türkçe, Matematik, İnkılap Tarihi, Din Kültürü, İngilizce */}
              {WRITTEN_EXAMS_1_2.map((exam) => {
                const subject = getSubjectBySlug(exam.subjectSlug);
                return (
                  <div
                    key={exam.id}
                    className={`flex flex-col justify-between rounded-xl border p-5 ${exam.theme.bannerBorder} ${exam.theme.bannerBg}`}
                  >
                    <div>
                      <p
                        className={`text-[11px] font-semibold tracking-wide uppercase ${exam.theme.bannerLabel}`}
                      >
                        {exam.scenarios.length} Senaryo · 100 Puan
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        {subject?.shortName ?? exam.examTitle}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {exam.bannerDescription}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: exam.routeName })}
                      className={`mt-5 inline-flex h-9 w-fit items-center gap-1.5 rounded-lg px-4 text-xs font-semibold text-white transition-colors whitespace-nowrap ${exam.theme.bannerButton}`}
                    >
                      Yazılıyı Aç
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Dedicated 7th Grade Section Entry */}
            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
                  Ayrı Bölüm · 7. Sınıf · Maarif Modeli (TYMM)
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  7. Sınıf Yeni Nesil Deneme (90 Soru) ve 1. Dönem 2. Yazılılar
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  Türkiye sıralamalı yeni nesil genel deneme ile tüm 6 ders için
                  3’er açık uçlu örnek yazılı (18 sınav, 100 puan).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'grade7-hub' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] whitespace-nowrap"
              >
                7. Sınıf Bölümünü Aç
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* Full & Session Mock Exams */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {(
            [
              {
                mode: 'karma-tum',
                meta: '6 Ders · 1–3. Ünite · 90 Soru',
                title: 'Tüm Dersler Karma Deneme',
                desc: 'İlk 3 üniteyi kapsayan tam LGS formatında deneme (Sözel 50 + Sayısal 40 soru).',
              },
              {
                mode: 'karma-sozel',
                meta: '1. Oturum · 1–3. Ünite · 50 Soru',
                title: 'Sözel Bölüm Denemesi',
                desc: 'Türkçe 20, İnkılap 10, Din 10 ve İngilizce 10 soruyla ilk 3 üniteyi ölç.',
              },
              {
                mode: 'karma-sayisal',
                meta: '2. Oturum · 1–3. Ünite · 40 Soru',
                title: 'Sayısal Bölüm Denemesi',
                desc: 'Matematik 20 ve Fen Bilimleri 20 soruyla ilk 3 ünite işlem ve yorum denemesi.',
              },
            ] as const
          ).map((card) => (
            <div
              key={card.mode}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <p className="font-mono text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {card.meta}
                </p>
                <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam(card.mode)}
                className="mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white transition-colors hover:bg-[#193d73]"
              >
                Denemeyi Başlat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Single Subject Branch Tests */}
        <h2 className="mt-12 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Branş Denemeleri
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Her ders için ilk 2 üniteden dengeli 20 soru (1. ünite: 10 soru · 2. ünite: 10 soru)
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => {
            const count = getBranchQuestions(subject.slug).length;
            return (
              <div
                key={subject.slug}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                    {subject.sessionLabel} · 1–2. Ünite · {count} soru
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {subject.shortName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => startExam(subject.slug)}
                  className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Çöz
                </button>
              </div>
            );
          })}
        </div>

        {/* Unit Practice Exams */}
        <h2 className="mt-12 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Ünite Denemeleri
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Tek üniteye odaklanan, çözümlü ve şekilli yeni nesil tarama denemeleri
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/70 dark:bg-slate-900">
            <div>
              <div className="h-1 w-10 rounded-full bg-[#047857]" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold text-[#047857] tabular-nums dark:text-emerald-400">
                Fen Bilimleri · 1. Ünite · {FEN_UNIT1_DENEME1_QUESTIONS.length} soru
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Mevsimler ve İklim · Deneme-1
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                MeteoAlarm, rüzgâr gülü, ıslak–kuru termometre, iklim grafiği ve eksen
                eğikliği yorum sorularıyla tam ünite provası.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('fen-1-deneme-1')}
              className="mt-4 inline-flex h-9 w-fit items-center gap-1.5 rounded-lg bg-[#047857] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#065f46]"
            >
              Denemeyi Başlat
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-white p-5 dark:border-blue-900/70 dark:bg-slate-900">
            <div>
              <div className="h-1 w-10 rounded-full bg-[#0F2D59]" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold text-[#0F2D59] tabular-nums dark:text-blue-400">
                Matematik · 1. Ünite · {MAT1_DENEME_1_QUESTIONS.length} soru
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Çarpanlar, Katlar ve Üslü İfadeler · Deneme-1
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                EBOB–EKOK problemleri, bilimsel gösterim, ondalık çözümleme ve şekilli üslü
                ifade sorularıyla tam ünite provası.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('mat-1-deneme-1')}
              className="mt-4 inline-flex h-9 w-fit items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
            >
              Denemeyi Başlat
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-amber-200 bg-white p-5 dark:border-amber-900/70 dark:bg-slate-900">
            <div>
              <div className="h-1 w-10 rounded-full bg-[#B45309]" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold text-[#B45309] tabular-nums dark:text-amber-400">
                Türkçe · 1. Ünite · {TR1_DENEME_1_QUESTIONS.length} soru
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Erdemler ve Fiilimsiler · Deneme-1
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Sözcükte–paragrafta anlam, söz sanatları, grafik yorumlama ve fiilimsi
                türleriyle tam ünite provası.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('tr-1-deneme-1')}
              className="mt-4 inline-flex h-9 w-fit items-center gap-1.5 rounded-lg bg-[#B45309] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#92400e]"
            >
              Denemeyi Başlat
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* History */}
        <div className="mt-12">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Geçmiş Sınav Kayıtlarım
          </h2>
          {progress.quizHistory.length === 0 ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Henüz tamamlanan bir deneme bulunmuyor. İlk denemeni çözdüğünde net ve
                doğruluk raporun burada listelenecek.
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-3">Tarih</th>
                    <th className="px-5 py-3">Deneme</th>
                    <th className="px-5 py-3 text-right">Doğru</th>
                    <th className="px-5 py-3 text-right">Yanlış</th>
                    <th className="px-5 py-3 text-right">Boş</th>
                    <th className="px-5 py-3 text-right">Net</th>
                    <th className="px-5 py-3 text-right">LGS Puanı</th>
                    <th className="px-5 py-3 text-right">Süre</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {progress.quizHistory.slice(0, 10).map((item) => {
                    const rowLocked = isAnswerKeyLocked(item.subjectSlug);
                    return (
                    <tr key={item.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap dark:text-slate-400">
                        {item.date}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                        {item.title}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-emerald-700 tabular-nums dark:text-emerald-400">
                        {rowLocked ? '—' : item.correct}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-red-700 tabular-nums dark:text-red-400">
                        {rowLocked ? '—' : item.wrong}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-500 tabular-nums dark:text-slate-400">
                        {rowLocked ? '—' : item.blank}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {rowLocked ? '—' : item.net.toFixed(2)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold text-[#0F2D59] tabular-nums dark:text-amber-400">
                        {typeof item.lgsScore === 'number'
                          ? formatScore(item.lgsScore)
                          : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-500 tabular-nums dark:text-slate-400">
                        {formatDuration(item.durationSeconds)}
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Single Google Login Gate for General Exams
  if (isRankedExamMode(activeMode) && (!authReady || profileLoading)) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Google hesabın kontrol ediliyor...
          </p>
        </div>
      </div>
    );
  }

  if (isRankedExamMode(activeMode) && !user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-xs sm:p-9 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2D59]/10 text-[#0F2D59] dark:bg-sky-400/15 dark:text-sky-300">
            <LogIn className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 font-mono text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
            Genel Deneme Girişi
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {examBundle.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Genel denemeye girmek ve sonucunu ortak sıralamada görmek için yalnızca{' '}
            <strong>Google hesabınla</strong> giriş yapabilirsin. Ek bir kayıt gerekmez.
          </p>

          {authError && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-300">
              {authError}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => void signInGoogle()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0F2D59] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#193d73]"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Google ile Giriş Yap
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveMode(null);
                setCompletedResult(null);
              }}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Geri Dön
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Result Report Screen
  if (completedResult) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Sınav Sonuç Raporu · {completedResult.date}
              </p>
              <h1 className="mt-1.5 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-slate-100">
                {completedResult.title}
              </h1>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeMode === 'aralik-genel-1' && (
                <>
                  <a
                    href="/assets/aistudio/RLGS_Akademi_Sozel_Deneme_1_Guncel.pdf"
                    download="RLGS-Akademi-8-Sinif-Genel-Deneme-1-Sozel.pdf"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Sözel PDF
                  </a>
                  <a
                    href="/assets/aistudio/RLGS_Akademi_Sayisal_Deneme_1_Guncel.pdf"
                    download="RLGS-Akademi-8-Sinif-Genel-Deneme-1-Sayisal.pdf"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Sayısal PDF
                  </a>
                </>
              )}
              {onNavigate &&
                (activeMode === 'yeni-nesil-1-2' ||
                  activeMode === 'yeni-nesil-7-sinif') && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ name: 'exam-print', mode: activeMode })
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    PDF Yazdır
                  </button>
                )}
              <button
                type="button"
                onClick={() => startExam(activeMode)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Tekrar Çöz
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveMode(null);
                  setCompletedResult(null);
                }}
                className="inline-flex h-10 items-center rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                Deneme Listesi
              </button>
            </div>
          </div>

          {isRankedExamMode(activeMode) && (() => {
            const isRanked = true;
            const answersLocked = isAnswerKeyLocked(activeMode);
            const lgsStats = calculateExamLGSScore(completedResult.subjectBreakdown);
            const turkeyPct = estimateTurkeyPercentile(lgsStats.score);
            return (
              <div className="mt-6 space-y-4">
                {/* LGS Sınav Sonuç Belgesi Kartı */}
                <div className="rounded-xl border border-[#0F2D59]/20 bg-[#0F2D59] p-6 text-white">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-blue-200 uppercase">
                        {activeMode === 'yeni-nesil-7-sinif'
                          ? '7. Sınıf Sınav Sonuç Belgesi (Tahmini)'
                          : 'LGS Sınav Sonuç Belgesi (Tahmini)'}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5">
                        <span className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                          {formatScore(lgsStats.score)}
                        </span>
                        <span className="text-sm text-blue-200">/ 500 Puan</span>
                      </div>
                      {answersLocked ? (
                        <p className="mt-1.5 text-xs text-blue-100 tabular-nums">
                          Çözüm Süresi: {formatDuration(completedResult.durationSeconds)} ·
                          Cevaplar: {getAnswerReleaseLabel(activeMode)}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-blue-100 tabular-nums">
                          Sözel Net: {lgsStats.sozelNet.toFixed(2)} · Sayısal Net:{' '}
                          {lgsStats.sayisalNet.toFixed(2)}
                        </p>
                      )}
                    </div>

                    <div className={`grid gap-3 ${isRanked ? 'grid-cols-2 sm:min-w-[290px]' : 'grid-cols-1 sm:min-w-[180px]'}`}>
                      <div className="rounded-lg border border-white/15 bg-white/10 p-3.5">
                        <p className="text-[11px] font-medium text-blue-100">
                          Tahmini TR Yüzdelik
                        </p>
                        <p className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
                          {formatPercentile(turkeyPct)}
                        </p>
                      </div>
                      {isRanked && (
                        <div className="rounded-lg border border-white/15 bg-white/10 p-3.5">
                          <p className="text-[11px] font-medium text-blue-100">
                            Site İçi Sıralama
                          </p>
                          <p className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
                            {rankStanding
                              ? `#${rankStanding.rank} / ${rankStanding.total}`
                              : 'Kayıtlı Değil'}
                          </p>
                          {rankStanding && (
                            <p className="mt-0.5 font-mono text-[11px] text-emerald-200 tabular-nums">
                              Dilim: {formatPercentile(rankStanding.sitePct)}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Username & Publish to Shared Leaderboard (only for ranked modes) */}
                {isRanked && (rankStanding ? (
                  <div className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-800/70">
                    <div>
                      <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                        Sonucun ortak sıralamaya kaydedildi!
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-900 tabular-nums dark:text-emerald-200">
                        {profile?.username} olarak{' '}
                        <strong>
                          {rankStanding.total} öğrenci arasında {rankStanding.rank}.
                          sıra ({formatPercentile(rankStanding.sitePct)})
                        </strong>
                        .
                      </p>
                    </div>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'ranking', mode: activeMode })}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
                      >
                        <Trophy className="h-4 w-4" aria-hidden="true" />
                        Sıralama Tablosunu Aç
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {user && (
                      <>
                        <StudentUsernameCard
                          compact
                          targetScore={progress.targetScore}
                          heading="Sıralama Kullanıcı Adın"
                        />
                        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/70">
                          <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                            <strong>{profile?.username ?? user.displayName ?? 'Google Hesabı'}</strong>{' '}
                          olarak{' '}
                          <strong className="font-mono tabular-nums">
                            {formatScore(lgsStats.score)}
                          </strong>{' '}
                          puanını ve tahmini{' '}
                          <strong className="font-mono tabular-nums">
                            {formatPercentile(turkeyPct)}
                          </strong>{' '}
                          dilimini tek tıkla ortak sıralamaya kaydet.
                        </p>
                        <button
                          type="button"
                          disabled={submittingRank}
                          onClick={() => void handlePublishToLeaderboard()}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white transition-colors hover:bg-[#193d73] disabled:opacity-60 whitespace-nowrap shrink-0"
                        >
                          <Trophy className="h-4 w-4" aria-hidden="true" />
                          {submittingRank ? 'Kaydediliyor...' : 'Sıralamaya Kaydet'}
                        </button>
                      </div>
                      </>
                    )}
                    {rankSubmitError && (
                      <p className="text-xs font-medium text-red-700 dark:text-red-400">{rankSubmitError}</p>
                    )}
                  </div>
                ))}
              </div>
            );
          })()}

          {(() => {
            const answersLocked = isAnswerKeyLocked(activeMode);
            const isRanked = isRankedExamMode(activeMode);
            const lgsStats = isRanked
              ? calculateExamLGSScore(completedResult.subjectBreakdown)
              : null;
            const turkeyPct = lgsStats ? estimateTurkeyPercentile(lgsStats.score) : null;
            const examShareUrl =
              typeof window !== 'undefined'
                ? `${window.location.origin}/denemeler${activeMode ? `/${activeMode}` : ''}`
                : `/denemeler${activeMode ? `/${activeMode}` : ''}`;

            const shareText = isRanked && lgsStats
              ? answersLocked
                ? `RLGS Akademi'de "${completedResult.title}" sınavından tahmini ${formatScore(lgsStats.score)} / 500 puan aldım${turkeyPct !== null ? ` (${formatPercentile(turkeyPct)})` : ''}! Sen kaç yaparsın?`
                : `RLGS Akademi'de "${completedResult.title}" sınavından ${formatScore(lgsStats.score)} / 500 puan (${completedResult.net.toFixed(2)} net) yaptım! Sen kaç yaparsın?`
              : `RLGS Akademi'de "${completedResult.title}" testinde ${completedResult.correct} doğru, ${completedResult.wrong} yanlış (${completedResult.net.toFixed(2)} net) yaptım! Sen kaç yaparsın?`;

            const handleDownloadCard = async () => {
              setDownloadingCard(true);
              try {
                const stats = isRanked && lgsStats
                  ? answersLocked
                    ? [
                        {
                          label: 'TR Yüzdelik',
                          value: turkeyPct !== null ? formatPercentile(turkeyPct) : '-',
                        },
                        {
                          label: 'Sıralama',
                          value: rankStanding
                            ? `#${rankStanding.rank}/${rankStanding.total}`
                            : 'Hazır',
                        },
                        {
                          label: 'Süre',
                          value: formatDuration(completedResult.durationSeconds),
                        },
                      ]
                    : [
                        { label: 'Toplam Net', value: completedResult.net.toFixed(2) },
                        {
                          label: 'Doğru / Yanlış',
                          value: `${completedResult.correct}D ${completedResult.wrong}Y`,
                        },
                        {
                          label: 'TR Yüzdelik',
                          value: turkeyPct !== null ? formatPercentile(turkeyPct) : '-',
                        },
                      ]
                  : [
                      { label: 'Doğru', value: String(completedResult.correct) },
                      { label: 'Yanlış', value: String(completedResult.wrong) },
                      {
                        label: 'Süre',
                        value: formatDuration(completedResult.durationSeconds),
                      },
                    ];

                await downloadScoreCardPng({
                  eyebrow: isRanked ? 'Sınav Sonuç Belgesi' : 'Deneme Başarı Kartı',
                  title: completedResult.title,
                  heroValue:
                    isRanked && lgsStats
                      ? formatScore(lgsStats.score)
                      : completedResult.net.toFixed(2),
                  heroUnit: isRanked && lgsStats ? '/ 500 Tahmini Puan' : 'Toplam Net',
                  stats,
                  footerNote: 'Ben çözdüm, sıra sende — sen kaç yaparsın?',
                  fileName: `rlgs-akademi-${activeMode ?? 'sonuc'}.png`,
                });
              } finally {
                setDownloadingCard(false);
              }
            };

            return (
              <div className="mt-6 rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 sm:p-5 dark:border-amber-800/60 dark:bg-amber-950/25">
                <ShareBar
                  label="Başarını Arkadaşlarınla Paylaş"
                  title={`RLGS Akademi — ${completedResult.title}`}
                  text={shareText}
                  url={examShareUrl}
                  onDownloadCard={handleDownloadCard}
                  downloading={downloadingCard}
                  downloadLabel="Başarı Kartı İndir (PNG)"
                />
              </div>
            );
          })()}

          {isAnswerKeyLocked(activeMode) ? (
            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-start dark:border-amber-800/70 dark:bg-amber-950/35">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-white text-amber-700 dark:border-amber-800/70 dark:bg-slate-900 dark:text-amber-400">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  Cevap Anahtarı ve Çözümler Henüz Açıklanmadı
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-amber-900 dark:text-amber-200">
                  {activeMode === 'aralik-genel-1'
                    ? '8. Sınıf Genel Deneme – 1’in doğru–yanlış sayıları, ders bazlı netleri ve ayrıntılı çözümleri '
                    : activeMode === 'yeni-nesil-7-sinif'
                      ? '7. Sınıf Yeni Nesil Genel Deneme’nin doğru–yanlış sayıları, ders bazlı netleri ve ayrıntılı çözümleri '
                      : 'Yeni Nesil 1–2. Ünite Genel Deneme’nin doğru–yanlış sayıları, ders bazlı netleri ve ayrıntılı çözümleri '}
                  <strong>{getAnswerReleaseLabel(activeMode)}</strong> tarihinde
                  açılacaktır. Şu an yalnızca puanını, yüzdelik dilimini ve Türkiye
                  geneli ortak sıralamadaki yerini görebilirsin.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Toplam Net</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {completedResult.net.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">Doğru</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                    {completedResult.correct}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-red-700 dark:text-red-400">Yanlış</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-red-700 tabular-nums dark:text-red-400">
                    {completedResult.wrong}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Boş</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                    {completedResult.blank}
                  </p>
                </div>
                <div className="col-span-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:col-span-1 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Süre</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {formatDuration(completedResult.durationSeconds)}
                  </p>
                </div>
              </div>

              {/* Subject Breakdown Table */}
              <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                    <tr>
                      <th className="px-4 py-2.5">Ders</th>
                      <th className="px-4 py-2.5 text-right">Soru</th>
                      <th className="px-4 py-2.5 text-right">Doğru</th>
                      <th className="px-4 py-2.5 text-right">Yanlış</th>
                      <th className="px-4 py-2.5 text-right">Boş</th>
                      <th className="px-4 py-2.5 text-right">Net</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {Object.entries(completedResult.subjectBreakdown).map(([slug, data]) => {
                      return (
                        <tr key={slug}>
                          <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                            {getModeSubjectLabel(activeMode, slug)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-slate-600 tabular-nums dark:text-slate-400">
                            {data.total}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-emerald-700 tabular-nums dark:text-emerald-400">
                            {data.correct}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-red-700 tabular-nums dark:text-red-400">
                            {data.wrong}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-slate-500 tabular-nums dark:text-slate-400">
                            {data.blank}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                            {calculateLGSNet(data.correct, data.wrong).toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Question Review (hidden while answer key is locked) */}
        {!isAnswerKeyLocked(activeMode) && (
        <>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Soru Çözümleri ve İnceleme
            </h2>
            {onNavigate && completedResult.wrong > 0 && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'mistakes' })}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-100 whitespace-nowrap dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300"
              >
                Yanlışlar Deftere Eklendi ({completedResult.wrong})
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          {examBundle.questions.length > 30 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  reviewFilter === 'all'
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                Tümü ({examBundle.questions.length})
              </button>
              {Object.keys(completedResult.subjectBreakdown).map((slug) => {
                const sSlug = slug as SubjectSlug;
                const count = completedResult.subjectBreakdown[slug].total;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => setReviewFilter(sSlug)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      reviewFilter === sSlug
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {getModeSubjectLabel(activeMode, slug)} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="mt-4 space-y-4">
          {examBundle.questions
            .map((q, idx) => ({ q, idx }))
            .filter(({ q }) => reviewFilter === 'all' || q.subjectSlug === reviewFilter)
            .map(({ q, idx }) => {
              const chosen = answers[q.id];
              const isBlank = chosen === undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-500 tabular-nums dark:text-slate-400">
                    Soru {idx + 1} · {getModeSubjectLabel(activeMode, q.subjectSlug)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isBlank
                        ? 'text-slate-600 dark:text-slate-400'
                        : isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {isCorrect && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                    {!isBlank && !isCorrect && (
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isBlank ? 'Boş Bırakıldı' : isCorrect ? 'Doğru' : 'Yanlış'}
                  </span>
                </div>

                {q.context && (
                  <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {q.context}
                  </p>
                )}

                {q.visual && <QuestionVisualBlock visual={q.visual} />}

                <p className="mt-2.5 whitespace-pre-line text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <span>
                    Doğru Cevap:{' '}
                    <strong className="text-emerald-800 dark:text-emerald-300">
                      {OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                    </strong>
                  </span>
                  {!isBlank && !isCorrect && (
                    <span>
                      Senin Cevabın:{' '}
                      <strong className="text-red-700 dark:text-red-400">
                        {OPTION_LETTERS[chosen]}) {q.options[chosen]}
                      </strong>
                    </span>
                  )}
                </div>

                <p className="mt-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
        </>
        )}
      </div>
    );
  }

  // Active Exam Runner
  const currentQuestion = examBundle.questions[currentIndex];
  const currentSubjectLabel = getModeSubjectLabel(activeMode, currentQuestion.subjectSlug);
  const selectedOption = answers[currentQuestion.id];
  const isFlagged = !!flagged[currentQuestion.id];
  const answeredTotal = Object.keys(answers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <button
            type="button"
            onClick={() => setActiveMode(null)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Denemelerden Çık
          </button>
          <h1 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {examBundle.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 dark:border-slate-800 dark:bg-slate-950">
            <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {formatDuration(elapsedSeconds)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((prev) => !prev)}
              aria-label={timerRunning ? 'Süreyi duraklat' : 'Süreyi başlat'}
              className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              {timerRunning ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirmFinish(true)}
            className="inline-flex h-9 items-center rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Sınavı Bitir ({answeredTotal}/{examBundle.questions.length})
          </button>
        </div>
      </div>

      {showConfirmFinish && (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-amber-800/70 dark:bg-amber-950/35">
          <p className="text-sm text-amber-950 dark:text-amber-100">
            Sınavı bitirmek istediğinize emin misiniz? Boş soru sayısı:{' '}
            <strong className="font-mono tabular-nums">
              {examBundle.questions.length - answeredTotal}
            </strong>
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowConfirmFinish(false)}
              className="h-9 rounded-lg border border-amber-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Devam Et
            </button>
            <button
              type="button"
              onClick={finishExam}
              className="h-9 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73]"
            >
              Sonucu Gör
            </button>
          </div>
        </div>
      )}

      {/* Main Split Stage */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                Soru {currentIndex + 1} / {examBundle.questions.length}
              </span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{currentSubjectLabel}</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{currentQuestion.difficulty}</span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlagged((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !prev[currentQuestion.id],
                }))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isFlagged
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/35 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              {isFlagged ? 'İncelemeye Alındı' : 'İncelemek İçin İşaretle'}
            </button>
          </div>

          {currentQuestion.context && (
            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
              {currentQuestion.context}
            </p>
          )}

          {currentQuestion.visual && (
            <QuestionVisualBlock visual={currentQuestion.visual} />
          )}

          <p
            className={`${
              currentQuestion.context || currentQuestion.visual ? 'mt-4' : 'mt-6'
            } whitespace-pre-line text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100`}
          >
            {currentQuestion.stem}
          </p>

          <div className="mt-6 space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const selected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: idx,
                    }))
                  }
                  className={`flex min-h-[48px] w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                    selected
                      ? 'border-[#0F2D59] bg-blue-50/60 font-medium text-slate-950 dark:bg-blue-950/30'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
                      selected
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => prev - 1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Önceki
              </button>

              {selectedOption !== undefined && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[currentQuestion.id];
                      return next;
                    })
                  }
                  className="inline-flex h-10 items-center rounded-lg px-3 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
                >
                  Seçimi Temizle
                </button>
              )}
            </div>

            {currentIndex < examBundle.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                Sonraki Soru
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmFinish(true)}
                className="inline-flex h-10 items-center rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                Sınavı Tamamla
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator Palette */}
        <aside className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Soru Gezgini
          </h2>
          <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {answeredTotal} yanıtlandı · {examBundle.questions.length - answeredTotal} boş
          </p>

          {examBundle.questions.length > 30 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(
                Array.from(
                  new Map(
                    examBundle.questions.map((q, idx) => [q.subjectSlug, idx])
                  ).entries()
                ).reduce<{ slug: SubjectSlug; firstIndex: number }[]>((acc, [slug]) => {
                  const firstIndex = examBundle.questions.findIndex(
                    (item) => item.subjectSlug === slug
                  );
                  if (firstIndex !== -1) acc.push({ slug, firstIndex });
                  return acc;
                }, [])
              ).map(({ slug, firstIndex }) => {
                const isActiveSubject = currentQuestion.subjectSlug === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => setCurrentIndex(firstIndex)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                      isActiveSubject
                        ? 'border-[#0F2D59] bg-blue-50 text-[#0F2D59] dark:bg-blue-950/40 dark:text-amber-400'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {getModeSubjectLabel(activeMode, slug)}
                  </button>
                );
              })}
            </div>
          )}

          <div
            className={`mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-5 ${
              examBundle.questions.length > 30
                ? 'max-h-[340px] overflow-y-auto pr-1'
                : ''
            }`}
          >
            {examBundle.questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              const isQFlagged = !!flagged[q.id];

              let btnClass = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
              if (isCurrent) {
                btnClass = 'border-[#0F2D59] bg-[#0F2D59] text-white';
              } else if (isQFlagged) {
                btnClass = 'border-amber-300 bg-amber-50 text-amber-900 dark:bg-amber-950/35 dark:text-amber-200';
              } else if (isAnswered) {
                btnClass = 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Soru ${idx + 1}${isAnswered ? ' (yanıtlandı)' : ''}${
                    isQFlagged ? ' (işaretlendi)' : ''
                  }`}
                  className={`flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-emerald-300 bg-emerald-50 dark:border-emerald-700/70 dark:bg-emerald-950/40" />
              <span>Yanıtlandı</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-amber-300 bg-amber-50 dark:bg-amber-950/35" />
              <span>İncelemek için işaretlendi</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              <span>Boş</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
