import { useMemo, useState } from 'react';
import { SUBJECTS } from '../data/subjects';
import { SubjectSlug } from '../types/lgs';
import { calculateLGSNet, estimateLGSScore } from '../utils/storage';
import ShareBar from './ShareBar';

interface CalculatorPageProps {
  targetScore: number;
  onUpdateTargetScore: (score: number) => void;
}

type ScoreInputs = Record<SubjectSlug, { correct: number; wrong: number }>;

const DEFAULT_INPUTS: ScoreInputs = {
  turkce: { correct: 16, wrong: 2 },
  matematik: { correct: 14, wrong: 3 },
  'fen-bilimleri': { correct: 17, wrong: 2 },
  'inkilap-tarihi': { correct: 9, wrong: 1 },
  'din-kulturu': { correct: 9, wrong: 0 },
  ingilizce: { correct: 8, wrong: 1 },
};

const ZERO_INPUTS: ScoreInputs = {
  turkce: { correct: 0, wrong: 0 },
  matematik: { correct: 0, wrong: 0 },
  'fen-bilimleri': { correct: 0, wrong: 0 },
  'inkilap-tarihi': { correct: 0, wrong: 0 },
  'din-kulturu': { correct: 0, wrong: 0 },
  ingilizce: { correct: 0, wrong: 0 },
};

const FULL_INPUTS: ScoreInputs = {
  turkce: { correct: 20, wrong: 0 },
  matematik: { correct: 20, wrong: 0 },
  'fen-bilimleri': { correct: 20, wrong: 0 },
  'inkilap-tarihi': { correct: 10, wrong: 0 },
  'din-kulturu': { correct: 10, wrong: 0 },
  ingilizce: { correct: 10, wrong: 0 },
};

export default function CalculatorPage({
  targetScore,
  onUpdateTargetScore,
}: CalculatorPageProps) {
  const [inputs, setInputs] = useState<ScoreInputs>(DEFAULT_INPUTS);

  const setField = (
    slug: SubjectSlug,
    field: 'correct' | 'wrong',
    rawValue: string
  ) => {
    const subject = SUBJECTS.find((s) => s.slug === slug);
    if (!subject) return;
    const maxQ = subject.questionCount;
    const parsed = Number.parseInt(rawValue, 10);
    const val = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(maxQ, parsed));

    setInputs((prev) => {
      const otherField = field === 'correct' ? 'wrong' : 'correct';
      const otherVal = prev[slug][otherField];
      const clampedOther = Math.min(otherVal, maxQ - val);
      return {
        ...prev,
        [slug]: {
          ...prev[slug],
          [field]: val,
          [otherField]: clampedOther,
        },
      };
    });
  };

  const results = useMemo(() => {
    const nets = {} as Record<SubjectSlug, number>;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalBlank = 0;
    let sozelNet = 0;
    let sayisalNet = 0;
    let weightedSum = 0;

    SUBJECTS.forEach((subject) => {
      const entry = inputs[subject.slug];
      const blank = Math.max(0, subject.questionCount - entry.correct - entry.wrong);
      const net = calculateLGSNet(entry.correct, entry.wrong);
      nets[subject.slug] = net;
      totalCorrect += entry.correct;
      totalWrong += entry.wrong;
      totalBlank += blank;
      weightedSum += net * subject.coefficient;
      if (subject.session === 'sozel') sozelNet += net;
      else sayisalNet += net;
    });

    const totalNet = Number((sozelNet + sayisalNet).toFixed(2));
    const score = estimateLGSScore(nets);
    const diff = Number((score - targetScore).toFixed(2));

    return {
      nets,
      totalCorrect,
      totalWrong,
      totalBlank,
      sozelNet: Number(sozelNet.toFixed(2)),
      sayisalNet: Number(sayisalNet.toFixed(2)),
      totalNet,
      weightedSum: Number(weightedSum.toFixed(2)),
      score,
      diff,
    };
  }, [inputs, targetScore]);

  const scorePercent = Math.max(0, Math.min(100, ((results.score - 100) / 400) * 100));
  const targetPercent = Math.max(0, Math.min(100, ((targetScore - 100) / 400) * 100));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Katsayılı Simülatör</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            LGS Puan ve Net Hesaplama
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Her dersin doğru ve yanlış sayısını girerek 3 yanlış 1 doğru kuralına göre
            netlerini ve tahmini LGS yerleştirme puanını hesapla.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setInputs(ZERO_INPUTS)}
            className="h-9 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Sıfırla
          </button>
          <button
            type="button"
            onClick={() => setInputs(DEFAULT_INPUTS)}
            className="h-9 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Örnek Doldur
          </button>
          <button
            type="button"
            onClick={() => setInputs(FULL_INPUTS)}
            className="h-9 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Tam Puan (500)
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Inputs Table */}
        <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Ders</th>
                <th className="px-3 py-3.5 text-center">Doğru</th>
                <th className="px-3 py-3.5 text-center">Yanlış</th>
                <th className="px-3 py-3.5 text-right">Boş</th>
                <th className="px-5 py-3.5 text-right">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SUBJECTS.map((subject) => {
                const entry = inputs[subject.slug];
                const blank = Math.max(
                  0,
                  subject.questionCount - entry.correct - entry.wrong
                );
                const net = results.nets[subject.slug];

                return (
                  <tr key={subject.slug}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{subject.shortName}</p>
                      <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                        {subject.questionCount} soru · Katsayı {subject.coefficient}
                      </p>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <input
                        type="number"
                        min={0}
                        max={subject.questionCount}
                        value={entry.correct}
                        aria-label={`${subject.shortName} doğru sayısı`}
                        onChange={(e) =>
                          setField(subject.slug, 'correct', e.target.value)
                        }
                        className="h-10 w-20 rounded-lg border border-slate-300 bg-[#F8FAFC] px-2.5 text-center font-mono text-sm font-medium text-slate-900 tabular-nums focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                      />
                    </td>
                    <td className="px-3 py-4 text-center">
                      <input
                        type="number"
                        min={0}
                        max={subject.questionCount}
                        value={entry.wrong}
                        aria-label={`${subject.shortName} yanlış sayısı`}
                        onChange={(e) =>
                          setField(subject.slug, 'wrong', e.target.value)
                        }
                        className="h-10 w-20 rounded-lg border border-slate-300 bg-[#F8FAFC] px-2.5 text-center font-mono text-sm font-medium text-slate-900 tabular-nums focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                      />
                    </td>
                    <td className="px-3 py-4 text-right font-mono text-slate-500 tabular-nums dark:text-slate-400">
                      {blank}
                    </td>
                    <td className="px-5 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {net.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100">
              <tr>
                <td className="px-5 py-3.5">Toplam (90 soru)</td>
                <td className="px-3 py-3.5 text-center font-mono text-emerald-700 tabular-nums dark:text-emerald-400">
                  {results.totalCorrect}
                </td>
                <td className="px-3 py-3.5 text-center font-mono text-red-700 tabular-nums dark:text-red-400">
                  {results.totalWrong}
                </td>
                <td className="px-3 py-3.5 text-right font-mono text-slate-600 tabular-nums dark:text-slate-400">
                  {results.totalBlank}
                </td>
                <td className="px-5 py-3.5 text-right font-mono tabular-nums">
                  {results.totalNet.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </section>

        {/* Right Score Summary */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Tahmini LGS Puanı</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-100">
                {results.score.toFixed(2)}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">/ 500</span>
            </div>

            {/* Score vs Target Visual Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Puan Konumu</span>
                <span className="font-mono font-medium tabular-nums">
                  Hedef: {targetScore}
                </span>
              </div>
              <div className="relative mt-2 h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#0F2D59] transition-all duration-200"
                  style={{ width: `${scorePercent}%` }}
                />
                <div
                  className="absolute top-1/2 h-5 w-0.5 -translate-y-1/2 bg-amber-600"
                  style={{ left: `${targetPercent}%` }}
                  aria-hidden="true"
                />
              </div>
              <p
                className={`mt-2.5 text-sm font-medium ${
                  results.diff >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {results.diff >= 0
                  ? `Hedef puanının +${results.diff.toFixed(2)} puan üzerindesin.`
                  : `Hedef puanına ulaşmak için ${Math.abs(results.diff).toFixed(2)} puan kaldı.`}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Sözel Toplam Net</p>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {results.sozelNet.toFixed(2)} / 50
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Sayısal Toplam Net</p>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {results.sayisalNet.toFixed(2)} / 40
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="target-score-slider"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Hedef Puanını Ayarla
                </label>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {targetScore} puan
                </span>
              </div>
              <input
                id="target-score-slider"
                type="range"
                min={250}
                max={500}
                step={5}
                value={targetScore}
                onChange={(e) => onUpdateTargetScore(Number(e.target.value))}
                className="mt-3 w-full accent-[#0F2D59]"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>250</span>
                <span>375</span>
                <span>500</span>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
              <ShareBar
                compact
                label="Hesabını Paylaş"
                title="RLGS Akademi — LGS Puan Hesaplama"
                text={`RLGS Akademi'de tahmini LGS puanım ${results.score.toFixed(2)} / 500 (Toplam ${results.totalNet.toFixed(2)} net)! Sen de puanını hesapla:`}
                url={
                  typeof window !== 'undefined'
                    ? `${window.location.origin}/puan-hesapla`
                    : '/puan-hesapla'
                }
              />
            </div>
          </div>

          <p className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            Bu hesaplama resmi MEB ders katsayıları (Türkçe, Matematik, Fen Bilimleri: 4;
            İnkılap Tarihi, Din Kültürü, İngilizce: 1) temel alınarak oluşturulmuş tahmini
            bir simülasyondur. Gerçek sınav puanı o yılın Türkiye ortalaması ve standart
            sapmasına göre küçük farklılıklar gösterebilir.
          </p>
        </aside>
      </div>
    </div>
  );
}
