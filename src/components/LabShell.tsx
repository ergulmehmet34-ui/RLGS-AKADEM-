import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  RefreshCw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';

export interface LabQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LabTabDef<T extends string> {
  key: T;
  label: string;
}

interface LabPageHeaderProps {
  onNavigate: (route: PageRoute) => void;
  subjectLabel: string;
  unitLabel: string;
  title: string;
  description: string;
  accentClass?: string;
  lessonRoute?: PageRoute;
  lessonLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function LabPageHeader({
  onNavigate,
  subjectLabel,
  unitLabel,
  title,
  description,
  accentClass = 'text-sky-700 dark:text-sky-400',
  lessonRoute,
  lessonLabel = 'Konu Anlatımı',
  icon: Icon,
}: LabPageHeaderProps) {
  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'experiments' })}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Deneyler ve Animasyonlar
        </button>

        {lessonRoute && (
          <button
            type="button"
            onClick={() => onNavigate(lessonRoute)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {lessonLabel}
          </button>
        )}
      </div>

      <div className="space-y-2 max-w-3xl">
        <div className={`flex flex-wrap items-center gap-2 text-xs font-semibold ${accentClass}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
          <span>{subjectLabel}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
          <span className="text-slate-600 dark:text-slate-400 font-medium">{unitLabel}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            Canlı Animasyon
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
          {title}
        </h1>

        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>
      </div>
    </header>
  );
}

interface LabTabBarProps<T extends string> {
  tabs: LabTabDef<T>[];
  activeTab: T;
  onChange: (key: T) => void;
  ariaLabel: string;
}

export function LabTabBar<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: LabTabBarProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 w-fit dark:bg-slate-800/80"
    >
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.key)}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

interface LabQuizPanelProps {
  items: LabQuizItem[];
  title?: string;
}

export function LabQuizPanel({ items, title = 'Hızlı Test' }: LabQuizPanelProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = items[index];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / items.length) * 100);
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
          <Trophy className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            {title} Tamamlandı
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {score} / {items.length}
            </span>{' '}
            doğru (%{pct})
          </p>
        </div>
        <p className="mx-auto max-w-md text-sm text-slate-600 dark:text-slate-400">
          {pct >= 80
            ? 'Harika! Kavramı çok iyi yakalamışsın.'
            : pct >= 50
            ? 'İyi gidiyorsun. Simülasyonda bir kez daha deneyip pekiştirebilirsin.'
            : 'Animasyon sekmesine dönüp değişkenleri adım adım incelemen çok yardımcı olur.'}
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Testi Tekrar Çöz
        </button>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-slate-900 dark:text-slate-100">{title}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Soru {index + 1} / {items.length}
          </span>
        </div>
        <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
          Doğru: {score}
        </div>
      </div>

      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
        {current.question}
      </h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {current.options.map((opt, optIdx) => {
          const isPicked = selected === optIdx;
          const isCorrect = optIdx === current.correctIndex;
          const revealed = selected !== null;

          let stateClass =
            'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:bg-slate-800';
          if (revealed && isCorrect) {
            stateClass =
              'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500/80 dark:bg-emerald-950/40 dark:text-emerald-200';
          } else if (revealed && isPicked && !isCorrect) {
            stateClass =
              'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500/80 dark:bg-rose-950/40 dark:text-rose-200';
          } else if (revealed) {
            stateClass =
              'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(optIdx)}
              disabled={revealed}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${stateClass}`}
            >
              <span>{opt}</span>
              {revealed && isCorrect && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-label="Doğru" />
              )}
              {revealed && isPicked && !isCorrect && (
                <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-label="Yanlış" />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selected === current.correctIndex ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            )}
            <p>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {selected === current.correctIndex ? 'Doğru! ' : 'Açıklama: '}
              </strong>
              {current.explanation}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              {index + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki Soru'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
