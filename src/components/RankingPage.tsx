import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Lock, RefreshCw, Trash2, Trophy } from 'lucide-react';
import { useStudentAuth } from '../contexts/AuthContext';
import {
  deleteMyExamResult,
  fetchLeaderboard,
} from '../services/rankingService';
import { PageRoute } from '../types/lgs';
import {
  LeaderboardEntry,
  RankedExamMode,
  computeSitePercentile,
  estimateTurkeyPercentile,
  formatPercentile,
  formatScore,
  getAnswerReleaseLabel,
  getExamReleaseInfo,
  isAnswerKeyLocked,
  isRankedExamMode,
  keepBestPerStudent,
  sortLeaderboardEntries,
} from '../utils/lgsRanking';
import { formatDuration } from '../utils/storage';
import StudentUsernameCard from './StudentUsernameCard';

interface RankingPageProps {
  initialMode?: string;
  targetScore: number;
  onNavigate: (route: PageRoute) => void;
}

const EXAM_TABS: { id: RankedExamMode; label: string; meta: string }[] = [
  { id: 'aralik-genel-1', label: '8. Sınıf Genel Deneme – 1', meta: '90 Soru · 10 Aralık’a Kadar' },
  { id: 'yeni-nesil-1-2', label: '8. Sınıf Yeni Nesil', meta: '90 Soru · 1–2. Ünite' },
  { id: 'yeni-nesil-7-sinif', label: '7. Sınıf Yeni Nesil', meta: '90 Soru · Maarif' },
  { id: 'genel-unite-1', label: '1. Ünite Genel Deneme', meta: '90 Soru · Tam LGS' },
  { id: 'karma-tum', label: 'Tüm Dersler Karma', meta: '90 Soru · Karma' },
];

export default function RankingPage({
  initialMode,
  targetScore,
  onNavigate,
}: RankingPageProps) {
  const { user } = useStudentAuth();
  const [selectedMode, setSelectedMode] = useState<RankedExamMode>(
    isRankedExamMode(initialMode) ? initialMode : 'aralik-genel-1'
  );
  const [bestOnly, setBestOnly] = useState(true);
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const answersLocked = isAnswerKeyLocked(selectedMode);

  useEffect(() => {
    if (isRankedExamMode(initialMode)) {
      setSelectedMode(initialMode);
    }
  }, [initialMode]);

  const loadData = async (mode: RankedExamMode) => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchLeaderboard(mode);
      setEntries(data);
    } catch {
      setLoadError('Sıralama verileri yüklenemedi. Lütfen tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData(selectedMode);
  }, [selectedMode]);

  const rankedEntries = useMemo(() => {
    return bestOnly
      ? keepBestPerStudent(entries)
      : sortLeaderboardEntries(entries);
  }, [entries, bestOnly]);

  const stats = useMemo(() => {
    const total = rankedEntries.length;
    if (total === 0) {
      return {
        total: 0,
        topScore: 0,
        avgScore: 0,
        myRank: null as number | null,
        myEntry: null as LeaderboardEntry | null,
        mySitePct: null as number | null,
        myTurkeyPct: null as number | null,
      };
    }

    const topScore = rankedEntries[0].score;
    const avgScore =
      rankedEntries.reduce((acc, item) => acc + item.score, 0) / total;

    const myIndex = user
      ? rankedEntries.findIndex((item) => item.userId === user.uid)
      : -1;
    const myRank = myIndex >= 0 ? myIndex + 1 : null;
    const myEntry = myIndex >= 0 ? rankedEntries[myIndex] : null;
    const mySitePct = myRank ? computeSitePercentile(myRank, total) : null;
    const myTurkeyPct = myEntry ? estimateTurkeyPercentile(myEntry.score) : null;

    return {
      total,
      topScore,
      avgScore,
      myRank,
      myEntry,
      mySitePct,
      myTurkeyPct,
    };
  }, [rankedEntries, user]);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteMyExamResult(id);
      setEntries((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
    } catch {
      setLoadError('Kayıt silinirken bir hata oluştu.');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (ms: number) => {
    if (!ms) return 'Bugün';
    return new Date(ms).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-[#0F2D59] dark:text-amber-400">Ortak Sonuç Tablosu</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Genel Deneme Sıralaması
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Genel denemeleri çözen öğrencilerin LGS puanlarına (100–500) ve yüzdelik
            dilimlerine göre ortak sıralama tablosu.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams', mode: selectedMode })}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0 md:self-auto"
        >
          Denemeye Katıl
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Username Setup / Account Card */}
      <div className="mt-6">
        <StudentUsernameCard targetScore={targetScore} />
      </div>

      {/* Exam Mode Selector + Filter */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Genel deneme seçimi"
          className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/70"
        >
          {EXAM_TABS.map((tab) => {
            const tabInfo = getExamReleaseInfo(tab.id);
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selectedMode === tab.id}
                onClick={() => {
                  setSelectedMode(tab.id);
                  setConfirmDeleteId(null);
                }}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedMode === tab.id
                    ? tabInfo.isLive
                      ? 'bg-[#064E3B] text-white shadow-xs'
                      : 'bg-[#0F2D59] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1.5 font-normal ${
                    selectedMode === tab.id
                      ? tabInfo.isLive
                        ? 'text-emerald-200'
                        : 'text-blue-200'
                      : tabInfo.isLive
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-blue-700 dark:text-blue-400'
                  }`}
                >
                  · {tabInfo.isLive ? 'Canlı' : 'Süresi Bitti'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={bestOnly}
              onChange={(e) => setBestOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-[#0F2D59] dark:border-slate-700"
            />
            Her öğrencinin en iyi sonucu
          </label>
          <button
            type="button"
            onClick={() => void loadData(selectedMode)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Yenile
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Katılımcı Sayısı</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {stats.total}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {selectedMode === 'yeni-nesil-7-sinif' ? 'En Yüksek Puan' : 'En Yüksek LGS Puanı'}
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {stats.total > 0 ? formatScore(stats.topScore) : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Ortalama Puan</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {stats.total > 0 ? formatScore(stats.avgScore) : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-[#0F2D59]/20 bg-slate-50 p-5 dark:bg-slate-800/70">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Senin Sıran & Dilimin</p>
          {stats.myRank && stats.mySitePct !== null ? (
            <div className="mt-1.5">
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                #{stats.myRank}
                <span className="ml-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {formatPercentile(stats.mySitePct)}
                </span>
              </p>
              {stats.myTurkeyPct !== null && (
                <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  Tahmini Türkiye: {formatPercentile(stats.myTurkeyPct)}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {user
                ? 'Bu denemede henüz kaydın yok.'
                : 'Sıranı görmek için giriş yap.'}
            </p>
          )}
        </div>
      </div>

      {answersLocked && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          <p className="text-xs leading-relaxed sm:text-sm">
            <strong>Cevap anahtarı {getAnswerReleaseLabel(selectedMode)} tarihinde açıklanacak.</strong>{' '}
            O zamana kadar sıralamada yalnızca puan, site yüzdelik dilimi ve tahmini
            Türkiye dilimi görüntülenir.
          </p>
        </div>
      )}

      {loadError && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-200">
          {loadError}
        </div>
      )}

      {/* Ranking Table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Sıralama tablosu yükleniyor...
          </div>
        ) : rankedEntries.length === 0 ? (
          <div className="p-10 text-center">
            <Trophy className="mx-auto h-9 w-9 text-slate-300" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              İlk sıralama kaydını sen oluştur
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
              Bu genel denemede henüz yayınlanmış bir sonuç bulunmuyor. Denemeyi çözüp
              kullanıcı adınla kaydettiğinde burada listelenecek.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'exams', mode: selectedMode })}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73]"
            >
              Genel Denemeyi Başlat
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Sıra</th>
                <th className="px-4 py-3.5">Kullanıcı Adı</th>
                <th className="px-4 py-3.5 text-right">
                  {selectedMode === 'yeni-nesil-7-sinif' ? 'Puan' : 'LGS Puanı'}
                </th>
                <th className="px-4 py-3.5 text-right">Site Dilimi</th>
                <th className="px-4 py-3.5 text-right">Tahmini TR</th>
                {!answersLocked && <th className="px-4 py-3.5 text-right">Net</th>}
                <th className="px-4 py-3.5 text-right">Süre</th>
                <th className="px-5 py-3.5 text-right">Tarih</th>
                {user && <th className="px-3 py-3.5 text-right">İşlem</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rankedEntries.map((item, idx) => {
                const rank = idx + 1;
                const isMine = !!user && item.userId === user.uid;
                const sitePct = computeSitePercentile(rank, rankedEntries.length);
                const trPct = estimateTurkeyPercentile(item.score);

                return (
                  <tr
                    key={item.id}
                    className={
                      isMine ? 'bg-blue-50/50' : 'hover:bg-slate-50/60'
                    }
                  >
                    <td className="px-5 py-3.5 font-mono text-sm font-bold tabular-nums">
                      <span
                        className={
                          rank === 1
                            ? 'text-amber-700 dark:text-amber-400'
                            : rank === 2
                              ? 'text-slate-600 dark:text-slate-400'
                              : rank === 3
                                ? 'text-amber-800 dark:text-amber-300'
                                : 'text-slate-500 dark:text-slate-400'
                        }
                      >
                        #{rank}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-slate-100">
                      {item.username}
                      {isMine && (
                        <span className="ml-2 text-xs font-medium text-[#0F2D59] dark:text-amber-400">
                          (Sen)
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                      {formatScore(item.score)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                      {formatPercentile(sitePct)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-slate-600 tabular-nums dark:text-slate-400">
                      {formatPercentile(trPct)}
                    </td>
                    {!answersLocked && (
                      <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums dark:text-slate-200">
                        {item.totalNet.toLocaleString('tr-TR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    )}
                    <td className="px-4 py-3.5 text-right font-mono text-slate-500 tabular-nums dark:text-slate-400">
                      {formatDuration(item.durationSeconds)}
                    </td>
                    <td className="px-5 py-3.5 text-right text-xs text-slate-500 whitespace-nowrap dark:text-slate-400">
                      {formatDate(item.createdAtMs)}
                    </td>
                    {user && (
                      <td className="px-3 py-3.5 text-right whitespace-nowrap">
                        {isMine ? (
                          confirmDeleteId === item.id ? (
                            <span className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={deletingId === item.id}
                                onClick={() => void handleDelete(item.id)}
                                className="rounded-md bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                              >
                                Sil
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-md border border-slate-300 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                              >
                                İptal
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              aria-label="Kaydımı sil"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          )
                        ) : (
                          <span className="text-xs text-slate-300">—</span>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Methodology Note */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <strong className="text-slate-800 dark:text-slate-200">Puan ve Yüzdelik Dilim Nasıl Hesaplanır?</strong>{' '}
        LGS Puanı resmi MEB ders katsayıları (Türkçe, Matematik, Fen Bilimleri: 4;
        İnkılap Tarihi, Din Kültürü, İngilizce: 1) kullanılarak 100–500 puan aralığına
        ölçeklenir. <strong>Site Dilimi</strong> bu denemeyi sıralamaya gönderen
        öğrenciler arasındaki gerçek sıranı (<em>Sıra ÷ Katılımcı × 100</em>),{' '}
        <strong>Tahmini TR Dilimi</strong> ise tipik LGS puan–dilim dağılımına göre
        Türkiye geneli tahmini konumunu gösterir.
      </div>
    </div>
  );
}
