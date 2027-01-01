import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Gift, LogIn, LogOut, Menu, Moon, Search, Sun, Trophy, X } from 'lucide-react';
import { useStudentAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { PageRoute } from '../types/lgs';
import BrandLogo from './BrandLogo';

const SearchModal = lazy(() => import('./SearchModal'));

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; matchNames: PageRoute['name'][] }[] = [
  { label: 'Ana Sayfa', route: { name: 'home' }, matchNames: ['home'] },
  {
    label: 'Dersler',
    route: { name: 'subjects' },
    matchNames: [
      'subjects',
      'subject-detail',
      'seasons',
      'climate',
      'dna',
      'factors',
      'positive-factors',
      'prime-factor-algorithm',
      'prime-factor-animation-lab',
      'coprime-numbers',
      'exponents',
      'exponents-ordering',
      'decimal-expansion',
      'powers-of-ten',
      'exponents-add-sub',
      'word-meaning',
      'paragraph',
      'square-roots',
      'square-area-side-lab',
      'sqrt-number-line-lab',
      'ebob-ekok-lab',
      'identities-area-lab',
      'pythagoras-water-lab',
      'cylinder-cone-unfold-lab',
      'slope-linear-lab',
      'square-root-factors',
      'verbal-logic',
      'sentence-meaning',
      'verbals',
      'sentence-elements',
      'verb-voice',
      'data-analysis',
      'line-bar-graphs',
      'simple-probability',
      'algebraic-expressions',
      'identities',
      'linear-equations',
      'solid-pressure',
      'liquid-pressure',
      'atmospheric-pressure',
      'gas-pressure',
      'periodic-history',
      'periodic-properties',
      'element-properties',
      'physical-chemical-changes',
      'dna-structure-replication',
      'chemical-reactions',
      'acids-bases',
      'specific-heat',
      'phase-changes',
      'simple-machines-overview',
      'pulleys',
      'inclined-plane-screw',
      'gears-belts',
      'wheel-axle',
      'compound-machines',
      'spelling-rules',
      'punctuation',
      'sentence-types',
      'expression-errors',
      'pie-charts',
      'triangles-similarity',
      'transformation-solid-geometry',
      'democratization',
      'foreign-policy',
      'ataturk-death-aftermath',
      'quran-characteristics',
      'adventures',
      'tourism',
      'chores',
      'science-unit',
      'natural-forces',
    ],
  },
  {
    label: 'Deneyler',
    route: { name: 'experiments' },
    matchNames: [
      'experiments',
      'hydraulic-press-lab',
      'gas-pressure-lab',
      'liquid-manometer-lab',
      'levers-lab',
      'seasons-light-angle-lab',
      'dna-replication-lab',
      'chemical-reaction-mass-lab',
      'specific-heat-race-lab',
      'pulley-block-lab',
      'electroscope-electron-lab',
      'photosynthesis-rate-lab',
    ],
  },
  { label: 'Kitapçıklar', route: { name: 'booklets' }, matchNames: ['booklets'] },
  { label: 'Kolay İşlemler', route: { name: 'mental-math' }, matchNames: ['mental-math'] },
  { label: 'Step Up 8', route: { name: 'step-up-8' }, matchNames: ['step-up-8'] },
  { label: 'Bilim ve Yaşam', route: { name: 'science-life' }, matchNames: ['science-life'] },
  { label: 'Bilim Yolu', route: { name: 'science-path' }, matchNames: ['science-path'] },
  { label: 'Denemeler', route: { name: 'exams' }, matchNames: ['exams', 'exam-print'] },
  {
    label: '7. Sınıf',
    route: { name: 'grade7-hub' },
    matchNames: [
      'grade7-hub',
      'grade7-turkce-written-exam-1-2',
      'grade7-matematik-written-exam-1-2',
      'grade7-fen-written-exam-1-2',
      'grade7-sosyal-written-exam-1-2',
      'grade7-din-written-exam-1-2',
      'grade7-ingilizce-written-exam-1-2',
    ],
  },
  { label: 'Sıralama', route: { name: 'ranking' }, matchNames: ['ranking'] },
  { label: 'Puan Hesapla', route: { name: 'calculator' }, matchNames: ['calculator'] },
  { label: 'Çalışma Planı', route: { name: 'planner' }, matchNames: ['planner'] },
  {
    label: 'Rehberlik',
    route: { name: 'guidance' },
    matchNames: ['guidance', 'holiday-student-guide', 'holiday-parent-guide'],
  },
];

export default function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const {
    user,
    profile,
    authReady,
    authError,
    signInGoogle,
    signOutStudent,
    clearAuthError,
  } = useStudentAuth();

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
    setAccountOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setAccountOpen(false);
      } else if (e.key === 'Escape') {
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (user) {
      setAccountOpen(false);
    }
  }, [user]);

  useEffect(() => {
    if (!accountOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [accountOpen]);

  const displayName =
    profile?.username || user?.displayName || user?.email?.split('@')[0] || 'Öğrenci';
  const avatarInitial = displayName.trim().charAt(0).toLocaleUpperCase('tr-TR') || 'Ö';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 xl:gap-3 px-3 sm:px-5 lg:px-5 xl:px-6">
          <button
            type="button"
            onClick={() => handleNav({ name: 'home' })}
            className="transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            <BrandLogo size="sm" />
          </button>

          <nav
            aria-label="Ana menü"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-[9.5px] xl:text-[11.5px] font-medium text-slate-600 dark:text-slate-400"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchNames.includes(currentRoute.name);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'text-slate-900 font-semibold dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-amber-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setAccountOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Site içi ara"
              title="Ara (Ctrl+K)"
              className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-amber-400"
            >
              <Search className="h-4 w-4 xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Gündüz moduna geç' : 'Gece moduna geç'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Gündüz Modu' : 'Gece Modu'}
              className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
              )}
            </button>

            <div className="relative hidden sm:block" ref={accountRef}>
              {user ? (
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  aria-label="Hesap menüsü"
                  aria-expanded={accountOpen}
                  title={displayName}
                  className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-[#0F2D59] text-xs font-bold text-amber-300 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={displayName}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span>{avatarInitial}</span>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!authReady}
                  onClick={() => {
                    clearAuthError();
                    setAccountOpen((prev) => !prev);
                  }}
                  aria-label="Giriş yap"
                  aria-expanded={accountOpen}
                  title="Google ile Giriş Yap"
                  className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-amber-600 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-amber-400"
                >
                  <LogIn className="h-4 w-4 xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
                </button>
              )}

              {accountOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  {user ? (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0F2D59] text-xs font-bold text-amber-300">
                          {user.photoURL ? (
                            <img
                              src={user.photoURL}
                              alt={displayName}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            avatarInitial
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {displayName}
                          </p>
                          {user.email && (
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {user.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleNav({ name: 'ranking' })}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
                        Sıralama
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await signOutStudent();
                          setAccountOpen(false);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        Çıkış Yap
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        Deneme sonuçlarını sıralamada paylaşmak için Google hesabınla giriş yap.
                      </p>
                      <button
                        type="button"
                        onClick={async () => {
                          await signInGoogle();
                        }}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173f7a] dark:bg-amber-500 dark:text-[#0F2D59] dark:hover:bg-amber-400"
                      >
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        Google ile Giriş Yap
                      </button>
                      {authError && (
                        <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                          {authError}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav({ name: 'new-year-gifts' })}
              title="2027 Yeni Yıl Hediyeleri"
              aria-label="2027 Yeni Yıl Hediyeleri"
              className={`inline-flex h-9 w-9 xl:h-10 xl:w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                currentRoute.name === 'new-year-gifts' ? 'ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-900' : ''
              }`}
            >
              <Gift className="h-4 w-4 xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleNav({ name: 'exams', mode: 'karma-tum' })}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-amber-500 px-2.5 xl:px-4 py-1.5 xl:py-2 text-xs xl:text-sm font-semibold text-[#0F2D59] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Sınava Başla
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden focus-visible:outline-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobil menü"
            className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="mb-1 flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
                Site içi ara...
              </button>

              {NAV_ITEMS.map((item) => {
                const isActive = item.matchNames.includes(currentRoute.name);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-100 text-slate-900 font-semibold dark:bg-slate-800 dark:text-slate-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="mt-2 border-t border-slate-100 pt-2 dark:border-slate-800">
                {user ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 px-2 py-1">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0F2D59] text-xs font-bold text-amber-300">
                        {user.photoURL ? (
                          <img
                            src={user.photoURL}
                            alt={displayName}
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          avatarInitial
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {displayName}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await signOutStudent();
                        setMobileOpen(false);
                      }}
                      className="flex h-10 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Çıkış Yap
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      disabled={!authReady}
                      onClick={async () => {
                        await signInGoogle();
                      }}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0F2D59] hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    >
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                      Google ile Giriş Yap
                    </button>
                    {authError && (
                      <p className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                        {authError}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleNav({ name: 'new-year-gifts' })}
                className="mt-2 flex h-11 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-red-700"
              >
                <Gift className="h-4 w-4" aria-hidden="true" />
                Yeni Yıl Hediyeleri (2027)
              </button>

              <button
                type="button"
                onClick={() => handleNav({ name: 'exams', mode: 'karma-tum' })}
                className="mt-2 flex h-11 items-center justify-center rounded-lg bg-amber-500 px-4 text-sm font-semibold text-[#0F2D59] hover:bg-amber-400"
              >
                Sınava Başla
              </button>
            </div>
          </nav>
        )}
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onNavigate={handleNav}
          />
        </Suspense>
      )}
    </>
  );
}
