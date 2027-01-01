import { ArrowRight, BookOpenCheck, FileText, Lock, Printer, Trophy } from 'lucide-react';
import { GRADE7_WRITTEN_EXAMS_1_2 } from '../data/grade7WrittenExams';
import { PageRoute } from '../types/lgs';
import { getExamReleaseInfo } from '../utils/lgsRanking';

interface Grade7HubPageProps {
  onNavigate: (route: PageRoute) => void;
}

const SUBJECT_SHORT_LABELS: Record<string, string> = {
  turkce: 'Türkçe',
  matematik: 'Matematik',
  'fen-bilimleri': 'Fen Bilimleri',
  'sosyal-bilgiler': 'Sosyal Bilgiler',
  'din-kulturu': 'Din Kültürü',
  ingilizce: 'İngilizce',
};

export default function Grade7HubPage({ onNavigate }: Grade7HubPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-sm font-medium text-[#0F2D59] dark:text-amber-400">
          7. Sınıf · Türkiye Yüzyılı Maarif Modeli (2026–2027)
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
          7. Sınıf Sınav ve Yazılı Merkezi
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Bu bölüm yalnızca 7. sınıf öğrencilerinin deneme ve okul yazılı sınavlarına
          hazırlanması için ayrılmıştır. Tüm sorular 2026–2027 Türkiye Yüzyılı Maarif
          Modeli (TYMM) tema ve öğrenme çıktılarına göre hazırlanmış, her derste 3’er
          açık uçlu örnek sınav içerir.
        </p>
      </div>

      {/* 1. Dönem 2. Yazılı Sınavları (All 6 Subjects × 3 Scenarios = 18 Exams) */}
      <section className="mt-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Türkiye Yüzyılı Maarif Modeli · Açık Uçlu · 100 Puan
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
              7. Sınıf 1. Dönem 2. Yazılı Örnekleri (Maarif Modeli)
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            6 ders × 3 senaryo = toplam 18 örnek açık uçlu sınav
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GRADE7_WRITTEN_EXAMS_1_2.map((exam) => (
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
                  {SUBJECT_SHORT_LABELS[exam.subjectSlug] ?? exam.examTitle}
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
          ))}
        </div>
      </section>

      {/* Usage Strip */}
      <section className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <BookOpenCheck className="h-5 w-5 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
          <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            3 Farklı Maarif Modeli Senaryosu
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Her derste güncel TYMM öğrenme çıktılarına (T.O/T.Y.7, MAT.7, FB.7, SB.7,
            DKAB.7, ENG.7) göre hazırlanmış 100 puanlık açık uçlu kâğıtlar yer alır.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <FileText className="h-5 w-5 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
          <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Örnek Cevap & Puanlama Anahtarı
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Sorulara kendi cevabını yazıp taslak olarak kaydedebilir, ardından örnek
            tam puan cevabıyla kendini puanlayabilirsin.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Printer className="h-5 w-5 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
          <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Yazdırmaya Hazır Sınav Kâğıdı
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            “Yazılı Kâğıdını Yazdır” butonuyla kazanım dağılım tablosu içeren temiz
            sınav kâğıdını doğrudan PDF olarak kaydedebilirsin.
          </p>
        </div>
      </section>

      {/* Featured 7th Grade TYMM Yeni Nesil Mock Exam (Canlı: Yeşil / Bitti: Mavi) */}
      {(() => {
        const info = getExamReleaseInfo('yeni-nesil-7-sinif');
        const isLive = info.isLive;
        return (
          <section
            className={`mt-10 rounded-2xl border p-6 text-white sm:p-8 ${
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
                    ? `Canlı Deneme · ${info.releaseLabel}’ye kadar · 90 Soru · Türkiye Sıralamalı`
                    : 'Süresi Bitti · 90 Soru · 2. Yazılıya Kadar · Türkiye Sıralamalı'}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  7. Sınıf Yeni Nesil Genel Deneme (Maarif Modeli)
                </h2>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isLive ? 'text-emerald-50' : 'text-blue-100'
                  }`}
                >
                  2026–2027 Türkiye Yüzyılı Maarif Modeli’ne göre 1. dönem 2. yazılıya
                  kadar olan tüm konuları kapsayan tam sürüm deneme. Kullanıcı adınla
                  kaydet, Türkiye geneli sıralamanı ve yüzdelik dilimini hemen gör.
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
                      Türkçe 20 · Sosyal Bilgiler 10 · Din 10 · İngilizce 10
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
                  onClick={() => onNavigate({ name: 'exams', mode: 'yeni-nesil-7-sinif' })}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold transition-colors whitespace-nowrap dark:bg-slate-900 ${
                    isLive
                      ? 'text-[#064E3B] hover:bg-emerald-50 dark:text-emerald-300'
                      : 'text-[#0F2D59] hover:bg-blue-50 dark:text-amber-400'
                  }`}
                >
                  7. Sınıf Denemeyi Başlat
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'ranking', mode: 'yeni-nesil-7-sinif' })}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  Türkiye Sıralamasını Gör
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'exam-print', mode: 'yeni-nesil-7-sinif' })
                  }
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  PDF Yazdır
                </button>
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
          </section>
        );
      })()}
    </div>
  );
}
