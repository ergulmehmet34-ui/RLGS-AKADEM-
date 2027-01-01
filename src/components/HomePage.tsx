import { useEffect, useState } from 'react';
import { ArrowRight, Download, ExternalLink, Gift, Instagram, Lock, Trophy, Youtube } from 'lucide-react';
import {
  getLabCountBySubject,
  getLabGroupsBySubject,
  TOTAL_INTERACTIVE_LAB_COUNT,
} from '../data/interactiveLabs';
import {
  getSubjectAccentTextClass,
  HERO_IMAGE_PATH,
  SUBJECTS,
  TOTAL_UNIT_COUNT,
} from '../data/subjects';
import { PageRoute, StudentProgressState, SubjectSlug } from '../types/lgs';
import { getExamReleaseInfo } from '../utils/lgsRanking';
import DailyChallengeCard from './DailyChallengeCard';
import SubjectMedia from './SubjectMedia';

interface HomePageProps {
  progress: StudentProgressState;
  onUpdateTargetScore: (score: number) => void;
  onNavigate: (route: PageRoute) => void;
}

function getNextLgsCountdown() {
  const start = new Date('2026-09-01T00:00:00+03:00').getTime();
  const target = new Date('2027-06-06T09:30:00+03:00').getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round(((now - start) / Math.max(1, target - start)) * 100))
  );
  return { days, hours, minutes, seconds, progressPct };
}

export default function HomePage({
  progress,
  onUpdateTargetScore,
  onNavigate,
}: HomePageProps) {
  const [heroError, setHeroError] = useState(false);
  const [countdown, setCountdown] = useState(() => getNextLgsCountdown());
  const [activeLabSubject, setActiveLabSubject] = useState<SubjectSlug>('fen-bilimleri');

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getNextLgsCountdown());
    }, 1_000);
    return () => window.clearInterval(id);
  }, []);

  const completedCount = progress.completedUnitIds.length;
  const pendingMistakes = progress.wrongQuestions.filter((q) => !q.mastered).length;
  const averageSuccess =
    progress.quizHistory.length > 0
      ? Math.round(
          (progress.quizHistory.reduce(
            (acc, item) => acc + item.correct / Math.max(1, item.total),
            0
          ) /
            progress.quizHistory.length) *
            100
        )
      : 0;

  const activeSubjectGroups = getLabGroupsBySubject(activeLabSubject);
  const activeSubjectMeta =
    SUBJECTS.find((s) => s.slug === activeLabSubject) ?? SUBJECTS[0];

  return (
    <div>
      {/* Hero Split Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                2026–2027 LGS Hazırlık · 8. Sınıf Müfredatı
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.2rem,3.9vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-slate-100">
                LGS’ye tüm derslerde planlı ve eksiksiz hazırlan
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-400">
                Altı ders için sade ünite özetleri, etkileşimli çalışma sayfaları,
                otomatik yanlış defteri ve gerçekçi puan hesaplayıcı tek çalışma düzeninde.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'subjects' })}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-amber-500 px-5 text-sm font-semibold text-[#0F2D59] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                >
                  Dersleri Keşfet
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'calculator' })}
                  className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  LGS Puan Hesapla
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'new-year-gifts' })}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-red-600 px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-red-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  Yeni Yıl Hediyeleri
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#0F2D59]/20 bg-[#0F2D59] p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-blue-100">
                  2027 LGS’ye Kalan Süre
                </span>
                <span className="font-mono text-xs text-blue-200 tabular-nums">
                  6 Haziran 2027 · 09:30 (Tahmini)
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2.5">
                {[
                  { label: 'Gün', value: String(countdown.days) },
                  { label: 'Saat', value: String(countdown.hours).padStart(2, '0') },
                  { label: 'Dakika', value: String(countdown.minutes).padStart(2, '0') },
                  { label: 'Saniye', value: String(countdown.seconds).padStart(2, '0') },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-lg border border-white/15 bg-white/10 px-2 py-3 text-center"
                  >
                    <p className="font-mono text-2xl font-bold leading-none text-white tabular-nums sm:text-3xl">
                      {unit.value}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-blue-100">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] text-blue-200 tabular-nums">
                  <span>Hazırlık süreci</span>
                  <span>%{countdown.progressPct} tamamlandı</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-500"
                    style={{ width: `${countdown.progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full lg:min-h-[400px] dark:border-slate-800 dark:bg-slate-800">
              {heroError ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-8 text-center dark:bg-slate-800">
                  <span className="font-display text-2xl font-bold text-slate-800 dark:text-slate-200">
                    RLGS Akademi
                  </span>
                  <p className="mt-2 max-w-xs text-sm text-slate-500 dark:text-slate-400">
                    Disiplinli tekrar ve düzenli soru çözümü için çalışma alanı.
                  </p>
                </div>
              ) : (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Güneş ışığı alan düzenli bir LGS çalışma masası, defter ve geometri araçları"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroError(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              6 Ders
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">90 soru · Tam LGS kapsamı</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {TOTAL_INTERACTIVE_LAB_COUNT} Sayfa
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Etkileşimli konu laboratuvarı</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {completedCount}/{TOTAL_UNIT_COUNT}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Tamamlanan ünite</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {progress.quizHistory.length > 0 ? `%${averageSuccess}` : '—'}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {progress.quizHistory.length > 0
                ? `${progress.quizHistory.length} deneme ortalaması`
                : 'Henüz deneme çözülmedi'}
            </p>
          </div>
        </div>

        {/* Live / Ended Featured General Exam Banner */}
        {(() => {
          const info = getExamReleaseInfo('aralik-genel-1');
          const isLive = info.isLive;
          return (
            <div
              className={`mt-8 rounded-2xl border p-6 text-white sm:p-7 ${
                isLive
                  ? 'border-emerald-700/20 bg-[#064E3B]'
                  : 'border-[#0F2D59]/20 bg-[#0F2D59]'
              }`}
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p
                    className={`font-mono text-xs font-medium tracking-wide uppercase tabular-nums ${
                      isLive ? 'text-emerald-200' : 'text-blue-200'
                    }`}
                  >
                    {isLive
                      ? `Canlı Deneme · ${info.releaseLabel}’ye kadar · 90 Soru`
                      : 'Süresi Bitti · 90 Soru · 10 Aralık’a Kadar'}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-white">
                    8. Sınıf Genel Deneme – 1
                  </h2>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isLive ? 'text-emerald-50' : 'text-blue-100'
                    }`}
                  >
                    Sözel (50 soru) ve Sayısal (40 soru) bölümleriyle 10 Aralık’a kadar
                    işlenen konular. Çevrimiçi çözmek için Google hesabınla giriş yap ya da
                    düzeltilmiş PDF kitapçıkları doğrudan indir.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 shrink-0 sm:flex-row lg:flex-col">
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'exams', mode: 'aralik-genel-1' })}
                    className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold transition-colors whitespace-nowrap dark:bg-slate-900 ${
                      isLive
                        ? 'text-[#064E3B] hover:bg-emerald-50 dark:text-emerald-300'
                        : 'text-[#0F2D59] hover:bg-blue-50 dark:text-amber-400'
                    }`}
                  >
                    Genel Denemeyi Aç
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="/assets/aistudio/RLGS_Akademi_Sozel_Deneme_1_Guncel.pdf"
                      download="RLGS-Akademi-8-Sinif-Genel-Deneme-1-Sozel.pdf"
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Sözel PDF
                    </a>
                    <a
                      href="/assets/aistudio/RLGS_Akademi_Sayisal_Deneme_1_Guncel.pdf"
                      download="RLGS-Akademi-8-Sinif-Genel-Deneme-1-Sayisal.pdf"
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Sayısal PDF
                    </a>
                  </div>
                  <div className="flex items-center justify-center gap-3 text-[11px] font-medium">
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'ranking', mode: 'aralik-genel-1' })}
                      className="inline-flex items-center gap-1 text-white/90 underline-offset-2 hover:underline"
                    >
                      <Trophy className="h-3 w-3" aria-hidden="true" />
                      Sıralama
                    </button>
                    <span className="text-white/40" aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'exams' })}
                      className="text-white/90 underline-offset-2 hover:underline"
                    >
                      Tüm Denemeler
                    </button>
                    {info.answersLocked && (
                      <>
                        <span className="text-white/40" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-100/90">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          3 Ocak 20:00
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Daily Challenge, Study Streak & Target Score Card */}
      <DailyChallengeCard
        progress={progress}
        onUpdateTargetScore={onUpdateTargetScore}
        onNavigate={onNavigate}
      />

      {/* All 6 Subjects Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Tüm LGS Dersleri
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Dersi açarak ünite özetlerini oku, ilgili etkileşimli sayfalara geç ve
              konu testleriyle ilerlemeni kaydet.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'subjects' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2D59] hover:text-[#193d73] whitespace-nowrap shrink-0 dark:text-amber-400"
          >
            Müfredat görünümü
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => {
            const doneInSubject = subject.units.filter((u) =>
              progress.completedUnitIds.includes(u.id)
            ).length;
            const percent = Math.round((doneInSubject / subject.units.length) * 100);
            const labCount = getLabCountBySubject(subject.slug);
            const nextUnit = subject.units.find(
              (u) => !progress.completedUnitIds.includes(u.id)
            );

            return (
              <button
                key={subject.slug}
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'subject-detail',
                    slug: subject.slug,
                    unitId: nextUnit?.id,
                  })
                }
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-600/70"
              >
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: subject.accentHex }}
                  aria-hidden="true"
                />
                <SubjectMedia
                  subject={subject}
                  className="aspect-[16/9] w-full border-b border-slate-100 dark:border-slate-800"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span
                      className={`font-semibold ${getSubjectAccentTextClass(subject.slug)}`}
                    >
                      {subject.sessionLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{subject.questionCount} soru</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Katsayı {subject.coefficient}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{labCount} sayfa</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#0F2D59] dark:text-slate-100 dark:group-hover:text-amber-400">
                    {subject.name}
                  </h3>

                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {subject.description}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <p className="truncate text-xs font-medium text-slate-700 dark:text-slate-300">
                      {nextUnit
                        ? `Sıradaki: ${nextUnit.order}. ${nextUnit.title}`
                        : 'Tüm üniteler tamamlandı'}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums">
                        {doneInSubject} / {subject.units.length} ünite
                      </span>
                      <span className="font-mono font-medium text-slate-700 tabular-nums dark:text-slate-300">
                        %{percent}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: subject.accentHex,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Study Tools Strip */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Çalışma Araçları
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Yanlışlarını tekrar et, hedef puanını ölç ve haftalık rutinini düzenli tut.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span className="text-rose-700 dark:text-rose-400">Tekrar Sistemi</span>
                {pendingMistakes > 0 && (
                  <span className="font-mono font-semibold text-rose-700 tabular-nums dark:text-rose-400">
                    {pendingMistakes} bekliyor
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Yanlış Defteri
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Test ve denemelerde yanlış yaptığın sorular otomatik toplanır, tekrar
                çözülür.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'mistakes' })}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0F2D59] hover:text-[#193d73] whitespace-nowrap shrink-0 dark:text-amber-400"
            >
              Defteri aç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                A4 Çıktı · 8 Şablon
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Afişler ve PDF’ler
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Ders özet afişleri, haftalık plan ve deneme takip çizelgelerini PDF
                olarak yazdır.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'printables' })}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0F2D59] hover:text-[#193d73] whitespace-nowrap shrink-0 dark:text-amber-400"
            >
              Afişleri aç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hedef Takibi</p>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                LGS Puan Hesaplama
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Doğru ve yanlış sayılarınla netlerini, ağırlıklı puanını ve hedefini
                anında gör.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'calculator' })}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0F2D59] hover:text-[#193d73] whitespace-nowrap shrink-0 dark:text-amber-400"
            >
              Hesaplamaya git
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Düzenli Çalışma</p>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Haftalık Çalışma Planı
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Günlük hedefler ekle, tamamladıkça işaretle ve haftalık süreni takip et.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'planner' })}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0F2D59] hover:text-[#193d73] whitespace-nowrap shrink-0 dark:text-amber-400"
            >
              Planlayıcıyı aç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              7. ve 8. Sınıf · Mental Aritmetik
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Kolay İşlemler · Zihinden İşlem Atölyesi
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Hesap makinesi olmadan hızlanman için adım adım 40 zihinden işlem tekniği,
              süreli hız testleri, madalyalar ve 10 interaktif oyun bir arada.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              <span>10 bölüm</span>
              <span>40 teknik</span>
              <span>10 hız testi</span>
              <span>10 oyun</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'mental-math' })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0 sm:self-center dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Atölyeyi aç
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
              8. Sınıf İngilizce · Etkinlik ve Animasyon
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Step Up 8 · Animasyonlu İngilizce Atölyesi
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tüm 10 ünite için canlandırılmış sahneler, sesli kelime kartları,
              interaktif bulmaca ve etkinlikler, 2 eğlenceli oyun ve 2 LGS denemesi tek sayfada.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              <span>10 ünite</span>
              <span>10 animasyonlu sahne</span>
              <span>2 oyun</span>
              <span>2 LGS denemesi</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'step-up-8' })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0 sm:self-center dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Step Up 8'i aç
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              10–14 Yaş · Bilim ve Yaşam
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              30 Günlük Bilim Meydan Okuması
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Her gün 10 dakikada evdeki malzemelerle 30 etkileşimli deney yap; tahmin et,
              dene, gözlemini kaydet, 5 rozeti topla ve Bilim Kâşifi Belgeni yazdır.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              <span>30 deney</span>
              <span>5 rozet</span>
              <span>7 güvenlik kuralı</span>
              <span>1 belge</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'science-life' })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 sm:self-center dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Bilim ve Yaşam'ı aç
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-400">
              8. Sınıf Fen Bilimleri · Bilim Yolu
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Fen Keşif Kitabı
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              10 keşif durağında kavramları keşfet, diyagramları boya ve adlandır,
              eşleştirme ve sıralama görevlerini kur, D/Y ve şifre bulmacalarını çöz,
              80 flash kartla tekrar et.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              <span>7 ünite</span>
              <span>10 keşif durağı</span>
              <span>40 yıldız</span>
              <span>80 flash kart</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'science-path' })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] whitespace-nowrap shrink-0 sm:self-center dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Bilim Yolu'nu aç
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Interactive Labs Directory Grouped by Unit */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Üniteye Göre Düzenlenmiş Rehber · {TOTAL_INTERACTIVE_LAB_COUNT} sayfa
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Konu Laboratuvarları
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Ders seçerek ünite başlıkları altında gruplanmış etkileşimli çalışma
                sayfalarına doğrudan ulaş.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'subject-detail', slug: activeLabSubject })
              }
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-amber-700 hover:text-amber-800 whitespace-nowrap shrink-0 sm:self-auto dark:text-amber-400"
            >
              {activeSubjectMeta.shortName} ünitelerini aç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Konu laboratuvarı ders seçimi"
            className="mt-6 flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            {SUBJECTS.map((subject) => {
              const isActive = activeLabSubject === subject.slug;
              const count = getLabCountBySubject(subject.slug);
              return (
                <button
                  key={subject.slug}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveLabSubject(subject.slug)}
                  className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? `bg-white shadow-xs dark:bg-slate-900 ${getSubjectAccentTextClass(subject.slug)}`
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {subject.shortName}
                  <span className="ml-1.5 font-mono text-[11px] font-normal text-slate-400 tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 divide-y divide-slate-100 dark:divide-slate-800">
            {activeSubjectGroups.map((group) => {
              const isDone = progress.completedUnitIds.includes(group.unitId);
              return (
                <div
                  key={group.unitId}
                  className="grid grid-cols-1 gap-4 py-5 first:pt-2 last:pb-0 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          name: 'subject-detail',
                          slug: group.subjectSlug,
                          unitId: group.unitId,
                        })
                      }
                      className="group text-left"
                    >
                      <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                        {group.unitOrder}. Ünite
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        {group.items.length} sayfa
                        {isDone && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-400">Tamamlandı</span>
                          </>
                        )}
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 transition-colors group-hover:text-[#0F2D59] dark:text-slate-100 dark:group-hover:text-amber-400">
                        {group.unitTitle}
                      </h3>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-8">
                    {group.items.map((item) => (
                      <button
                        key={`${group.unitId}-${item.label}`}
                        type="button"
                        onClick={() => onNavigate(item.route)}
                        className="group flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2 text-left text-sm font-medium text-slate-800 transition-colors hover:border-amber-300 hover:bg-amber-50/50 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-amber-600/70 dark:hover:bg-amber-950/40 dark:hover:text-amber-300"
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-400"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Exam Structure Section */}
      <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
                LGS sınav yapısı ve katsayı dağılımı
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Sınav aynı gün iki oturum halinde uygulanır. Üç yanlış cevap bir doğru
                cevabı götürür. Türkçe, Matematik ve Fen Bilimleri puan hesaplamasında 4
                katsayı ile en yüksek ağırlığa sahiptir.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'exams', mode: 'karma-sozel' })}
                  className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Sözel Deneme Çöz
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'exams', mode: 'karma-sayisal' })}
                  className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Sayısal Deneme Çöz
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    1. Oturum · Sözel
                  </h3>
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
                    75 dk · 50 soru
                  </span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-slate-700/70">
                    <dt className="text-slate-700 dark:text-slate-300">Türkçe</dt>
                    <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">20 soru (×4)</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-slate-700/70">
                    <dt className="text-slate-700 dark:text-slate-300">T.C. İnkılap Tarihi</dt>
                    <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">10 soru (×1)</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-slate-700/70">
                    <dt className="text-slate-700 dark:text-slate-300">Din Kültürü</dt>
                    <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">10 soru (×1)</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-700 dark:text-slate-300">İngilizce</dt>
                    <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">10 soru (×1)</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    2. Oturum · Sayısal
                  </h3>
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
                    80 dk · 40 soru
                  </span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-slate-700/70">
                    <dt className="text-slate-700 dark:text-slate-300">Matematik</dt>
                    <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">20 soru (×4)</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-slate-700/70">
                    <dt className="text-slate-700 dark:text-slate-300">Fen Bilimleri</dt>
                    <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">20 soru (×4)</dd>
                  </div>
                  <div className="flex items-center justify-between pt-2 text-xs text-slate-500 dark:text-slate-400">
                    <dt>Soru başına ortalama süre</dt>
                    <dd className="font-mono text-slate-700 tabular-nums dark:text-slate-300">2,0 dakika</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Puan katkısına göre ağırlık dağılımı (Toplam 270 ağırlıklı net)
              </span>
              <span className="font-mono tabular-nums">
                %88,9 Ana Dersler · %11,1 Yardımcı Dersler
              </span>
            </div>
            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                style={{ width: '29.63%', backgroundColor: '#BE123C' }}
                title="Türkçe: %29,6"
              />
              <div
                style={{ width: '29.63%', backgroundColor: '#0F2D59' }}
                title="Matematik: %29,6"
              />
              <div
                style={{ width: '29.63%', backgroundColor: '#047857' }}
                title="Fen Bilimleri: %29,6"
              />
              <div
                style={{ width: '3.7%', backgroundColor: '#C2410C' }}
                title="İnkılap Tarihi: %3,7"
              />
              <div
                style={{ width: '3.7%', backgroundColor: '#A16207' }}
                title="Din Kültürü: %3,7"
              />
              <div
                style={{ width: '3.7%', backgroundColor: '#6D28D9' }}
                title="İngilizce: %3,7"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-700 tabular-nums dark:text-slate-300">
              {[
                { label: 'Türkçe %29,6', color: '#BE123C' },
                { label: 'Matematik %29,6', color: '#0F2D59' },
                { label: 'Fen Bilimleri %29,6', color: '#047857' },
                { label: 'İnkılap %3,7', color: '#C2410C' },
                { label: 'Din Kültürü %3,7', color: '#A16207' },
                { label: 'İngilizce %3,7', color: '#6D28D9' },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-xs shrink-0"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners / Birlikte Çalışılanlar */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Eğitim Ağı</p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              Birlikte Çalışılanlar
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Konu anlatım videoları ve güncel LGS paylaşımları için takip edin.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="https://www.instagram.com/rlgsakademi/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-pink-200 bg-gradient-to-r from-pink-50 via-rose-50/70 to-amber-50/50 p-5 transition-colors hover:border-pink-400 hover:from-pink-100/80 hover:to-amber-50 dark:border-pink-800/60 dark:from-pink-950/35 dark:via-rose-950/25 dark:to-amber-950/20 dark:hover:border-pink-600/80"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm">
                <Instagram className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#C13584] dark:text-pink-400">
                  Instagram
                </p>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  RLGS Akademi
                </p>
                <p className="text-xs font-medium text-pink-900/75 dark:text-pink-200/80">
                  @rlgsakademi
                </p>
              </div>
            </div>
            <ExternalLink
              className="h-4 w-4 shrink-0 text-[#C13584] transition-transform group-hover:translate-x-0.5 dark:text-pink-400"
              aria-hidden="true"
            />
          </a>

          <a
            href="https://www.youtube.com/@snrszfen7738"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-gradient-to-r from-red-50 via-rose-50/60 to-white p-5 transition-colors hover:border-red-400 hover:from-red-100/80 dark:border-red-800/70 dark:from-red-950/35 dark:via-rose-950/20 dark:to-slate-900 dark:hover:border-red-600/80"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-sm">
                <Youtube className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#CC0000] dark:text-red-400">
                  YouTube Kanalı
                </p>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  SınırsızFen
                </p>
                <p className="text-xs font-medium text-red-900/75 dark:text-red-200/80">
                  @snrszfen7738
                </p>
              </div>
            </div>
            <ExternalLink
              className="h-4 w-4 shrink-0 text-[#CC0000] transition-transform group-hover:translate-x-0.5 dark:text-red-400"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>
    </div>
  );
}
