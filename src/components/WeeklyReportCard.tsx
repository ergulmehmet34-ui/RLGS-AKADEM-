import { useMemo, useState } from 'react';
import { Download, FileSpreadsheet, Printer } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { StudentProgressState } from '../types/lgs';
import { loadDailyStreak } from '../utils/dailyStreak';
import { downloadWeeklyReportPng } from '../utils/weeklyReportCard';
import ShareBar from './ShareBar';

interface WeeklyReportCardProps {
  progress: StudentProgressState;
}

export default function WeeklyReportCard({ progress }: WeeklyReportCardProps) {
  const [studentName, setStudentName] = useState('');
  const [downloading, setDownloading] = useState(false);

  const report = useMemo(() => {
    const streak = loadDailyStreak();
    const today = new Date();
    const weekAgo = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6);
    const fmt = (d: Date) =>
      d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
    const dateRangeLabel = `${fmt(weekAgo)} – ${fmt(today)}`;

    const quizCount = progress.quizHistory.length;
    const avgAccuracyPct =
      quizCount > 0
        ? Math.round(
            (progress.quizHistory.reduce(
              (acc, item) => acc + item.correct / Math.max(1, item.total),
              0
            ) /
              quizCount) *
              100
          )
        : 0;

    const latestScore = progress.quizHistory.find(
      (q) => typeof q.lgsScore === 'number'
    )?.lgsScore;

    const totalTasks = progress.studyTasks.length;
    const completedTasks = progress.studyTasks.filter((t) => t.completed).length;
    const completedMinutes = progress.studyTasks
      .filter((t) => t.completed)
      .reduce((sum, t) => sum + t.minutes, 0);

    const subjectRows = SUBJECTS.map((subj) => {
      let correct = 0;
      let total = 0;
      for (const h of progress.quizHistory) {
        const b = h.subjectBreakdown?.[subj.slug];
        if (!b) continue;
        correct += b.correct ?? 0;
        total += b.total ?? 0;
      }

      const doneUnits = subj.units.filter((u) =>
        progress.completedUnitIds.includes(u.id)
      ).length;
      const unitPct = Math.round((doneUnits / Math.max(1, subj.units.length)) * 100);
      const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : unitPct;

      const color =
        accuracyPct >= 75 ? '#10B981' : accuracyPct >= 50 ? '#F59E0B' : '#0F2D59';

      return {
        label: subj.shortName,
        accuracyPct,
        detail:
          total > 0
            ? `%${accuracyPct} doğruluk · ${doneUnits}/${subj.units.length} ünite`
            : `${doneUnits}/${subj.units.length} ünite (%${unitPct})`,
        color,
      };
    });

    const activeMistakes = progress.wrongQuestions.filter((q) => !q.mastered);
    let focusTopicNote =
      'Bu hafta düzenli çalışma ritmini koruyarak yeni nesil deneme çözmeye devam edilebilir.';

    if (activeMistakes.length > 0) {
      const counts = new Map<string, number>();
      for (const q of activeMistakes) {
        counts.set(q.subjectSlug, (counts.get(q.subjectSlug) ?? 0) + q.wrongCount);
      }
      const weakestSlug = Array.from(counts.entries()).sort(
        (a, b) => b[1] - a[1]
      )[0]?.[0];
      const weakestSubject = SUBJECTS.find((s) => s.slug === weakestSlug);
      if (weakestSubject) {
        focusTopicNote = `Yanlış defterinde en fazla tekrar bekleyen ders ${weakestSubject.name}. Bu hafta bu dersten konu özeti ve 20 soruluk tekrar önerilir.`;
      }
    }

    return {
      dateRangeLabel,
      quizCount,
      avgAccuracyPct,
      streakDays: streak.currentStreak,
      completedTasks,
      totalTasks,
      completedMinutes,
      targetScore: progress.targetScore || 450,
      latestScore,
      subjectRows,
      focusTopicNote,
    };
  }, [progress]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadWeeklyReportPng({
        studentName: studentName.trim().slice(0, 32),
        ...report,
        fileName: 'rlgs-akademi-haftalik-karne.png',
      });
    } finally {
      setDownloading(false);
    }
  };

  const shareText = `Haftalık RLGS Akademi Özeti (${report.dateRangeLabel}): ${report.quizCount} test/deneme, %${report.avgAccuracyPct} ortalama doğruluk, ${report.streakDays} günlük seri ve ${report.completedTasks}/${report.totalTasks} tamamlanan görev (${report.completedMinutes} dk).`;

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/calisma-plani`
      : '/calisma-plani';

  return (
    <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
            <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            Haftalık Veli &amp; Öğretmen Karnesi
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-slate-100">
            Paylaşılabilir İlerleme Raporu
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
            {report.dateRangeLabel} dönemine ait özet karneni tek tıkla PNG indir,
            yazdır veya WhatsApp ile velinle/öğretmeninle paylaş.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="text"
            maxLength={32}
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Öğrenci adı (isteğe bağlı)"
            aria-label="Karne için öğrenci adı"
            className="h-10 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none sm:w-52 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <button
            type="button"
            disabled={downloading}
            onClick={() => void handleDownload()}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-bold text-[#0F2D59] transition-colors hover:bg-amber-400 disabled:opacity-60 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {downloading ? 'Hazırlanıyor...' : 'PNG Karne İndir'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Yazdır
          </button>
        </div>
      </div>

      {/* Live Preview Metrics */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Deneme / Test
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-[#0F2D59] tabular-nums dark:text-slate-100">
            {report.quizCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Ortalama Doğruluk
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
            {report.quizCount > 0 ? `%${report.avgAccuracyPct}` : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Çalışma Serisi
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-amber-700 tabular-nums dark:text-amber-400">
            {report.streakDays} gün
          </p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Tamamlanan Süre
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-[#0F2D59] tabular-nums dark:text-slate-100">
            {report.completedMinutes} dk
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
        <strong>Öncelikli Öneri:</strong> {report.focusTopicNote}
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
        <ShareBar
          compact
          label="Karne Özetini Paylaş"
          title="RLGS Akademi — Haftalık Çalışma Karnesi"
          text={shareText}
          url={shareUrl}
        />
      </div>
    </section>
  );
}
