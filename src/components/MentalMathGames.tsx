import { Fragment, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Heart,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  CIPHER_3,
  CIPHER_8,
  CIPHER_10,
  COLORING_HUNT_GRID,
  DISCOUNT_ITEMS,
  MAGIC_SQUARES,
  MULT_TABLES,
  PYRAMID_PUZZLES,
  ROOT_TOURNAMENTS,
  TRIPLE_MATCH_SETS,
  isAnswerCorrect,
  type CipherPuzzle,
  type MentalChapter,
} from '../data/mentalMath';

interface MentalMathGamesProps {
  chapter: MentalChapter;
  isCompleted: boolean;
  onComplete: () => void;
}

const MATCH_PALETTES = [
  'bg-blue-100 border-blue-400 text-blue-900 dark:bg-blue-900/40 dark:border-blue-500 dark:text-blue-200',
  'bg-emerald-100 border-emerald-400 text-emerald-900 dark:bg-emerald-900/40 dark:border-emerald-500 dark:text-emerald-200',
  'bg-amber-100 border-amber-400 text-amber-900 dark:bg-amber-900/40 dark:border-amber-500 dark:text-amber-200',
  'bg-violet-100 border-violet-400 text-violet-900 dark:bg-violet-900/40 dark:border-violet-500 dark:text-violet-200',
  'bg-rose-100 border-rose-400 text-rose-900 dark:bg-rose-900/40 dark:border-rose-500 dark:text-rose-200',
  'bg-cyan-100 border-cyan-400 text-cyan-900 dark:bg-cyan-900/40 dark:border-cyan-500 dark:text-cyan-200',
  'bg-orange-100 border-orange-400 text-orange-900 dark:bg-orange-900/40 dark:border-orange-500 dark:text-orange-200',
  'bg-teal-100 border-teal-400 text-teal-900 dark:bg-teal-900/40 dark:border-teal-500 dark:text-teal-200',
  'bg-indigo-100 border-indigo-400 text-indigo-900 dark:bg-indigo-900/40 dark:border-indigo-500 dark:text-indigo-200',
  'bg-lime-100 border-lime-400 text-lime-900 dark:bg-lime-900/40 dark:border-lime-500 dark:text-lime-200',
];

function CompletedBanner({ title }: { title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/50 dark:text-emerald-200">
      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      <p className="text-sm font-medium">
        <strong>Tebrikler!</strong> {title} oyununu başarıyla tamamladın.
      </p>
    </div>
  );
}

/* ---------------- 1. Sayı Piramitleri (Bölüm 1) ---------------- */

function PyramidsGame({ onComplete }: { onComplete: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const cellKey = (pid: number, r: number, c: number) => `${pid}-${r}-${c}`;

  const totalEditable = useMemo(
    () =>
      PYRAMID_PUZZLES.reduce((acc, p) => {
        let count = 0;
        p.solution.forEach((row, r) =>
          row.forEach((_, c) => {
            if (!p.givens[`${r}-${c}`]) count += 1;
          })
        );
        return acc + count;
      }, 0),
    []
  );

  const correctCount = useMemo(() => {
    let ok = 0;
    PYRAMID_PUZZLES.forEach((p) =>
      p.solution.forEach((row, r) =>
        row.forEach((ans, c) => {
          if (!p.givens[`${r}-${c}`]) {
            const v = values[cellKey(p.id, r, c)] ?? '';
            if (isAnswerCorrect(v, String(ans))) ok += 1;
          }
        })
      )
    );
    return ok;
  }, [values]);

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === totalEditable) onComplete();
  };

  const handleRevealOne = () => {
    for (const p of PYRAMID_PUZZLES) {
      for (let r = 3; r >= 0; r -= 1) {
        for (let c = 0; c < p.solution[r].length; c += 1) {
          if (!p.givens[`${r}-${c}`]) {
            const k = cellKey(p.id, r, c);
            if (!isAnswerCorrect(values[k] ?? '', String(p.solution[r][c]))) {
              setValues((prev) => ({ ...prev, [k]: String(p.solution[r][c]) }));
              return;
            }
          }
        }
      }
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Her kutu, hemen altındaki iki kutunun toplamıdır. Boş kutuları doldur.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRevealOne}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <HelpCircle className="h-4 w-4" />
            İpucu
          </button>
          <button
            type="button"
            onClick={() => {
              setValues({});
              setChecked(false);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <CheckCircle2 className="h-4 w-4" />
            Kontrol Et
          </button>
        </div>
      </div>

      {checked && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
            correctCount === totalEditable
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          {correctCount === totalEditable
            ? 'Harika! 4 piramitteki tüm kutuları doğru tamamladın.'
            : `Doğru kutu sayısı: ${correctCount} / ${totalEditable}. Kırmızı kenarlı kutuları tekrar kontrol et.`}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {PYRAMID_PUZZLES.map((pyramid) => (
          <div
            key={pyramid.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="mb-4 flex items-center justify-between">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {pyramid.id}. {pyramid.title}
              </h4>
              {pyramid.id === 4 && (
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Negatif sayılar içerir
                </span>
              )}
            </div>
            <div className="flex flex-col items-center gap-2">
              {pyramid.solution.map((row, rIdx) => (
                <div key={rIdx} className="flex items-center justify-center gap-2">
                  {row.map((expected, cIdx) => {
                    const isGiven = Boolean(pyramid.givens[`${rIdx}-${cIdx}`]);
                    const k = cellKey(pyramid.id, rIdx, cIdx);
                    const val = values[k] ?? '';
                    const isRight = isAnswerCorrect(val, String(expected));
                    return isGiven ? (
                      <div
                        key={cIdx}
                        className="flex h-11 w-16 items-center justify-center rounded-lg border border-amber-300 bg-amber-100 font-mono text-sm font-bold text-amber-950 tabular-nums dark:border-amber-700/70 dark:bg-amber-900/40 dark:text-amber-200 sm:w-18"
                      >
                        {expected}
                      </div>
                    ) : (
                      <input
                        key={cIdx}
                        type="text"
                        inputMode="text"
                        aria-label={`${pyramid.title} satır ${rIdx + 1} kutu ${cIdx + 1}`}
                        value={val}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [k]: e.target.value }))
                        }
                        className={`h-11 w-16 rounded-lg border text-center font-mono text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-18 ${
                          checked
                            ? isRight
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                            : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 2. Eksik Çarpım Tablosu (Bölüm 2) ---------------- */

function MultTableGame({ onComplete }: { onComplete: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const isGivenCell = (tableId: number, r: number, c: number) => {
    const t = MULT_TABLES.find((x) => x.id === tableId);
    return t ? t.givenCells.some(([gr, gc]) => gr === r && gc === c) : false;
  };

  const stats = useMemo(() => {
    let total = 0;
    let ok = 0;
    for (const t of MULT_TABLES) {
      t.cols.forEach((colVal, c) => {
        if (!t.givenCols.includes(c)) {
          total += 1;
          if (isAnswerCorrect(values[`${t.id}-col-${c}`] ?? '', String(colVal))) ok += 1;
        }
      });
      t.rows.forEach((rowVal, r) => {
        if (!t.givenRows.includes(r)) {
          total += 1;
          if (isAnswerCorrect(values[`${t.id}-row-${r}`] ?? '', String(rowVal))) ok += 1;
        }
      });
      t.rows.forEach((rowVal, r) => {
        t.cols.forEach((colVal, c) => {
          if (!isGivenCell(t.id, r, c)) {
            total += 1;
            if (isAnswerCorrect(values[`${t.id}-cell-${r}-${c}`] ?? '', String(rowVal * colVal))) {
              ok += 1;
            }
          }
        });
      });
    }
    return { total, ok };
  }, [values]);

  const handleHint = () => {
    for (const t of MULT_TABLES) {
      for (let c = 0; c < t.cols.length; c += 1) {
        const k = `${t.id}-col-${c}`;
        if (!t.givenCols.includes(c) && !isAnswerCorrect(values[k] ?? '', String(t.cols[c]))) {
          setValues((prev) => ({ ...prev, [k]: String(t.cols[c]) }));
          return;
        }
      }
      for (let r = 0; r < t.rows.length; r += 1) {
        const k = `${t.id}-row-${r}`;
        if (!t.givenRows.includes(r) && !isAnswerCorrect(values[k] ?? '', String(t.rows[r]))) {
          setValues((prev) => ({ ...prev, [k]: String(t.rows[r]) }));
          return;
        }
      }
      for (let r = 0; r < t.rows.length; r += 1) {
        for (let c = 0; c < t.cols.length; c += 1) {
          const k = `${t.id}-cell-${r}-${c}`;
          const ans = String(t.rows[r] * t.cols[c]);
          if (!isGivenCell(t.id, r, c) && !isAnswerCorrect(values[k] ?? '', ans)) {
            setValues((prev) => ({ ...prev, [k]: ans }));
            return;
          }
        }
      }
    }
  };

  const handleCheck = () => {
    setChecked(true);
    if (stats.ok === stats.total) onComplete();
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Verilen çarpımlardan önce eksik satır ve sütun başlıklarını, sonra boş hücreleri bul.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <HelpCircle className="h-4 w-4" />
            İpucu
          </button>
          <button
            type="button"
            onClick={() => {
              setValues({});
              setChecked(false);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-orange-700 px-4 text-sm font-semibold text-white hover:bg-orange-800"
          >
            <CheckCircle2 className="h-4 w-4" />
            Kontrol Et
          </button>
        </div>
      </div>

      {checked && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
            stats.ok === stats.total
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          {stats.ok === stats.total
            ? 'Tebrikler! İki çarpım tablosunu da eksiksiz tamamladın.'
            : `Doğru hücre: ${stats.ok} / ${stats.total}. Eksik veya hatalı kutular kırmızı işaretlendi.`}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {MULT_TABLES.map((t) => (
          <div
            key={t.id}
            className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <h4 className="mb-3 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {t.title}
            </h4>
            <table className="w-full min-w-[360px] border-collapse">
              <thead>
                <tr>
                  <th className="h-11 w-14 border border-orange-200 bg-orange-100 font-mono text-base font-bold text-orange-950 dark:border-orange-900/60 dark:bg-orange-950/50 dark:text-orange-200">
                    ×
                  </th>
                  {t.cols.map((colVal, cIdx) => {
                    const isGiven = t.givenCols.includes(cIdx);
                    const k = `${t.id}-col-${cIdx}`;
                    const v = values[k] ?? '';
                    const right = isAnswerCorrect(v, String(colVal));
                    return (
                      <th
                        key={cIdx}
                        className="border border-orange-200 bg-orange-50 p-1 dark:border-orange-900/60 dark:bg-orange-950/30"
                      >
                        {isGiven ? (
                          <span className="font-mono text-sm font-bold text-orange-950 tabular-nums dark:text-orange-200">
                            {colVal}
                          </span>
                        ) : (
                          <input
                            type="text"
                            inputMode="numeric"
                            aria-label={`${t.title} sütun ${cIdx + 1} başlığı`}
                            value={v}
                            onChange={(e) =>
                              setValues((prev) => ({ ...prev, [k]: e.target.value }))
                            }
                            placeholder="?"
                            className={`h-9 w-full min-w-[46px] rounded border text-center font-mono text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                              checked
                                ? right
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                                  : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                                : 'border-orange-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                            }`}
                          />
                        )}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((rowVal, rIdx) => {
                  const isRowGiven = t.givenRows.includes(rIdx);
                  const rk = `${t.id}-row-${rIdx}`;
                  const rv = values[rk] ?? '';
                  const rRight = isAnswerCorrect(rv, String(rowVal));
                  return (
                    <tr key={rIdx}>
                      <th className="border border-orange-200 bg-orange-50 p-1 dark:border-orange-900/60 dark:bg-orange-950/30">
                        {isRowGiven ? (
                          <span className="font-mono text-sm font-bold text-orange-950 tabular-nums dark:text-orange-200">
                            {rowVal}
                          </span>
                        ) : (
                          <input
                            type="text"
                            inputMode="numeric"
                            aria-label={`${t.title} satır ${rIdx + 1} başlığı`}
                            value={rv}
                            onChange={(e) =>
                              setValues((prev) => ({ ...prev, [rk]: e.target.value }))
                            }
                            placeholder="?"
                            className={`h-9 w-full min-w-[46px] rounded border text-center font-mono text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                              checked
                                ? rRight
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                                  : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                                : 'border-orange-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                            }`}
                          />
                        )}
                      </th>
                      {t.cols.map((colVal, cIdx) => {
                        const ans = rowVal * colVal;
                        const isGiven = isGivenCell(t.id, rIdx, cIdx);
                        const ck = `${t.id}-cell-${rIdx}-${cIdx}`;
                        const cv = values[ck] ?? '';
                        const cRight = isAnswerCorrect(cv, String(ans));
                        return (
                          <td
                            key={cIdx}
                            className={`border border-slate-200 p-1 text-center dark:border-slate-700 ${
                              isGiven
                                ? 'bg-amber-100 dark:bg-amber-900/30'
                                : 'bg-white dark:bg-slate-900'
                            }`}
                          >
                            {isGiven ? (
                              <span className="font-mono text-sm font-bold text-amber-950 tabular-nums dark:text-amber-200">
                                {ans}
                              </span>
                            ) : (
                              <input
                                type="text"
                                inputMode="numeric"
                                aria-label={`${t.title} satır ${rIdx + 1} sütun ${cIdx + 1}`}
                                value={cv}
                                onChange={(e) =>
                                  setValues((prev) => ({ ...prev, [ck]: e.target.value }))
                                }
                                className={`h-9 w-full min-w-[46px] rounded border text-center font-mono text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                                  checked
                                    ? cRight
                                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                                      : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                                    : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                                }`}
                              />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 3, 8, 10. Şifreyi Çöz ---------------- */

function CipherGame({
  puzzle,
  accentClass,
  onComplete,
}: {
  puzzle: CipherPuzzle;
  accentClass: string;
  onComplete: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const sortedItems = useMemo(
    () => [...puzzle.items].sort((a, b) => a.sortValue - b.sortValue),
    [puzzle]
  );

  const solvedMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    puzzle.items.forEach((item) => {
      map[item.id] = isAnswerCorrect(answers[item.id] ?? '', item.answer);
    });
    return map;
  }, [answers, puzzle]);

  const solvedCount = useMemo(
    () => Object.values(solvedMap).filter(Boolean).length,
    [solvedMap]
  );

  const handleCheck = () => {
    setChecked(true);
    if (solvedCount === puzzle.items.length) onComplete();
  };

  const handleRevealOne = () => {
    const next = puzzle.items.find((it) => !solvedMap[it.id]);
    if (next) {
      setAnswers((prev) => ({ ...prev, [next.id]: next.answer }));
    }
  };

  // Group sortedItems by wordLengths
  const groupedWords = useMemo(() => {
    const words: typeof sortedItems[] = [];
    let cursor = 0;
    for (const len of puzzle.wordLengths) {
      words.push(sortedItems.slice(cursor, cursor + len));
      cursor += len;
    }
    return words;
  }, [puzzle.wordLengths, sortedItems]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            İşlemleri zihinden çöz. Doğru çözdüğün işlemlerin harfleri aşağıda{' '}
            <strong>küçükten büyüğe</strong> sıralanarak şifreyi açar!
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            İpucu: {puzzle.clue} · Çözülen: <span className="tabular-nums">{solvedCount}/{puzzle.items.length}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRevealOne}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <HelpCircle className="h-4 w-4" />
            1 Harf Aç
          </button>
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setChecked(false);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold text-white ${accentClass}`}
          >
            <CheckCircle2 className="h-4 w-4" />
            Şifreyi Kontrol Et
          </button>
        </div>
      </div>

      {/* Secret phrase reveal boxes */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Gizli Şifre (Küçükten Büyüğe)
          </span>
          {solvedCount === puzzle.items.length && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              Şifre Çözüldü!
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 py-2">
          {groupedWords.map((word, wIdx) => (
            <div key={wIdx} className="flex flex-wrap items-center gap-1.5">
              {word.map((item) => {
                const ok = solvedMap[item.id];
                return (
                  <div
                    key={item.id}
                    className={`flex h-12 w-10 flex-col items-center justify-center rounded-lg border-2 font-display text-lg font-bold transition-colors ${
                      ok
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-dashed border-slate-300 bg-white text-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-600'
                    }`}
                  >
                    <span>{ok ? item.letter : '?'}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {puzzle.items.map((item) => {
          const val = answers[item.id] ?? '';
          const ok = solvedMap[item.id];
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 rounded-xl border p-3.5 transition-colors ${
                ok
                  ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-700/70 dark:bg-emerald-950/30'
                  : checked && val.trim() !== ''
                  ? 'border-rose-300 bg-rose-50/60 dark:border-rose-700/70 dark:bg-rose-950/30'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-display text-base font-bold text-white ${
                  ok ? 'bg-emerald-600' : accentClass
                }`}
              >
                {item.letter}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {item.prompt}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <input
                    type="text"
                    inputMode="text"
                    aria-label={`${item.letter} kartı: ${item.prompt}`}
                    value={val}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Sonuç"
                    className="h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  />
                  {ok && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-label="Doğru"
                    />
                  )}
                  {!ok && checked && val.trim() !== '' && (
                    <XCircle
                      className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                      aria-label="Tekrar dene"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 4. Boyama Avı (Bölüm 4) ---------------- */

function ColoringHuntGame({ onComplete }: { onComplete: () => void }) {
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [shapeGuess, setShapeGuess] = useState('');
  const [checked, setChecked] = useState(false);

  const key = (r: number, c: number) => `${r}-${c}`;
  const isMultipleOf9 = (n: number) => n % 9 === 0;

  const stats = useMemo(() => {
    let totalTargets = 0;
    let selectedCount = 0;
    let correctSelected = 0;
    let wrongSelected = 0;
    COLORING_HUNT_GRID.forEach((row, r) =>
      row.forEach((num, c) => {
        const mult = isMultipleOf9(num);
        if (mult) totalTargets += 1;
        if (selected[key(r, c)]) {
          selectedCount += 1;
          if (mult) correctSelected += 1;
          else wrongSelected += 1;
        }
      })
    );
    return { totalTargets, selectedCount, correctSelected, wrongSelected };
  }, [selected]);

  const shapeRight = shapeGuess === 'kalp';

  const handleCheck = () => {
    setChecked(true);
    if (
      stats.correctSelected === stats.totalTargets &&
      stats.wrongSelected === 0 &&
      shapeRight
    ) {
      onComplete();
    }
  };

  const handleRevealPattern = () => {
    const next: Record<string, boolean> = {};
    COLORING_HUNT_GRID.forEach((row, r) =>
      row.forEach((num, c) => {
        if (isMultipleOf9(num)) next[key(r, c)] = true;
      })
    );
    setSelected(next);
    setShapeGuess('kalp');
    setChecked(true);
    onComplete();
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <strong>9 ile kalansız bölünen</strong> sayıların kutularını işaretle. Bölme yapma, rakamları topla!
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Boyanan kutu: {stats.selectedCount} (Hedef: {stats.totalTargets})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRevealPattern}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Eye className="h-4 w-4" />
            Şekli Göster
          </button>
          <button
            type="button"
            onClick={() => {
              setSelected({});
              setShapeGuess('');
              setChecked(false);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4" />
            Kontrol Et
          </button>
        </div>
      </div>

      {checked && (
        <div
          className={`mb-5 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            stats.correctSelected === stats.totalTargets && stats.wrongSelected === 0 && shapeRight
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          {stats.correctSelected === stats.totalTargets && stats.wrongSelected === 0 && shapeRight ? (
            <>
              <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
              Harika! 51 kutunun tamamını buldun ve gizli şekli (Kalp) yakaladın!
            </>
          ) : (
            <span>
              Doğru işaretlenen: {stats.correctSelected} / {stats.totalTargets} · Hatalı: {stats.wrongSelected}
              {!shapeRight && ' · Gizli şekil seçimini kontrol et.'}
            </span>
          )}
        </div>
      )}

      <div className="overflow-x-auto pb-2">
        <div className="mx-auto grid min-w-[560px] max-w-3xl grid-cols-10 gap-1.5">
          {COLORING_HUNT_GRID.map((row, r) =>
            row.map((num, c) => {
              const isPicked = Boolean(selected[key(r, c)]);
              const mult = isMultipleOf9(num);
              let cls =
                'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
              if (isPicked && !checked) {
                cls =
                  'border-emerald-700 bg-emerald-700 text-white font-bold dark:border-emerald-500 dark:bg-emerald-600';
              } else if (checked && isPicked && mult) {
                cls =
                  'border-blue-800 bg-blue-800 text-white font-bold dark:border-blue-500 dark:bg-blue-600';
              } else if (checked && isPicked && !mult) {
                cls =
                  'border-rose-600 bg-rose-100 text-rose-900 line-through dark:bg-rose-950/60 dark:text-rose-200';
              } else if (checked && !isPicked && mult) {
                cls =
                  'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200';
              }
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  aria-pressed={isPicked}
                  onClick={() =>
                    setSelected((prev) => ({ ...prev, [key(r, c)]: !prev[key(r, c)] }))
                  }
                  className={`flex h-11 items-center justify-center rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors sm:text-sm ${cls}`}
                >
                  {num}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Gizli şekil nedir?
        </span>
        {[
          { key: 'ucgen', label: 'Üçgen' },
          { key: 'kalp', label: 'Kalp' },
          { key: 'kare', label: 'Kare' },
          { key: 'ok', label: 'Ok' },
        ].map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => setShapeGuess(opt.key)}
            className={`min-h-10 rounded-lg border px-4 text-sm font-medium transition-colors ${
              shapeGuess === opt.key
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 5. Sihirli Kareler (Bölüm 5) ---------------- */

function MagicSquaresGame({ onComplete }: { onComplete: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const cellKey = (id: number, r: number, c: number) => `${id}-${r}-${c}`;
  const isGiven = (id: number, r: number, c: number) => {
    const sq = MAGIC_SQUARES.find((x) => x.id === id);
    return sq ? sq.givens.some(([gr, gc]) => gr === r && gc === c) : false;
  };

  const getNum = (id: number, r: number, c: number): number | null => {
    const sq = MAGIC_SQUARES.find((x) => x.id === id);
    if (!sq) return null;
    if (isGiven(id, r, c)) return sq.solution[r][c];
    const raw = (values[cellKey(id, r, c)] ?? '').trim().replace(/[−–—]/g, '-');
    if (raw === '' || raw === '-') return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  };

  const stats = useMemo(() => {
    let total = 0;
    let ok = 0;
    for (const sq of MAGIC_SQUARES) {
      for (let r = 0; r < 3; r += 1) {
        for (let c = 0; c < 3; c += 1) {
          if (!isGiven(sq.id, r, c)) {
            total += 1;
            if (isAnswerCorrect(values[cellKey(sq.id, r, c)] ?? '', String(sq.solution[r][c]))) {
              ok += 1;
            }
          }
        }
      }
    }
    return { total, ok };
  }, [values]);

  const handleHint = () => {
    for (const sq of MAGIC_SQUARES) {
      for (let r = 0; r < 3; r += 1) {
        for (let c = 0; c < 3; c += 1) {
          const k = cellKey(sq.id, r, c);
          if (!isGiven(sq.id, r, c) && !isAnswerCorrect(values[k] ?? '', String(sq.solution[r][c]))) {
            setValues((prev) => ({ ...prev, [k]: String(sq.solution[r][c]) }));
            return;
          }
        }
      }
    }
  };

  const handleCheck = () => {
    setChecked(true);
    if (stats.ok === stats.total) onComplete();
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Her satır, sütun ve köşegenin toplamı altta yazan <strong>sihirli toplama</strong> eşit olmalıdır.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <HelpCircle className="h-4 w-4" />
            İpucu
          </button>
          <button
            type="button"
            onClick={() => {
              setValues({});
              setChecked(false);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white hover:bg-[#193d73] dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            <CheckCircle2 className="h-4 w-4" />
            Kontrol Et
          </button>
        </div>
      </div>

      {checked && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
            stats.ok === stats.total
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          {stats.ok === stats.total
            ? 'Tebrikler! 4 sihirli karenin tamamını doğru çözdün.'
            : `Doğru kutu: ${stats.ok} / ${stats.total}. Satır ve sütun toplamlarını takip ederek düzelt.`}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {MAGIC_SQUARES.map((sq) => {
          const rowSums = [0, 1, 2].map((r) => {
            const nums = [0, 1, 2].map((c) => getNum(sq.id, r, c));
            return nums.every((n) => n !== null) ? (nums as number[]).reduce((a, b) => a + b, 0) : null;
          });
          const colSums = [0, 1, 2].map((c) => {
            const nums = [0, 1, 2].map((r) => getNum(sq.id, r, c));
            return nums.every((n) => n !== null) ? (nums as number[]).reduce((a, b) => a + b, 0) : null;
          });
          return (
            <div
              key={sq.id}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <p className="mb-3 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                Kare {sq.id} · Sihirli toplam: <span className="font-mono tabular-nums">{sq.sum}</span>
              </p>
              <div className="grid grid-cols-4 items-center gap-2">
                {[0, 1, 2].map((r) => (
                  <Fragment key={r}>
                    {[0, 1, 2].map((c) => {
                      const given = isGiven(sq.id, r, c);
                      const ans = sq.solution[r][c];
                      const k = cellKey(sq.id, r, c);
                      const val = values[k] ?? '';
                      const right = isAnswerCorrect(val, String(ans));
                      return given ? (
                        <div
                          key={`${r}-${c}`}
                          className="flex h-12 w-14 items-center justify-center rounded-lg border border-amber-300 bg-amber-100 font-mono text-sm font-bold text-amber-950 tabular-nums dark:border-amber-700/70 dark:bg-amber-900/40 dark:text-amber-200"
                        >
                          {ans}
                        </div>
                      ) : (
                        <input
                          key={`${r}-${c}`}
                          type="text"
                          inputMode="text"
                          aria-label={`Sihirli kare ${sq.id} satır ${r + 1} sütun ${c + 1}`}
                          value={val}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, [k]: e.target.value }))
                          }
                          className={`h-12 w-14 rounded-lg border text-center font-mono text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            checked
                              ? right
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                                : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                              : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                          }`}
                        />
                      );
                    })}
                    <div
                      key={`rs-${r}`}
                      className={`flex h-12 w-12 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums ${
                        rowSums[r] === null
                          ? 'text-slate-400 dark:text-slate-500'
                          : rowSums[r] === sq.sum
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
                      }`}
                    >
                      {rowSums[r] === null ? '—' : `=${rowSums[r]}`}
                    </div>
                  </Fragment>
                ))}
                {[0, 1, 2].map((c) => (
                  <div
                    key={`cs-${c}`}
                    className={`flex h-8 w-14 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums ${
                      colSums[c] === null
                        ? 'text-slate-400 dark:text-slate-500'
                        : colSums[c] === sq.sum
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
                    }`}
                  >
                    {colSums[c] === null ? '—' : `=${colSums[c]}`}
                  </div>
                ))}
                <div className="flex h-8 w-12 items-center justify-center text-[11px] text-slate-400">
                  Σ
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 6. Üçlü Eşleştirme (Bölüm 6) ---------------- */

function TripleMatchGame({ onComplete }: { onComplete: () => void }) {
  const [selectedFrac, setSelectedFrac] = useState<string | null>(null);
  const [selectedDec, setSelectedDec] = useState<string | null>(null);
  const [selectedPct, setSelectedPct] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const tryMatch = (fId: string | null, dId: string | null, pId: string | null) => {
    if (!fId || !dId || !pId) return;
    const dec = TRIPLE_MATCH_SETS.decimals.find((d) => d.id === dId);
    const pct = TRIPLE_MATCH_SETS.percents.find((p) => p.id === pId);
    if (dec && pct && dec.matchId === fId && pct.matchId === fId) {
      const next = [...matchedIds, fId];
      setMatchedIds(next);
      setSelectedFrac(null);
      setSelectedDec(null);
      setSelectedPct(null);
      setFeedback({ ok: true, msg: 'Harika eşleştirme! Aynı değeri buldun.' });
      if (next.length === TRIPLE_MATCH_SETS.fractions.length) {
        onComplete();
      }
    } else {
      setFeedback({ ok: false, msg: 'Bu üçlü aynı değeri göstermiyor. Tekrar dene.' });
      setTimeout(() => {
        setSelectedFrac(null);
        setSelectedDec(null);
        setSelectedPct(null);
      }, 450);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Her sütundan birer kart seçerek aynı değeri gösteren <strong>kesir · ondalık · yüzde</strong> üçlüsünü eşleştir.
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Eşleşen üçlü: {matchedIds.length} / {TRIPLE_MATCH_SETS.fractions.length}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedFrac(null);
            setSelectedDec(null);
            setSelectedPct(null);
            setMatchedIds([]);
            setFeedback(null);
          }}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <RotateCcw className="h-4 w-4" />
          Sıfırla
        </button>
      </div>

      {feedback && (
        <div
          className={`mb-4 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium ${
            feedback.ok
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
          }`}
        >
          {feedback.ok ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
          <span>{feedback.msg}</span>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 sm:gap-5">
        {/* Fractions */}
        <div className="flex flex-col gap-2">
          <div className="pb-1 text-center text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Kesir
          </div>
          {TRIPLE_MATCH_SETS.fractions.map((f) => {
            const matchIdx = matchedIds.indexOf(f.id);
            const isMatched = matchIdx >= 0;
            const isSel = selectedFrac === f.id;
            return (
              <button
                key={f.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  const nextF = isSel ? null : f.id;
                  setSelectedFrac(nextF);
                  tryMatch(nextF, selectedDec, selectedPct);
                }}
                className={`flex min-h-12 items-center justify-between rounded-xl border px-3 py-2 font-mono text-sm font-bold tabular-nums transition-colors ${
                  isMatched
                    ? MATCH_PALETTES[matchIdx % MATCH_PALETTES.length]
                    : isSel
                    ? 'border-amber-600 bg-amber-100 text-amber-950 ring-2 ring-amber-500/40 dark:bg-amber-900/40 dark:text-amber-100'
                    : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-xs opacity-70">{f.id}</span>
                <span>
                  {f.num}/{f.den}
                </span>
                <span className="text-xs">{isMatched ? `#${matchIdx + 1}` : ''}</span>
              </button>
            );
          })}
        </div>

        {/* Decimals */}
        <div className="flex flex-col gap-2">
          <div className="pb-1 text-center text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Ondalık
          </div>
          {TRIPLE_MATCH_SETS.decimals.map((d) => {
            const matchIdx = matchedIds.indexOf(d.matchId);
            const isMatched = matchIdx >= 0;
            const isSel = selectedDec === d.id;
            return (
              <button
                key={d.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  const nextD = isSel ? null : d.id;
                  setSelectedDec(nextD);
                  tryMatch(selectedFrac, nextD, selectedPct);
                }}
                className={`flex min-h-12 items-center justify-between rounded-xl border px-3 py-2 font-mono text-sm font-bold tabular-nums transition-colors ${
                  isMatched
                    ? MATCH_PALETTES[matchIdx % MATCH_PALETTES.length]
                    : isSel
                    ? 'border-amber-600 bg-amber-100 text-amber-950 ring-2 ring-amber-500/40 dark:bg-amber-900/40 dark:text-amber-100'
                    : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-xs opacity-70">{d.id}</span>
                <span>{d.label}</span>
                <span className="text-xs">{isMatched ? `#${matchIdx + 1}` : ''}</span>
              </button>
            );
          })}
        </div>

        {/* Percents */}
        <div className="flex flex-col gap-2">
          <div className="pb-1 text-center text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Yüzde
          </div>
          {TRIPLE_MATCH_SETS.percents.map((p) => {
            const matchIdx = matchedIds.indexOf(p.matchId);
            const isMatched = matchIdx >= 0;
            const isSel = selectedPct === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  const nextP = isSel ? null : p.id;
                  setSelectedPct(nextP);
                  tryMatch(selectedFrac, selectedDec, nextP);
                }}
                className={`flex min-h-12 items-center justify-between rounded-xl border px-3 py-2 font-mono text-sm font-bold tabular-nums transition-colors ${
                  isMatched
                    ? MATCH_PALETTES[matchIdx % MATCH_PALETTES.length]
                    : isSel
                    ? 'border-amber-600 bg-amber-100 text-amber-950 ring-2 ring-amber-500/40 dark:bg-amber-900/40 dark:text-amber-100'
                    : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-xs opacity-70">{p.id}</span>
                <span>{p.label}</span>
                <span className="text-xs">{isMatched ? `#${matchIdx + 1}` : ''}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 7. İndirim Günü (Bölüm 7) ---------------- */

function DiscountDayGame({ onComplete }: { onComplete: () => void }) {
  const [discounts, setDiscounts] = useState<Record<string, string>>({});
  const [finals, setFinals] = useState<Record<string, string>>({});
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3Picked, setQ3Picked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const q1Ok = isAnswerCorrect(q1, '832');
  const q2Ok = isAnswerCorrect(q2, '1094');
  const q3Ok = q3Picked.length === 2 && q3Picked.includes('ball') && q3Picked.includes('books');

  const tableOk = DISCOUNT_ITEMS.filter(
    (it) =>
      isAnswerCorrect(discounts[it.id] ?? '', String(it.discountAmount)) &&
      isAnswerCorrect(finals[it.id] ?? '', String(it.finalPrice))
  ).length;

  const allOk = tableOk === DISCOUNT_ITEMS.length && q1Ok && q2Ok && q3Ok;

  const handleCheck = () => {
    setChecked(true);
    if (allOk) onComplete();
  };

  const toggleQ3 = (id: string) => {
    setQ3Picked((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Her ürünün <strong>indirim tutarını</strong> ve <strong>ödenecek fiyatını</strong> zihinden bul, sonra aşağıdaki 3 soruyu yanıtla.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDiscounts({});
              setFinals({});
              setQ1('');
              setQ2('');
              setQ3Picked([]);
              setChecked(false);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-rose-800 px-4 text-sm font-semibold text-white hover:bg-rose-900"
          >
            <CheckCircle2 className="h-4 w-4" />
            Kontrol Et
          </button>
        </div>
      </div>

      {checked && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
            allOk
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          {allOk
            ? 'Tebrikler! İndirim tablosunu ve 3 sorunun tamamını doğru tamamladın.'
            : `Tablo: ${tableOk}/${DISCOUNT_ITEMS.length} ürün tamam · Sorular: ${(q1Ok ? 1 : 0) + (q2Ok ? 1 : 0) + (q3Ok ? 1 : 0)}/3 doğru.`}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="bg-rose-900 text-white">
              <th className="px-4 py-3 font-semibold">Ürün</th>
              <th className="px-4 py-3 text-right font-semibold">Etiket</th>
              <th className="px-4 py-3 text-center font-semibold">İndirim</th>
              <th className="px-4 py-3 font-semibold">İndirim tutarı (TL)</th>
              <th className="px-4 py-3 font-semibold">Ödenecek (TL)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {DISCOUNT_ITEMS.map((item) => {
              const dOk = isAnswerCorrect(discounts[item.id] ?? '', String(item.discountAmount));
              const fOk = isAnswerCorrect(finals[item.id] ?? '', String(item.finalPrice));
              return (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    {item.name}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {item.price} TL
                  </td>
                  <td className="px-4 py-2.5 text-center font-mono font-bold text-rose-800 tabular-nums dark:text-rose-300">
                    %{item.discountPct}
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label={`${item.name} indirim tutarı`}
                      value={discounts[item.id] ?? ''}
                      onChange={(e) =>
                        setDiscounts((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      className={`h-10 w-28 rounded-lg border px-2.5 text-right font-mono text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                        checked
                          ? dOk
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                          : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                      }`}
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label={`${item.name} ödenecek fiyat`}
                      value={finals[item.id] ?? ''}
                      onChange={(e) =>
                        setFinals((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      className={`h-10 w-28 rounded-lg border px-2.5 text-right font-mono text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                        checked
                          ? fOk
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                          : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                      }`}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 3 Word questions */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            1. Kulaklık, futbol topu ve matara alan Deniz toplam kaç TL öder?
          </p>
          <input
            type="text"
            inputMode="numeric"
            value={q1}
            onChange={(e) => setQ1(e.target.value)}
            placeholder="TL"
            className={`mt-3 h-10 w-full rounded-lg border px-3 font-mono text-sm font-semibold tabular-nums ${
              checked
                ? q1Ok
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
            }`}
          />
          {checked && !q1Ok && (
            <p className="mt-1.5 text-xs text-rose-700 dark:text-rose-400">
              İpucu: 320 + 360 + 152
            </p>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            2. Bütün ürünleri alan biri indirimle toplam kaç TL kazanır?
          </p>
          <input
            type="text"
            inputMode="numeric"
            value={q2}
            onChange={(e) => setQ2(e.target.value)}
            placeholder="TL"
            className={`mt-3 h-10 w-full rounded-lg border px-3 font-mono text-sm font-semibold tabular-nums ${
              checked
                ? q2Ok
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
            }`}
          />
          {checked && !q2Ok && (
            <p className="mt-1.5 text-xs text-rose-700 dark:text-rose-400">
              Tüm indirim tutarlarını topla.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            3. Tam 710 TL ödeyerek hangi 2 ürünü alabilirsin?
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {DISCOUNT_ITEMS.map((item) => {
              const active = q3Picked.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleQ3(item.id)}
                  className={`min-h-8 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-rose-700 bg-rose-700 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
          {checked && !q3Ok && (
            <p className="mt-1.5 text-xs text-rose-700 dark:text-rose-400">
              İndirimli toplamı 710 TL olan iki ürünü seç.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 9. Kök Turnuvası (Bölüm 9) ---------------- */

function RootTournamentGame({ onComplete }: { onComplete: () => void }) {
  const [qf, setQf] = useState<Record<string, number>>({});
  const [sf, setSf] = useState<Record<string, number>>({});
  const [finalWinner, setFinalWinner] = useState<Record<number, number>>({});
  const [showSquares, setShowSquares] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const pickMatch = (
    tId: number,
    entries: { label: string; sq: number }[],
    leftIdx: number | undefined,
    rightIdx: number | undefined,
    pickedIdx: number,
    onWin: () => void
  ) => {
    if (leftIdx === undefined || rightIdx === undefined) return;
    const otherIdx = pickedIdx === leftIdx ? rightIdx : leftIdx;
    const picked = entries[pickedIdx];
    const other = entries[otherIdx];
    if (picked.sq > other.sq) {
      setToast(null);
      onWin();
    } else {
      setToast(
        `Turnuva ${tId}: ${picked.label} (karesi ${picked.sq}), ${other.label} (karesi ${other.sq}) sayısından büyük değil. Tekrar dene!`
      );
    }
  };

  const championsDone =
    finalWinner[1] !== undefined && finalWinner[2] !== undefined;

  const handleFinalWin = (tId: number, idx: number) => {
    const next = { ...finalWinner, [tId]: idx };
    setFinalWinner(next);
    if (next[1] !== undefined && next[2] !== undefined) {
      onComplete();
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Her eşleşmede <strong>büyük olan sayıya</strong> tıkla ve bir üst tura çıkar. İki turnuvanın şampiyonunu bul!
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSquares((p) => !p)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Eye className="h-4 w-4" />
            {showSquares ? 'Kareleri Gizle' : 'Kare İpucunu Göster'}
          </button>
          <button
            type="button"
            onClick={() => {
              setQf({});
              setSf({});
              setFinalWinner({});
              setToast(null);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Sıfırla
          </button>
        </div>
      </div>

      {toast && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200">
          <XCircle className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {championsDone && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200">
          <Trophy className="h-4 w-4 text-amber-500" />
          Tebrikler! İki turnuvanın da şampiyonlarını (√20 ve 2√10) buldun!
        </div>
      )}

      <div className="space-y-6">
        {ROOT_TOURNAMENTS.map((t) => {
          const pairs: [number, number][] = [
            [0, 1],
            [2, 3],
            [4, 5],
            [6, 7],
          ];
          const sf0L = qf[`${t.id}-0`];
          const sf0R = qf[`${t.id}-1`];
          const sf1L = qf[`${t.id}-2`];
          const sf1R = qf[`${t.id}-3`];
          const finL = sf[`${t.id}-0`];
          const finR = sf[`${t.id}-1`];
          const champ = finalWinner[t.id];

          const renderBtn = (
            idx: number | undefined,
            selected: boolean,
            onClick: () => void,
            disabled: boolean
          ) => {
            if (idx === undefined) {
              return (
                <div className="flex h-11 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 text-xs text-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500">
                  ?
                </div>
              );
            }
            const item = t.entries[idx];
            return (
              <button
                type="button"
                disabled={disabled}
                onClick={onClick}
                className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 font-mono text-sm font-bold tabular-nums transition-colors ${
                  selected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-violet-200 bg-white text-slate-900 hover:border-violet-500 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-violet-950/40'
                }`}
              >
                <span>{item.label}</span>
                {showSquares && (
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    ({item.sq})
                  </span>
                )}
              </button>
            );
          };

          return (
            <div
              key={t.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <h4 className="mb-4 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {t.title}
              </h4>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-center">
                {/* Round 1: 8 entries -> 4 matchups */}
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    1. Tur
                  </p>
                  {pairs.map(([a, b], pIdx) => (
                    <div key={pIdx} className="space-y-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1.5 dark:border-slate-700 dark:bg-slate-800/40">
                      {renderBtn(
                        a,
                        qf[`${t.id}-${pIdx}`] === a,
                        () =>
                          pickMatch(t.id, t.entries, a, b, a, () =>
                            setQf((prev) => ({ ...prev, [`${t.id}-${pIdx}`]: a }))
                          ),
                        qf[`${t.id}-${pIdx}`] !== undefined
                      )}
                      {renderBtn(
                        b,
                        qf[`${t.id}-${pIdx}`] === b,
                        () =>
                          pickMatch(t.id, t.entries, a, b, b, () =>
                            setQf((prev) => ({ ...prev, [`${t.id}-${pIdx}`]: b }))
                          ),
                        qf[`${t.id}-${pIdx}`] !== undefined
                      )}
                    </div>
                  ))}
                </div>

                {/* Semi-finals */}
                <div className="space-y-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Yarı Final
                  </p>
                  <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1.5 dark:border-slate-700 dark:bg-slate-800/40">
                    {renderBtn(
                      sf0L,
                      finL !== undefined && finL === sf0L,
                      () =>
                        pickMatch(t.id, t.entries, sf0L, sf0R, sf0L!, () =>
                          setSf((prev) => ({ ...prev, [`${t.id}-0`]: sf0L! }))
                        ),
                      sf0L === undefined || sf0R === undefined || finL !== undefined
                    )}
                    {renderBtn(
                      sf0R,
                      finL !== undefined && finL === sf0R,
                      () =>
                        pickMatch(t.id, t.entries, sf0L, sf0R, sf0R!, () =>
                          setSf((prev) => ({ ...prev, [`${t.id}-0`]: sf0R! }))
                        ),
                      sf0L === undefined || sf0R === undefined || finL !== undefined
                    )}
                  </div>
                  <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1.5 dark:border-slate-700 dark:bg-slate-800/40">
                    {renderBtn(
                      sf1L,
                      finR !== undefined && finR === sf1L,
                      () =>
                        pickMatch(t.id, t.entries, sf1L, sf1R, sf1L!, () =>
                          setSf((prev) => ({ ...prev, [`${t.id}-1`]: sf1L! }))
                        ),
                      sf1L === undefined || sf1R === undefined || finR !== undefined
                    )}
                    {renderBtn(
                      sf1R,
                      finR !== undefined && finR === sf1R,
                      () =>
                        pickMatch(t.id, t.entries, sf1L, sf1R, sf1R!, () =>
                          setSf((prev) => ({ ...prev, [`${t.id}-1`]: sf1R! }))
                        ),
                      sf1L === undefined || sf1R === undefined || finR !== undefined
                    )}
                  </div>
                </div>

                {/* Final */}
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Final
                  </p>
                  <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1.5 dark:border-slate-700 dark:bg-slate-800/40">
                    {renderBtn(
                      finL,
                      champ !== undefined && champ === finL,
                      () =>
                        pickMatch(t.id, t.entries, finL, finR, finL!, () =>
                          handleFinalWin(t.id, finL!)
                        ),
                      finL === undefined || finR === undefined || champ !== undefined
                    )}
                    {renderBtn(
                      finR,
                      champ !== undefined && champ === finR,
                      () =>
                        pickMatch(t.id, t.entries, finL, finR, finR!, () =>
                          handleFinalWin(t.id, finR!)
                        ),
                      finL === undefined || finR === undefined || champ !== undefined
                    )}
                  </div>
                </div>

                {/* Champion */}
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Şampiyon
                  </p>
                  <div
                    className={`flex h-20 flex-col items-center justify-center rounded-xl border-2 px-3 text-center ${
                      champ !== undefined
                        ? 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-500 dark:bg-amber-950/40 dark:text-amber-200'
                        : 'border-dashed border-slate-300 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500'
                    }`}
                  >
                    {champ !== undefined ? (
                      <>
                        <Trophy className="mb-1 h-5 w-5 text-amber-500" />
                        <span className="font-mono text-lg font-bold">
                          {t.entries[champ].label}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs font-medium">Final bekleniyor</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Main Dispatcher ---------------- */

export default function MentalMathGames({
  chapter,
  isCompleted,
  onComplete,
}: MentalMathGamesProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Bölüm {chapter.id} Oyunu
          </p>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            {chapter.gameTitle}
          </h3>
        </div>
        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Tamamlandı
          </span>
        )}
      </div>

      {isCompleted && <CompletedBanner title={chapter.gameTitle} />}

      {chapter.gameType === 'pyramids' && <PyramidsGame onComplete={onComplete} />}
      {chapter.gameType === 'mult-table' && <MultTableGame onComplete={onComplete} />}
      {chapter.gameType === 'cipher-3' && (
        <CipherGame puzzle={CIPHER_3} accentClass="bg-purple-700 hover:bg-purple-800" onComplete={onComplete} />
      )}
      {chapter.gameType === 'coloring-hunt' && <ColoringHuntGame onComplete={onComplete} />}
      {chapter.gameType === 'magic-squares' && <MagicSquaresGame onComplete={onComplete} />}
      {chapter.gameType === 'triple-match' && <TripleMatchGame onComplete={onComplete} />}
      {chapter.gameType === 'discount-day' && <DiscountDayGame onComplete={onComplete} />}
      {chapter.gameType === 'cipher-8' && (
        <CipherGame puzzle={CIPHER_8} accentClass="bg-teal-700 hover:bg-teal-800" onComplete={onComplete} />
      )}
      {chapter.gameType === 'root-tournament' && <RootTournamentGame onComplete={onComplete} />}
      {chapter.gameType === 'cipher-10' && (
        <CipherGame puzzle={CIPHER_10} accentClass="bg-amber-700 hover:bg-amber-800" onComplete={onComplete} />
      )}
    </div>
  );
}
