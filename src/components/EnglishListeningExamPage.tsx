import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Loader2,
  NotebookPen,
  Play,
  RotateCcw,
  Sparkles,
  Video,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  LISTENING_EXAM_MEDIA,
  LISTENING_TRANSCRIPT,
  Q1_MAIN_IDEA,
  Q2_RECIPE_STEPS,
  Q3_BLANKS,
  Q4_TRUE_FALSE,
  Q5_OPEN_ENDED,
  Q6A_ADJECTIVE,
  Q6B_DETAIL,
  VIDEO_CHAPTERS,
  evaluateQ5SuggestedScore,
  evaluateQ6aIsMatch,
  evaluateQ6bSuggestedScore,
  normalizeEnglishToken,
} from '../data/englishListeningExam';
import { PageRoute } from '../types/lgs';

interface EnglishListeningExamPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface StoredExamState {
  studentName: string;
  studentClass: string;
  studentNumber: string;
  notes: string;
  q1: string;
  q2: Record<string, number | ''>;
  q3: Record<string, string>;
  q4: Record<string, 'T' | 'F' | ''>;
  q5: string;
  q6a: string;
  q6b: string;
  q5Score: number | null;
  q6aScore: number | null;
  q6bScore: number | null;
  evaluated: boolean;
}

const EMPTY_STATE: StoredExamState = {
  studentName: '',
  studentClass: '',
  studentNumber: '',
  notes: '',
  q1: '',
  q2: {},
  q3: {},
  q4: {},
  q5: '',
  q6a: '',
  q6b: '',
  q5Score: null,
  q6aScore: null,
  q6bScore: null,
  evaluated: false,
};

function loadSavedState(): StoredExamState {
  try {
    const raw = window.localStorage.getItem(LISTENING_EXAM_MEDIA.storageKey);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredExamState>;
    return {
      ...EMPTY_STATE,
      ...parsed,
      q2: parsed.q2 ?? {},
      q3: parsed.q3 ?? {},
      q4: parsed.q4 ?? {},
    };
  } catch {
    return EMPTY_STATE;
  }
}

export default function EnglishListeningExamPage({
  onNavigate,
}: EnglishListeningExamPageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const blobAbortRef = useRef<AbortController | null>(null);
  const videoBlobUrlRef = useRef<string | null>(null);
  const audioBlobUrlRef = useRef<string | null>(null);
  const autoFallbackAttemptedRef = useRef<{ video: boolean; audio: boolean }>({
    video: false,
    audio: false,
  });
  const [state, setState] = useState<StoredExamState>(() => loadSavedState());
  const [activeChapterId, setActiveChapterId] = useState<string>('intro');
  const [mediaMode, setMediaMode] = useState<'video' | 'audio'>('video');
  const [videoSrc, setVideoSrc] = useState<string>(LISTENING_EXAM_MEDIA.videoUrl);
  const [audioSrc, setAudioSrc] = useState<string>(LISTENING_EXAM_MEDIA.audioUrl);
  const [compatLoading, setCompatLoading] = useState(false);
  const [compatProgress, setCompatProgress] = useState<number | null>(null);
  const [compatActive, setCompatActive] = useState<{ video: boolean; audio: boolean }>({
    video: false,
    audio: false,
  });
  const [videoError, setVideoError] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const [videoKey, setVideoKey] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        LISTENING_EXAM_MEDIA.storageKey,
        JSON.stringify(state)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!showPdfModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPdfModal(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showPdfModal]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.setAttribute('webkit-playsinline', 'true');
    el.setAttribute('x-webkit-airplay', 'allow');
  }, [mediaMode, videoKey, videoSrc]);

  useEffect(() => {
    return () => {
      blobAbortRef.current?.abort();
      if (videoBlobUrlRef.current) {
        URL.revokeObjectURL(videoBlobUrlRef.current);
        videoBlobUrlRef.current = null;
      }
      if (audioBlobUrlRef.current) {
        URL.revokeObjectURL(audioBlobUrlRef.current);
        audioBlobUrlRef.current = null;
      }
    };
  }, []);

  const describeMediaError = (err: MediaError | null): string => {
    if (!err) return 'Medya akışı başlatılamadı.';
    switch (err.code) {
      case 1:
        return 'Oynatma durduruldu.';
      case 2:
        return 'Ağ bağlantısı sırasında kesinti oluştu.';
      case 3:
        return 'Medya dosyası çözümlenemedi.';
      case 4:
        return 'Tarayıcı bu akışı doğrudan açamadı.';
      default:
        return 'Medya akışı başlatılamadı.';
    }
  };

  const loadViaBlob = async (mode: 'video' | 'audio', autoPlayAfter = false) => {
    blobAbortRef.current?.abort();
    const controller = new AbortController();
    blobAbortRef.current = controller;

    const targetUrl =
      mode === 'audio' ? LISTENING_EXAM_MEDIA.audioUrl : LISTENING_EXAM_MEDIA.videoUrl;
    const mimeType = mode === 'audio' ? 'audio/mp4' : 'video/mp4';

    setCompatLoading(true);
    setCompatProgress(0);
    setErrorReason(null);
    if (mode === 'audio') setAudioError(false);
    else setVideoError(false);

    try {
      const response = await fetch(targetUrl, {
        credentials: 'same-origin',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentType = response.headers.get('content-type') ?? '';
      if (contentType.includes('text/html')) {
        throw new Error('INVALID_MIME');
      }

      const totalHeader = response.headers.get('content-length');
      const totalBytes = totalHeader ? Number(totalHeader) : 0;
      let blob: Blob;

      if (response.body && typeof response.body.getReader === 'function') {
        const reader = response.body.getReader();
        const chunks: BlobPart[] = [];
        let loaded = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            loaded += value.byteLength;
            if (totalBytes > 0) {
              setCompatProgress(Math.min(100, Math.round((loaded / totalBytes) * 100)));
            } else {
              setCompatProgress(null);
            }
          }
        }
        blob = new Blob(chunks, { type: mimeType });
      } else {
        const raw = await response.blob();
        blob = raw.type ? raw : new Blob([raw], { type: mimeType });
      }

      if (controller.signal.aborted) return;

      const objectUrl = URL.createObjectURL(blob);
      if (mode === 'audio') {
        if (audioBlobUrlRef.current) URL.revokeObjectURL(audioBlobUrlRef.current);
        audioBlobUrlRef.current = objectUrl;
        setAudioSrc(objectUrl);
      } else {
        if (videoBlobUrlRef.current) URL.revokeObjectURL(videoBlobUrlRef.current);
        videoBlobUrlRef.current = objectUrl;
        setVideoSrc(objectUrl);
      }

      setCompatActive((prev) => ({ ...prev, [mode]: true }));
      setCompatProgress(100);
      setVideoKey((k) => k + 1);

      if (autoPlayAfter) {
        window.setTimeout(() => {
          const el = mode === 'audio' ? audioRef.current : videoRef.current;
          if (el) {
            el.load();
            void el.play().catch(() => {});
          }
        }, 120);
      }
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') return;
      if (mode === 'audio') setAudioError(true);
      else setVideoError(true);
      setErrorReason('Uyumlu modda dosya indirilemedi. Doğrudan Aç bağlantısını deneyebilirsin.');
    } finally {
      if (blobAbortRef.current === controller) {
        blobAbortRef.current = null;
        setCompatLoading(false);
        setCompatProgress(null);
      }
    }
  };

  const handleMediaError = (mode: 'video' | 'audio') => {
    const el = mode === 'audio' ? audioRef.current : videoRef.current;
    const reason = describeMediaError(el?.error ?? null);

    // Automatically fall back once to in-browser Blob loading (fixes iOS Google App / Chrome WKWebView)
    if (!compatActive[mode] && !autoFallbackAttemptedRef.current[mode]) {
      autoFallbackAttemptedRef.current[mode] = true;
      void loadViaBlob(mode, false);
      return;
    }

    setErrorReason(reason);
    if (mode === 'audio') setAudioError(true);
    else setVideoError(true);
  };

  const getActiveMediaEl = (): HTMLMediaElement | null =>
    mediaMode === 'audio' ? audioRef.current : videoRef.current;

  const jumpToChapter = (seconds: number, chapterId: string) => {
    setActiveChapterId(chapterId);
    if (mediaMode === 'audio') setAudioError(false);
    else setVideoError(false);
    const el = getActiveMediaEl();
    if (!el) return;
    if (el.readyState < 1) {
      pendingSeekRef.current = seconds;
      el.load();
      void el.play().catch(() => {
        // Ignore autoplay restrictions
      });
      return;
    }
    try {
      el.currentTime = seconds;
      void el.play().catch(() => {
        // Ignore autoplay restrictions
      });
    } catch {
      pendingSeekRef.current = seconds;
    }
  };

  const handleMediaLoadedMetadata = () => {
    if (mediaMode === 'audio') setAudioError(false);
    else setVideoError(false);
    setErrorReason(null);
    const el = getActiveMediaEl();
    if (el && pendingSeekRef.current !== null) {
      const target = pendingSeekRef.current;
      pendingSeekRef.current = null;
      try {
        el.currentTime = target;
        void el.play().catch(() => {});
      } catch {
        // Ignore seek error
      }
    }
  };

  const handleRetryVideo = () => {
    blobAbortRef.current?.abort();
    setCompatLoading(false);
    setCompatProgress(null);
    setVideoError(false);
    setAudioError(false);
    setErrorReason(null);
    pendingSeekRef.current = null;
    autoFallbackAttemptedRef.current = { video: false, audio: false };
    setCompatActive({ video: false, audio: false });
    if (videoBlobUrlRef.current) {
      URL.revokeObjectURL(videoBlobUrlRef.current);
      videoBlobUrlRef.current = null;
    }
    if (audioBlobUrlRef.current) {
      URL.revokeObjectURL(audioBlobUrlRef.current);
      audioBlobUrlRef.current = null;
    }
    setVideoSrc(LISTENING_EXAM_MEDIA.videoUrl);
    setAudioSrc(LISTENING_EXAM_MEDIA.audioUrl);
    setVideoKey((k) => k + 1);
  };

  const handleClearCacheAndReload = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((k) => window.caches.delete(k)));
      }
    } catch {
      // Ignore cleanup errors
    }
    const url = new URL(window.location.href);
    url.searchParams.set('yenile', String(Date.now()));
    window.location.replace(url.toString());
  };

  const handleMediaTimeUpdate = () => {
    const el = getActiveMediaEl();
    if (!el) return;
    const t = el.currentTime;
    let current = VIDEO_CHAPTERS[0].id;
    for (const ch of VIDEO_CHAPTERS) {
      if (t >= ch.seconds) current = ch.id;
    }
    setActiveChapterId(current);
  };

  const q2Duplicates = useMemo(() => {
    const counts: Record<number, number> = {};
    Q2_RECIPE_STEPS.forEach((step) => {
      const val = state.q2[step.id];
      if (typeof val === 'number') {
        counts[val] = (counts[val] ?? 0) + 1;
      }
    });
    return new Set(
      Object.entries(counts)
        .filter(([, c]) => c > 1)
        .map(([n]) => Number(n))
    );
  }, [state.q2]);

  const grading = useMemo(() => {
    const q1Correct = state.q1 === Q1_MAIN_IDEA.correctKey;
    const q1Score = q1Correct ? Q1_MAIN_IDEA.points : 0;

    let q2CorrectCount = 0;
    Q2_RECIPE_STEPS.forEach((step) => {
      if (state.q2[step.id] === step.correctOrder) q2CorrectCount += 1;
    });
    const q2Score = q2CorrectCount * 3;

    let q3Score = 0;
    const q3Results: Record<string, boolean> = {};
    Q3_BLANKS.forEach((item) => {
      const val = normalizeEnglishToken(state.q3[item.id] ?? '');
      const isOk = item.accepted.includes(val);
      q3Results[item.id] = isOk;
      if (isOk) q3Score += item.points;
    });

    let q4Score = 0;
    const q4Results: Record<string, boolean> = {};
    Q4_TRUE_FALSE.forEach((item) => {
      const isOk = state.q4[item.id] === item.correct;
      q4Results[item.id] = isOk;
      if (isOk) q4Score += item.points;
    });

    const suggestedQ5 = evaluateQ5SuggestedScore(state.q5);
    const q6aMatched = evaluateQ6aIsMatch(state.q6a);
    const suggestedQ6a = q6aMatched ? Q6A_ADJECTIVE.points : 0;
    const suggestedQ6b = evaluateQ6bSuggestedScore(state.q6b);

    const q5Score = state.q5Score !== null ? state.q5Score : suggestedQ5;
    const q6aScore = state.q6aScore !== null ? state.q6aScore : suggestedQ6a;
    const q6bScore = state.q6bScore !== null ? state.q6bScore : suggestedQ6b;

    const sectionA = q1Score + q2Score;
    const sectionB = q3Score + q4Score;
    const sectionC = q5Score + q6aScore + q6bScore;
    const total = sectionA + sectionB + sectionC;

    return {
      q1Correct,
      q1Score,
      q2CorrectCount,
      q2Score,
      q3Results,
      q3Score,
      q4Results,
      q4Score,
      suggestedQ5,
      q6aMatched,
      suggestedQ6a,
      suggestedQ6b,
      q5Score,
      q6aScore,
      q6bScore,
      sectionA,
      sectionB,
      sectionC,
      total,
    };
  }, [state]);

  const answeredCount = useMemo(() => {
    let count = 0;
    if (state.q1) count += 1;
    if (Q2_RECIPE_STEPS.every((s) => typeof state.q2[s.id] === 'number')) count += 1;
    if (Q3_BLANKS.every((b) => (state.q3[b.id] ?? '').trim().length > 0)) count += 1;
    if (Q4_TRUE_FALSE.every((t) => state.q4[t.id] === 'T' || state.q4[t.id] === 'F'))
      count += 1;
    if (state.q5.trim().length > 0) count += 1;
    if (state.q6a.trim().length > 0 && state.q6b.trim().length > 0) count += 1;
    return count;
  }, [state]);

  const handleEvaluate = () => {
    setState((prev) => ({
      ...prev,
      evaluated: true,
      q5Score:
        prev.q5Score !== null ? prev.q5Score : evaluateQ5SuggestedScore(prev.q5),
      q6aScore:
        prev.q6aScore !== null
          ? prev.q6aScore
          : evaluateQ6aIsMatch(prev.q6a)
            ? Q6A_ADJECTIVE.points
            : 0,
      q6bScore:
        prev.q6bScore !== null ? prev.q6bScore : evaluateQ6bSuggestedScore(prev.q6b),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setState(EMPTY_STATE);
    setConfirmReset(false);
    try {
      window.localStorage.removeItem(LISTENING_EXAM_MEDIA.storageKey);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Top Back Navigation */}
      <button
        type="button"
        onClick={() => onNavigate({ name: 'exams' })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Denemeler bölümüne dön
      </button>

      {/* Hero Header */}
      <header className="mt-4 overflow-hidden rounded-2xl border border-[#0F2D59]/15 bg-[#0F2D59] p-6 text-white sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-wide text-amber-300 uppercase">
              <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
              Video · PDF · İnteraktif · 100 Puan · {LISTENING_EXAM_MEDIA.durationLabel}
            </p>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {LISTENING_EXAM_MEDIA.title}
            </h1>
            <p className="mt-1 text-sm font-medium text-blue-100">
              {LISTENING_EXAM_MEDIA.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/95">
              Telefon konuşmasını iki kez dinle, not al ve aşağıdaki etkileşimli soruları
              yanıtla. İstersen öğrenci kâğıdını PDF olarak inceleyip indirebilirsin.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:flex-col lg:items-stretch shrink-0">
            <button
              type="button"
              onClick={() => setShowPdfModal(true)}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Öğrenci Kâğıdı PDF Önizle
            </button>
            <a
              href={LISTENING_EXAM_MEDIA.pdfUrl}
              download={LISTENING_EXAM_MEDIA.pdfDownloadName}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              PDF İndir (2 Sayfa)
            </a>
          </div>
        </div>
      </header>

      {/* Evaluation Score Summary (shown after submitting) */}
      {state.evaluated && (
        <section
          aria-live="polite"
          className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-6 dark:border-emerald-800/80 dark:bg-emerald-950/35"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-emerald-800 uppercase dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Sınav Değerlendirme Özeti
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums dark:text-slate-100">
                Toplam Puan: {grading.total} / 100
              </h2>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                Bölüm A ve B otomatik puanlandı. Bölüm C açık uçlu olduğu için anahtar
                kelime önerisi uygulandı; aşağıdan puanlarını öğretmen rubricine göre
                düzenleyebilirsin.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    evaluated: false,
                  }))
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-200 dark:hover:bg-slate-800"
              >
                Cevapları Düzenle
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Sıfırla
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-800/60 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Section A · Main Idea
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {grading.sectionA} / 30
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-800/60 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Section B · Specific Info
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {grading.sectionB} / 30
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-800/60 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Section C · Inference
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {grading.sectionC} / 40
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Video Player Section */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Dinleme Sınavı Videosu ve Sesi
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              iPhone ve mobilde hızlı yükleme için video veya sadece ses modunu seçebilirsin.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  blobAbortRef.current?.abort();
                  setCompatLoading(false);
                  setCompatProgress(null);
                  setErrorReason(null);
                  setMediaMode('video');
                  pendingSeekRef.current = null;
                }}
                className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-colors ${
                  mediaMode === 'video'
                    ? 'bg-[#0F2D59] text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                Video
              </button>
              <button
                type="button"
                onClick={() => {
                  blobAbortRef.current?.abort();
                  setCompatLoading(false);
                  setCompatProgress(null);
                  setErrorReason(null);
                  setMediaMode('audio');
                  pendingSeekRef.current = null;
                }}
                className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-colors ${
                  mediaMode === 'audio'
                    ? 'bg-[#0F2D59] text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                Sadece Ses (2 MB)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {showTranscript ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {showTranscript ? 'Dinleme Metnini Gizle' : 'Dinleme Metnini Göster'}
            </button>
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
              Not Alanı
              {showNotes ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              disabled={compatLoading}
              onClick={() => void loadViaBlob(mediaMode, true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100 disabled:opacity-60 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50"
            >
              {compatLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {compatLoading
                ? compatProgress !== null
                  ? `Yükleniyor %${compatProgress}`
                  : 'Yükleniyor...'
                : compatActive[mediaMode]
                  ? 'Uyumlu Mod Açık'
                  : 'Uyumlu Mod'}
            </button>
            <a
              href={
                mediaMode === 'audio'
                  ? LISTENING_EXAM_MEDIA.audioUrl
                  : LISTENING_EXAM_MEDIA.videoUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Doğrudan Aç
            </a>
            <a
              href={
                mediaMode === 'audio'
                  ? LISTENING_EXAM_MEDIA.audioUrl
                  : LISTENING_EXAM_MEDIA.videoUrl
              }
              download={
                mediaMode === 'audio'
                  ? '8-Sinif-Ingilizce-2-Dinleme-Sinavi.m4a'
                  : '8-Sinif-Ingilizce-2-Dinleme-Sinavi.mp4'
              }
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {mediaMode === 'audio' ? 'Sesi İndir' : 'MP4 İndir'}
            </a>
          </div>
        </div>

        {compatLoading && (
          <div className="flex items-center gap-3 border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs font-medium text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
            <span>
              Google / iPhone uyumlu modda yükleniyor
              {compatProgress !== null ? ` (%${compatProgress})` : ''}...
            </span>
          </div>
        )}

        {mediaMode === 'video' ? (
          <div className="relative bg-slate-950">
            <video
              key={`video-${videoKey}`}
              ref={videoRef}
              src={videoSrc}
              poster={LISTENING_EXAM_MEDIA.posterUrl}
              controls
              playsInline
              preload="metadata"
              onLoadedMetadata={handleMediaLoadedMetadata}
              onCanPlay={() => {
                setVideoError(false);
                setErrorReason(null);
              }}
              onError={() => handleMediaError('video')}
              onTimeUpdate={handleMediaTimeUpdate}
              className="aspect-video w-full bg-slate-950"
              aria-label="8. Sınıf İngilizce 2. Dinleme Sınavı Videosu"
            >
              Tarayıcınız video oynatmayı desteklemiyor. Videoyu{' '}
              <a
                href={LISTENING_EXAM_MEDIA.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                buradan açabilirsiniz
              </a>
              .
            </video>

            {videoError && (
              <div className="flex flex-col items-center justify-center gap-3 border-t border-slate-800 bg-slate-900 px-5 py-6 text-center text-white">
                <p className="max-w-lg text-sm font-medium text-slate-100">
                  {errorReason ? `${errorReason} ` : ''}iPhone Google/Chrome
                  tarayıcısında videoyu doğrudan açmak için{' '}
                  <strong>Doğrudan Aç</strong>, hızlı dinlemek için{' '}
                  <strong>Sadece Ses (2 MB)</strong> seçeneğini kullanabilirsin.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={LISTENING_EXAM_MEDIA.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-amber-400 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Videoyu Doğrudan Aç
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMediaMode('audio');
                      setVideoError(false);
                      setErrorReason(null);
                      void loadViaBlob('audio', true);
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300/60 bg-amber-400/15 px-4 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Sadece Sesi Aç (2 MB)
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleClearCacheAndReload()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Önbelleği Temizle &amp; Yenile
                  </button>
                  <button
                    type="button"
                    onClick={handleRetryVideo}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    Tekrar Dene
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-slate-900 px-5 py-6 text-white">
            <div className="mx-auto flex max-w-2xl flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                  <Headphones className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">
                    Sadece Ses Modu (iPhone &amp; Mobil Hızlı Oynatıcı)
                  </p>
                  <p className="text-xs text-slate-300">
                    Sınavın tam 12:44 ses kaydı · Yalnızca 2,1 MB · Bölüm geçişleriyle
                    uyumlu
                  </p>
                </div>
              </div>
              <audio
                key={`audio-${videoKey}`}
                ref={audioRef}
                src={audioSrc}
                controls
                preload="metadata"
                onLoadedMetadata={handleMediaLoadedMetadata}
                onCanPlay={() => {
                  setAudioError(false);
                  setErrorReason(null);
                }}
                onError={() => handleMediaError('audio')}
                onTimeUpdate={handleMediaTimeUpdate}
                className="w-full"
                aria-label="8. Sınıf İngilizce 2. Dinleme Sınavı Ses Kaydı"
              >
                Tarayıcınız ses oynatmayı desteklemiyor.{' '}
                <a
                  href={LISTENING_EXAM_MEDIA.audioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ses kaydını doğrudan aç
                </a>
                .
              </audio>
              {audioError && (
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-950/40 px-3 py-2 text-xs text-rose-100">
                  <span>{errorReason ?? 'Ses dosyası açılamadı.'}</span>
                  <a
                    href={LISTENING_EXAM_MEDIA.audioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    Doğrudan aç
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleClearCacheAndReload()}
                    className="font-semibold underline"
                  >
                    Önbelleği temizle ve yenile
                  </button>
                  <a
                    href={LISTENING_EXAM_MEDIA.audioUrl}
                    download="8-Sinif-Ingilizce-2-Dinleme-Sinavi.m4a"
                    className="font-semibold underline"
                  >
                    M4A indir
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Chapter Quick-Jump Buttons */}
        <div className="flex flex-wrap gap-2 border-t border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          {VIDEO_CHAPTERS.map((ch) => {
            const isActive = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.seconds, ch.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                  isActive
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                    : ch.highlight
                      ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{ch.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive
                      ? 'text-white/80 dark:text-slate-900/75'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {ch.timeLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible Transcript */}
        {showTranscript && (
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-5 dark:border-slate-800 dark:bg-slate-950/80">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2D59] uppercase tracking-wide dark:text-amber-400">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Dinleme Metni (Tapescript)
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Sınav pratiği için önce metni açmadan dinlemeni öneririz.
            </p>
            <div className="mt-4 space-y-2">
              {LISTENING_TRANSCRIPT.map((line, i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-0.5 rounded-lg px-3 py-2 text-sm sm:flex-row sm:gap-3 ${
                    line.speaker === 'SFX'
                      ? 'bg-slate-200/70 italic text-slate-600 dark:bg-slate-800/80 dark:text-slate-400'
                      : line.speaker === 'Emma'
                        ? 'bg-blue-50/90 text-slate-800 dark:bg-blue-950/35 dark:text-slate-200'
                        : line.speaker === 'Jack'
                          ? 'bg-amber-50/90 text-slate-800 dark:bg-amber-950/30 dark:text-slate-200'
                          : 'bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {line.speaker !== 'SFX' && (
                    <span className="w-16 shrink-0 font-bold text-[#0F2D59] dark:text-amber-300">
                      {line.speaker}:
                    </span>
                  )}
                  <span className="leading-relaxed">{line.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Collapsible Notes Scratchpad */}
        {showNotes && (
          <div className="border-t border-slate-200 bg-amber-50/50 px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <label
              htmlFor="listening-notes"
              className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              Dinlerken Not Al (Otomatik kaydedilir)
            </label>
            <textarea
              id="listening-notes"
              rows={4}
              value={state.notes}
              onChange={(e) =>
                setState((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Örn: 3 bananas, 2 eggs, 1 cup milk, 1 cup flour, 2 min each side, honey, guitar lesson at 6, call back at 8..."
              className="mt-2 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:outline-none focus:ring-2 focus:ring-[#0F2D59]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        )}
      </section>

      {/* Inline Reset Confirmation */}
      {confirmReset && (
        <div
          role="alertdialog"
          aria-labelledby="reset-confirm-title"
          className="mt-6 flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-rose-800/80 dark:bg-rose-950/40"
        >
          <p
            id="reset-confirm-title"
            className="text-sm font-medium text-rose-900 dark:text-rose-200"
          >
            Tüm cevapların, notların ve değerlendirme puanların sıfırlanacak. Emin misin?
          </p>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-8 items-center rounded-lg bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Evet, Sıfırla
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="inline-flex h-8 items-center rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Vazgeç
            </button>
          </div>
        </div>
      )}

      {/* Interactive Exam Sheet */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleEvaluate();
        }}
        className="mt-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Student Info Bar */}
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="sm:col-span-2">
            <label
              htmlFor="stu-name"
              className="block text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400"
            >
              Name & Surname
            </label>
            <input
              id="stu-name"
              type="text"
              value={state.studentName}
              onChange={(e) =>
                setState((prev) => ({ ...prev, studentName: e.target.value }))
              }
              placeholder="Adın Soyadın"
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="stu-class"
              className="block text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400"
            >
              Class
            </label>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                8 /
              </span>
              <input
                id="stu-class"
                type="text"
                value={state.studentClass}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, studentClass: e.target.value }))
                }
                placeholder="A"
                className="h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="stu-num"
              className="block text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400"
            >
              Number · Score
            </label>
            <div className="mt-1 flex items-center gap-2">
              <input
                id="stu-num"
                type="text"
                value={state.studentNumber}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, studentNumber: e.target.value }))
                }
                placeholder="No"
                className="h-9 w-20 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <span className="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white font-mono text-xs font-bold text-[#0F2D59] tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400">
                {state.evaluated ? `${grading.total} / 100` : '... / 100'}
              </span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="flex flex-col gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-slate-700 sm:flex-row sm:items-center sm:justify-between dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-slate-300">
          <p>
            <strong>Instruction:</strong> You will listen to a phone conversation{' '}
            <strong>twice</strong>. Read the questions first. You can take notes while you
            listen.
          </p>
          <span className="font-mono font-semibold text-[#0F2D59] whitespace-nowrap tabular-nums dark:text-amber-300">
            İlerleme: {answeredCount} / 6 bölüm
          </span>
        </div>

        {/* SECTION A */}
        <section className="space-y-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#0F2D59] dark:text-amber-400">
              Section A – Main idea
            </h2>
            <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              {state.evaluated ? `${grading.sectionA} / 30 puan` : '30 points'}
            </span>
          </div>

          {/* Q1 */}
          <fieldset className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <legend className="px-1 text-sm font-bold text-slate-900 dark:text-slate-100">
              {Q1_MAIN_IDEA.prompt}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (15 points)
              </span>
            </legend>
            <div className="mt-3 space-y-2.5">
              {Q1_MAIN_IDEA.options.map((opt) => {
                const selected = state.q1 === opt.key;
                const isCorrectOpt = opt.key === Q1_MAIN_IDEA.correctKey;
                let borderCls =
                  'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/60 dark:hover:bg-slate-800/70';
                if (state.evaluated) {
                  if (isCorrectOpt) {
                    borderCls =
                      'border-emerald-500 bg-emerald-50 dark:border-emerald-500/80 dark:bg-emerald-950/40';
                  } else if (selected && !isCorrectOpt) {
                    borderCls =
                      'border-rose-400 bg-rose-50 dark:border-rose-500/80 dark:bg-rose-950/40';
                  }
                } else if (selected) {
                  borderCls =
                    'border-[#0F2D59] bg-blue-50/70 dark:border-amber-400 dark:bg-amber-950/25';
                }
                return (
                  <label
                    key={opt.key}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${borderCls}`}
                  >
                    <input
                      type="radio"
                      name="q1"
                      value={opt.key}
                      checked={selected}
                      onChange={() =>
                        setState((prev) => ({ ...prev, q1: opt.key }))
                      }
                      className="h-4 w-4 accent-[#0F2D59]"
                    />
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {opt.key}.
                    </span>
                    <span className="flex-1 text-slate-800 dark:text-slate-200">
                      {opt.text}
                    </span>
                    {state.evaluated && isCorrectOpt && (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                    {state.evaluated && selected && !isCorrectOpt && (
                      <XCircle
                        className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                        aria-hidden="true"
                      />
                    )}
                  </label>
                );
              })}
            </div>
            {state.evaluated && (
              <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <strong>Doğru cevap: B ({grading.q1Score}/15).</strong>{' '}
                {Q1_MAIN_IDEA.explanationTr}
              </p>
            )}
          </fieldset>

          {/* Q2 */}
          <div className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              2. Put the steps of the recipe in the correct order. Write 1–5.{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (5 × 3 = 15 points)
              </span>
            </p>
            {q2Duplicates.size > 0 && !state.evaluated && (
              <p className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                Uyarı: Aynı sıra numarasını birden fazla adımda kullandın ({[...q2Duplicates].sort().join(', ')}). Her adım için 1–5 arası farklı bir sayı seç.
              </p>
            )}
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <tr>
                    <th className="w-24 px-3 py-2.5 font-semibold">Order</th>
                    <th className="px-3 py-2.5 font-semibold">Step</th>
                    {state.evaluated && (
                      <th className="w-24 px-3 py-2.5 text-right font-semibold">
                        Doğru
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {Q2_RECIPE_STEPS.map((step) => {
                    const val = state.q2[step.id] ?? '';
                    const isOk = val === step.correctOrder;
                    const rowCls = state.evaluated
                      ? isOk
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25'
                        : 'bg-rose-50/70 dark:bg-rose-950/25'
                      : 'bg-white dark:bg-slate-900';
                    return (
                      <tr key={step.id} className={rowCls}>
                        <td className="px-3 py-2.5">
                          <select
                            aria-label={`Order for: ${step.text}`}
                            value={val}
                            onChange={(e) => {
                              const next = e.target.value
                                ? Number(e.target.value)
                                : '';
                              setState((prev) => ({
                                ...prev,
                                q2: { ...prev.q2, [step.id]: next },
                              }));
                            }}
                            className="h-9 w-16 rounded-lg border border-slate-300 bg-white px-2 text-center text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
                          >
                            <option value="">–</option>
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-3 py-2.5 text-slate-800 dark:text-slate-200">
                          {step.text}
                        </td>
                        {state.evaluated && (
                          <td className="px-3 py-2.5 text-right font-mono text-xs font-bold tabular-nums">
                            <span
                              className={
                                isOk
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-rose-700 dark:text-rose-400'
                              }
                            >
                              {step.correctOrder}
                            </span>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {state.evaluated && (
              <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <strong>Sıralama Puanı: {grading.q2Score} / 15.</strong> Doğru sıra: 1)
                Mash the bananas → 2) Add the other ingredients and mix them → 3) Pour
                some of the mixture into a hot pan → 4) Cook both sides → 5) Put the
                topping on the pancakes.
              </p>
            )}
          </div>
        </section>

        {/* SECTION B */}
        <section className="space-y-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#0F2D59] dark:text-amber-400">
              Section B – Specific information
            </h2>
            <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              {state.evaluated ? `${grading.sectionB} / 30 puan` : '30 points'}
            </span>
          </div>

          {/* Q3 */}
          <div className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              3. Complete Emma&apos;s notes. Write ONE word or a number in each blank.{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (6 × 3 = 18 points)
              </span>
            </p>
            <div className="mt-4 space-y-3">
              {Q3_BLANKS.map((item, idx) => {
                const isOk = grading.q3Results[item.id];
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border px-3.5 py-2.5 ${
                      state.evaluated
                        ? isOk
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/25'
                          : 'border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/25'
                        : 'border-slate-200 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-950/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
                      <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                        {idx + 1}.
                      </span>
                      <span>{item.before}</span>
                      <input
                        type="text"
                        aria-label={`Blank ${idx + 1}: ${item.before} ... ${item.after}`}
                        value={state.q3[item.id] ?? ''}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            q3: { ...prev.q3, [item.id]: e.target.value },
                          }))
                        }
                        placeholder="_____"
                        className="h-8 w-28 rounded-lg border border-slate-300 bg-white px-2.5 text-center text-sm font-semibold text-[#0F2D59] focus:border-[#0F2D59] focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-amber-300"
                      />
                      <span>{item.after}</span>
                      {state.evaluated && (
                        <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold">
                          {isOk ? (
                            <span className="text-emerald-700 dark:text-emerald-400">
                              +3 puan
                            </span>
                          ) : (
                            <span className="text-rose-700 dark:text-rose-400">
                              Cevap: {item.displayAnswer}
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                    {state.evaluated && !isOk && (
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                        {item.explanationTr}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Q4 */}
          <div className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              4. Write T (True) or F (False).{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (4 × 3 = 12 points)
              </span>
            </p>
            <div className="mt-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
              {Q4_TRUE_FALSE.map((item) => {
                const currentVal = state.q4[item.id] ?? '';
                const isOk = grading.q4Results[item.id];
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${
                      state.evaluated
                        ? isOk
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/25'
                          : 'bg-rose-50/70 dark:bg-rose-950/25'
                        : 'bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex-1">
                      <p className="text-sm text-slate-800 dark:text-slate-200">
                        {item.statement}
                      </p>
                      {state.evaluated && (
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                          {item.explanationTr}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {(['T', 'F'] as const).map((opt) => {
                        const active = currentVal === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                q4: { ...prev.q4, [item.id]: opt },
                              }))
                            }
                            aria-pressed={active}
                            className={`inline-flex h-9 w-12 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                              active
                                ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                      {state.evaluated && (
                        <span className="w-10 text-right font-mono text-xs font-bold">
                          {isOk ? (
                            <span className="text-emerald-700 dark:text-emerald-400">
                              +3
                            </span>
                          ) : (
                            <span className="text-rose-700 dark:text-rose-400">
                              ({item.correct})
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION C */}
        <section className="space-y-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#0F2D59] dark:text-amber-400">
              Section C – Understanding and inference
            </h2>
            <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              {state.evaluated ? `${grading.sectionC} / 40 puan` : '40 points'}
            </span>
          </div>

          {/* Q5 */}
          <div className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <label
              htmlFor="q5-input"
              className="block text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              {Q5_OPEN_ENDED.prompt}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (10 points)
              </span>
            </label>
            <textarea
              id="q5-input"
              rows={2}
              value={state.q5}
              onChange={(e) =>
                setState((prev) => ({
                  ...prev,
                  q5: e.target.value,
                  q5Score: null,
                }))
              }
              placeholder="Write your answer in English..."
              className="mt-2.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            {state.evaluated && (
              <div className="mt-3 space-y-2 rounded-lg bg-slate-100 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <p>
                  <strong>Örnek cevap:</strong> {Q5_OPEN_ENDED.sampleAnswer}
                </p>
                <p>{Q5_OPEN_ENDED.explanationTr}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-semibold">Öz değerlendirme puanı:</span>
                  {[0, 5, 10].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({ ...prev, q5Score: pts }))
                      }
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                        grading.q5Score === pts
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {pts} puan
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Q6a */}
          <div className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <label
              htmlFor="q6a-input"
              className="block text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              {Q6A_ADJECTIVE.prompt}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (15 points)
              </span>
            </label>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
              <span>Jack is a / an</span>
              <input
                id="q6a-input"
                type="text"
                value={state.q6a}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    q6a: e.target.value,
                    q6aScore: null,
                  }))
                }
                placeholder="adjective"
                className="h-9 w-40 rounded-lg border border-slate-300 bg-white px-3 text-center text-sm font-semibold text-[#0F2D59] focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-amber-300"
              />
              <span>friend.</span>
            </div>
            {state.evaluated && (
              <div className="mt-3 space-y-2 rounded-lg bg-slate-100 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <p>
                  <strong>Kabul edilen örnek sıfatlar:</strong>{' '}
                  {Q6A_ADJECTIVE.sampleAnswer}
                </p>
                <p>{Q6A_ADJECTIVE.explanationTr}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-semibold">Öz değerlendirme puanı:</span>
                  {[0, 8, 15].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({ ...prev, q6aScore: pts }))
                      }
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                        grading.q6aScore === pts
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {pts} puan
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Q6b */}
          <div className="rounded-xl border border-slate-200 p-4 sm:p-5 dark:border-slate-800">
            <label
              htmlFor="q6b-input"
              className="block text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              {Q6B_DETAIL.prompt}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">
                (15 points)
              </span>
            </label>
            <textarea
              id="q6b-input"
              rows={3}
              value={state.q6b}
              onChange={(e) =>
                setState((prev) => ({
                  ...prev,
                  q6b: e.target.value,
                  q6bScore: null,
                }))
              }
              placeholder="Write one supporting detail from the dialogue..."
              className="mt-2.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            {state.evaluated && (
              <div className="mt-3 space-y-2 rounded-lg bg-slate-100 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <p className="font-semibold">Örnek kanıt cümleleri:</p>
                <ul className="list-disc space-y-1 pl-4">
                  {Q6B_DETAIL.sampleAnswers.map((ans) => (
                    <li key={ans}>{ans}</li>
                  ))}
                </ul>
                <p>{Q6B_DETAIL.explanationTr}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-semibold">Öz değerlendirme puanı:</span>
                  {[0, 8, 15].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({ ...prev, q6bScore: pts }))
                      }
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                        grading.q6bScore === pts
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {pts} puan
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Action Footer */}
        <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Sınavı Sıfırla
            </button>
          </div>
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0F2D59] px-6 text-sm font-bold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {state.evaluated ? 'Yeniden Değerlendir' : 'Sınavı Değerlendir'}
          </button>
        </div>
      </form>

      {/* PDF Preview Modal */}
      {showPdfModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
          onClick={() => setShowPdfModal(false)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <div className="min-w-0">
                <h2
                  id="pdf-modal-title"
                  className="truncate font-display text-base font-bold text-slate-900 dark:text-slate-100"
                >
                  {LISTENING_EXAM_MEDIA.title} — Öğrenci Kâğıdı
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  2 sayfa · Yazdırılabilir PDF
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={LISTENING_EXAM_MEDIA.pdfUrl}
                  download={LISTENING_EXAM_MEDIA.pdfDownloadName}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  İndir
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  aria-label="Önizlemeyi kapat"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <iframe
              src={`${LISTENING_EXAM_MEDIA.pdfUrl}#view=FitH`}
              title="8. Sınıf İngilizce 2. Dinleme Sınavı Öğrenci Kâğıdı PDF"
              className="h-full w-full flex-1 bg-slate-100 dark:bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
