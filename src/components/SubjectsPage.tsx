import { useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { getSubjectAccentTextClass, SUBJECTS } from '../data/subjects';
import { PageRoute, SessionType, StudentProgressState } from '../types/lgs';
import SubjectMedia from './SubjectMedia';

interface SubjectsPageProps {
  progress: StudentProgressState;
  onNavigate: (route: PageRoute) => void;
}

export default function SubjectsPage({ progress, onNavigate }: SubjectsPageProps) {
  const [sessionFilter, setSessionFilter] = useState<'all' | SessionType>('all');
  const [query, setQuery] = useState('');

  const filteredSubjects = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('tr');
    return SUBJECTS.filter((subject) => {
      if (sessionFilter !== 'all' && subject.session !== sessionFilter) {
        return false;
      }
      if (!normalized) return true;
      const inName = subject.name.toLocaleLowerCase('tr').includes(normalized);
      const inDesc = subject.description.toLocaleLowerCase('tr').includes(normalized);
      const inUnits = subject.units.some((u) =>
        u.title.toLocaleLowerCase('tr').includes(normalized)
      );
      return inName || inDesc || inUnits;
    });
  }, [sessionFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">8. Sınıf Müfredatı</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Dersler ve Ünite Rehberi
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Çalışmak istediğin dersi veya doğrudan üniteyi seçerek konu anlatımı, çözümlü
            örnek ve ünite testlerine ulaşabilirsin.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Bölüm filtresi"
          className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
        >
          {(
            [
              { id: 'all', label: 'Tümü (6)' },
              { id: 'sozel', label: 'Sözel Bölüm (4)' },
              { id: 'sayisal', label: 'Sayısal Bölüm (2)' },
            ] as const
          ).map((tab) => {
            const active = sessionFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSessionFilter(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ders veya ünite ara..."
            aria-label="Ders veya ünite ara"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Subject Directory Cards */}
      {filteredSubjects.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Aramanızla eşleşen ders veya ünite bulunamadı
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Farklı bir anahtar kelime deneyin veya filtreyi sıfırlayın.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSessionFilter('all');
            }}
            className="mt-4 inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {filteredSubjects.map((subject) => {
            const doneCount = subject.units.filter((u) =>
              progress.completedUnitIds.includes(u.id)
            ).length;
            const percent = Math.round((doneCount / subject.units.length) * 100);

            return (
              <article
                key={subject.slug}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: subject.accentHex }}
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ name: 'subject-detail', slug: subject.slug })
                    }
                    className="group relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 text-left lg:col-span-4 lg:aspect-auto lg:min-h-[240px] lg:border-r lg:border-b-0 dark:border-slate-800"
                  >
                    <SubjectMedia subject={subject} className="h-full w-full" />
                  </button>

                  <div className="flex flex-col p-6 lg:col-span-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                          <span
                            className={`font-semibold ${getSubjectAccentTextClass(subject.slug)}`}
                          >
                            {subject.sessionLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {subject.questionCount} soru
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            Katsayı {subject.coefficient}
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                          {subject.name}
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ name: 'subject-detail', slug: subject.slug })
                        }
                        className="inline-flex h-10 items-center gap-1.5 self-start rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0"
                      >
                        Dersi Aç
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {subject.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-slate-800">
                      {subject.units.map((unit) => {
                        const completed = progress.completedUnitIds.includes(unit.id);
                        const interactiveRouteMap: Record<string, PageRoute> = {
                          'tr-1': { name: 'word-meaning' },
                          'tr-2': { name: 'sentence-meaning' },
                          'tr-3': { name: 'paragraph' },
                          'tr-4': { name: 'verbals' },
                          'tr-5': { name: 'sentence-elements' },
                          'tr-6': { name: 'verbal-logic' },
                          'tr-7': { name: 'sentence-types' },
                          'tr-8': { name: 'expression-errors' },
                          'mat-1': { name: 'factors' },
                          'mat-2': { name: 'exponents' },
                          'mat-3': { name: 'square-roots' },
                          'mat-4': { name: 'data-analysis' },
                          'mat-5': { name: 'algebraic-expressions' },
                          'mat-6': { name: 'linear-equations' },
                          'mat-7': { name: 'triangles-similarity' },
                          'mat-8': { name: 'transformation-solid-geometry' },
                          'fen-1': { name: 'seasons' },
                          'fen-2': { name: 'dna' },
                          'fen-3': { name: 'solid-pressure' },
                          'fen-4': { name: 'periodic-history' },
                          'fen-5': { name: 'simple-machines-overview' },
                          'fen-6': { name: 'food-chain' },
                          'fen-7': { name: 'electric-charges' },
                          'ink-1': { name: 'a-hero-is-born' },
                          'ink-2': { name: 'national-awakening' },
                          'ink-3': { name: 'national-epic' },
                          'ink-4': { name: 'ataturkism' },
                          'ink-5': { name: 'democratization' },
                          'ink-6': { name: 'foreign-policy' },
                          'ink-7': { name: 'ataturk-death-aftermath' },
                          'din-1': { name: 'destiny-and-decree' },
                          'din-2': { name: 'zakat-and-charity' },
                          'din-3': { name: 'religion-and-life' },
                          'din-4': { name: 'prophet-example' },
                          'din-5': { name: 'quran-characteristics' },
                          'eng-1': { name: 'friendship' },
                          'eng-2': { name: 'teen-life' },
                          'eng-3': { name: 'in-the-kitchen' },
                          'eng-4': { name: 'phone-internet' },
                          'eng-5': { name: 'adventures' },
                          'eng-6': { name: 'tourism' },
                          'eng-7': { name: 'chores' },
                          'eng-8': { name: 'science-unit' },
                          'eng-9': { name: 'natural-forces' },
                        };
                        const interactiveRoute = interactiveRouteMap[unit.id];
                        return (
                          <button
                            key={unit.id}
                            type="button"
                            onClick={() =>
                              interactiveRoute
                                ? onNavigate(interactiveRoute)
                                : onNavigate({
                                    name: 'subject-detail',
                                    slug: subject.slug,
                                    unitId: unit.id,
                                  })
                            }
                            className="flex items-center justify-between gap-2 rounded-md py-1.5 text-left text-sm text-slate-700 transition-colors hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-amber-300"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                  completed
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                                }`}
                                aria-label={completed ? 'Tamamlandı' : 'Bekliyor'}
                              >
                                {completed && <Check className="h-2.5 w-2.5" />}
                              </span>
                              <span className="truncate">
                                {unit.order}. {unit.title}
                              </span>
                            </span>
                            <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                              {interactiveRoute && (
                                <span className="text-emerald-700 font-sans font-medium dark:text-emerald-400">
                                  Etkileşimli ·{' '}
                                </span>
                              )}
                              {unit.durationMinutes} dk
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${percent}%`,
                            backgroundColor: subject.accentHex,
                          }}
                        />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap shrink-0 dark:text-slate-400">
                        {doneCount}/{subject.units.length} ünite (%{percent})
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
