import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Swords,
  Trophy,
  XCircle,
} from 'lucide-react';
import { SUBJECTS, getSubjectBySlug } from '../data/subjects';
import {
  PageRoute,
  QuizQuestion,
  SubjectSlug,
  WrongQuestionRecord,
} from '../types/lgs';
import { recordStudyActivity } from '../utils/dailyStreak';
import {
  buildDuelUrl,
  parseDuelFromSearch,
  pickDuelQuestions,
  resolveDuelQuestions,
  sanitizeNickname,
} from '../utils/duel';
import { downloadScoreCardPng } from '../utils/scoreCard';
import ShareBar from './ShareBar';

interface DuelPageProps {
  onRecordWrongQuestions: (
    items: Omit<
      WrongQuestionRecord,
      'addedAt' | 'lastWrongAt' | 'wrongCount' | 'mastered'
    >[]
  ) => void;
  onNavigate: (route: PageRoute) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function DuelPage({
  onRecordWrongQuestions,
  onNavigate,
}: DuelPageProps) {
  const incomingDuel = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return parseDuelFromSearch(window.location.search);
  }, []);

  const [subjectChoice, setSubjectChoice] = useState<SubjectSlug | 'karma'>(
    incomingDuel?.subjectSlug ?? 'karma'
  );
  const [questionCount, setQuestionCount] = useState<5 | 10>(5);
  const [nickname, setNickname] = useState('');

  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(() =>
    incomingDuel ? resolveDuelQuestions(incomingDuel.questionIds) : []
  );
  const [isChallengeMode, setIsChallengeMode] = useState(Boolean(incomingDuel));
  const [duelTitle, setDuelTitle] = useState(
    incomingDuel?.title ?? 'Arkadaş Düellosu'
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const started = activeQuestions.length > 0;
  const currentQuestion = activeQuestions[activeIndex];

  const myCorrect = useMemo(
    () =>
      activeQuestions.reduce(
        (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
        0
      ),
    [activeQuestions, answers]
  );

  const handleStartNewDuel = () => {
    const picked = pickDuelQuestions({
      subjectSlug: subjectChoice,
      count: questionCount,
    });
    const subjectLabel =
      subjectChoice === 'karma'
        ? 'Karma LGS Düellosu'
        : `${getSubjectBySlug(subjectChoice)?.shortName ?? 'LGS'} Düellosu`;

    setActiveQuestions(picked);
    setIsChallengeMode(false);
    setDuelTitle(subjectLabel);
    setActiveIndex(0);
    setAnswers({});
    setFinished(false);

    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', '/duello');
    }
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);

    const answeredAll = activeQuestions.every(
      (q) => nextAnswers[q.id] !== undefined
    );
    if (answeredAll) {
      setFinished(true);
      recordStudyActivity();

      const wrongItems = activeQuestions
        .filter((q) => nextAnswers[q.id] !== q.correctIndex)
        .map((q) => ({
          id: q.id,
          subjectSlug: q.subjectSlug,
          unitId: q.unitId,
          sourceTitle: duelTitle,
          stem: q.stem,
          visual: q.visual,
          options: q.options,
          correctIndex: q.correctIndex,
          wrongChoiceIndex: nextAnswers[q.id],
          explanation: q.explanation,
        }));
      if (wrongItems.length > 0) {
        onRecordWrongQuestions(wrongItems);
      }
    }
  };

  const shareUrl = useMemo(() => {
    if (activeQuestions.length === 0) return '';
    return buildDuelUrl({
      questionIds: activeQuestions.map((q) => q.id),
      score: myCorrect,
      senderName: sanitizeNickname(nickname) || undefined,
      title: duelTitle,
      subjectSlug: subjectChoice === 'karma' ? undefined : subjectChoice,
    });
  }, [activeQuestions, myCorrect, nickname, duelTitle, subjectChoice]);

  const handleDownloadDuelCard = async () => {
    if (activeQuestions.length === 0) return;
    setDownloading(true);
    try {
      const senderScore = incomingDuel?.senderScore;
      const comparisonLabel =
        isChallengeMode && typeof senderScore === 'number'
          ? myCorrect > senderScore
            ? 'Kazandın!'
            : myCorrect === senderScore
              ? 'Berabere!'
              : 'Rövanş Zamanı!'
          : 'Meydan Okuma Hazır';

      await downloadScoreCardPng({
        eyebrow: 'Arkadaş Düellosu',
        title: duelTitle,
        heroValue: `${myCorrect}/${activeQuestions.length}`,
        heroUnit: 'Doğru Cevap',
        stats:
          isChallengeMode && typeof senderScore === 'number'
            ? [
                { label: 'Senin Skorun', value: `${myCorrect}` },
                { label: incomingDuel?.senderName ?? 'Rakip', value: `${senderScore}` },
                { label: 'Durum', value: comparisonLabel },
              ]
            : [
                { label: 'Doğru', value: `${myCorrect}` },
                { label: 'Yanlış', value: `${activeQuestions.length - myCorrect}` },
                {
                  label: 'Başarı',
                  value: `%${Math.round((myCorrect / activeQuestions.length) * 100)}`,
                },
              ],
        footerNote: 'Aynı soruları çöz, beni geçebilecek misin?',
        fileName: 'rlgs-akademi-duello-karti.png',
      });
    } finally {
      setDownloading(false);
    }
  };

  const senderScore = isChallengeMode ? incomingDuel?.senderScore : undefined;
  const resultHeadline =
    typeof senderScore === 'number'
      ? myCorrect > senderScore
        ? `Tebrikler! ${incomingDuel?.senderName ?? 'Rakibini'} geride bıraktın!`
        : myCorrect === senderScore
          ? `Berabere! ${incomingDuel?.senderName ?? 'Rakibinle'} aynı skoru yaptın.`
          : `${incomingDuel?.senderName ?? 'Rakibin'} bu turda önde — rövanş linki gönder!`
      : 'Düello tamamlandı! Şimdi bu linki arkadaşına gönder.';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-amber-400">
          <Swords className="h-4 w-4" aria-hidden="true" />
          Arkadaş Düellosu
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
          {isChallengeMode && incomingDuel
            ? `${incomingDuel.senderName} sana meydan okudu!`
            : 'Aynı Soruları Çöz, Skorunu Karşılaştır'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {isChallengeMode && incomingDuel
            ? typeof incomingDuel.senderScore === 'number'
              ? `${incomingDuel.title} · Geçmen gereken skor: ${incomingDuel.senderScore} / ${incomingDuel.questionIds.length} doğru.`
              : `${incomingDuel.title} · ${incomingDuel.questionIds.length} soruluk özel meydan okuma.`
            : 'Ders ve soru sayısını seç, soruları çöz ve oluşan özel bağlantıyı WhatsApp’tan arkadaşına gönder.'}
        </p>
      </div>

      {/* Setup Card when no duel is active */}
      {!started && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Yeni Düello Oluştur
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="duel-subject"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Ders Seçimi
              </label>
              <select
                id="duel-subject"
                value={subjectChoice}
                onChange={(e) =>
                  setSubjectChoice(e.target.value as SubjectSlug | 'karma')
                }
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="karma">Karma (Tüm LGS Dersleri)</option>
                {SUBJECTS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Soru Sayısı
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {([5, 10] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`h-11 rounded-xl border text-sm font-bold transition-colors ${
                      questionCount === cnt
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-500 dark:text-[#0F2D59]'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    {cnt} Soru
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="duel-nickname"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Adın veya Takma Adın (İsteğe bağlı)
            </label>
            <input
              id="duel-nickname"
              type="text"
              maxLength={24}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Örn: Zeynep"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Adın yalnızca paylaşacağın bağlantıda görünür, sunucuda saklanmaz.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleStartNewDuel}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-500 px-6 text-sm font-bold text-[#0F2D59] transition-colors hover:bg-amber-400"
            >
              Düelloyu Başlat
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'exams' })}
              className="inline-flex h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Tüm Denemeler
            </button>
          </div>
        </div>
      )}

      {/* Active Quiz */}
      {started && !finished && currentQuestion && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <p className="font-mono text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                Soru {activeIndex + 1} / {activeQuestions.length} ·{' '}
                {getSubjectBySlug(currentQuestion.subjectSlug)?.shortName ??
                  currentQuestion.subjectSlug}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {duelTitle}
                {typeof senderScore === 'number'
                  ? ` · Rakip: ${senderScore}/${activeQuestions.length}`
                  : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {activeQuestions.map((q, idx) => {
                const picked = answers[q.id];
                const isCorrect = picked !== undefined && picked === q.correctIndex;
                const isWrong = picked !== undefined && picked !== q.correctIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${idx + 1}. soru`}
                    className={`h-2.5 w-6 rounded-full ${
                      idx === activeIndex
                        ? 'ring-2 ring-[#0F2D59] ring-offset-1 dark:ring-amber-400 dark:ring-offset-slate-900'
                        : ''
                    } ${
                      isCorrect
                        ? 'bg-emerald-500'
                        : isWrong
                          ? 'bg-rose-500'
                          : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <p className="mt-5 whitespace-pre-line text-base leading-relaxed font-medium text-slate-900 dark:text-slate-100">
            {currentQuestion.stem}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {currentQuestion.options.map((opt, idx) => {
              const picked = answers[currentQuestion.id];
              const answered = picked !== undefined;
              const isCorrect = idx === currentQuestion.correctIndex;
              const isPicked = idx === picked;

              let cls =
                'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-[#0F2D59]/50 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-amber-400/50';
              if (answered) {
                if (isCorrect) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100';
                } else if (isPicked) {
                  cls =
                    'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100';
                } else {
                  cls =
                    'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={OPTION_LETTERS[idx]}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(currentQuestion.id, idx)}
                  className={`flex items-start justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${cls}`}
                >
                  <span className="flex items-start gap-2">
                    <span className="font-mono font-bold">
                      {OPTION_LETTERS[idx]})
                    </span>
                    <span>{opt}</span>
                  </span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  )}
                  {answered && isPicked && !isCorrect && (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>

          {answers[currentQuestion.id] !== undefined && (
            <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
              <p>
                <strong>Çözüm:</strong> {currentQuestion.explanation}
              </p>
              {activeIndex < activeQuestions.length - 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => prev + 1)}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73]"
                >
                  Sonraki Soru
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Results + Share */}
      {started && finished && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-[#0F2D59]/20 bg-[#0F2D59] p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <Trophy className="h-9 w-9 text-amber-400" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold tracking-wide text-amber-300 uppercase">
                  {duelTitle}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-white">
                  {resultHeadline}
                </h2>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 text-center">
                <p className="text-xs text-blue-100">Senin Skorun</p>
                <p className="mt-1 font-mono text-3xl font-extrabold text-amber-400 tabular-nums">
                  {myCorrect}/{activeQuestions.length}
                </p>
              </div>
              {typeof senderScore === 'number' && (
                <div className="rounded-xl border border-white/15 bg-white/10 p-4 text-center">
                  <p className="text-xs text-blue-100">
                    {incomingDuel?.senderName ?? 'Rakip'}
                  </p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-white tabular-nums">
                    {senderScore}/{activeQuestions.length}
                  </p>
                </div>
              )}
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 text-center">
                <p className="text-xs text-blue-100">Başarı Oranı</p>
                <p className="mt-1 font-mono text-3xl font-extrabold text-white tabular-nums">
                  %{Math.round((myCorrect / activeQuestions.length) * 100)}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5">
              <ShareBar
                variant="inverted"
                label={
                  isChallengeMode
                    ? 'Rövanş Linkini Paylaş'
                    : 'Arkadaşına Meydan Oku'
                }
                title={`RLGS Akademi — ${duelTitle}`}
                text={`${duelTitle} düellosunda ${myCorrect}/${activeQuestions.length} doğru yaptım! Aynı soruları çöz, beni geçebilecek misin?`}
                url={shareUrl}
                onDownloadCard={handleDownloadDuelCard}
                downloadLabel="Düello Kartı İndir (PNG)"
                downloading={downloading}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveQuestions([]);
                setIsChallengeMode(false);
                setFinished(false);
                setAnswers({});
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-bold text-[#0F2D59] hover:bg-amber-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Yeni Düello Kur
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'mistakes' })}
              className="inline-flex h-10 items-center rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Yanlış Defterini Gör
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
